import { afterEach, expect, test, vi } from 'vitest'
import { fetchPullRequests, repoName, tidyTitle } from './github'

const github = vi.spyOn(globalThis, 'fetch')

afterEach(() => {
  github.mockReset()
})

function item(number: number, overrides = {}) {
  return {
    title: `fix(web): keep pull request ${number}`,
    html_url: `https://github.com/someone/project/pull/${number}`,
    state: 'open',
    pull_request: { merged_at: null },
    ...overrides,
  }
}

function results(items: unknown[], overrides = {}) {
  return Response.json({
    total_count: items.length,
    incomplete_results: false,
    items,
    ...overrides,
  })
}

test('reads the title, link and status of each pull request', async () => {
  github.mockResolvedValueOnce(
    results([
      item(3),
      item(2, {
        state: 'closed',
        pull_request: { merged_at: '2026-12-18T05:47:49Z' },
      }),
      item(1, { state: 'closed' }),
    ]),
  )

  const { pullRequests, hasMore } = await fetchPullRequests(1, [])
  expect(hasMore).toBe(false)
  expect(pullRequests).toEqual([
    {
      title: 'Keep pull request 3',
      url: 'https://github.com/someone/project/pull/3',
      status: 'open',
    },
    expect.objectContaining({ status: 'merged' }),
    expect.objectContaining({ status: 'closed' }),
  ])
})

test('only asks for public pull requests, even with a token', async () => {
  github.mockResolvedValueOnce(results([item(1)]))
  await fetchPullRequests(1, [], 'secret')

  const [url, options] = github.mock.calls[0]
  expect(new URL(String(url)).searchParams.get('q')).toContain('is:public')
  expect(options?.headers).toMatchObject({ Authorization: 'Bearer secret' })
})

test('carries on without a token that GitHub refuses', async () => {
  github
    .mockResolvedValueOnce(new Response('{}', { status: 401 }))
    .mockResolvedValueOnce(results([item(1)]))

  const { pullRequests } = await fetchPullRequests(1, [], 'expired')
  expect(pullRequests).toHaveLength(1)
  expect(github.mock.calls[1][1]?.headers).not.toHaveProperty('Authorization')
})

function pagedResults() {
  github.mockImplementation(async (url) => {
    const page = Number(new URL(String(url)).searchParams.get('page'))
    return results([item(page)], { total_count: 201 })
  })
}

test('fetches one page at a time, and says when there are more', async () => {
  pagedResults()

  expect(await fetchPullRequests(2, [])).toMatchObject({
    pullRequests: [{ title: 'Keep pull request 2' }],
    hasMore: true,
  })
  expect(await fetchPullRequests(3, [])).toMatchObject({ hasMore: false })
  expect(github).toHaveBeenCalledTimes(2)
})

test('looks up an older pinned pull request by its link', async () => {
  github
    .mockResolvedValueOnce(results([item(300)], { total_count: 201 }))
    .mockResolvedValueOnce(
      Response.json({
        title: 'fix: an old one',
        state: 'closed',
        merged_at: '2026-12-18T05:47:49Z',
      }),
    )
  const pinnedUrl = item(3).html_url

  const { pullRequests } = await fetchPullRequests(1, [
    item(300).html_url,
    pinnedUrl,
  ])
  expect(pullRequests[1]).toEqual({
    title: 'An old one',
    url: pinnedUrl,
    status: 'merged',
  })
  expect(github).toHaveBeenCalledTimes(2)
  expect(github.mock.calls[1][0]).toBe(
    'https://api.github.com/repos/someone/project/pulls/3',
  )
})

test('leaves out a pinned pull request that is gone', async () => {
  github
    .mockResolvedValueOnce(results([item(2)]))
    .mockResolvedValueOnce(new Response('{}', { status: 404 }))

  const { pullRequests } = await fetchPullRequests(1, [item(1).html_url])
  expect(pullRequests).toHaveLength(1)
})

test('throws when GitHub refuses to look up a pinned pull request', async () => {
  github
    .mockResolvedValueOnce(results([item(2)]))
    .mockResolvedValueOnce(new Response('{}', { status: 403 }))

  await expect(fetchPullRequests(1, [item(1).html_url])).rejects.toThrow('403')
})

test.each([
  ['a rate limit', () => new Response('{}', { status: 403 })],
  ['an empty list', () => results([])],
  ['part of the list', () => results([item(1)], { incomplete_results: true })],
])('throws on %s', async (_, response) => {
  github.mockResolvedValueOnce(response())
  await expect(fetchPullRequests(1, [])).rejects.toThrow('GitHub returned')
})

test('gives up when GitHub is slow', async () => {
  const timeout = vi
    .spyOn(AbortSignal, 'timeout')
    .mockReturnValueOnce(AbortSignal.abort(new Error('Timed out')))
  github.mockImplementationOnce(async (_, options) => {
    options?.signal?.throwIfAborted()
    return results([item(1)])
  })

  await expect(fetchPullRequests(1, [])).rejects.toThrow('Timed out')
  timeout.mockRestore()
})

test.each([
  ['perf(rendering): release idle decoders', 'Release idle decoders'],
  ['git_ui_core: Allow removing workspaces', 'Allow removing workspaces'],
  ['feat!: iPhone videos', 'iPhone videos'],
  ['csc-24 website updated', 'csc-24 website updated'],
  ['Sidebar media card: mute your mic', 'Sidebar media card: mute your mic'],
])('tidies "%s"', (title, tidied) => {
  expect(tidyTitle(title)).toBe(tidied)
})

test('names the repository, or its owner when the name says nothing', () => {
  expect(repoName('https://github.com/CapSoftware/Cap/pull/1')).toBe('Cap')
  expect(repoName('https://github.com/sugarlabs/www/pull/1')).toBe('sugarlabs')
})
