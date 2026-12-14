import { type ChangeEvent, useState } from 'react'
import { getRouteApi } from '@tanstack/react-router'
import {
  ArrowDownAZ,
  ArrowUpAZ,
  LayoutGrid,
  List,
  SlidersHorizontal,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { ConfigDrawer } from '@/components/config-drawer'
import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'
import { ProfileDropdown } from '@/components/profile-dropdown'
import { Search } from '@/components/search'
import { ThemeSwitch } from '@/components/theme-switch'
import { apps } from './data/apps'

const route = getRouteApi('/_authenticated/apps/')

type AppType = 'all' | 'connected' | 'notConnected'

const appText = new Map<AppType, string>([
  ['all', 'All Apps'],
  ['connected', 'Connected'],
  ['notConnected', 'Not Connected'],
])

export function Apps() {
  const {
    filter = '',
    type = 'all',
    sort: initSort = 'asc',
  } = route.useSearch()
  const navigate = route.useNavigate()

  const [sort, setSort] = useState(initSort)
  const [appType, setAppType] = useState(type)
  const [searchTerm, setSearchTerm] = useState(filter)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')

  const filteredApps = apps
    .sort((a, b) =>
      sort === 'asc'
        ? a.name.localeCompare(b.name)
        : b.name.localeCompare(a.name)
    )
    .filter((app) =>
      appType === 'connected'
        ? app.connected
        : appType === 'notConnected'
          ? !app.connected
          : true
    )
    .filter((app) => app.name.toLowerCase().includes(searchTerm.toLowerCase()))

  const handleSearch = (e: ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value)
    navigate({
      search: (prev) => ({
        ...prev,
        filter: e.target.value || undefined,
      }),
    })
  }

  const handleTypeChange = (value: AppType) => {
    setAppType(value)
    navigate({
      search: (prev) => ({
        ...prev,
        type: value === 'all' ? undefined : value,
      }),
    })
  }

  const handleSortChange = (sort: 'asc' | 'desc') => {
    setSort(sort)
    navigate({ search: (prev) => ({ ...prev, sort }) })
  }

  return (
    <>
      {/* ===== Top Heading ===== */}
      <Header fixed>
        <Search className='me-auto' />
        <ThemeSwitch />
        <ConfigDrawer />
        <ProfileDropdown />
      </Header>

      {/* ===== Content ===== */}
      <Main fixed>
        <div>
          <h1 className='text-xl font-bold tracking-tight sm:text-2xl'>
            App Integrations
          </h1>
          <p className='text-sm text-muted-foreground'>
            Here&apos;s a list of your apps for the integration!
          </p>
        </div>
        <div className='my-4 flex flex-wrap items-center justify-between gap-2.5 rounded-xl border border-border bg-card/85 p-3'>
          <div className='flex flex-1 flex-wrap items-center gap-2'>
            <Input
              placeholder='Filter apps...'
              className='h-8 w-44 lg:w-64'
              value={searchTerm}
              onChange={handleSearch}
            />
            <Select value={appType} onValueChange={handleTypeChange}>
              <SelectTrigger size='sm' className='w-36'>
                <SelectValue>{appText.get(appType)}</SelectValue>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='all'>All Apps</SelectItem>
                <SelectItem value='connected'>Connected</SelectItem>
                <SelectItem value='notConnected'>Not Connected</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className='flex items-center gap-2'>
            <Select value={sort} onValueChange={handleSortChange}>
              <SelectTrigger size='sm' className='w-16'>
                <SelectValue>
                  <SlidersHorizontal className='size-3.5' />
                </SelectValue>
              </SelectTrigger>
              <SelectContent align='end'>
                <SelectItem value='asc'>
                  <div className='flex items-center gap-3'>
                    <ArrowUpAZ className='size-4' />
                    <span>Ascending</span>
                  </div>
                </SelectItem>
                <SelectItem value='desc'>
                  <div className='flex items-center gap-3'>
                    <ArrowDownAZ className='size-4' />
                    <span>Descending</span>
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>

            <div
              role='group'
              aria-label='Display layout'
              className='inline-flex items-center rounded-control border border-border/70 bg-muted/70 p-0.5'
            >
              <button
                type='button'
                aria-label='Grid view'
                onClick={() => setViewMode('grid')}
                className={cn(
                  'inline-flex size-7 items-center justify-center rounded-control transition-all',
                  viewMode === 'grid'
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                <LayoutGrid className='size-3.5' />
              </button>
              <button
                type='button'
                aria-label='List view'
                onClick={() => setViewMode('list')}
                className={cn(
                  'inline-flex size-7 items-center justify-center rounded-control transition-all',
                  viewMode === 'list'
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                <List className='size-3.5' />
              </button>
            </div>
          </div>
        </div>
        <ul
          className={cn(
            'faded-bottom no-scrollbar overflow-auto pt-1 pb-16',
            viewMode === 'grid'
              ? 'grid gap-4 md:grid-cols-2 lg:grid-cols-3'
              : 'flex flex-col gap-2.5'
          )}
        >
          {filteredApps.map((app) => (
            <li
              key={app.name}
              className={cn(
                'rounded-xl border border-border bg-card transition-colors hover:border-foreground/20',
                viewMode === 'grid'
                  ? 'p-5'
                  : 'flex items-center justify-between gap-4 px-5 py-3.5'
              )}
            >
              {viewMode === 'grid' ? (
                <>
                  <div className='mb-6 flex items-center justify-between'>
                    <div className='flex size-10 items-center justify-center rounded-full border border-border/60 bg-muted/70 p-2'>
                      {app.logo}
                    </div>
                    <Button
                      variant='outline'
                      size='sm'
                      className={cn(
                        app.connected &&
                          'border-primary/40 bg-accent text-accent-foreground hover:bg-accent/80'
                      )}
                    >
                      {app.connected ? 'Connected' : 'Connect'}
                    </Button>
                  </div>
                  <div>
                    <h2 className='mb-1.5 font-semibold'>{app.name}</h2>
                    <p className='line-clamp-2 text-sm text-muted-foreground'>
                      {app.desc}
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <div className='flex min-w-0 items-center gap-3.5'>
                    <div className='flex size-10 shrink-0 items-center justify-center rounded-full border border-border/60 bg-muted/70 p-2'>
                      {app.logo}
                    </div>
                    <div className='min-w-0'>
                      <h2 className='font-semibold'>{app.name}</h2>
                      <p className='truncate text-sm text-muted-foreground'>
                        {app.desc}
                      </p>
                    </div>
                  </div>
                  <Button
                    variant='outline'
                    size='sm'
                    className={cn(
                      'shrink-0',
                      app.connected &&
                        'border-primary/40 bg-accent text-accent-foreground hover:bg-accent/80'
                    )}
                  >
                    {app.connected ? 'Connected' : 'Connect'}
                  </Button>
                </>
              )}
            </li>
          ))}
        </ul>
      </Main>
    </>
  )
}
