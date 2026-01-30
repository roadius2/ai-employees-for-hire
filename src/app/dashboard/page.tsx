'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  Bot,
  Plus,
  Activity,
  Clock,
  MessageSquare,
  CheckCircle,
  AlertCircle,
  Settings,
  BarChart3,
  LogOut,
} from 'lucide-react'

// Mock deployed employees (in production, fetch from API)
const deployedEmployees = [
  {
    id: 'emp_001',
    name: 'Alex',
    role: 'Customer Support Agent',
    status: 'online' as const,
    tasksToday: 47,
    avgResponseTime: '1.2s',
    satisfaction: 98.5,
    channels: ['slack', 'whatsapp', 'email'],
  },
  {
    id: 'emp_002',
    name: 'Maya',
    role: 'Research Analyst',
    status: 'busy' as const,
    tasksToday: 12,
    avgResponseTime: '5m',
    satisfaction: 96.2,
    channels: ['slack', 'email'],
    currentTask: 'Analyzing Q4 competitor pricing...',
  },
]

const recentActivity = [
  { id: 1, employee: 'Alex', action: 'Resolved ticket #4521', time: '2 min ago', type: 'success' },
  { id: 2, employee: 'Maya', action: 'Started research task', time: '5 min ago', type: 'info' },
  { id: 3, employee: 'Alex', action: 'Sent follow-up email', time: '8 min ago', type: 'success' },
  { id: 4, employee: 'Alex', action: 'Escalated issue to human', time: '15 min ago', type: 'warning' },
  { id: 5, employee: 'Maya', action: 'Completed market analysis', time: '1 hour ago', type: 'success' },
]

export default function Dashboard() {
  const [selectedEmployee, setSelectedEmployee] = useState<string | null>(null)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 bottom-0 w-64 bg-gray-900 text-white p-4">
        <Link href="/" className="flex items-center gap-2 mb-8">
          <div className="w-10 h-10 bg-gradient-to-br from-brand-500 to-blue-600 rounded-xl flex items-center justify-center">
            <Bot className="w-6 h-6 text-white" />
          </div>
          <span className="font-bold text-lg">AI Employees</span>
        </Link>

        <nav className="space-y-2">
          <a href="#" className="flex items-center gap-3 px-4 py-2.5 bg-gray-800 rounded-lg text-white">
            <Activity className="w-5 h-5" />
            Dashboard
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800 transition">
            <Bot className="w-5 h-5" />
            My Employees
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800 transition">
            <MessageSquare className="w-5 h-5" />
            Conversations
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800 transition">
            <BarChart3 className="w-5 h-5" />
            Analytics
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800 transition">
            <Settings className="w-5 h-5" />
            Settings
          </a>
        </nav>

        <div className="absolute bottom-4 left-4 right-4">
          <a href="#" className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800 transition">
            <LogOut className="w-5 h-5" />
            Sign Out
          </a>
        </div>
      </aside>

      {/* Main Content */}
      <main className="ml-64 p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-500">Monitor and manage your AI workforce</p>
          </div>
          <Link
            href="/#employees"
            className="flex items-center gap-2 bg-brand-600 hover:bg-brand-700 text-white px-4 py-2.5 rounded-lg font-medium transition"
          >
            <Plus className="w-5 h-5" />
            Hire Employee
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <Bot className="w-5 h-5 text-green-600" />
              </div>
              <span className="text-sm text-gray-500">Active Employees</span>
            </div>
            <p className="text-3xl font-bold">2</p>
          </div>
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-blue-600" />
              </div>
              <span className="text-sm text-gray-500">Tasks Today</span>
            </div>
            <p className="text-3xl font-bold">59</p>
          </div>
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <Clock className="w-5 h-5 text-purple-600" />
              </div>
              <span className="text-sm text-gray-500">Avg Response</span>
            </div>
            <p className="text-3xl font-bold">1.8s</p>
          </div>
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                <Activity className="w-5 h-5 text-yellow-600" />
              </div>
              <span className="text-sm text-gray-500">Satisfaction</span>
            </div>
            <p className="text-3xl font-bold">97.4%</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* Employees */}
          <div className="col-span-2 bg-white rounded-xl border border-gray-200">
            <div className="p-6 border-b border-gray-100">
              <h2 className="font-semibold text-lg">Your Employees</h2>
            </div>
            <div className="divide-y divide-gray-100">
              {deployedEmployees.map((emp) => (
                <div
                  key={emp.id}
                  className="p-6 hover:bg-gray-50 cursor-pointer transition"
                  onClick={() => setSelectedEmployee(emp.id)}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-4">
                      <div className="relative">
                        <div className="w-12 h-12 bg-gradient-to-br from-brand-100 to-brand-200 rounded-xl flex items-center justify-center text-xl font-bold text-brand-700">
                          {emp.name[0]}
                        </div>
                        <span
                          className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${
                            emp.status === 'online' ? 'bg-green-500' : emp.status === 'busy' ? 'bg-yellow-500' : 'bg-gray-400'
                          }`}
                        />
                      </div>
                      <div>
                        <h3 className="font-semibold">{emp.name}</h3>
                        <p className="text-sm text-gray-500">{emp.role}</p>
                        {emp.currentTask && (
                          <p className="text-sm text-brand-600 mt-1">{emp.currentTask}</p>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-500">{emp.tasksToday} tasks today</p>
                      <p className="text-sm text-green-600">{emp.satisfaction}% satisfaction</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mt-4">
                    {emp.channels.map((channel) => (
                      <span
                        key={channel}
                        className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded capitalize"
                      >
                        {channel}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Activity Feed */}
          <div className="bg-white rounded-xl border border-gray-200">
            <div className="p-6 border-b border-gray-100">
              <h2 className="font-semibold text-lg">Recent Activity</h2>
            </div>
            <div className="p-4 space-y-4 max-h-96 overflow-y-auto">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-start gap-3">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      activity.type === 'success'
                        ? 'bg-green-100'
                        : activity.type === 'warning'
                        ? 'bg-yellow-100'
                        : 'bg-blue-100'
                    }`}
                  >
                    {activity.type === 'success' ? (
                      <CheckCircle className="w-4 h-4 text-green-600" />
                    ) : activity.type === 'warning' ? (
                      <AlertCircle className="w-4 h-4 text-yellow-600" />
                    ) : (
                      <Activity className="w-4 h-4 text-blue-600" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm">
                      <span className="font-medium">{activity.employee}</span>{' '}
                      <span className="text-gray-600">{activity.action}</span>
                    </p>
                    <p className="text-xs text-gray-400">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
