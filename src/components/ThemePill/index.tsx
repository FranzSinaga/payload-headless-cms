'use client'

import { type Theme, useTheme, useTranslation } from '@payloadcms/ui'
import React from 'react'

const svg = (children: React.ReactNode) => (
  <svg
    aria-hidden="true"
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="2"
    viewBox="0 0 24 24"
  >
    {children}
  </svg>
)

// 'auto' is not in Payload's Theme type, but its setTheme handles it (clears the
// cookie and follows the OS) — Payload's own account settings pass it the same way.
const options = [
  {
    icon: svg(
      <>
        <rect height="13" rx="2" width="18" x="3" y="4" />
        <path d="M8 21h8M12 17v4" />
      </>,
    ),
    labelKey: 'general:automatic',
    value: 'auto',
  },
  {
    icon: svg(
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </>,
    ),
    labelKey: 'general:light',
    value: 'light',
  },
  {
    icon: svg(<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />),
    labelKey: 'general:dark',
    value: 'dark',
  },
] as const

export const ThemePill: React.FC = () => {
  const { autoMode, setTheme, theme } = useTheme()
  const { t } = useTranslation()
  const current = autoMode ? 'auto' : theme

  return (
    <div aria-label={t('general:adminTheme')} className="theme-pill" role="group">
      {options.map(({ icon, labelKey, value }) => (
        <button
          aria-label={t(labelKey)}
          aria-pressed={current === value}
          className="theme-pill__option"
          key={value}
          onClick={() => setTheme(value as Theme)}
          title={t(labelKey)}
          type="button"
        >
          {icon}
        </button>
      ))}
    </div>
  )
}

export default ThemePill
