import { NextRequest, NextResponse } from 'next/server'
import { FEATURED_EMPLOYEES } from '@/lib/employees'

// GET /api/employees - List all available employees
export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const role = searchParams.get('role')
  const status = searchParams.get('status')

  let employees = [...FEATURED_EMPLOYEES]

  if (role) {
    employees = employees.filter(emp => emp.role === role)
  }

  if (status) {
    employees = employees.filter(emp => emp.status === status)
  }

  return NextResponse.json({
    employees,
    total: employees.length,
  })
}

// POST /api/employees - Deploy a new employee
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { templateId, config } = body

    // Validate required fields
    if (!templateId || !config) {
      return NextResponse.json(
        { error: 'Missing required fields: templateId and config' },
        { status: 400 }
      )
    }

    // Find the template employee
    const template = FEATURED_EMPLOYEES.find(emp => emp.id === templateId)
    if (!template) {
      return NextResponse.json(
        { error: 'Employee template not found' },
        { status: 404 }
      )
    }

    // In production, this would:
    // 1. Create a new container/workspace for the employee
    // 2. Configure the AI agent with the specified personality and tools
    // 3. Connect to the specified channels
    // 4. Return the deployment details

    const deployedEmployee = {
      id: `emp_${Date.now()}`,
      templateId,
      name: config.name || template.name,
      role: template.role,
      status: 'training' as const,
      createdAt: new Date().toISOString(),
      config: {
        personality: config.personality,
        channels: config.channels || template.channels,
        workingHours: config.workingHours,
      },
      endpoints: {
        websocket: `wss://gateway.aiemployees.com/ws/employees/emp_${Date.now()}`,
        api: `https://api.aiemployees.com/employees/emp_${Date.now()}`,
      },
    }

    return NextResponse.json(deployedEmployee, { status: 201 })
  } catch (error) {
    console.error('Failed to deploy employee:', error)
    return NextResponse.json(
      { error: 'Failed to deploy employee' },
      { status: 500 }
    )
  }
}
