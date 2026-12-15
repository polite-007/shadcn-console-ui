import { type SVGProps } from 'react'
import { Root as Radio, Item } from '@radix-ui/react-radio-group'
import { Check, CircleCheck, Palette, RotateCcw } from 'lucide-react'
import { IconDir } from '@/assets/custom/icon-dir'
import { IconLayoutCompact } from '@/assets/custom/icon-layout-compact'
import { IconLayoutDefault } from '@/assets/custom/icon-layout-default'
import { IconLayoutFull } from '@/assets/custom/icon-layout-full'
import { IconSidebarFloating } from '@/assets/custom/icon-sidebar-floating'
import { IconSidebarInset } from '@/assets/custom/icon-sidebar-inset'
import { IconSidebarSidebar } from '@/assets/custom/icon-sidebar-sidebar'
import { IconThemeDark } from '@/assets/custom/icon-theme-dark'
import { IconThemeLight } from '@/assets/custom/icon-theme-light'
import { IconThemeSystem } from '@/assets/custom/icon-theme-system'
import { cn } from '@/lib/utils'
import { useDirection } from '@/context/direction-provider'
import { useOptionalFont } from '@/context/font-provider'
import { useT } from '@/context/language-provider'
import {
  type Collapsible,
  type ContentWidth,
  useLayout,
} from '@/context/layout-provider'
import {
  type ColorPreset,
  type DensityOption,
  type RadiusOption,
  useTheme,
} from '@/context/theme-provider'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { useSidebar } from './ui/sidebar'

export function ConfigDrawer() {
  const { setOpen } = useSidebar()
  const { resetDir } = useDirection()
  const { resetTheme, resetColorPreset, resetRadius, resetDensity } = useTheme()
  const { resetLayout } = useLayout()
  const fontContext = useOptionalFont()
  const t = useT()

  const handleReset = () => {
    setOpen(true)
    resetDir()
    resetTheme()
    resetColorPreset()
    resetRadius()
    resetDensity()
    fontContext?.resetFont()
    resetLayout()
  }

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          size='icon'
          variant='ghost'
          aria-label='Open theme settings'
          className='size-8 rounded-full text-muted-foreground hover:text-foreground'
        >
          <Palette className='size-4' aria-hidden='true' />
        </Button>
      </SheetTrigger>
      <SheetContent className='flex flex-col gap-0 border-border/80 bg-card/95 p-0 backdrop-blur-xl sm:max-w-[400px]'>
        <SheetHeader className='border-b border-border/60 px-5 py-4 text-start'>
          <SheetTitle className='text-base font-semibold'>
            {t.config.title}
          </SheetTitle>
          <SheetDescription>{t.config.desc}</SheetDescription>
        </SheetHeader>
        <div className='flex-1 space-y-6 overflow-y-auto px-5 py-5'>
          <ThemeConfig />
          <ColorPresetConfig />
          {fontContext && <FontConfig />}
          <RadiusConfig />
          <DensityConfig />
          <SidebarConfig />
          <LayoutConfig />
          <ContentWidthConfig />
          <DirConfig />
        </div>
        <SheetFooter className='flex-row justify-end border-t border-border/60 px-5 py-3.5'>
          <Button
            variant='ghost'
            size='sm'
            onClick={handleReset}
            aria-label={t.config.resetAll}
            className='rounded-control border border-destructive/30 bg-destructive/15 px-4 text-destructive hover:bg-destructive/25 hover:text-destructive'
          >
            {t.config.reset}
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}

function SectionTitle({
  title,
  showReset = false,
  onReset,
  resetAriaLabel,
  className,
}: {
  title: string
  showReset?: boolean
  onReset?: () => void
  /** Shown on the small per-section reset (RotateCcw) for accessibility and tests. */
  resetAriaLabel?: string
  className?: string
}) {
  return (
    <div
      className={cn(
        'mb-2 flex items-center gap-2 text-sm font-semibold text-muted-foreground',
        className
      )}
    >
      {title}
      {showReset && onReset && (
        <Button
          type='button'
          size='icon'
          variant='secondary'
          className='size-4 rounded-full'
          onClick={onReset}
          aria-label={resetAriaLabel}
        >
          <RotateCcw className='size-3' />
        </Button>
      )}
    </div>
  )
}

