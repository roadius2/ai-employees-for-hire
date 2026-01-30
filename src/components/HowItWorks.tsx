'use client'

import { UserPlus, Settings, Play, BarChart3 } from 'lucide-react'

const steps = [
  {
    icon: UserPlus,
    title: 'Choose Your Employee',
    description: 'Browse our roster of AI specialists. Each one is pre-trained for specific roles like customer support, research, or data entry.',
  },
  {
    icon: Settings,
    title: 'Configure & Connect',
    description: 'Set their working hours, personality, and connect them to your tools: Slack, WhatsApp, email, CRM, and more.',
  },
  {
    icon: Play,
    title: 'Deploy Instantly',
    description: 'Your AI Employee goes live immediately. They start handling tasks, responding to messages, and working autonomously.',
  },
  {
    icon: BarChart3,
    title: 'Monitor & Scale',
    description: 'Track performance in real-time. See tasks completed, customer satisfaction, and scale up by hiring more employees.',
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">How It Works</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Get your AI workforce up and running in minutes, not months.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={step.title} className="relative">
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-gray-200 -translate-x-1/2" />
              )}
              <div className="text-center">
                <div className="w-16 h-16 bg-brand-100 rounded-2xl flex items-center justify-center mx-auto mb-4 relative">
                  <step.icon className="w-8 h-8 text-brand-600" />
                  <span className="absolute -top-2 -right-2 w-6 h-6 bg-brand-600 text-white rounded-full text-sm font-bold flex items-center justify-center">
                    {index + 1}
                  </span>
                </div>
                <h3 className="font-semibold text-lg mb-2">{step.title}</h3>
                <p className="text-gray-600 text-sm">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
