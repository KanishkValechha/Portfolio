import type { PullRequest } from '#/types'

const SEARCH_URL = 'https://api.github.com/search/issues'
const SEARCH = 'author:KanishkValechha type:pr is:public -user:KanishkValechha'
const PAGE_SIZE = 100
/** GitHub returns the first 1,000 results of a search at most. */
const MAX_PAGES = 10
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
 * Pull requests to other people's repositories, newest first. Throws unless
 * GitHub returns the full list.
 */
export async function fetchPullRequests(
  token?: string,
): Promise<PullRequest[]> {
  const signal = AbortSignal.timeout(TIMEOUT_MS)
  const firstPage = await searchPage(1, signal, token)
  const pageCount = Math.min(
    Math.ceil(firstPage.total_count / PAGE_SIZE),
    MAX_PAGES,
  )
  const otherPages = await Promise.all(
    Array.from({ length: Math.max(pageCount - 1, 0) }, (_, index) =>
      searchPage(index + 2, signal, token),
    ),
  )
  const items = [firstPage, ...otherPages].flatMap((page) => page.items)

  // The pinned pull requests always match, so no results means a bad answer.
  if (items.length === 0) throw new Error('GitHub returned no pull requests')

  return items.map((item) => ({
    title: tidyTitle(item.title),
    url: item.html_url,
    status: item.pull_request.merged_at ? 'merged' : item.state,
  }))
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