function RadioGroupItem({
  item,
  isTheme = false,
}: {
  item: {
    value: string
    label: string
    icon: (props: SVGProps<SVGSVGElement>) => React.ReactElement
  }
  isTheme?: boolean
}) {
  const t = useT()
  return (
    <Item
      value={item.value}
      className={cn('group outline-none', 'transition duration-200 ease-in')}
      aria-label={t.config.selectItem(item.label)}
      aria-describedby={`${item.value}-description`}
    >
      <div
        className={cn(
          'relative overflow-visible rounded-lg bg-muted/40 ring-1 ring-border',
          'group-data-[state=checked]:ring-2 group-data-[state=checked]:ring-primary',
          'group-focus-visible:ring-2'
        )}
        role='img'
        aria-hidden='false'
        aria-label={`${item.label} option preview`}
      >
        <CircleCheck
          className={cn(
            'size-5 fill-primary stroke-white',
            'group-data-[state=unchecked]:hidden',
            'absolute top-0 right-0 z-10 translate-x-1/3 -translate-y-1/3'
          )}
          aria-hidden='true'
        />
        <item.icon
          className={cn(
            'rounded-[inherit]',
            !isTheme &&
              'fill-primary stroke-primary group-data-[state=unchecked]:fill-muted-foreground group-data-[state=unchecked]:stroke-muted-foreground'
          )}
          aria-hidden='true'
        />
      </div>
      <div
        className='mt-1.5 text-start text-xs text-muted-foreground group-data-[state=checked]:font-medium group-data-[state=checked]:text-foreground'
        id={`${item.value}-description`}
        aria-live='polite'
      >
        {item.label}
      </div>
    </Item>
  )
}

const COLOR_PRESET_ITEMS: {
  value: ColorPreset
  swatch: string
}[] = [
  {
    value: 'default',
    swatch:
      'linear-gradient(135deg, #f59e0b 0%, #34d399 42%, #3b82f6 78%, #6366f1 100%)',
  },
  {
    value: 'anthropic',
    swatch: 'linear-gradient(135deg, #f4ece1 0%, #e7a482 55%, #d97757 100%)',
  },
  {
    value: 'simple-large',
    swatch: 'linear-gradient(135deg, #1f1f1f 0%, #737373 55%, #f4f4f5 100%)',
  },
  {
    value: 'midnight',
    swatch: 'linear-gradient(135deg, #5d7b6f 0%, #7c6f9c 58%, #9f799e 100%)',
  },
  {
    value: 'rose',
    swatch: 'linear-gradient(135deg, #e13b6e 0%, #f06d93 65%, #f69bb5 100%)',
  },
  {
    value: 'lake',
    swatch: 'linear-gradient(135deg, #34d399 0%, #2eb595 58%, #258d91 100%)',
  },
  {
    value: 'sunset',
    swatch: 'linear-gradient(135deg, #d95d39 0%, #ea8253 60%, #f2a472 100%)',
  },
  {
    value: 'forest',
    swatch: 'linear-gradient(135deg, #2b6f63 0%, #448c86 58%, #5b879e 100%)',
  },
  {
    value: 'ocean',
    swatch: 'linear-gradient(135deg, #2f5cf0 0%, #5570ee 58%, #7776e8 100%)',
  },
  {
    value: 'lavender',
    swatch: 'linear-gradient(135deg, #7c67d9 0%, #9b92df 55%, #b4cfc9 100%)',
  },
]

