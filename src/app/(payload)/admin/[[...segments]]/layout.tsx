import { RootLayout } from '@payloadcms/next/layouts'
import React from 'react'
import { importMap } from '../../importMap'
import '../../custom.css'

type Args = {
  children: React.ReactNode
}

const Layout = ({ children }: Args) => (
  <RootLayout config={import('@payload-config')} importMap={importMap}>
    {children}
  </RootLayout>
)

export default Layout
