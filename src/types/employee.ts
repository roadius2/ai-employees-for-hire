export type EmployeeRole =
  | 'customer-support'
  | 'research-analyst'
  | 'data-entry'
  | 'scheduler'
  | 'sales-assistant'
  | 'content-writer'
  | 'social-media'
  | 'executive-assistant'

export type EmployeeStatus = 'available' | 'working' | 'paused' | 'training'

export interface AIEmployee {
  id: string
  name: string
  role: EmployeeRole
  avatar: string
  description: string
  capabilities: string[]
  channels: string[]
  hourlyRate: number
  status: EmployeeStatus
  tasksCompleted: number
  rating: number
}

export interface EmployeeConfig {
  role: EmployeeRole
  name: string
  personality: string
  channels: string[]
  workingHours: {
    start: string
    end: string
    timezone: string
  }
  integrations: Integration[]
}

export interface Integration {
  id: string
  type: 'slack' | 'discord' | 'whatsapp' | 'telegram' | 'email' | 'teams' | 'webchat'
  config: Record<string, string>
  enabled: boolean
}

export interface Task {
  id: string
  employeeId: string
  title: string
  description: string
  status: 'pending' | 'in-progress' | 'completed' | 'failed'
  createdAt: Date
  completedAt?: Date
  result?: string
}
