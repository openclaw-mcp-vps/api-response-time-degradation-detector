import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'API Response Time Degradation Detector — Catch Slowdowns Early',
  description: 'Monitor API endpoints and detect gradual performance degradation before customers complain. Statistical trend analysis and anomaly detection for $14/mo.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="5cc8b77b-f44d-45db-a22c-a77ecda05bb7"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
