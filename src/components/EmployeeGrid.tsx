'use client'

import { FEATURED_EMPLOYEES, EMPLOYEE_ROLES } from '@/lib/employees'
import { EmployeeCard } from './EmployeeCard'
import { EmployeeRole } from '@/types/employee'
import { useState } from 'react'

export function EmployeeGrid() {
  const [selectedRole, setSelectedRole] = useState<EmployeeRole | 'all'>('all')

  const filteredEmployees = selectedRole === 'all'
    ? FEATURED_EMPLOYEES
    : FEATURED_EMPLOYEES.filter(emp => emp.role === selectedRole)

  const roles = Object.entries(EMPLOYEE_ROLES) as [EmployeeRole, { title: string }][]

  return (
    <section id="employees" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Meet Your AI Employees</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Pre-trained specialists ready to join your team today. Each employee excels
            at their role and integrates with your existing tools.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-10">
          <button
            onClick={() => setSelectedRole('all')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
              selectedRole === 'all'
                ? 'bg-brand-600 text-white'
                : 'bg-white text-gray-600 hover:bg-gray-100'
            }`}
          >
            All Roles
          </button>
          {roles.map(([role, info]) => (
            <button
              key={role}
              onClick={() => setSelectedRole(role)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                selectedRole === role
                  ? 'bg-brand-600 text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              {info.title}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEmployees.map((employee) => (
            <EmployeeCard key={employee.id} employee={employee} />
          ))}
        </div>
      </div>
    </section>
  )
}
