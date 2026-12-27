import { createIsomorphicFn, createMiddleware } from '@tanstack/react-start'
import {
  getResponseStatus,
  setResponseStatus,
} from '@tanstack/react-start/server'
import { getPullRequests } from '#/lib/pull-requests.server'
import type { PullRequestPage } from '#/types'

const TIMEOUT_MS = 5000

/** Null means that GitHub and the caches had no answer. */
export const loadPullRequests = createIsomorphicFn()
  .server(async (page: number) => {
    const { result, status } = await getPullRequests(page)
    setResponseStatus(status)
    return result
  })
  .client(async (page: number): Promise<PullRequestPage | null> => {
    try {
      const response = await fetch(`/api/pull-requests/${page}`, {
        signal: AbortSignal.timeout(TIMEOUT_MS),
      })
      const result = await response.json()
      return result?.pullRequests ? result : null
    } catch {
      return null
    }
  })

/** Pages ignore the status that their loader sets, so this applies it. */
export const applyLoaderStatus = createMiddleware().server(async ({ next }) => {
  const { response } = await next()
  // Keeps the router's own errors and redirects, which skip the loader.
  if (response.status !== 200) return response
  return new Response(response.body, {
    status: getResponseStatus(),
    headers: response.headers,
  })
})
