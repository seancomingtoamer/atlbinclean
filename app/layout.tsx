import React from "react"
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: 'ATL Bin Wash - Professional Trash Bin Cleaning in Atlanta',
  description: 'Fresh, sanitized trash cans right after pickup. Veteran-owned bin cleaning and junk removal serving the Greater Atlanta Metro. Residential and commercial. Call (678) 737-4003.',
  keywords: 'trash bin cleaning Atlanta, bin wash Atlanta, trash can cleaning service, junk removal Atlanta, bin sanitizing',
  openGraph: {
    title: 'ATL Bin Wash - Fresh Cans. Happy Curb.',
    description: 'Professional trash bin cleaning and junk removal in Greater Atlanta. Veteran-owned. Starting at $59.',
    url: 'https://atlbinclean.com',
    siteName: 'ATL Bin Wash',
    type: 'website',
  },
  icons: {
    icon: '/favicon.ico',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased ${inter.className}`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
