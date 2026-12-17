'use client'

import { Link, LogOutIcon, useConfig, useTranslation } from '@payloadcms/ui'
import { formatAdminURL } from 'payload/shared'
import React from 'react'

import { ThemePill } from '../ThemePill'

export const LogoutButton: React.FC = () => {
  const { t } = useTranslation()
  const {
    config: {
      admin: {
        routes: { logout: logoutRoute },
      },
      routes: { admin: adminRoute },
    },
  } = useConfig()

  const label = t('authentication:logOut')

  // Sidebar footer: icon-only log out in the left corner, theme pill in the right.
  return (
    <div className="nav-footer">
      <Link
        aria-label={label}
        className="logout-button"
        href={formatAdminURL({ adminRoute, path: logoutRoute })}
        prefetch={false}
        title={label}
      >
        <LogOutIcon />
      </Link>
      <ThemePill />
    </div>
  )
}

export default LogoutButton
