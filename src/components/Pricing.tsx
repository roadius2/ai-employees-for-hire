'use client'

import { Check } from 'lucide-react'
import Link from 'next/link'

const plans = [
  {
    name: 'Starter',
    description: 'Perfect for small teams getting started',
    price: 49,
    period: 'month',
    features: [
      '1 AI Employee',
      '3 channel integrations',
      '1,000 tasks/month',
      'Email support',
      'Basic analytics',
    ],
    cta: 'Start Free Trial',
    popular: false,
  },
  {
    name: 'Professional',
    description: 'For growing businesses that need more',
    price: 199,
    period: 'month',
    features: [
      '5 AI Employees',
      'Unlimited channels',
      '10,000 tasks/month',
      'Priority support',
      'Advanced analytics',
      'Custom training',
      'API access',
    ],
    cta: 'Start Free Trial',
    popular: true,
  },
  {
    name: 'Enterprise',
    description: 'Custom solutions for large organizations',
    price: null,
    period: null,
    features: [
      'Unlimited AI Employees',
      'Unlimited channels',
      'Unlimited tasks',
      'Dedicated support',
      'Custom integrations',
      'On-premise option',
      'SLA guarantee',
      'SSO & SAML',
    ],
    cta: 'Contact Sales',
    popular: false,
  },
]

export function Pricing() {
  return (
    <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Simple, Transparent Pricing</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Pay for what you use. No hidden fees, no long-term contracts.
            Scale up or down anytime.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl p-8 ${
                plan.popular
                  ? 'bg-brand-600 text-white ring-4 ring-brand-600 ring-offset-4'
                  : 'bg-white border border-gray-200'
              }`}
            >
              {plan.popular && (
                <span className="inline-block bg-white text-brand-600 text-xs font-bold px-3 py-1 rounded-full mb-4">
                  MOST POPULAR
                </span>
              )}
              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <p className={`text-sm mb-6 ${plan.popular ? 'text-brand-100' : 'text-gray-500'}`}>
                {plan.description}
              </p>

              <div className="mb-6">
                {plan.price !== null ? (
                  <>
                    <span className="text-5xl font-bold">${plan.price}</span>
                    <span className={plan.popular ? 'text-brand-100' : 'text-gray-500'}>
                      /{plan.period}
                    </span>
                  </>
                ) : (
                  <span className="text-3xl font-bold">Custom</span>
                )}
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <Check className={`w-5 h-5 ${plan.popular ? 'text-brand-200' : 'text-green-500'}`} />
                    <span className={`text-sm ${plan.popular ? 'text-white' : 'text-gray-600'}`}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <Link
                href={plan.price !== null ? '/signup' : '/contact'}
                className={`block w-full py-3 rounded-xl font-semibold text-center transition ${
                  plan.popular
                    ? 'bg-white text-brand-600 hover:bg-gray-100'
                    : 'bg-brand-600 text-white hover:bg-brand-700'
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
