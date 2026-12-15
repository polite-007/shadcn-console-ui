import { useT } from '@/context/language-provider'
import { ContentSection } from '../components/content-section'
import { DisplayForm } from './display-form'

export function SettingsDisplay() {
  const t = useT()
  return (
    <ContentSection
      title={t.settings.display.title}
      desc={t.settings.display.desc}
    >
      <DisplayForm />
    </ContentSection>
  )
}