function ColorPresetConfig() {
  const { defaultColorPreset, colorPreset, setColorPreset, resetColorPreset } =
    useTheme()
  const t = useT()
  return (
    <div>
      <SectionTitle
        title={t.config.colorPreset}
        showReset={colorPreset !== defaultColorPreset}
        onReset={resetColorPreset}
        resetAriaLabel={t.config.resetColorPreset}
      />
      <Radio
        value={colorPreset}
        onValueChange={(v) => setColorPreset(v as ColorPreset)}
        className='grid grid-cols-4 gap-3'
        aria-label={t.config.selectPreset}
      >
        {COLOR_PRESET_ITEMS.map((item) => {
          const label = t.config.presets[item.value]
          return (
            <Item
              key={item.value}
              value={item.value}
              aria-label={t.config.presetAria(label)}
              className='group flex flex-col items-center gap-1.5 outline-none'
            >
              <div
                className={cn(
                  'relative h-11 w-full rounded-lg ring-1 ring-border transition-all',
                  'group-hover:scale-[1.02] group-data-[state=checked]:ring-2 group-data-[state=checked]:ring-primary',
                  'group-focus-visible:ring-2'
                )}
                style={{ background: item.swatch }}
              >
                <span
                  className={cn(
                    'absolute -top-1.5 -right-1.5 hidden size-4.5 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-sm',
                    'group-data-[state=checked]:flex'
                  )}
                >
                  <Check className='size-3 stroke-[3]' />
                </span>
              </div>
              <span className='w-full truncate text-center text-[11px] text-muted-foreground group-data-[state=checked]:font-medium group-data-[state=checked]:text-foreground'>
                {label}
              </span>
            </Item>
          )
        })}
      </Radio>
    </div>
  )
}

function FontConfig() {
  const fontContext = useOptionalFont()
  const t = useT()
  if (!fontContext) return null
  const { font, defaultFont, setFont, resetFont } = fontContext

  const currentGroup =
    font === 'serif' ? 'serif' : font === 'manrope' ? 'manrope' : 'inter'

  const options = [
    { value: 'inter', label: t.config.fontAuto, sampleClass: 'font-inter' },
    {
      value: 'manrope',
      label: t.config.fontSans,
      sampleClass: 'font-manrope',
    },
    { value: 'serif', label: t.config.fontSerif, sampleClass: 'font-serif' },
  ] as const

  return (
    <div>
      <SectionTitle
        title={t.config.font}
        showReset={font !== defaultFont}
        onReset={resetFont}
        resetAriaLabel={t.config.resetFont}
      />
      <Radio
        value={currentGroup}
        onValueChange={(v) => setFont(v as 'inter' | 'manrope' | 'serif')}
        className='grid grid-cols-3 gap-3'
        aria-label={t.config.selectFont}
      >
        {options.map((item) => (
          <Item
            key={item.value}
            value={item.value}
            aria-label={t.config.fontAria(item.label)}
            className='group flex flex-col items-center gap-1.5 outline-none'
          >
            <div
              className={cn(
                'relative flex h-12 w-full items-center justify-center rounded-lg border border-border bg-muted/35 text-base font-medium text-foreground transition-all',
                'group-hover:bg-muted/60 group-data-[state=checked]:border-primary group-data-[state=checked]:bg-accent/50',
                item.sampleClass
              )}
            >
              <span
                className={cn(
                  'absolute -top-1.5 -right-1.5 hidden size-4.5 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-sm',
                  'group-data-[state=checked]:flex'
                )}
              >
                <Check className='size-3 stroke-[3]' />
              </span>
              Aa
            </div>
            <span className='text-xs text-muted-foreground group-data-[state=checked]:font-medium group-data-[state=checked]:text-foreground'>
              {item.label}
            </span>
          </Item>
        ))}
      </Radio>
    </div>
  )
}

function RadiusConfig() {
  const { defaultRadius, radius, setRadius, resetRadius } = useTheme()
  const t = useT()
  const options: { value: RadiusOption; label: string }[] = [
    { value: 'auto', label: t.config.radiusAuto },
    { value: '0', label: '0' },
    { value: '0.3', label: '0.3' },
    { value: '0.5', label: '0.5' },
    { value: '0.75', label: '0.75' },
    { value: '1.0', label: '1.0' },
  ]

  return (
    <div>
      <SectionTitle
        title={t.config.radius}
        showReset={radius !== defaultRadius}
        onReset={resetRadius}
        resetAriaLabel={t.config.resetRadius}
      />
      <Radio
        value={radius}
        onValueChange={(v) => setRadius(v as RadiusOption)}
        className='grid grid-cols-6 gap-1.5'
        aria-label={t.config.selectRadius}
      >
        {options.map((item) => (
          <Item
            key={item.value}
            value={item.value}
            aria-label={t.config.radiusAria(item.label)}
            className={cn(
              'flex h-8 items-center justify-center rounded-control border border-border bg-muted/35 font-mono text-xs text-muted-foreground transition-all outline-none',
              'hover:bg-muted/70 hover:text-foreground',
              'data-[state=checked]:border-primary data-[state=checked]:bg-accent data-[state=checked]:font-medium data-[state=checked]:text-accent-foreground'
            )}
          >
            {item.label}
          </Item>
        ))}
      </Radio>
    </div>
  )
}

