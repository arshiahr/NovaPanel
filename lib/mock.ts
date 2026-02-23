import { User, KPI, ChartDataPoint, Activity } from './types'

// mock data for demo
// TODO: replace with real API calls

export const kpis: KPI[] = [
  {
    label: 'Monthly Revenue',
    value: '$45,231',
    change: 12.5,
    trend: 'up',
    icon: 'DollarSign'
  },
  {
    label: 'Active Members',
    value: '2,345',
    change: 8.2,
    trend: 'up',
    icon: 'Users'
  },
  {
    label: 'Success Rate',
    value: '3.24%',
    change: -2.1,
    trend: 'down',
    icon: 'TrendingUp'
  },
  {
    label: 'Response Time',
    value: '1.8s',
    change: -0.5,
    trend: 'up',
    icon: 'Activity'
  }
]

export const trendData: ChartDataPoint[] = [
  { name: 'Jan 1', revenue: 4000, users: 2400 },
  { name: 'Jan 5', revenue: 3000, users: 1398 },
  { name: 'Jan 10', revenue: 2000, users: 9800 },
  { name: 'Jan 15', revenue: 2780, users: 3908 },
  { name: 'Jan 20', revenue: 1890, users: 4800 },
  { name: 'Jan 25', revenue: 2390, users: 3800 },
  { name: 'Jan 30', revenue: 3490, users: 4300 }
]

// sample category data
export const categoryData: ChartDataPoint[] = [
  { name: 'Product A', value: 4000 },
  { name: 'Product B', value: 3000 },
  { name: 'Product C', value: 2000 },
  { name: 'Product D', value: 2780 },
  { name: 'Product E', value: 1890 }
]

export const activities: Activity[] = [
  {
    id: '1',
    user: 'Emma Wilson',
    action: 'Initiated new workspace',
    timestamp: '2 min ago',
    type: 'success'
  },
  {
    id: '2',
    user: 'James Chen',
    action: 'Modified access controls',
    timestamp: '15 min ago',
    type: 'info'
  },
  {
    id: '3',
    user: 'Sofia Rodriguez',
    action: 'Archived 3 entries',
    timestamp: '1 hour ago',
    type: 'warning'
  },
  {
    id: '4',
    user: 'Marcus Johnson',
    action: 'Generated monthly summary',
    timestamp: '2 hours ago',
    type: 'success'
  },
  {
    id: '5',
    user: 'Olivia Taylor',
    action: 'Updated workspace config',
    timestamp: '3 hours ago',
    type: 'info'
  }
]

export const users: User[] = [
  {
    id: '1',
    name: 'Alexandra Kim',
    email: 'alex.kim@example.com',
    role: 'admin',
    status: 'active',
    joinedAt: '2024-01-15'
  },
  {
    id: '2',
    name: 'Benjamin Foster',
    email: 'ben.foster@example.com',
    role: 'user',
    status: 'active',
    joinedAt: '2024-02-20'
  },
  {
    id: '3',
    name: 'Catherine Liu',
    email: 'cat.liu@example.com',
    role: 'manager',
    status: 'inactive',
    joinedAt: '2024-01-10'
  },
  {
    id: '4',
    name: 'Daniel Martinez',
    email: 'dan.martinez@example.com',
    role: 'user',
    status: 'active',
    joinedAt: '2024-03-05'
  },
  {
    id: '5',
    name: 'Elena Popov',
    email: 'elena.popov@example.com',
    role: 'manager',
    status: 'pending',
    joinedAt: '2024-03-15'
  },
  {
    id: '6',
    name: 'Felix Anderson',
    email: 'felix.a@example.com',
    role: 'user',
    status: 'active',
    joinedAt: '2024-02-28'
  },
  {
    id: '7',
    name: 'Grace Thompson',
    email: 'grace.t@example.com',
    role: 'admin',
    status: 'active',
    joinedAt: '2024-01-05'
  },
  {
    id: '8',
    name: 'Hassan Ibrahim',
    email: 'hassan.i@example.com',
    role: 'user',
    status: 'inactive',
    joinedAt: '2024-02-14'
  }
]
