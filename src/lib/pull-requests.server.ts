import { pinnedPullRequests } from '#/lib/constants/open-source'
import { fetchPullRequests } from '#/lib/github'
import type { PullRequestPage } from '#/types'

/** Set in vite.config.ts. Null if GitHub didn't answer during the build. */
declare const __PULL_REQUESTS_AT_BUILD__: PullRequestPage | null

/**
 * Vercel caches the response, and vite.config.ts sets for how long. A 503 is
 * never cached, so while GitHub is down Vercel keeps serving the last good
 * response. The page from the build only shows when there isn't one yet.
 */
export async function getPullRequests(page: number) {
  try {
    const result = await fetchPullRequests(
      page,
      pinnedPullRequests.map(({ url }) => url),
      process.env.GITHUB_TOKEN,
    )
    return { result, status: 200 }
  } catch (error) {
    console.error('Could not load pull requests from GitHub:', error)
    return {
      result: page === 1 ? __PULL_REQUESTS_AT_BUILD__ : null,
      status: 503,
    }
  }
}
