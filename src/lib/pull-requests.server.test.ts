import { afterEach, expect, test, vi } from 'vitest'
import { fetchPullRequests } from '#/lib/github'
import { getPullRequests } from '#/lib/pull-requests.server'
import type { PullRequest } from '#/types'

vi.mock('#/lib/github')
vi.spyOn(console, 'error').mockImplementation(() => {})

afterEach(() => {
  vi.unstubAllGlobals()
})

const open: PullRequest = {
  title: 'Keep the sound',
  url: 'https://github.com/someone/project/pull/1',
  status: 'open',
}

test('follows a pull request from open to merged', async () => {
  const merged = { ...open, status: 'merged' as const }
  vi.mocked(fetchPullRequests)
    .mockResolvedValueOnce([open])
    .mockResolvedValueOnce([merged])

  expect(await getPullRequests()).toEqual({ pullRequests: [open], status: 200 })
  expect(await getPullRequests()).toEqual({
    pullRequests: [merged],
    status: 200,
  })
})

test('answers with an error status when GitHub fails, so that it is not cached', async () => {
  vi.mocked(fetchPullRequests).mockRejectedValueOnce(new Error('Rate limited'))

  expect(await getPullRequests()).toEqual({ pullRequests: null, status: 503 })
})
