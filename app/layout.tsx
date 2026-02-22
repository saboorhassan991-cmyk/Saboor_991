import React from 'react'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import dynamic from 'next/dynamic'

const Background3D = dynamic(() => import('@/components/Background3D'), {
  ssr: false,
})

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Saboor Ul Hassan - Full Stack Developer',
  description: 'Portfolio of Saboor Ul Hassan - Full Stack Developer & Software Engineer specializing in ERP systems, mobile applications, and digital platform optimization',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Background3D />
        <Navbar />
        {children}
      </body>
    </html>
  )
}
