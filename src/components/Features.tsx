'use client'

import {
  MessageSquare,
  Globe,
  Clock,
  Shield,
  Zap,
  Brain,
  Webhook,
  Calendar,
} from 'lucide-react'

const features = [
  {
    icon: MessageSquare,
    title: 'Multi-Channel Communication',
    description: 'Connect via Slack, WhatsApp, Telegram, Discord, Teams, email, and web chat. Your employees meet customers where they are.',
  },
  {
    icon: Globe,
    title: 'Browser & Web Control',
    description: 'AI Employees can browse the web, fill forms, extract data, and navigate complex workflows autonomously.',
  },
  {
    icon: Clock,
    title: '24/7 Availability',
    description: 'Never miss a customer inquiry or deadline. Your AI workforce operates around the clock without breaks.',
  },
  {
    icon: Shield,
    title: 'Enterprise Security',
    description: 'Sandboxed execution, encrypted communications, and granular permissions keep your data safe.',
  },
  {
    icon: Zap,
    title: 'Instant Deployment',
    description: 'Go from signup to working employee in under 5 minutes. No training required—they come pre-skilled.',
  },
  {
    icon: Brain,
    title: 'Continuous Learning',
    description: 'Employees learn from your feedback and adapt to your business processes over time.',
  },
  {
    icon: Webhook,
    title: 'Webhooks & Automation',
    description: 'Trigger actions from external events. Connect to Zapier, n8n, or your custom automation stack.',
  },
  {
    icon: Calendar,
    title: 'Scheduled Tasks',
    description: 'Set up recurring tasks, daily reports, weekly summaries, and automated workflows.',
  },
]

export function Features() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Powerful Capabilities</h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            AI Employees aren't just chatbots—they're fully capable digital workers
            that integrate deeply with your business.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-gray-800 rounded-xl p-6 hover:bg-gray-750 transition"
            >
              <div className="w-12 h-12 bg-brand-600/20 rounded-xl flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-brand-400" />
              </div>
              <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
              <p className="text-gray-400 text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
