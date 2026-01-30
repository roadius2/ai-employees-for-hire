import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AI Employees for Hire | Your Digital Workforce',
  description: 'Hire AI Employees that do real work. Customer support, research, data entry, scheduling, and more. 24/7 availability, instant deployment.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  )
}
