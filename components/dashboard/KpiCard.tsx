'use client'

import { motion } from 'framer-motion'
import { ArrowUp, ArrowDown, DollarSign, Users, TrendingUp, Activity } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { KPI } from '@/lib/types'
import { useEffect, useState } from 'react'

const iconMap = {
  DollarSign,
  Users,
  TrendingUp,
  Activity,
}

export function KpiCard({ kpi, index }: { kpi: KPI; index: number }) {
  const Icon = iconMap[kpi.icon as keyof typeof iconMap]
  const [count, setCount] = useState(0)

  useEffect(() => {
    const numericValue = typeof kpi.value === 'string' 
      ? parseFloat(kpi.value.replace(/[^0-9.]/g, ''))
      : kpi.value

    if (isNaN(numericValue)) return

    const duration = 1000
    const steps = 60
    const increment = numericValue / steps
    let current = 0

    const timer = setInterval(() => {
      current += increment
      if (current >= numericValue) {
        setCount(numericValue)
        clearInterval(timer)
      } else {
        setCount(current)
      }
    }, duration / steps)

    return () => clearInterval(timer)
  }, [kpi.value])

  const formatValue = (val: number) => {
    if (typeof kpi.value === 'string') {
      if (kpi.value.includes('$')) return `$${val.toFixed(0).toLocaleString()}`
      if (kpi.value.includes('%')) return `${val.toFixed(2)}%`
      return val.toFixed(0).toLocaleString()
    }
    return val.toFixed(0)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <Card className="glass-card hover:shadow-xl transition-shadow duration-300">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className="text-sm font-medium text-muted-foreground">{kpi.label}</p>
              <h3 className="text-3xl font-bold mt-2">{formatValue(count)}</h3>
              <div className="flex items-center gap-1 mt-2">
                {kpi.trend === 'up' ? (
                  <ArrowUp className="h-4 w-4 text-green-500" />
                ) : (
                  <ArrowDown className="h-4 w-4 text-red-500" />
                )}
                <span className={`text-sm font-medium ${kpi.trend === 'up' ? 'text-green-500' : 'text-red-500'}`}>
                  {Math.abs(kpi.change)}%
                </span>
                <span className="text-sm text-muted-foreground">vs last month</span>
              </div>
            </div>
            <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <Icon className="h-6 w-6 text-primary" />
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
