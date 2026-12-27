import { expect, test, vi } from 'vitest'
import { fetchPullRequests } from '#/lib/github'
import { getPullRequests } from '#/lib/pull-requests.server'
import type { PullRequest, PullRequestPage } from '#/types'

vi.mock('#/lib/github')
vi.spyOn(console, 'error').mockImplementation(() => {})

function page(status: PullRequest['status']): PullRequestPage {
  const url = 'https://github.com/someone/project/pull/1'
  return {
    pullRequests: [{ title: 'Keep the sound', url, status }],
    hasMore: false,
  }
}

test('follows a pull request from open to merged', async () => {
  vi.mocked(fetchPullRequests)
    .mockResolvedValueOnce(page('open'))
    .mockResolvedValueOnce(page('merged'))

  expect(await getPullRequests(1)).toEqual({
    result: page('open'),
    status: 200,
  })
  expect(await getPullRequests(1)).toEqual({
    result: page('merged'),
    status: 200,
  })
})

test('answers with an error status when GitHub fails, so that it is not cached', async () => {
  vi.mocked(fetchPullRequests).mockRejectedValueOnce(new Error('Rate limited'))

  expect(await getPullRequests(1)).toEqual({ result: null, status: 503 })
})
