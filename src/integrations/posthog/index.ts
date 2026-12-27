/** Loads PostHog on demand, so that it never holds up the first paint. */
export async function startAnalytics() {
  const key = import.meta.env.VITE_PUBLIC_POSTHOG_KEY
  if (!key) return

  const { default: posthog } = await import('posthog-js')
  posthog.init(key, {
    api_host: import.meta.env.VITE_PUBLIC_POSTHOG_HOST,
    defaults: '2026-01-30',
  })
}
