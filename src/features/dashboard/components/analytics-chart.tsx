import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

const data = [
  { name: 'Mon', clicks: 640, uniques: 420 },
  { name: 'Tue', clicks: 790, uniques: 510 },
  { name: 'Wed', clicks: 710, uniques: 485 },
  { name: 'Thu', clicks: 920, uniques: 615 },
  { name: 'Fri', clicks: 860, uniques: 580 },
  { name: 'Sat', clicks: 540, uniques: 370 },
  { name: 'Sun', clicks: 680, uniques: 445 },
]

export function AnalyticsChart() {
  return (
    <ResponsiveContainer width='100%' height={290}>
      <AreaChart
        data={data}
        margin={{ top: 8, right: 8, bottom: 0, left: -12 }}
      >
        <defs>
          <linearGradient id='analytics-clicks' x1='0' y1='0' x2='0' y2='1'>
            <stop offset='0%' stopColor='var(--chart-1)' stopOpacity={0.3} />
            <stop offset='100%' stopColor='var(--chart-1)' stopOpacity={0} />
          </linearGradient>
          <linearGradient id='analytics-uniques' x1='0' y1='0' x2='0' y2='1'>
            <stop offset='0%' stopColor='var(--chart-2)' stopOpacity={0.25} />
            <stop offset='100%' stopColor='var(--chart-2)' stopOpacity={0} />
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
          stroke='var(--muted-foreground)'
          fontSize={12}
          tickLine={false}
          axisLine={false}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: 'var(--popover)',
            borderColor: 'var(--border)',
            borderRadius: '0.75rem',
            fontSize: '12px',
          }}
        />
        <Area
          type='monotone'
          dataKey='clicks'
          stroke='var(--chart-1)'
          strokeWidth={2}
          fill='url(#analytics-clicks)'
        />
        <Area
          type='monotone'
          dataKey='uniques'
          stroke='var(--chart-2)'
          strokeWidth={2}
          fill='url(#analytics-uniques)'
        />
      </AreaChart>
    </ResponsiveContainer>
  )
}
