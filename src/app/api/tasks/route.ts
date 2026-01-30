import { NextRequest, NextResponse } from 'next/server'

// Simulated task storage (in production, use database)
const tasks: Map<string, {
  id: string
  employeeId: string
  title: string
  description: string
  status: 'pending' | 'in-progress' | 'completed' | 'failed'
  priority: 'low' | 'medium' | 'high'
  createdAt: string
  completedAt?: string
  result?: string
}> = new Map()

// GET /api/tasks - List tasks
export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const employeeId = searchParams.get('employeeId')
  const status = searchParams.get('status')
  const limit = parseInt(searchParams.get('limit') || '20')
  const offset = parseInt(searchParams.get('offset') || '0')

  let taskList = Array.from(tasks.values())

  if (employeeId) {
    taskList = taskList.filter(t => t.employeeId === employeeId)
  }

  if (status) {
    taskList = taskList.filter(t => t.status === status)
  }

  // Sort by creation date (newest first)
  taskList.sort((a, b) =>
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  )

  const total = taskList.length
  const paginated = taskList.slice(offset, offset + limit)

  return NextResponse.json({
    tasks: paginated,
    total,
    limit,
    offset,
  })
}

// POST /api/tasks - Create a new task
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { employeeId, title, description, priority = 'medium' } = body

    if (!employeeId || !title) {
      return NextResponse.json(
        { error: 'Missing required fields: employeeId and title' },
        { status: 400 }
      )
    }

    const task = {
      id: `task_${Date.now()}`,
      employeeId,
      title,
      description: description || '',
      status: 'pending' as const,
      priority,
      createdAt: new Date().toISOString(),
    }

    tasks.set(task.id, task)

    // In production, this would:
    // 1. Store the task in the database
    // 2. Send the task to the employee's gateway
    // 3. Update the employee's task queue

    return NextResponse.json(task, { status: 201 })
  } catch (error) {
    console.error('Failed to create task:', error)
    return NextResponse.json(
      { error: 'Failed to create task' },
      { status: 500 }
    )
  }
}
