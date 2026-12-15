import { useState } from 'react'
import { AreaChart as AreaChartIcon, BarChart3, Wallet } from 'lucide-react'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { cn } from '@/lib/utils'
import { useT } from '@/context/language-provider'

const data = [
  { name: 'Jan', total: 2480 },
  { name: 'Feb', total: 3120 },
  { name: 'Mar', total: 2890 },
  { name: 'Apr', total: 4210 },
  { name: 'May', total: 3650 },
  { name: 'Jun', total: 4890 },
  { name: 'Jul', total: 4120 },
  { name: 'Aug', total: 5340 },
  { name: 'Sep', total: 3980 },
  { name: 'Oct', total: 4610 },
  { name: 'Nov', total: 3290 },
  { name: 'Dec', total: 2650 },
]

const totalRevenue = data.reduce((sum, item) => sum + item.total, 0)

export function Overview() {
  const [chartMode, setChartMode] = useState<'bar' | 'area'>('bar')
  const t = useT()

  return (
    <div className='space-y-4'>
      <div className='flex flex-wrap items-center justify-between gap-3'>
        <div className='flex items-center gap-2.5'>
          <span className='flex size-7 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-500 dark:text-emerald-400'>
            <Wallet className='size-4' />
          </span>
          <div className='flex items-baseline gap-2.5'>
            <h3 className='text-base font-semibold tracking-tight'>
              {t.dashboard.overview}
            </h3>
            <span className='font-mono text-xs text-muted-foreground tabular-nums'>
              {t.dashboard.overviewTotal}: ${totalRevenue.toLocaleString()}
            </span>
          </div>
        </div>

        <div
          role='group'
          aria-label={t.dashboard.chartView}
          className='inline-flex items-center rounded-control border border-border/70 bg-muted/70 p-0.5'
        >
          <button
            type='button'
            onClick={() => setChartMode('bar')}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-control px-2.5 py-1 text-xs font-medium transition-all',
              chartMode === 'bar'
                ? 'bg-card text-foreground shadow-xs dark:bg-secondary'
                : 'text-muted-foreground hover:text-foreground'
            )}
          >
            <BarChart3 className='size-3.5' />
            {t.dashboard.bar}
          </button>
          <button
            type='button'
            onClick={() => setChartMode('area')}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-control px-2.5 py-1 text-xs font-medium transition-all',
              chartMode === 'area'
                ? 'bg-card text-foreground shadow-xs dark:bg-secondary'
                : 'text-muted-foreground hover:text-foreground'
            )}
          >
            <AreaChartIcon className='size-3.5' />
            {t.dashboard.area}
          </button>
        </div>
      </div>

      <ResponsiveContainer width='100%' height={310}>
        {chartMode === 'bar' ? (
          <BarChart
            data={data}
            margin={{ top: 8, right: 8, bottom: 0, left: -12 }}
          >
            <CartesianGrid
              vertical={false}
              stroke='var(--border)'
              strokeDasharray='0'
            />
            <XAxis
              dataKey='name'
              stroke='var(--muted-foreground)'
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              direction='ltr'
              stroke='var(--muted-foreground)'
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `$${value}`}
            />
            <Tooltip
              cursor={{ fill: 'var(--muted)', opacity: 0.4 }}
              contentStyle={{
                backgroundColor: 'var(--popover)',
                borderColor: 'var(--border)',
                borderRadius: '0.75rem',
                fontSize: '12px',
              }}
              formatter={(value) => [
                `$${Number(value).toLocaleString()}`,
                t.dashboard.revenue,
              ]}
            />
            <Bar
              dataKey='total'
              fill='var(--chart-2)'
              radius={[6, 6, 0, 0]}
              maxBarSize={36}
            />
          </BarChart>
        ) : (
          <AreaChart
            data={data}
            margin={{ top: 8, right: 8, bottom: 0, left: -12 }}
          >
            <defs>
              <linearGradient
                id='overview-area-fill'
                x1='0'
                y1='0'
                x2='0'
                y2='1'
              >
                <stop
                  offset='0%'
                  stopColor='var(--chart-2)'
                  stopOpacity={0.35}
                />
                <stop
                  offset='100%'
                  stopColor='var(--chart-2)'
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} stroke='var(--border)' />
            <XAxis
              dataKey='name'
              stroke='var(--muted-foreground)'
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              direction='ltr'
              stroke='var(--muted-foreground)'
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `$${value}`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'var(--popover)',
                borderColor: 'var(--border)',
                borderRadius: '0.75rem',
                fontSize: '12px',
              }}
              formatter={(value) => [
                `$${Number(value).toLocaleString()}`,
                t.dashboard.revenue,
              ]}
            />
            <Area
              type='monotone'
              dataKey='total'
              stroke='var(--chart-2)'
              strokeWidth={2}
              fill='url(#overview-area-fill)'
            />
          </AreaChart>
        )}
      </ResponsiveContainer>
    </div>
  )
}
