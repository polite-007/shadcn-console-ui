import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { type Dictionary, en } from '@/i18n/en'
import { zh } from '@/i18n/zh'
import { getCookie, setCookie } from '@/lib/cookies'

export type Language = 'en' | 'zh'

const LANGUAGE_COOKIE_NAME = 'vite-ui-language'
const DEFAULT_LANGUAGE: Language = 'en'
const dictionaries: Record<Language, Dictionary> = { en, zh }

type LanguageContextType = {
  language: Language
  setLanguage: (language: Language) => void
  t: Dictionary
}

const LanguageContext = createContext<LanguageContextType>({
  language: DEFAULT_LANGUAGE,
  setLanguage: () => null,
  t: en,
})

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, _setLanguage] = useState<Language>(() => {
    const saved = getCookie(LANGUAGE_COOKIE_NAME) as Language | undefined
    return saved === 'en' || saved === 'zh' ? saved : DEFAULT_LANGUAGE
  })

  useEffect(() => {
    document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en'
  }, [language])

  const setLanguage = (next: Language) => {
    setCookie(LANGUAGE_COOKIE_NAME, next)
    _setLanguage(next)
  }

  const value = useMemo(
    () => ({ language, setLanguage, t: dictionaries[language] }),
    [language]
  )

  return <LanguageContext value={value}>{children}</LanguageContext>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLanguage() {
  return useContext(LanguageContext)
}

// eslint-disable-next-line react-refresh/only-export-components
export function useT() {
  return useContext(LanguageContext).t
}
