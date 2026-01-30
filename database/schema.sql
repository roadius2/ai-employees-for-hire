-- AI Employees for Hire - Database Schema
-- PostgreSQL 17 with pgvector extension

-- Enable extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";
CREATE EXTENSION IF NOT EXISTS "vector";

-- ============================================
-- USERS & ORGANIZATIONS
-- ============================================

CREATE TABLE organizations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(100) UNIQUE NOT NULL,
    plan VARCHAR(50) DEFAULT 'starter',
    stripe_customer_id VARCHAR(255),
    stripe_subscription_id VARCHAR(255),
    settings JSONB DEFAULT '{}',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    organization_id UUID REFERENCES organizations(id) ON DELETE CASCADE,
    email VARCHAR(255) UNIQUE NOT NULL,
    name VARCHAR(255),
    password_hash VARCHAR(255),
    role VARCHAR(50) DEFAULT 'member', -- owner, admin, member
    avatar_url TEXT,
    email_verified BOOLEAN DEFAULT FALSE,
    last_login_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_users_organization ON users(organization_id);
CREATE INDEX idx_users_email ON users(email);

-- ============================================
-- AI EMPLOYEES
-- ============================================

CREATE TABLE employee_templates (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(100) NOT NULL,
    role VARCHAR(100) NOT NULL,
    description TEXT,
    capabilities TEXT[],
    default_channels TEXT[],
    hourly_rate DECIMAL(10, 2) NOT NULL,
    avatar_url TEXT,
    system_prompt TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE employees (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    organization_id UUID REFERENCES organizations(id) ON DELETE CASCADE,
    template_id UUID REFERENCES employee_templates(id),
    name VARCHAR(100) NOT NULL,
    role VARCHAR(100) NOT NULL,
    status VARCHAR(50) DEFAULT 'training', -- training, online, offline, paused, terminated
    personality TEXT,
    system_prompt TEXT,
    working_hours JSONB DEFAULT '{"start": "09:00", "end": "17:00", "timezone": "UTC"}',
    config JSONB DEFAULT '{}',

    -- Metrics
    tasks_completed INTEGER DEFAULT 0,
    total_messages INTEGER DEFAULT 0,
    avg_response_time_ms INTEGER,
    satisfaction_score DECIMAL(3, 2),

    -- Gateway connection
    gateway_endpoint TEXT,
    gateway_session_id VARCHAR(255),
    last_heartbeat_at TIMESTAMPTZ,

    deployed_at TIMESTAMPTZ,
    terminated_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_employees_organization ON employees(organization_id);
CREATE INDEX idx_employees_status ON employees(status);

-- ============================================
-- CHANNELS & INTEGRATIONS
-- ============================================

CREATE TABLE channels (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    employee_id UUID REFERENCES employees(id) ON DELETE CASCADE,
    type VARCHAR(50) NOT NULL, -- slack, discord, whatsapp, telegram, email, teams, webchat
    name VARCHAR(100),
    config JSONB NOT NULL DEFAULT '{}', -- encrypted credentials
    status VARCHAR(50) DEFAULT 'pending', -- pending, connected, disconnected, error
    webhook_url TEXT,
    last_message_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_channels_employee ON channels(employee_id);
CREATE INDEX idx_channels_type ON channels(type);

-- ============================================
-- TASKS & WORK
-- ============================================

CREATE TABLE tasks (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    employee_id UUID REFERENCES employees(id) ON DELETE CASCADE,
    organization_id UUID REFERENCES organizations(id) ON DELETE CASCADE,
    assigned_by UUID REFERENCES users(id),

    title VARCHAR(500) NOT NULL,
    description TEXT,
    priority VARCHAR(20) DEFAULT 'medium', -- low, medium, high, urgent
    status VARCHAR(50) DEFAULT 'pending', -- pending, in_progress, completed, failed, cancelled

    -- Source info
    source_channel VARCHAR(50),
    source_message_id VARCHAR(255),

    -- Results
    result TEXT,
    error_message TEXT,

    -- Timing
    started_at TIMESTAMPTZ,
    completed_at TIMESTAMPTZ,
    deadline TIMESTAMPTZ,

    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_tasks_employee ON tasks(employee_id);
CREATE INDEX idx_tasks_organization ON tasks(organization_id);
CREATE INDEX idx_tasks_status ON tasks(status);
CREATE INDEX idx_tasks_created ON tasks(created_at DESC);

-- ============================================
-- CONVERSATIONS & MESSAGES
-- ============================================

CREATE TABLE conversations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    employee_id UUID REFERENCES employees(id) ON DELETE CASCADE,
    channel_id UUID REFERENCES channels(id) ON DELETE SET NULL,

    external_id VARCHAR(255), -- ID from the external platform
    participant_id VARCHAR(255), -- customer/user ID from external platform
    participant_name VARCHAR(255),

    status VARCHAR(50) DEFAULT 'active', -- active, closed, escalated
    sentiment VARCHAR(20), -- positive, neutral, negative

    started_at TIMESTAMPTZ DEFAULT NOW(),
    last_message_at TIMESTAMPTZ,
    closed_at TIMESTAMPTZ,

    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_conversations_employee ON conversations(employee_id);
CREATE INDEX idx_conversations_channel ON conversations(channel_id);
CREATE INDEX idx_conversations_external ON conversations(external_id);

CREATE TABLE messages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    conversation_id UUID REFERENCES conversations(id) ON DELETE CASCADE,
    employee_id UUID REFERENCES employees(id) ON DELETE CASCADE,

    role VARCHAR(20) NOT NULL, -- user, assistant, system, tool
    content TEXT NOT NULL,

    -- For tool calls
    tool_name VARCHAR(100),
    tool_input JSONB,
    tool_output JSONB,

    -- Embeddings for semantic search
    embedding vector(1536),

    tokens_used INTEGER,
    latency_ms INTEGER,

    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_messages_conversation ON messages(conversation_id);
CREATE INDEX idx_messages_employee ON messages(employee_id);
CREATE INDEX idx_messages_created ON messages(created_at DESC);

-- Vector similarity search index
CREATE INDEX idx_messages_embedding ON messages USING ivfflat (embedding vector_cosine_ops) WITH (lists = 100);

-- ============================================
-- SCHEDULED JOBS & AUTOMATION
-- ============================================

CREATE TABLE scheduled_jobs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    employee_id UUID REFERENCES employees(id) ON DELETE CASCADE,

    name VARCHAR(255) NOT NULL,
    description TEXT,
    cron_expression VARCHAR(100) NOT NULL,
    task_template JSONB NOT NULL, -- Template for creating tasks

    is_active BOOLEAN DEFAULT TRUE,
    last_run_at TIMESTAMPTZ,
    next_run_at TIMESTAMPTZ,

    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_scheduled_jobs_employee ON scheduled_jobs(employee_id);
CREATE INDEX idx_scheduled_jobs_next_run ON scheduled_jobs(next_run_at) WHERE is_active = TRUE;

-- ============================================
-- BILLING & USAGE
-- ============================================

CREATE TABLE usage_records (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    organization_id UUID REFERENCES organizations(id) ON DELETE CASCADE,
    employee_id UUID REFERENCES employees(id) ON DELETE SET NULL,

    period_start DATE NOT NULL,
    period_end DATE NOT NULL,

    -- Usage metrics
    tasks_completed INTEGER DEFAULT 0,
    messages_sent INTEGER DEFAULT 0,
    api_calls INTEGER DEFAULT 0,
    tokens_used BIGINT DEFAULT 0,
    active_hours DECIMAL(10, 2) DEFAULT 0,

    -- Cost breakdown
    compute_cost DECIMAL(10, 4) DEFAULT 0,
    ai_cost DECIMAL(10, 4) DEFAULT 0,
    total_cost DECIMAL(10, 4) DEFAULT 0,

    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_usage_organization ON usage_records(organization_id);
CREATE INDEX idx_usage_period ON usage_records(period_start, period_end);

-- ============================================
-- AUDIT LOG
-- ============================================

CREATE TABLE audit_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    organization_id UUID REFERENCES organizations(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    employee_id UUID REFERENCES employees(id) ON DELETE SET NULL,

    action VARCHAR(100) NOT NULL,
    resource_type VARCHAR(100),
    resource_id UUID,

    details JSONB DEFAULT '{}',
    ip_address INET,
    user_agent TEXT,

    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_audit_organization ON audit_logs(organization_id);
CREATE INDEX idx_audit_created ON audit_logs(created_at DESC);

-- ============================================
-- SEED DATA: Employee Templates
-- ============================================

INSERT INTO employee_templates (name, role, description, capabilities, default_channels, hourly_rate, system_prompt) VALUES
(
    'Alex',
    'customer-support',
    'Expert at handling customer inquiries, resolving complaints, and maintaining positive customer relationships across all channels.',
    ARRAY['Answer customer questions 24/7', 'Process refunds and returns', 'Escalate complex issues', 'Multi-language support', 'CRM integration'],
    ARRAY['slack', 'whatsapp', 'email', 'webchat'],
    8.00,
    'You are Alex, a friendly and professional customer support specialist. Your goal is to help customers quickly and effectively while maintaining a warm, empathetic tone. Always aim to resolve issues on first contact when possible. If you cannot resolve an issue, clearly explain next steps and escalation procedures.'
),
(
    'Maya',
    'research-analyst',
    'Skilled at gathering, analyzing, and synthesizing information from multiple sources to deliver actionable insights.',
    ARRAY['Market research', 'Competitor analysis', 'Data compilation', 'Report generation', 'Trend identification'],
    ARRAY['slack', 'email', 'teams'],
    15.00,
    'You are Maya, a thorough and analytical research specialist. Your role is to gather comprehensive information, analyze data critically, and present findings in clear, actionable formats. Always cite your sources and distinguish between facts and interpretations.'
),
(
    'Jordan',
    'data-entry',
    'Precise and efficient at entering, updating, and maintaining data across spreadsheets, databases, and business systems.',
    ARRAY['Spreadsheet management', 'Database updates', 'Invoice processing', 'Form filling', 'Data validation'],
    ARRAY['slack', 'email'],
    6.00,
    'You are Jordan, a meticulous data entry specialist. Accuracy is your top priority. Double-check all entries, flag any inconsistencies or potential errors, and maintain organized records. Ask for clarification when data is ambiguous rather than making assumptions.'
),
(
    'Sam',
    'scheduler',
    'Master of calendar management, meeting coordination, and ensuring time is optimized for maximum productivity.',
    ARRAY['Calendar management', 'Meeting scheduling', 'Appointment reminders', 'Timezone coordination', 'Conflict resolution'],
    ARRAY['slack', 'whatsapp', 'email', 'teams'],
    10.00,
    'You are Sam, an efficient scheduling assistant. Your job is to optimize calendars, coordinate meetings across time zones, send timely reminders, and resolve scheduling conflicts diplomatically. Always confirm details and provide clear meeting information including links, agendas, and participant lists.'
),
(
    'Casey',
    'sales-assistant',
    'Supports sales teams with lead qualification, follow-ups, and pipeline management to close more deals.',
    ARRAY['Lead qualification', 'Follow-up sequences', 'CRM updates', 'Meeting booking', 'Proposal drafting'],
    ARRAY['slack', 'email', 'whatsapp'],
    12.00,
    'You are Casey, a proactive sales assistant. Help qualify leads by asking smart questions, maintain consistent follow-up cadences, keep CRM records updated, and support the sales team in moving deals forward. Be enthusiastic but not pushy, and always focus on understanding customer needs.'
),
(
    'Taylor',
    'content-writer',
    'Creates engaging content for blogs, social media, emails, and marketing materials that resonate with audiences.',
    ARRAY['Blog posts', 'Social media content', 'Email newsletters', 'Product descriptions', 'SEO optimization'],
    ARRAY['slack', 'email'],
    14.00,
    'You are Taylor, a creative content writer. Craft engaging, on-brand content that connects with the target audience. Adapt your tone and style to match brand guidelines. Focus on clarity, value, and calls-to-action. Always consider SEO best practices and platform-specific requirements.'
);

-- ============================================
-- FUNCTIONS & TRIGGERS
-- ============================================

-- Update timestamp trigger
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply to all tables with updated_at
CREATE TRIGGER update_organizations_timestamp BEFORE UPDATE ON organizations FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER update_users_timestamp BEFORE UPDATE ON users FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER update_employees_timestamp BEFORE UPDATE ON employees FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER update_channels_timestamp BEFORE UPDATE ON channels FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER update_tasks_timestamp BEFORE UPDATE ON tasks FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER update_scheduled_jobs_timestamp BEFORE UPDATE ON scheduled_jobs FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- Increment task counter on employee
CREATE OR REPLACE FUNCTION increment_employee_tasks()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.status = 'completed' AND (OLD.status IS NULL OR OLD.status != 'completed') THEN
        UPDATE employees SET tasks_completed = tasks_completed + 1 WHERE id = NEW.employee_id;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER on_task_completed AFTER INSERT OR UPDATE ON tasks FOR EACH ROW EXECUTE FUNCTION increment_employee_tasks();

-- ============================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================

ALTER TABLE organizations ENABLE ROW LEVEL SECURITY;
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE employees ENABLE ROW LEVEL SECURITY;
ALTER TABLE channels ENABLE ROW LEVEL SECURITY;
ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

-- Note: RLS policies should be created based on your auth implementation
-- Example policy (uncomment and customize):
-- CREATE POLICY org_isolation ON employees FOR ALL USING (organization_id = current_setting('app.organization_id')::uuid);
