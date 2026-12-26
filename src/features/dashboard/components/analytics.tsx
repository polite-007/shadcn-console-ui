import { Activity, Gauge, MousePointerClick, Timer, Users } from 'lucide-react'
import { useT } from '@/context/language-provider'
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
    titleKey: 'totalClicks',
    value: '1,248',
    captionKey: 'clicksCaption',
    icon: MousePointerClick,
    iconBg: 'bg-sky-500/15 text-sky-500 dark:text-sky-400',
  },
  {
    titleKey: 'uniqueVisitors',
    value: '832',
    captionKey: 'visitorsCaption',
    icon: Users,
    iconBg: 'bg-emerald-500/15 text-emerald-500 dark:text-emerald-400',
  },
  {
    titleKey: 'bounceRate',
    value: '42%',
    captionKey: 'bounceCaption',
    icon: Gauge,
    iconBg: 'bg-violet-500/15 text-violet-500 dark:text-violet-400',
  },
  {
    titleKey: 'avgSession',
    value: '3m 24s',
    captionKey: 'sessionCaption',
    icon: Timer,
    iconBg: 'bg-amber-500/15 text-amber-500 dark:text-amber-400',
  },
] as const

export function Analytics() {
  const t = useT()
  return (
    <div className='space-y-5'>
      {/* Divided Metric Strip Card inspired by New API Analytics */}
      <section className='overflow-hidden rounded-2xl border border-border bg-card shadow-xs dark:shadow-none'>
        <div className='grid grid-cols-1 divide-y divide-border/70 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x'>
          {analyticsMetrics.map((metric) => {
            const Icon = metric.icon
            return (
              <div key={metric.titleKey} className='p-5'>
                <div className='flex items-center gap-2'>
                  <span
                    className={`flex size-6 items-center justify-center rounded-full ${metric.iconBg}`}
                  >
                    <Icon className='size-3.5' />
                  </span>
                  <span className='text-xs font-medium text-muted-foreground'>
                    {t.dashboard[metric.titleKey]}
                  </span>
                </div>
                <div className='mt-3 font-mono text-2xl font-bold tracking-tight tabular-nums'>
                  {metric.value}
                </div>
                <p className='mt-1 text-xs text-muted-foreground'>
                  {t.dashboard[metric.captionKey]}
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
            <CardTitle className='text-base'>
              {t.dashboard.trafficTitle}
            </CardTitle>
            <CardDescription className='mt-0.5 text-xs'>
              {t.dashboard.trafficDesc}
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent className='px-6'>
          <div className='mb-4 flex items-center justify-end gap-4'>
            <span className='inline-flex items-center gap-1.5 text-xs text-muted-foreground'>
              <span className='size-2 rounded-full bg-[var(--chart-1)]' />
              {t.dashboard.clicks}
            </span>
            <span className='inline-flex items-center gap-1.5 text-xs text-muted-foreground'>
              <span className='size-2 rounded-full bg-[var(--chart-2)]' />
              {t.dashboard.visitors}
            </span>
          </div>
          <AnalyticsChart />
        </CardContent>
      </Card>
      <div className='grid grid-cols-1 gap-5 lg:grid-cols-7'>
        <Card className='col-span-1 lg:col-span-4'>
          <CardHeader>
            <CardTitle className='text-base'>{t.dashboard.referrers}</CardTitle>
            <CardDescription className='text-xs'>
              {t.dashboard.referrersDesc}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <SimpleBarList
              items={[
                { name: t.dashboard.direct, value: 512 },
                { name: t.dashboard.productHunt, value: 238 },
                { name: t.dashboard.twitter, value: 174 },
                { name: t.dashboard.blog, value: 104 },
              ]}
              barClass='bg-[var(--chart-1)]'
              valueFormatter={(n) => `${n}`}
            />
          </CardContent>
        </Card>
        <Card className='col-span-1 lg:col-span-3'>
          <CardHeader>
            <CardTitle className='text-base'>{t.dashboard.devices}</CardTitle>
            <CardDescription className='text-xs'>
              {t.dashboard.devicesDesc}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <SimpleBarList
              items={[
                { name: t.dashboard.desktop, value: 74 },
                { name: t.dashboard.mobile, value: 22 },
                { name: t.dashboard.tablet, value: 4 },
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
