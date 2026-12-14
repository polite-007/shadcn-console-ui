import { createContext, useContext, useEffect, useState, useMemo } from 'react'
import { getCookie, setCookie, removeCookie } from '@/lib/cookies'

type Theme = 'dark' | 'light' | 'system'
type ResolvedTheme = Exclude<Theme, 'system'>

const colorPresets = [
  'default',
  'anthropic',
  'simple-large',
  'midnight',
  'rose',
  'lake',
  'sunset',
  'forest',
  'ocean',
  'lavender',
] as const
export type ColorPreset = (typeof colorPresets)[number]

const radiusOptions = ['auto', '0', '0.3', '0.5', '0.75', '1.0'] as const
export type RadiusOption = (typeof radiusOptions)[number]

const densityOptions = ['compact', 'default', 'comfortable', 'large'] as const
export type DensityOption = (typeof densityOptions)[number]

const DEFAULT_THEME = 'system'
const DEFAULT_COLOR_PRESET: ColorPreset = 'default'
const DEFAULT_RADIUS: RadiusOption = 'auto'
const DEFAULT_DENSITY: DensityOption = 'default'

const THEME_COOKIE_NAME = 'vite-ui-theme'
const COLOR_PRESET_COOKIE_NAME = 'vite-ui-color-preset'
const RADIUS_COOKIE_NAME = 'vite-ui-radius'
const DENSITY_COOKIE_NAME = 'vite-ui-density'
const THEME_COOKIE_MAX_AGE = 60 * 60 * 24 * 365 // 1 year

type ThemeProviderProps = {
  children: React.ReactNode
  defaultTheme?: Theme
  storageKey?: string
}

type ThemeProviderState = {
  defaultTheme: Theme
  resolvedTheme: ResolvedTheme
  theme: Theme
  setTheme: (theme: Theme) => void
  resetTheme: () => void
  defaultColorPreset: ColorPreset
  colorPreset: ColorPreset
  setColorPreset: (preset: ColorPreset) => void
  resetColorPreset: () => void
  defaultRadius: RadiusOption
  radius: RadiusOption
  setRadius: (radius: RadiusOption) => void
  resetRadius: () => void
  defaultDensity: DensityOption
  density: DensityOption
  setDensity: (density: DensityOption) => void
  resetDensity: () => void
}

const initialState: ThemeProviderState = {
  defaultTheme: DEFAULT_THEME,
  resolvedTheme: 'light',
  theme: DEFAULT_THEME,
  setTheme: () => null,
  resetTheme: () => null,
  defaultColorPreset: DEFAULT_COLOR_PRESET,
  colorPreset: DEFAULT_COLOR_PRESET,
  setColorPreset: () => null,
  resetColorPreset: () => null,
  defaultRadius: DEFAULT_RADIUS,
  radius: DEFAULT_RADIUS,
  setRadius: () => null,
  resetRadius: () => null,
  defaultDensity: DEFAULT_DENSITY,
  density: DEFAULT_DENSITY,
  setDensity: () => null,
  resetDensity: () => null,
}

const ThemeContext = createContext<ThemeProviderState>(initialState)

