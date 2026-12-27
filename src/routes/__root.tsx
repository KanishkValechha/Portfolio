import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRoute,
  useRouter,
} from '@tanstack/react-router'
import { TanStackDevtools } from '@tanstack/react-devtools'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import { useEffect } from 'react'
import type { ReactNode } from 'react'
import latinFont from '@fontsource-variable/hanken-grotesk/files/hanken-grotesk-latin-wght-normal.woff2?url'
import DetailPage from '#/components/detail-page'
import ThemeToggle from '#/components/theme-toggle'
import { useFocusOnNavigate } from '#/hooks/use-focus-on-navigate'
import { startAnalytics } from '#/integrations/posthog'
import { profile } from '#/lib/constants'
import { applySavedTheme } from '#/lib/theme'
import appCss from '../styles.css?url'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { name: 'color-scheme', content: 'light dark' },
      { title: profile.name },
      { name: 'description', content: profile.description },
    ],
    links: [
      {
        rel: 'preload',
        href: latinFont,
        as: 'font',
        type: 'font/woff2',
        crossOrigin: 'anonymous',
      },
      { rel: 'stylesheet', href: appCss },
    ],
  }),
  component: RootComponent,
  notFoundComponent: () => <DetailPage title="Page not found" />,
  shellComponent: RootDocument,
})

function RootComponent() {
  const { history } = useRouter()

  useFocusOnNavigate()

  useEffect(() => {
    // Ad blockers often stop the download, and the site works without it.
    startAnalytics(history).catch(() => {})
  }, [history])

  return (
    <>
      <Outlet />
      <ThemeToggle />
    </>
  )
}

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: applySavedTheme }} />
        <HeadContent />
      </head>
      <body className="flex min-h-dvh flex-col font-sans antialiased md:text-[1.0625rem] md:leading-[1.55]">
        {children}
        <TanStackDevtools
          config={{ position: 'bottom-right' }}
          plugins={[
            {
              name: 'Tanstack Router',
              render: <TanStackRouterDevtoolsPanel />,
            },
          ]}
        />
        <Scripts />
      </body>
    </html>
  )
}
