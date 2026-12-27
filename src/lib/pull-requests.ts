import { createIsomorphicFn, createMiddleware } from '@tanstack/react-start'
import {
  getResponseStatus,
  setResponseStatus,
} from '@tanstack/react-start/server'
import { getPullRequests } from '#/lib/pull-requests.server'
import type { PullRequest } from '#/types'

const TIMEOUT_MS = 5000

/** Null means that no list is available, and the page shows the pinned ones. */
export const loadPullRequests = createIsomorphicFn()
  .server(async () => {
    const { pullRequests, status } = await getPullRequests()
    setResponseStatus(status)
    return pullRequests
  })
  .client(async (): Promise<PullRequest[] | null> => {
    try {
      const response = await fetch('/api/pull-requests', {
        signal: AbortSignal.timeout(TIMEOUT_MS),
      })
      const body = await response.json()
      return Array.isArray(body) ? body : null
    } catch {
      return null
    }
  })

/** Pages ignore the status that their loader sets, so this applies it. */
export const applyLoaderStatus = createMiddleware().server(async ({ next }) => {
  const { response } = await next()
  return new Response(response.body, {
    status: getResponseStatus(),
    headers: response.headers,
  })
})
