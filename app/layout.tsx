import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Stripe Nuke Early Warning — Get Alerts Before Your Account Gets Suspended',
  description: 'Monitor your payment processor account health, transaction patterns, and risk signals to predict potential suspensions before they happen.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="ec96fd8e-8bd9-4127-951f-b9314f9077dd"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
