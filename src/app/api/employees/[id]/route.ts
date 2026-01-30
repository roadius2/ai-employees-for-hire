import { NextRequest, NextResponse } from 'next/server'
import { FEATURED_EMPLOYEES } from '@/lib/employees'

// GET /api/employees/:id - Get employee details
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params

  // In production, fetch from database
  const employee = FEATURED_EMPLOYEES.find(emp => emp.id === id)

  if (!employee) {
    return NextResponse.json(
      { error: 'Employee not found' },
      { status: 404 }
    )
  }

  // Add runtime metrics (would come from the gateway in production)
  const employeeWithMetrics = {
    ...employee,
    metrics: {
      uptime: '99.9%',
      avgResponseTime: '1.2s',
      tasksToday: 127,
      satisfactionScore: 4.9,
    },
    recentActivity: [
      { type: 'task_completed', message: 'Resolved customer inquiry #4521', timestamp: new Date(Date.now() - 5 * 60000).toISOString() },
      { type: 'message_sent', message: 'Sent follow-up email to client', timestamp: new Date(Date.now() - 12 * 60000).toISOString() },
      { type: 'task_completed', message: 'Updated CRM records', timestamp: new Date(Date.now() - 25 * 60000).toISOString() },
    ],
  }

  return NextResponse.json(employeeWithMetrics)
}

// PATCH /api/employees/:id - Update employee config
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params

  try {
    const updates = await request.json()

    // Validate the employee exists
    const employee = FEATURED_EMPLOYEES.find(emp => emp.id === id)
    if (!employee) {
      return NextResponse.json(
        { error: 'Employee not found' },
        { status: 404 }
      )
    }

    // In production, update the employee configuration
    // This would send commands to the gateway to update the running agent

    return NextResponse.json({
      id,
      updated: true,
      changes: updates,
    })
  } catch (error) {
    console.error('Failed to update employee:', error)
    return NextResponse.json(
      { error: 'Failed to update employee' },
      { status: 500 }
    )
  }
}

// DELETE /api/employees/:id - Terminate employee
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params

  // In production:
  // 1. Disconnect all channels
  // 2. Stop the agent container
  // 3. Archive conversation history
  // 4. Update billing

  return NextResponse.json({
    id,
    terminated: true,
    terminatedAt: new Date().toISOString(),
  })
}
