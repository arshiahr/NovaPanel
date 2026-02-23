'use client'

import { Sidebar } from '@/components/layout/Sidebar'
import { Topbar } from '@/components/layout/Topbar'
import { AuthGuard } from '@/components/common/AuthGuard'
import { CommandPalette } from '@/components/common/CommandPalette'
import { motion } from 'framer-motion'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <AuthGuard>
      <div className="flex h-screen overflow-hidden">
        <Sidebar />
        <div className="flex-1 flex flex-col overflow-hidden">
          <Topbar />
          <motion.main
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="flex-1 overflow-y-auto bg-gradient-to-br from-background via-background to-muted/20"
          >
            <div className="container mx-auto p-6">
              {children}
            </div>
          </motion.main>
        </div>
      </div>
      <CommandPalette />
    </AuthGuard>
  )
}
