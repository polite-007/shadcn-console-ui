import { useT } from '@/context/language-provider'
import { ContentSection } from '../components/content-section'
import { NotificationsForm } from './notifications-form'

export function SettingsNotifications() {
  const t = useT()
  return (
    <ContentSection
      title={t.settings.notifications.title}
      desc={t.settings.notifications.desc}
    >
      <NotificationsForm />
    </ContentSection>
  )
}
