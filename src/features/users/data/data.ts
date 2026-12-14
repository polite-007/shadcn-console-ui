import { Shield, UserCheck, Users, CreditCard } from 'lucide-react'
import { type UserStatus } from './schema'

export const callTypes = new Map<UserStatus, string>([
  [
    'active',
    'bg-emerald-500/12 text-emerald-700 dark:text-emerald-400 border-emerald-500/25',
  ],
  ['inactive', 'bg-muted/70 text-muted-foreground border-border'],
  ['invited', 'bg-sky-500/12 text-sky-700 dark:text-sky-400 border-sky-500/25'],
  ['suspended', 'bg-destructive/12 text-destructive border-destructive/25'],
])

export const roles = [
  {
    label: 'Superadmin',
    value: 'superadmin',
    icon: Shield,
  },
  {
    label: 'Admin',
    value: 'admin',
    icon: UserCheck,
  },
  {
    label: 'Manager',
    value: 'manager',
    icon: Users,
  },
  {
    label: 'Cashier',
    value: 'cashier',
    icon: CreditCard,
  },
] as const
