import { useEffect, useState } from 'react'
import { Outlet } from '@tanstack/react-router'
import { getCookie } from '@/lib/cookies'
import { cn } from '@/lib/utils'
import { LayoutProvider } from '@/context/layout-provider'
import { SearchProvider } from '@/context/search-provider'
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar'
import { AppSidebar } from '@/components/layout/app-sidebar'
import { SkipToMain } from '@/components/skip-to-main'

type AuthenticatedLayoutProps = {
  children?: React.ReactNode
}

// Below desktop width the expanded sidebar leaves too little room for wide data
// tables, so start collapsed to its icon-only variant (mobile keeps the sheet).
const MEDIUM_DESKTOP_QUERY = '(min-width: 768px) and (max-width: 1279px)'

export function AuthenticatedLayout({ children }: AuthenticatedLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(() => {
    const savedOpen = getCookie('sidebar_state') !== 'false'
    return savedOpen && !window.matchMedia(MEDIUM_DESKTOP_QUERY).matches
  })

  // Collapse when the viewport enters the mid-size range, but let the user
  // re-open it with the sidebar trigger.
  useEffect(() => {
    const mql = window.matchMedia(MEDIUM_DESKTOP_QUERY)
    const handleChange = (event: MediaQueryListEvent) => {
      // Auto-collapse inside the range, then restore the user's saved
      // preference once the viewport grows again.
      setSidebarOpen(
        event.matches ? false : getCookie('sidebar_state') !== 'false'
      )
    }
    mql.addEventListener('change', handleChange)
    return () => mql.removeEventListener('change', handleChange)
  }, [])

  return (
    <SearchProvider>
      <LayoutProvider>
        <SidebarProvider open={sidebarOpen} onOpenChange={setSidebarOpen}>
          <SkipToMain />
          <AppSidebar />
          <SidebarInset
            className={cn(
              // Set content container, so we can use container queries
              '@container/content',

              // If layout is fixed, set the height
              // to 100svh to prevent overflow
              'has-data-[layout=fixed]:h-svh',

              // If layout is fixed and sidebar is inset,
              // set the height to 100svh - spacing (total margins) to prevent overflow
              'peer-data-[variant=inset]:has-data-[layout=fixed]:h-[calc(100svh-(var(--spacing)*4))]'
            )}
          >
            {children ?? <Outlet />}
          </SidebarInset>
        </SidebarProvider>
      </LayoutProvider>
    </SearchProvider>
  )
}
