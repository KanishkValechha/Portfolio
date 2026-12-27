import { useMatches } from '@tanstack/react-router'
import { useEffect, useRef } from 'react'

/**
 * Moves focus with the page, so that keyboard and screen reader users keep
 * their place. Going back returns to the link that was followed, and any
 * other page starts at its heading.
 */
export function useFocusOnNavigate() {
  const pathname = useMatches({ select: (matches) => matches.at(-1)?.pathname })
  const previousPathname = useRef(pathname)

  useEffect(() => {
    if (pathname === previousPathname.current) return

    const followedLink = document.querySelector<HTMLElement>(
      `main a[href="${previousPathname.current}"]`,
    )
    const heading = document.querySelector('h1')
    ;(followedLink ?? heading)?.focus({ preventScroll: true })
    previousPathname.current = pathname
  }, [pathname])
}
