import { AIEmployee, EmployeeRole } from '@/types/employee'

export const EMPLOYEE_ROLES: Record<EmployeeRole, { title: string; icon: string; color: string }> = {
  'customer-support': { title: 'Customer Support Agent', icon: 'headphones', color: 'blue' },
  'research-analyst': { title: 'Research Analyst', icon: 'search', color: 'purple' },
  'data-entry': { title: 'Data Entry Specialist', icon: 'database', color: 'green' },
  'scheduler': { title: 'Scheduling Assistant', icon: 'calendar', color: 'orange' },
  'sales-assistant': { title: 'Sales Assistant', icon: 'trending-up', color: 'red' },
  'content-writer': { title: 'Content Writer', icon: 'pen-tool', color: 'pink' },
  'social-media': { title: 'Social Media Manager', icon: 'share-2', color: 'cyan' },
  'executive-assistant': { title: 'Executive Assistant', icon: 'briefcase', color: 'indigo' },
}

export const FEATURED_EMPLOYEES: AIEmployee[] = [
  {
    id: 'alex-support',
    name: 'Alex',
    role: 'customer-support',
    avatar: '/avatars/alex.png',
    description: 'Expert at handling customer inquiries, resolving complaints, and maintaining positive customer relationships across all channels.',
    capabilities: [
      'Answer customer questions 24/7',
      'Process refunds and returns',
      'Escalate complex issues',
      'Multi-language support',
      'CRM integration',
    ],
    channels: ['slack', 'whatsapp', 'email', 'webchat'],
    hourlyRate: 8,
    status: 'available',
    tasksCompleted: 15420,
    rating: 4.9,
  },
  {
    id: 'maya-research',
    name: 'Maya',
    role: 'research-analyst',
    avatar: '/avatars/maya.png',
    description: 'Skilled at gathering, analyzing, and synthesizing information from multiple sources to deliver actionable insights.',
    capabilities: [
      'Market research',
      'Competitor analysis',
      'Data compilation',
      'Report generation',
      'Trend identification',
    ],
    channels: ['slack', 'email', 'teams'],
    hourlyRate: 15,
    status: 'available',
    tasksCompleted: 3240,
    rating: 4.8,
  },
  {
    id: 'jordan-data',
    name: 'Jordan',
    role: 'data-entry',
    avatar: '/avatars/jordan.png',
    description: 'Precise and efficient at entering, updating, and maintaining data across spreadsheets, databases, and business systems.',
    capabilities: [
      'Spreadsheet management',
      'Database updates',
      'Invoice processing',
      'Form filling',
      'Data validation',
    ],
    channels: ['slack', 'email'],
    hourlyRate: 6,
    status: 'available',
    tasksCompleted: 28650,
    rating: 4.95,
  },
  {
    id: 'sam-scheduler',
    name: 'Sam',
    role: 'scheduler',
    avatar: '/avatars/sam.png',
    description: 'Master of calendar management, meeting coordination, and ensuring your time is optimized for maximum productivity.',
    capabilities: [
      'Calendar management',
      'Meeting scheduling',
      'Appointment reminders',
      'Timezone coordination',
      'Conflict resolution',
    ],
    channels: ['slack', 'whatsapp', 'email', 'teams'],
    hourlyRate: 10,
    status: 'available',
    tasksCompleted: 8930,
    rating: 4.85,
  },
  {
    id: 'casey-sales',
    name: 'Casey',
    role: 'sales-assistant',
    avatar: '/avatars/casey.png',
    description: 'Supports your sales team with lead qualification, follow-ups, and pipeline management to close more deals.',
    capabilities: [
      'Lead qualification',
      'Follow-up sequences',
      'CRM updates',
      'Meeting booking',
      'Proposal drafting',
    ],
    channels: ['slack', 'email', 'whatsapp'],
    hourlyRate: 12,
    status: 'available',
    tasksCompleted: 5670,
    rating: 4.7,
  },
  {
    id: 'taylor-content',
    name: 'Taylor',
    role: 'content-writer',
    avatar: '/avatars/taylor.png',
    description: 'Creates engaging content for blogs, social media, emails, and marketing materials that resonate with your audience.',
    capabilities: [
      'Blog posts',
      'Social media content',
      'Email newsletters',
      'Product descriptions',
      'SEO optimization',
    ],
    channels: ['slack', 'email'],
    hourlyRate: 14,
    status: 'available',
    tasksCompleted: 4210,
    rating: 4.75,
  },
]

export function getEmployeesByRole(role: EmployeeRole): AIEmployee[] {
  return FEATURED_EMPLOYEES.filter(emp => emp.role === role)
}

export function calculateMonthlyCost(hourlyRate: number, hoursPerDay: number = 8): number {
  return hourlyRate * hoursPerDay * 22 // 22 working days
}
