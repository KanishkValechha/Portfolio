import type { PullRequestPage } from '#/types'

const SEARCH_URL = 'https://api.github.com/search/issues'
const SEARCH = 'author:KanishkValechha type:pr is:public -user:KanishkValechha'
const PAGE_SIZE = 100
/** GitHub returns the first 1,000 results of a search at most. */
export const MAX_PAGES = 10
const TIMEOUT_MS = 3000

interface SearchResults {
  total_count: number
  /** True when GitHub gave up early, so results may be missing. */
  incomplete_results: boolean
  items: {
    title: string
    html_url: string
    state: 'open' | 'closed'
    pull_request: { merged_at: string | null }
  }[]
}

/**
 * A page of pull requests to other people's repositories, newest first. The
 * first page also has the pinned ones, however old they are. Throws unless
 * GitHub returns the full page.
 */
export async function fetchPullRequests(
  page: number,
  pinnedUrls: string[],
  token?: string,
): Promise<PullRequestPage> {
  const signal = AbortSignal.timeout(TIMEOUT_MS)
  const { items, total_count } = await searchPage(page, signal, token)
  const pageCount = Math.min(Math.ceil(total_count / PAGE_SIZE), MAX_PAGES)

  if (page === 1) {
    // The pinned pull requests always match, so no results means a bad answer.
    if (items.length === 0) throw new Error('GitHub returned no pull requests')

    const isMissing = pinnedUrls.some(
      (url) => !items.some((item) => item.html_url === url),
    )
    if (isMissing) {
      const otherPages = await Promise.all(
        Array.from({ length: pageCount - 1 }, (_, index) =>
          searchPage(index + 2, signal, token),
        ),
      )
      const olderItems = otherPages.flatMap((otherPage) => otherPage.items)
      items.push(
        ...olderItems.filter((item) => pinnedUrls.includes(item.html_url)),
      )
    }
  }

  return {
    pullRequests: items.map((item) => ({
      title: tidyTitle(item.title),
      url: item.html_url,
      status: item.pull_request.merged_at ? 'merged' : item.state,
    })),
    hasMore: page < pageCount,
  }
}

async function searchPage(
  page: number,
  signal: AbortSignal,
  token?: string,
): Promise<SearchResults> {
  const params = new URLSearchParams({
    q: SEARCH,
    sort: 'created',
    order: 'desc',
    per_page: String(PAGE_SIZE),
    page: String(page),
  })
  const response = await fetch(`${SEARCH_URL}?${params}`, {
    signal,
    headers: {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'portfolio',
      'X-GitHub-Api-Version': '2022-11-28',
      ...(token && { Authorization: `Bearer ${token}` }),
    },
  })

  // Tokens expire, and the search works without one.
  if (response.status === 401 && token) return searchPage(page, signal)
  if (!response.ok) throw new Error(`GitHub returned ${response.status}`)

  const results: SearchResults = await response.json()
  if (results.incomplete_results) {
    throw new Error('GitHub returned part of the list')
  }
  return results
}

/** Turns "fix(web): keep the sound" into "Keep the sound". */
export function tidyTitle(title: string) {
  const text = title.replace(/^[a-z][\w/-]*(\([^)]*\))?!?:\s+/, '')
  // Leaves names such as iPhone or csc-24 as they are.
  return text.replace(/^[a-z][a-z-]*(?=\s|$)/, (word) => {
    return word[0].toUpperCase() + word.slice(1)
  })
}

/** The repository's name, or its owner's when the name is only "www". */
export function repoName(pullRequestUrl: string) {
  const [, owner, name] = new URL(pullRequestUrl).pathname.split('/')
  return name === 'www' ? owner : name
}
