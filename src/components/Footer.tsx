'use client'

import Link from 'next/link'
import { Bot, Twitter, Linkedin, Github } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-brand-500 to-blue-600 rounded-xl flex items-center justify-center">
                <Bot className="w-6 h-6 text-white" />
              </div>
              <span className="font-bold text-xl text-white">AI Employees</span>
            </Link>
            <p className="text-sm mb-4">
              The future of work is here. Hire AI employees that do real work for your business.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-white transition">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-white transition">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-white transition">
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Product</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="#employees" className="hover:text-white transition">Browse Employees</Link></li>
              <li><Link href="#how-it-works" className="hover:text-white transition">How It Works</Link></li>
              <li><Link href="#pricing" className="hover:text-white transition">Pricing</Link></li>
              <li><Link href="/integrations" className="hover:text-white transition">Integrations</Link></li>
              <li><Link href="/api" className="hover:text-white transition">API</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Use Cases</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/use-cases/customer-support" className="hover:text-white transition">Customer Support</Link></li>
              <li><Link href="/use-cases/research" className="hover:text-white transition">Research & Analysis</Link></li>
              <li><Link href="/use-cases/data-entry" className="hover:text-white transition">Data Entry</Link></li>
              <li><Link href="/use-cases/scheduling" className="hover:text-white transition">Scheduling</Link></li>
              <li><Link href="/use-cases/sales" className="hover:text-white transition">Sales Assistance</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="hover:text-white transition">About Us</Link></li>
              <li><Link href="/blog" className="hover:text-white transition">Blog</Link></li>
              <li><Link href="/careers" className="hover:text-white transition">Careers</Link></li>
              <li><Link href="/contact" className="hover:text-white transition">Contact</Link></li>
              <li><Link href="/privacy" className="hover:text-white transition">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm">
            © {new Date().getFullYear()} AI Employees for Hire. All rights reserved.
          </p>
          <p className="text-sm">
            Built with ❤️ for the future of work
          </p>
        </div>
      </div>
    </footer>
  )
}
