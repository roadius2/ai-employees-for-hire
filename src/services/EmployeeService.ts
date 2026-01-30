import { AIEmployee, EmployeeConfig, EmployeeRole, Task } from '@/types/employee'

export interface DeploymentResult {
  success: boolean
  employeeId: string
  endpoints: {
    websocket: string
    api: string
  }
  channels: ChannelConnection[]
}

export interface ChannelConnection {
  type: string
  status: 'connected' | 'pending' | 'failed'
  endpoint?: string
}

export class EmployeeService {
  private baseUrl: string
  private apiKey: string

  constructor(apiKey: string, baseUrl: string = process.env.EMPLOYEE_GATEWAY_URL || 'http://localhost:18789') {
    this.apiKey = apiKey
    this.baseUrl = baseUrl
  }

  async deployEmployee(config: EmployeeConfig): Promise<DeploymentResult> {
    const response = await fetch(`${this.baseUrl}/api/employees/deploy`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.apiKey}`,
      },
      body: JSON.stringify({
        role: config.role,
        name: config.name,
        personality: config.personality,
        channels: config.channels,
        workingHours: config.workingHours,
        integrations: config.integrations,
      }),
    })

    if (!response.ok) {
      throw new Error(`Deployment failed: ${response.statusText}`)
    }

    return response.json()
  }

  async getEmployeeStatus(employeeId: string): Promise<{
    status: 'online' | 'offline' | 'busy'
    currentTask?: Task
    metrics: {
      tasksCompleted: number
      avgResponseTime: number
      satisfaction: number
    }
  }> {
    const response = await fetch(`${this.baseUrl}/api/employees/${employeeId}/status`, {
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
      },
    })

    if (!response.ok) {
      throw new Error(`Failed to get status: ${response.statusText}`)
    }

    return response.json()
  }

  async assignTask(employeeId: string, task: {
    title: string
    description: string
    priority: 'low' | 'medium' | 'high'
    deadline?: Date
  }): Promise<Task> {
    const response = await fetch(`${this.baseUrl}/api/employees/${employeeId}/tasks`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.apiKey}`,
      },
      body: JSON.stringify(task),
    })

    if (!response.ok) {
      throw new Error(`Failed to assign task: ${response.statusText}`)
    }

    return response.json()
  }

  async pauseEmployee(employeeId: string): Promise<void> {
    await fetch(`${this.baseUrl}/api/employees/${employeeId}/pause`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
      },
    })
  }

  async resumeEmployee(employeeId: string): Promise<void> {
    await fetch(`${this.baseUrl}/api/employees/${employeeId}/resume`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
      },
    })
  }

  async terminateEmployee(employeeId: string): Promise<void> {
    await fetch(`${this.baseUrl}/api/employees/${employeeId}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
      },
    })
  }

  async connectChannel(employeeId: string, channel: {
    type: 'slack' | 'discord' | 'whatsapp' | 'telegram' | 'email' | 'teams' | 'webchat'
    config: Record<string, string>
  }): Promise<ChannelConnection> {
    const response = await fetch(`${this.baseUrl}/api/employees/${employeeId}/channels`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.apiKey}`,
      },
      body: JSON.stringify(channel),
    })

    if (!response.ok) {
      throw new Error(`Failed to connect channel: ${response.statusText}`)
    }

    return response.json()
  }

  async getTaskHistory(employeeId: string, options?: {
    limit?: number
    offset?: number
    status?: Task['status']
  }): Promise<{ tasks: Task[]; total: number }> {
    const params = new URLSearchParams()
    if (options?.limit) params.set('limit', options.limit.toString())
    if (options?.offset) params.set('offset', options.offset.toString())
    if (options?.status) params.set('status', options.status)

    const response = await fetch(`${this.baseUrl}/api/employees/${employeeId}/tasks?${params}`, {
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
      },
    })

    if (!response.ok) {
      throw new Error(`Failed to get task history: ${response.statusText}`)
    }

    return response.json()
  }

  async updatePersonality(employeeId: string, personality: string): Promise<void> {
    await fetch(`${this.baseUrl}/api/employees/${employeeId}/personality`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.apiKey}`,
      },
      body: JSON.stringify({ personality }),
    })
  }

  async getMetrics(employeeId: string, timeRange: '24h' | '7d' | '30d'): Promise<{
    tasksCompleted: number
    tasksPerHour: number
    avgResponseTime: number
    satisfaction: number
    channelBreakdown: Record<string, number>
    hourlyActivity: number[]
  }> {
    const response = await fetch(`${this.baseUrl}/api/employees/${employeeId}/metrics?range=${timeRange}`, {
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
      },
    })

    if (!response.ok) {
      throw new Error(`Failed to get metrics: ${response.statusText}`)
    }

    return response.json()
  }
}

export const createEmployeeService = (apiKey: string) => new EmployeeService(apiKey)
