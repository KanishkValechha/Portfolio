import { fetchPullRequests } from '#/lib/github'
import type { PullRequest } from '#/types'

/** Set in vite.config.ts. Null if GitHub didn't answer during the build. */
declare const __PULL_REQUESTS_AT_BUILD__: PullRequest[] | null

/**
 * Vercel caches the response, and vite.config.ts sets for how long. A 503 is
 * never cached, so while GitHub is down Vercel keeps serving the last good
 * response. The list from the build only shows when there isn't one yet.
 */
export async function getPullRequests() {
  try {
    const pullRequests = await fetchPullRequests(process.env.GITHUB_TOKEN)
    return { pullRequests, status: 200 }
  } catch (error) {
    console.error('Could not load pull requests from GitHub:', error)
    return { pullRequests: __PULL_REQUESTS_AT_BUILD__, status: 503 }
  }
}
