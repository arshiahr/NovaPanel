export interface User {
  id: string
  name: string
  email: string
  role: 'admin' | 'user' | 'manager'
  status: 'active' | 'inactive' | 'pending'
  avatar?: string
  joinedAt: string
}

export interface KPI {
  label: string
  value: string | number
  change: number
  trend: 'up' | 'down'
  icon: string
}

export interface ChartDataPoint {
  name: string
  value: number
  [key: string]: string | number
}

export interface Activity {
  id: string
  user: string
  action: string
  timestamp: string
  type: 'success' | 'warning' | 'info'
}

export interface NavItem {
  label: string
  href: string
  icon: string
}