function DensityConfig() {
  const { defaultDensity, density, setDensity, resetDensity } = useTheme()
  const t = useT()
  const options: { value: DensityOption; label: string }[] = [
    { value: 'compact', label: t.config.densityCompact },
    { value: 'default', label: t.config.densityDefault },
    { value: 'comfortable', label: t.config.densityRelaxed },
    { value: 'large', label: t.config.densityLarge },
  ]

  return (
    <div>
      <SectionTitle
        title={t.config.density}
        showReset={density !== defaultDensity}
        onReset={resetDensity}
        resetAriaLabel={t.config.resetDensity}
      />
      <Radio
        value={density}
        onValueChange={(v) => setDensity(v as DensityOption)}
        className='grid grid-cols-4 gap-1.5'
        aria-label={t.config.selectDensity}
      >
        {options.map((item) => (
          <Item
            key={item.value}
            value={item.value}
            aria-label={t.config.densityAria(item.label)}
            className={cn(
              'flex h-8 items-center justify-center rounded-control border border-border bg-muted/35 text-xs text-muted-foreground transition-all outline-none',
              'hover:bg-muted/70 hover:text-foreground',
              'data-[state=checked]:border-primary data-[state=checked]:bg-accent data-[state=checked]:font-medium data-[state=checked]:text-accent-foreground'
            )}
          >
            {item.label}
          </Item>
        ))}
      </Radio>
    </div>
  )
}

function ContentWidthConfig() {
  const { defaultContentWidth, contentWidth, setContentWidth } = useLayout()
  const t = useT()
  const options: { value: ContentWidth; label: string }[] = [
    { value: 'full', label: t.config.contentWidthFull },
    { value: 'centered', label: t.config.contentWidthCentered },
  ]

  return (
    <div className='max-md:hidden'>
      <SectionTitle
        title={t.config.contentWidth}
        showReset={contentWidth !== defaultContentWidth}
        onReset={() => setContentWidth(defaultContentWidth)}
        resetAriaLabel={t.config.resetContentWidth}
      />
      <Radio
        value={contentWidth}
        onValueChange={(v) => setContentWidth(v as ContentWidth)}
        className='grid grid-cols-2 gap-2'
        aria-label={t.config.selectContentWidth}
      >
        {options.map((item) => (
          <Item
            key={item.value}
            value={item.value}
            aria-label={t.config.contentWidthAria(item.label)}
            className={cn(
              'flex h-9 items-center justify-center rounded-control border border-border bg-muted/35 text-xs text-muted-foreground transition-all outline-none',
              'hover:bg-muted/70 hover:text-foreground',
              'data-[state=checked]:border-primary data-[state=checked]:bg-accent data-[state=checked]:font-medium data-[state=checked]:text-accent-foreground'
            )}
          >
            {item.label}
          </Item>
        ))}
      </Radio>
    </div>
  )
}

function ThemeConfig() {
  const { defaultTheme, theme, setTheme } = useTheme()
  const t = useT()
  return (
    <div>
      <SectionTitle
        title={t.config.theme}
        showReset={theme !== defaultTheme}
        onReset={() => setTheme(defaultTheme)}
        resetAriaLabel={t.config.resetTheme}
      />
      <Radio
        value={theme}
        onValueChange={setTheme}
        className='grid w-full max-w-md grid-cols-3 gap-4'
        aria-label={t.config.selectTheme}
        aria-describedby='theme-description'
      >
        {[
          {
            value: 'system',
            label: t.themeSwitch.system,
            icon: IconThemeSystem,
          },
          {
            value: 'light',
            label: t.themeSwitch.light,
            icon: IconThemeLight,
          },
          {
            value: 'dark',
            label: t.themeSwitch.dark,
            icon: IconThemeDark,
          },
        ].map((item) => (
          <RadioGroupItem key={item.value} item={item} isTheme />
        ))}
      </Radio>
      <div id='theme-description' className='sr-only'>
        {t.config.themeDesc}
      </div>
    </div>
  )
}

