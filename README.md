# Shadcn Console UI

A modern developer-console styled admin dashboard built with React, Vite, Tailwind CSS v4, TanStack Router, and Shadcn UI.

Based on [satnaing/shadcn-admin](https://github.com/satnaing/shadcn-admin), restyled with a neutral matte charcoal dark theme, pill-shaped controls, frameless auth screens, unified dashboard panels, and an expanded multi-dimensional theme customizer.

![Shadcn Console UI dashboard](docs/screenshots/dashboard-overview-dark.png)

## Highlights

- **Bilingual UI (English / 简体中文)**: A language switcher in the header (and on auth screens) toggles the entire app instantly, persisted via cookie and synced to `<html lang>`. Covers navigation, dashboard, tables, dialogs, forms, validation messages, settings, and error pages.
- **Neutral Charcoal & Crisp Light Themes**: Zero-cast matte dark charcoal palette (`#1c1c1c` canvas, `#252525` cards, subtle `1px` translucent borders) paired with a clean neutral light mode.
- **Multi-Dimensional Theme Customizer**:
  - Theme mode (`System`, `Light`, `Dark`)
  - 10 built-in color presets (`Default`, `Anthropic`, `High Contrast`, `Midnight`, `Rose Garden`, `Lake`, `Sunset`, `Forest`, `Ocean`, `Lavender`)
  - Body font switching (`Auto / Inter`, `Sans / Manrope`, `Serif / Newsreader`)
  - Dynamic border radius (`Auto`, `0`, `0.3`, `0.5`, `0.75`, `1.0`) scaling controls across the app
  - 4 interface density levels (`Compact`, `Default`, `Relaxed`, `Large`)
  - Sidebar variants (`Inset`, `Floating`, `Sidebar`), layout modes, content width (`Full Width`, `Centered`), and RTL/LTR direction
- **Console-Grade Pages & Controls**:
  - Unified Overview usage panel with sparklines, spotlight status panel, and Bar/Area chart switcher
  - Divided Analytics metric strip and dual-series traffic area chart
  - Frameless minimalist auth flows (`Sign In`, `Sign Up`, `Forgot Password`, `OTP`)
  - Data tables with rounded filter bar cards, circular checkboxes, translucent status pills, and circular pagination
  - App Integrations with Grid/List view toggle
  - Global `⌘K` command palette, responsive layout, and full accessibility support

## Screenshots

Shown with the built-in **Anthropic** color preset, one of the 10 available presets.

|                               Analytics                               |                            Theme Customizer                            |
| :-------------------------------------------------------------------: | :--------------------------------------------------------------------: |
| ![Analytics dashboard](docs/screenshots/dashboard-analytics-dark.png) | ![Theme customizer drawer](docs/screenshots/theme-customizer-dark.png) |

|                        Users                         |                     App Integrations                     |
| :--------------------------------------------------: | :------------------------------------------------------: |
| ![Users data table](docs/screenshots/users-dark.png) | ![App integrations grid](docs/screenshots/apps-dark.png) |

|                      Sign In                       |                                Light Mode                                 |
| :------------------------------------------------: | :-----------------------------------------------------------------------: |
| ![Sign in page](docs/screenshots/sign-in-dark.png) | ![Dashboard in light mode](docs/screenshots/dashboard-overview-light.png) |

## Tech Stack

- **UI**: [Shadcn UI](https://ui.shadcn.com) (Tailwind CSS v4 + Radix UI)
- **Build Tool**: [Vite](https://vitejs.dev/) + React 19
- **Routing**: [TanStack Router](https://tanstack.com/router/latest)
- **Data & Tables**: [TanStack Query](https://tanstack.com/query/latest) & [TanStack Table](https://tanstack.com/table/latest)
- **Charts**: [Recharts](https://recharts.org/)
- **Forms & Validation**: React Hook Form + Zod
- **Testing & Quality**: Vitest Browser Mode (Playwright), ESLint, Prettier, Knip
- **Icons**: [Lucide Icons](https://lucide.dev/icons/)

## Run Locally

```bash
git clone https://github.com/polite-007/shadcn-console-ui.git
cd shadcn-console-ui
pnpm install
pnpm dev
```

## Syncing Upstream Updates

This repository keeps the original git history from `satnaing/shadcn-admin` so upstream improvements can be merged cleanly. The easiest way is the bundled Makefile:

```bash
make update   # ensures the upstream remote, fetches, and merges upstream/main
make push     # pushes the current branch to origin
```

Or do it manually:

```bash
git remote add upstream https://github.com/satnaing/shadcn-admin.git  # once
git fetch upstream
git merge upstream/main
```

## Credits

- Original foundation & architecture: [satnaing/shadcn-admin](https://github.com/satnaing/shadcn-admin) by [@satnaing](https://github.com/satnaing)
- Console UI restyle & expanded theme system: [@polite-007](https://github.com/polite-007)

## License

Licensed under the [MIT License](./LICENSE). Original copyright notices are preserved.
