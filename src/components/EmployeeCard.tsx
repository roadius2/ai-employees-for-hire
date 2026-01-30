'use client'

import { AIEmployee } from '@/types/employee'
import { EMPLOYEE_ROLES, calculateMonthlyCost } from '@/lib/employees'
import { Star, MessageSquare, CheckCircle } from 'lucide-react'
import Link from 'next/link'

interface EmployeeCardProps {
  employee: AIEmployee
}

export function EmployeeCard({ employee }: EmployeeCardProps) {
  const roleInfo = EMPLOYEE_ROLES[employee.role]
  const monthlyCost = calculateMonthlyCost(employee.hourlyRate)

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-6 card-hover">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-gradient-to-br from-brand-100 to-brand-200 rounded-xl flex items-center justify-center text-2xl font-bold text-brand-700">
            {employee.name[0]}
          </div>
          <div>
            <h3 className="font-semibold text-lg">{employee.name}</h3>
            <p className="text-sm text-gray-500">{roleInfo.title}</p>
          </div>
        </div>
        <div className="flex items-center gap-1 bg-yellow-50 text-yellow-700 px-2 py-1 rounded-lg text-sm">
          <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
          {employee.rating}
        </div>
      </div>

      <p className="text-gray-600 text-sm mb-4 line-clamp-2">
        {employee.description}
      </p>

      <div className="flex flex-wrap gap-2 mb-4">
        {employee.capabilities.slice(0, 3).map((capability) => (
          <span
            key={capability}
            className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-md"
          >
            {capability}
          </span>
        ))}
        {employee.capabilities.length > 3 && (
          <span className="text-xs text-gray-400">
            +{employee.capabilities.length - 3} more
          </span>
        )}
      </div>

      <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
        <div className="flex items-center gap-1">
          <CheckCircle className="w-4 h-4 text-green-500" />
          {employee.tasksCompleted.toLocaleString()} tasks
        </div>
        <div className="flex items-center gap-1">
          <MessageSquare className="w-4 h-4" />
          {employee.channels.length} channels
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
        <div>
          <span className="text-2xl font-bold">${employee.hourlyRate}</span>
          <span className="text-gray-500 text-sm">/hour</span>
          <p className="text-xs text-gray-400">~${monthlyCost}/mo full-time</p>
        </div>
        <Link
          href={`/hire/${employee.id}`}
          className="bg-brand-600 hover:bg-brand-700 text-white px-4 py-2 rounded-lg font-medium transition text-sm"
        >
          Hire {employee.name}
        </Link>
      </div>
    </div>
  )
}