function SidebarConfig() {
  const { defaultVariant, variant, setVariant } = useLayout()
  const t = useT()
  return (
    <div className='max-md:hidden'>
      <SectionTitle
        title={t.config.sidebar}
        showReset={defaultVariant !== variant}
        onReset={() => setVariant(defaultVariant)}
        resetAriaLabel={t.config.resetSidebar}
      />
      <Radio
        value={variant}
        onValueChange={setVariant}
        className='grid w-full max-w-md grid-cols-3 gap-4'
        aria-label={t.config.selectSidebar}
        aria-describedby='sidebar-description'
      >
        {[
          {
            value: 'inset',
            label: t.config.sidebarInset,
            icon: IconSidebarInset,
          },
          {
            value: 'floating',
            label: t.config.sidebarFloating,
            icon: IconSidebarFloating,
          },
          {
            value: 'sidebar',
            label: t.config.sidebarStandard,
            icon: IconSidebarSidebar,
          },
        ].map((item) => (
          <RadioGroupItem key={item.value} item={item} />
        ))}
      </Radio>
      <div id='sidebar-description' className='sr-only'>
        {t.config.sidebarDesc}
      </div>
    </div>
  )
}

function LayoutConfig() {
  const { open, setOpen } = useSidebar()
  const { defaultCollapsible, collapsible, setCollapsible } = useLayout()
  const t = useT()

  const radioState = open ? 'default' : collapsible

  return (
    <div className='max-md:hidden'>
      <SectionTitle
        title={t.config.layout}
        showReset={radioState !== 'default'}
        onReset={() => {
          setOpen(true)
          setCollapsible(defaultCollapsible)
        }}
        resetAriaLabel={t.config.resetLayout}
      />
      <Radio
        value={radioState}
        onValueChange={(v) => {
          if (v === 'default') {
            setOpen(true)
            return
          }
          setOpen(false)
          setCollapsible(v as Collapsible)
        }}
        className='grid w-full max-w-md grid-cols-3 gap-4'
        aria-label={t.config.selectLayout}
        aria-describedby='layout-description'
      >
        {[
          {
            value: 'default',
            label: t.config.layoutDefault,
            icon: IconLayoutDefault,
          },
          {
            value: 'icon',
            label: t.config.layoutCompact,
            icon: IconLayoutCompact,
          },
          {
            value: 'offcanvas',
            label: t.config.layoutFull,
            icon: IconLayoutFull,
          },
        ].map((item) => (
          <RadioGroupItem key={item.value} item={item} />
        ))}
      </Radio>
      <div id='layout-description' className='sr-only'>
        {t.config.layoutDesc}
      </div>
    </div>
  )
}

function DirConfig() {
  const { defaultDir, dir, setDir } = useDirection()
  const t = useT()
  return (
    <div>
      <SectionTitle
        title={t.config.direction}
        showReset={defaultDir !== dir}
        onReset={() => setDir(defaultDir)}
        resetAriaLabel={t.config.resetDirection}
      />
      <Radio
        value={dir}
        onValueChange={setDir}
        className='grid w-full max-w-md grid-cols-3 gap-4'
        aria-label={t.config.selectDirection}
        aria-describedby='direction-description'
      >
        {[
          {
            value: 'ltr',
            label: t.config.directionLtr,
            icon: (props: SVGProps<SVGSVGElement>) => (
              <IconDir dir='ltr' {...props} />
            ),
          },
          {
            value: 'rtl',
            label: t.config.directionRtl,
            icon: (props: SVGProps<SVGSVGElement>) => (
              <IconDir dir='rtl' {...props} />
            ),
          },
        ].map((item) => (
          <RadioGroupItem key={item.value} item={item} />
        ))}
      </Radio>
      <div id='direction-description' className='sr-only'>
        {t.config.directionDesc}
      </div>
    </div>
  )
}