export function ThemeProvider({
  children,
  defaultTheme = DEFAULT_THEME,
  storageKey = THEME_COOKIE_NAME,
  ...props
}: ThemeProviderProps) {
  const [theme, _setTheme] = useState<Theme>(
    () => (getCookie(storageKey) as Theme) || defaultTheme
  )
  const [colorPreset, _setColorPreset] = useState<ColorPreset>(() => {
    const saved = getCookie(COLOR_PRESET_COOKIE_NAME) as ColorPreset | undefined
    return saved && colorPresets.includes(saved) ? saved : DEFAULT_COLOR_PRESET
  })
  const [radius, _setRadius] = useState<RadiusOption>(() => {
    const saved = getCookie(RADIUS_COOKIE_NAME) as RadiusOption | undefined
    return saved && radiusOptions.includes(saved) ? saved : DEFAULT_RADIUS
  })
  const [density, _setDensity] = useState<DensityOption>(() => {
    const saved = getCookie(DENSITY_COOKIE_NAME) as DensityOption | undefined
    return saved && densityOptions.includes(saved) ? saved : DEFAULT_DENSITY
  })

  // Optimized: Memoize the resolved theme calculation to prevent unnecessary re-computations
  const resolvedTheme = useMemo((): ResolvedTheme => {
    if (theme === 'system') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light'
    }
    return theme as ResolvedTheme
  }, [theme])

  useEffect(() => {
    const root = window.document.documentElement
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')

    const applyTheme = (currentResolvedTheme: ResolvedTheme) => {
      root.classList.remove('light', 'dark') // Remove existing theme classes
      root.classList.add(currentResolvedTheme) // Add the new theme class
      const metaThemeColor = document.querySelector("meta[name='theme-color']")
      if (metaThemeColor) {
        metaThemeColor.setAttribute(
          'content',
          currentResolvedTheme === 'dark' ? '#1c1c1c' : '#fafafa'
        )
      }
    }

    const handleChange = () => {
      if (theme === 'system') {
        const systemTheme = mediaQuery.matches ? 'dark' : 'light'
        applyTheme(systemTheme)
      }
    }

    applyTheme(resolvedTheme)

    mediaQuery.addEventListener('change', handleChange)

    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [theme, resolvedTheme])

  useEffect(() => {
    const root = window.document.documentElement
    if (colorPreset === DEFAULT_COLOR_PRESET) {
      root.removeAttribute('data-color-preset')
    } else {
      root.setAttribute('data-color-preset', colorPreset)
    }
  }, [colorPreset])

  useEffect(() => {
    const root = window.document.documentElement
    if (radius === DEFAULT_RADIUS) {
      root.removeAttribute('data-radius')
    } else {
      root.setAttribute('data-radius', radius)
    }
  }, [radius])

  useEffect(() => {
    const root = window.document.documentElement
    if (density === DEFAULT_DENSITY) {
      root.removeAttribute('data-density')
    } else {
      root.setAttribute('data-density', density)
    }
  }, [density])

  const setTheme = (theme: Theme) => {
    setCookie(storageKey, theme, THEME_COOKIE_MAX_AGE)
    _setTheme(theme)
  }

  const resetTheme = () => {
    removeCookie(storageKey)
    _setTheme(DEFAULT_THEME)
  }

  const setColorPreset = (preset: ColorPreset) => {
    setCookie(COLOR_PRESET_COOKIE_NAME, preset, THEME_COOKIE_MAX_AGE)
    _setColorPreset(preset)
  }

  const resetColorPreset = () => {
    removeCookie(COLOR_PRESET_COOKIE_NAME)
    _setColorPreset(DEFAULT_COLOR_PRESET)
  }

  const setRadius = (nextRadius: RadiusOption) => {
    setCookie(RADIUS_COOKIE_NAME, nextRadius, THEME_COOKIE_MAX_AGE)
    _setRadius(nextRadius)
  }

  const resetRadius = () => {
    removeCookie(RADIUS_COOKIE_NAME)
    _setRadius(DEFAULT_RADIUS)
  }

  const setDensity = (nextDensity: DensityOption) => {
    setCookie(DENSITY_COOKIE_NAME, nextDensity, THEME_COOKIE_MAX_AGE)
    _setDensity(nextDensity)
  }

  const resetDensity = () => {
    removeCookie(DENSITY_COOKIE_NAME)
    _setDensity(DEFAULT_DENSITY)
  }

  const contextValue = {
    defaultTheme,
    resolvedTheme,
    resetTheme,
    theme,
    setTheme,
    defaultColorPreset: DEFAULT_COLOR_PRESET,
    colorPreset,
    setColorPreset,
    resetColorPreset,
    defaultRadius: DEFAULT_RADIUS,
    radius,
    setRadius,
    resetRadius,
    defaultDensity: DEFAULT_DENSITY,
    density,
    setDensity,
    resetDensity,
  }

  return (
    <ThemeContext value={contextValue} {...props}>
      {children}
    </ThemeContext>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export const useTheme = () => {
  const context = useContext(ThemeContext)

  if (!context) throw new Error('useTheme must be used within a ThemeProvider')

  return context
}
