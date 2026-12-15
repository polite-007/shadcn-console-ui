import { useT } from '@/context/language-provider'
import { ContentSection } from '../components/content-section'
import { ProfileForm } from './profile-form'

export function SettingsProfile() {
  const t = useT()
  return (
    <ContentSection
      title={t.settings.profile.title}
      desc={t.settings.profile.desc}
    >
      <ProfileForm />
    </ContentSection>
  )
}
