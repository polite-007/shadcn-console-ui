import {
  Activity,
  ArrowRight,
  CreditCard,
  DollarSign,
  Download,
  HeartPulse,
  TrendingUp,
  Users,
} from 'lucide-react'
import { Area, AreaChart, ResponsiveContainer } from 'recharts'
import { useT } from '@/context/language-provider'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ConfigDrawer } from '@/components/config-drawer'
import { LanguageSwitch } from '@/components/language-switch'
import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'
import { TopNav } from '@/components/layout/top-nav'
import { ProfileDropdown } from '@/components/profile-dropdown'
import { Search } from '@/components/search'
import { ThemeSwitch } from '@/components/theme-switch'
import { Analytics } from './components/analytics'
import { Overview } from './components/overview'
import { RecentSales } from './components/recent-sales'

const sparklineMetrics = [
  {
    id: 'revenue',
    titleKey: 'totalRevenue',
    value: '$45,231.89',
    captionKey: 'revenueCaption',
    icon: DollarSign,
    iconBg: 'bg-sky-500/15 text-sky-500 dark:text-sky-400',
    stroke: '#5c9eff',
    data: [12, 16, 14, 21, 19, 34, 28, 31],
  },
  {
    id: 'subscriptions',
    titleKey: 'subscriptions',
    value: '+2,350',
    captionKey: 'subsCaption',
    icon: Users,
    iconBg: 'bg-emerald-500/15 text-emerald-500 dark:text-emerald-400',
    stroke: '#4cc98f',
    data: [9, 12, 11, 14, 28, 23, 19, 24],
  },
  {
    id: 'sales',
    titleKey: 'sales',
    value: '+12,234',
    captionKey: 'salesCaption',
    icon: CreditCard,
    iconBg: 'bg-violet-500/15 text-violet-500 dark:text-violet-400',
    stroke: '#8e8cf7',
    data: [22, 15, 16, 17, 26, 30, 21, 29],
  },
] as const

