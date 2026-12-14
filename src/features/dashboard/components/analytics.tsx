import { Activity, Gauge, MousePointerClick, Timer, Users } from 'lucide-react'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { AnalyticsChart } from './analytics-chart'

const analyticsMetrics = [
  {
    title: 'Total Clicks',
    value: '1,248',
    caption: '+12.4% vs last week',
    icon: MousePointerClick,
    iconBg: 'bg-sky-500/15 text-sky-500 dark:text-sky-400',
  },
  {
    title: 'Unique Visitors',
    value: '832',
    caption: '+5.8% vs last week',
    icon: Users,
    iconBg: 'bg-emerald-500/15 text-emerald-500 dark:text-emerald-400',
  },
  {
    title: 'Bounce Rate',
    value: '42%',
    caption: '-3.2% vs last week',
    icon: Gauge,
    iconBg: 'bg-violet-500/15 text-violet-500 dark:text-violet-400',
  },
  {
    title: 'Avg. Session',
    value: '3m 24s',
    caption: '+18s vs last week',
    icon: Timer,
    iconBg: 'bg-amber-500/15 text-amber-500 dark:text-amber-400',
  },
]

export function Analytics() {
  return (
    <div className='space-y-5'>
      {/* Divided Metric Strip Card inspired by New API Analytics */}
      <section className='overflow-hidden rounded-xl border border-border bg-card'>
        <div className='grid grid-cols-1 divide-y divide-border/70 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x'>
          {analyticsMetrics.map((metric) => {
            const Icon = metric.icon
            return (
              <div key={metric.title} className='p-5'>
                <div className='flex items-center gap-2'>
                  <span
                    className={`flex size-6 items-center justify-center rounded-full ${metric.iconBg}`}
                  >
                    <Icon className='size-3.5' />
                  </span>
                  <span className='text-xs font-medium text-muted-foreground'>
                    {metric.title}
                  </span>
                </div>
                <div className='mt-3 font-mono text-2xl font-bold tracking-tight tabular-nums'>
                  {metric.value}
                </div>
                <p className='mt-1 text-xs text-muted-foreground'>
                  {metric.caption}
                </p>
              </div>
            )
          })}
        </div>
      </section>

      <Card>
        <CardHeader className='flex flex-row items-center gap-2.5 space-y-0'>
          <span className='flex size-7 items-center justify-center rounded-full bg-sky-500/15 text-sky-500 dark:text-sky-400'>
            <Activity className='size-4' />
          </span>
          <div>
            <CardTitle className='text-base'>Traffic Overview</CardTitle>
            <CardDescription className='mt-0.5 text-xs'>
              Weekly clicks and unique visitors
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent className='px-6'>
          <AnalyticsChart />
        </CardContent>
      </Card>
      <div className='grid grid-cols-1 gap-5 lg:grid-cols-7'>
        <Card className='col-span-1 lg:col-span-4'>
          <CardHeader>
            <CardTitle className='text-base'>Referrers</CardTitle>
            <CardDescription className='text-xs'>
              Top sources driving traffic
            </CardDescription>
          </CardHeader>
          <CardContent>
            <SimpleBarList
              items={[
                { name: 'Direct', value: 512 },
                { name: 'Product Hunt', value: 238 },
                { name: 'Twitter', value: 174 },
                { name: 'Blog', value: 104 },
              ]}
              barClass='bg-[var(--chart-1)]'
              valueFormatter={(n) => `${n}`}
            />
          </CardContent>
        </Card>
        <Card className='col-span-1 lg:col-span-3'>
          <CardHeader>
            <CardTitle className='text-base'>Devices</CardTitle>
            <CardDescription className='text-xs'>
              How users access your app
            </CardDescription>
          </CardHeader>
          <CardContent>
            <SimpleBarList
              items={[
                { name: 'Desktop', value: 74 },
                { name: 'Mobile', value: 22 },
                { name: 'Tablet', value: 4 },
              ]}
              barClass='bg-[var(--chart-2)]'
              valueFormatter={(n) => `${n}%`}
            />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function SimpleBarList({
  items,
  valueFormatter,
  barClass,
}: {
  items: { name: string; value: number }[]
  valueFormatter: (n: number) => string
  barClass: string
}) {
  const max = Math.max(...items.map((i) => i.value), 1)
  return (
    <ul className='space-y-3'>
      {items.map((i) => {
        const width = `${Math.round((i.value / max) * 100)}%`
        return (
          <li key={i.name} className='flex items-center justify-between gap-3'>
            <div className='min-w-0 flex-1'>
              <div className='mb-1 truncate text-xs text-muted-foreground'>
                {i.name}
              </div>
              <div className='h-2 w-full rounded-full bg-muted'>
                <div
                  className={`h-2 rounded-full ${barClass}`}
                  style={{ width }}
                />
              </div>
            </div>
            <div className='ps-2 font-mono text-xs font-medium tabular-nums'>
              {valueFormatter(i.value)}
            </div>
          </li>
        )
      })}
    </ul>
  )
}
