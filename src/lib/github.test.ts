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

  expect(await fetchPullRequests()).toEqual([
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
  await fetchPullRequests('secret')

  const [url, options] = github.mock.calls[0]
  expect(new URL(String(url)).searchParams.get('q')).toContain('is:public')
  expect(options?.headers).toMatchObject({ Authorization: 'Bearer secret' })
})

test('carries on without a token that GitHub refuses', async () => {
  github
    .mockResolvedValueOnce(new Response('{}', { status: 401 }))
    .mockResolvedValueOnce(results([item(1)]))

  expect(await fetchPullRequests('expired')).toHaveLength(1)
  expect(github.mock.calls[1][1]?.headers).not.toHaveProperty('Authorization')
})

test('loads every page, in order', async () => {
  github.mockImplementation(async (url) => {
    const page = Number(new URL(String(url)).searchParams.get('page'))
    return results([item(page)], { total_count: 201 })
  })

  const urls = (await fetchPullRequests()).map(({ url }) => url.at(-1))
  expect(urls).toEqual(['1', '2', '3'])
})

test.each([
  ['a rate limit', () => new Response('{}', { status: 403 })],
  ['an empty list', () => results([])],
  ['part of the list', () => results([item(1)], { incomplete_results: true })],
])('throws on %s', async (_, response) => {
  github.mockResolvedValueOnce(response())
  await expect(fetchPullRequests()).rejects.toThrow('GitHub returned')
})

test('gives up when GitHub is slow', async () => {
  const timeout = vi
    .spyOn(AbortSignal, 'timeout')
    .mockReturnValueOnce(AbortSignal.abort(new Error('Timed out')))
  github.mockImplementationOnce(async (_, options) => {
    options?.signal?.throwIfAborted()
    return results([item(1)])
  })

  await expect(fetchPullRequests()).rejects.toThrow('Timed out')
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