export function Dashboard() {
  const t = useT()
  const topNav = [
    {
      title: t.dashboard.overview,
      href: 'dashboard/overview',
      isActive: true,
      disabled: false,
    },
    {
      title: t.dashboard.customers,
      href: 'dashboard/customers',
      isActive: false,
      disabled: true,
    },
    {
      title: t.dashboard.products,
      href: 'dashboard/products',
      isActive: false,
      disabled: true,
    },
    {
      title: t.dashboard.settingsLink,
      href: 'dashboard/settings',
      isActive: false,
      disabled: true,
    },
  ]
  return (
    <>
      {/* ===== Top Heading ===== */}
      <Header fixed>
        <TopNav links={topNav} className='me-auto' />
        <Search />
        <ThemeSwitch />
        <LanguageSwitch />
        <ConfigDrawer />
        <ProfileDropdown />
      </Header>

      {/* ===== Main ===== */}
      <Main className='space-y-5'>
        <div className='flex flex-wrap items-center justify-between gap-3'>
          <h1 className='text-xl font-bold tracking-tight sm:text-2xl'>
            {t.dashboard.title}
          </h1>
          <div className='flex items-center space-x-2'>
            <Button size='sm'>
              <Download className='size-3.5' />
              {t.dashboard.download}
            </Button>
          </div>
        </div>
        <Tabs
          orientation='vertical'
          defaultValue='overview'
          className='space-y-5'
        >
          <div className='w-full overflow-x-auto pb-1'>
            <TabsList>
              <TabsTrigger value='overview'>{t.dashboard.overview}</TabsTrigger>
              <TabsTrigger value='analytics'>
                {t.dashboard.analytics}
              </TabsTrigger>
              <TabsTrigger value='reports' disabled>
                {t.dashboard.reports}
              </TabsTrigger>
              <TabsTrigger value='notifications' disabled>
                {t.dashboard.notifications}
              </TabsTrigger>
            </TabsList>
          </div>
          <TabsContent value='overview' className='space-y-5'>
            {/* Unified Usage & Revenue Summary Panel */}
            <section className='overflow-hidden rounded-xl border border-border bg-card'>
              <div className='grid grid-cols-1 lg:grid-cols-12'>
                <div className='p-5 sm:p-6 lg:col-span-8'>
                  <div className='mb-5'>
                    <h2 className='text-base font-semibold tracking-tight'>
                      {t.dashboard.usageTitle}
                    </h2>
                    <p className='mt-0.5 text-xs text-muted-foreground'>
                      {t.dashboard.usageDesc}
                    </p>
                  </div>
                  <div className='grid gap-3.5 sm:grid-cols-3'>
                    {sparklineMetrics.map((metric) => {
                      const Icon = metric.icon
                      const chartData = metric.data.map((v, i) => ({ i, v }))
                      return (
                        <div
                          key={metric.id}
                          className='flex flex-col justify-between rounded-lg border border-border/70 bg-background/55 p-4'
                        >
                          <div>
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
                          <div className='mt-3 h-11 w-full'>
                            <ResponsiveContainer width='100%' height='100%'>
                              <AreaChart
                                data={chartData}
                                margin={{
                                  top: 4,
                                  right: 2,
                                  bottom: 2,
                                  left: 2,
                                }}
                              >
                                <defs>
                                  <linearGradient
                                    id={`spark-${metric.id}`}
                                    x1='0'
                                    y1='0'
                                    x2='0'
                                    y2='1'
                                  >
                                    <stop
                                      offset='0%'
                                      stopColor={metric.stroke}
                                      stopOpacity={0.28}
                                    />
                                    <stop
                                      offset='100%'
                                      stopColor={metric.stroke}
                                      stopOpacity={0}
                                    />
                                  </linearGradient>
                                </defs>
                                <Area
                                  type='monotone'
                                  dataKey='v'
                                  stroke={metric.stroke}
                                  strokeWidth={1.75}
                                  fill={`url(#spark-${metric.id})`}
                                  isAnimationActive={false}
                                />
                              </AreaChart>
                            </ResponsiveContainer>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>

                {/* Right Spotlight Column */}
                <div className='flex flex-col justify-between border-t border-border/70 p-5 sm:p-6 lg:col-span-4 lg:border-s lg:border-t-0'>
                  <div>
                    <div className='flex items-center justify-between'>
                      <span className='text-xs font-medium text-muted-foreground'>
                        {t.dashboard.activeNow}
                      </span>
                      <span className='inline-flex items-center gap-1.5 text-xs font-medium text-emerald-500 dark:text-emerald-400'>
                        <span className='size-1.5 rounded-full bg-emerald-500' />
                        {t.dashboard.healthy}
                      </span>
                    </div>
                    <div className='mt-2.5 font-mono text-3xl font-bold tracking-tight tabular-nums'>
                      +573
                    </div>

                    <div className='mt-4 grid grid-cols-2 gap-2.5'>
                      <div className='rounded-lg border border-border/70 bg-background/55 px-3 py-2.5'>
                        <div className='flex items-center gap-1.5 text-[11px] text-muted-foreground'>
                          <Activity className='size-3' />
                          {t.dashboard.lastHour}
                        </div>
                        <div className='mt-1 font-mono text-sm font-semibold tabular-nums'>
                          +201
                        </div>
                      </div>
                      <div className='rounded-lg border border-border/70 bg-background/55 px-3 py-2.5'>
                        <div className='flex items-center gap-1.5 text-[11px] text-muted-foreground'>
                          <TrendingUp className='size-3' />
                          {t.dashboard.successRate}
                        </div>
                        <div className='mt-1 font-mono text-sm font-semibold text-emerald-500 tabular-nums dark:text-emerald-400'>
                          99.89%
                        </div>
                      </div>
                    </div>
                  </div>

                  <Button className='mt-6 w-full justify-between px-4'>
                    <span>{t.dashboard.exportSummary}</span>
                    <ArrowRight className='size-4' />
                  </Button>
                </div>
              </div>
            </section>

            <div className='grid grid-cols-1 gap-5 lg:grid-cols-7'>
              <Card className='col-span-1 lg:col-span-4'>
                <CardContent className='pt-1'>
                  <Overview />
                </CardContent>
              </Card>
              <Card className='col-span-1 lg:col-span-3'>
                <CardHeader className='flex flex-row items-center justify-between space-y-0'>
                  <div className='flex items-center gap-2.5'>
                    <span className='flex size-7 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-500 dark:text-emerald-400'>
                      <HeartPulse className='size-4' />
                    </span>
                    <div>
                      <CardTitle className='text-base'>
                        {t.dashboard.recentSales}
                      </CardTitle>
                      <CardDescription className='mt-0.5 text-xs'>
                        {t.dashboard.recentSalesDesc}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <RecentSales />
                </CardContent>
              </Card>
            </div>
          </TabsContent>
          <TabsContent value='analytics' className='space-y-4'>
            <Analytics />
          </TabsContent>
        </Tabs>
      </Main>
    </>
  )
}
