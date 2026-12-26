import { ConfigDrawer } from '@/components/config-drawer'
import { LanguageSwitch } from '@/components/language-switch'
import { ProfileDropdown } from '@/components/profile-dropdown'
import { Search } from '@/components/search'
import { ThemeSwitch } from '@/components/theme-switch'
import { NotificationBell } from './notification-bell'

export function HeaderActions() {
  return (
    <div className='ms-auto flex items-center gap-1.5'>
      <Search />
      <NotificationBell />
      <ThemeSwitch />
      <LanguageSwitch />
      <ConfigDrawer />
      <ProfileDropdown />
    </div>
  )
}
