'use client'

import { ArrowRight, Check, Zap } from 'lucide-react'
import Link from 'next/link'

export function Hero() {
  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-brand-50 text-brand-700 px-4 py-2 rounded-full text-sm font-medium mb-8">
            <Zap className="w-4 h-4" />
            AI-powered workforce ready to work today
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6">
            Hire{' '}
            <span className="text-gradient">AI Employees</span>
            <br />
            That Do Real Work
          </h1>

          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            Deploy skilled AI workers for customer support, research, data entry, scheduling,
            and more. They work 24/7, never take breaks, and cost a fraction of traditional hires.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Link
              href="/signup"
              className="w-full sm:w-auto bg-brand-600 hover:bg-brand-700 text-white px-8 py-4 rounded-xl font-semibold text-lg transition flex items-center justify-center gap-2 group"
            >
              Start Hiring
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition" />
            </Link>
            <Link
              href="#demo"
              className="w-full sm:w-auto bg-gray-100 hover:bg-gray-200 text-gray-900 px-8 py-4 rounded-xl font-semibold text-lg transition"
            >
              Watch Demo
            </Link>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-green-500" />
              No contracts required
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-green-500" />
              Deploy in minutes
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-green-500" />
              Cancel anytime
            </div>
          </div>
        </div>

        <div className="mt-20 relative">
          <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent z-10 pointer-events-none" />
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-8 shadow-2xl">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
            </div>
            <div className="font-mono text-sm text-gray-300 space-y-2">
              <p><span className="text-green-400">$</span> ai-employee deploy --role customer-support</p>
              <p className="text-gray-500">Deploying Alex (Customer Support Agent)...</p>
              <p className="text-gray-500">Connecting to Slack, WhatsApp, Email...</p>
              <p className="text-brand-400">✓ AI Employee "Alex" is now online and ready to work</p>
              <p className="text-gray-500">Handled 47 customer inquiries in the last hour</p>
              <p className="text-gray-500">Customer satisfaction: 98.5%</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
