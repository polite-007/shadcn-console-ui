import { useT } from '@/context/language-provider'
import { ContentSection } from '../components/content-section'
import { AppearanceForm } from './appearance-form'

export function SettingsAppearance() {
  const t = useT()
  return (
    <ContentSection
      title={t.settings.appearance.title}
      desc={t.settings.appearance.desc}
    >
      <AppearanceForm />
    </ContentSection>
  )
}
