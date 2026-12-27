import type { RouterHistory } from '@tanstack/react-router'

/**
 * Loads PostHog on demand, so that it never holds up the first paint. PostHog
 * only sees the page that is open when it starts, so any pages visited before
 * that are recorded here and sent once it is ready.
 */
export async function startAnalytics(history: RouterHistory) {
  const key = import.meta.env.VITE_PUBLIC_POSTHOG_KEY
  if (!key) return

  const visits = [{ location: history.location, time: new Date() }]
  const stopRecording = history.subscribe(({ location }) => {
    if (location.pathname !== visits.at(-1)?.location.pathname) {
      visits.push({ location, time: new Date() })
    }
  })

  const { default: posthog } = await import('posthog-js').finally(stopRecording)
  posthog.init(key, {
    api_host: import.meta.env.VITE_PUBLIC_POSTHOG_HOST,
    defaults: '2026-01-30',
  })

  for (const { location, time } of visits.slice(0, -1)) {
    posthog.capture(
      '$pageview',
      {
        $current_url: window.location.origin + location.href,
        $pathname: location.pathname,
      },
      { timestamp: time },
    )
  }
}
