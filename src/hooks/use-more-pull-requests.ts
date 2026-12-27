import { useState } from 'react'
import { loadPullRequests } from '#/lib/pull-requests'
import type { PullRequestPage } from '#/types'

/** Adds the next pages to the first one, for as long as GitHub has more. */
export function useMorePullRequests(firstPage: PullRequestPage | null) {
  const [morePages, setMorePages] = useState<PullRequestPage[]>([])
  const pages = firstPage ? [firstPage, ...morePages] : []

  async function loadMore() {
    const page = await loadPullRequests(pages.length + 1)
    // Without an answer the list ends here, instead of loading forever.
    setMorePages([...morePages, page ?? { pullRequests: [], hasMore: false }])
  }

  // A new pull request moves the others down, so two pages can share one.
  const byUrl = new Map(
    pages
      .flatMap(({ pullRequests }) => pullRequests)
      .map((pullRequest) => [pullRequest.url, pullRequest]),
  )

  return {
    pullRequests: [...byUrl.values()],
    pageCount: pages.length,
    loadMore: pages.at(-1)?.hasMore ? loadMore : undefined,
  }
}
