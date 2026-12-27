import { createFileRoute } from '@tanstack/react-router'
import DetailPage from '#/components/detail-page'
import {
  PullRequestList,
  PullRequestLists,
} from '#/components/pull-request-list'
import { pageTitle } from '#/lib/constants'
import { pinnedPullRequests } from '#/lib/constants/open-source'
import { applyLoaderStatus, loadPullRequests } from '#/lib/pull-requests'

export const Route = createFileRoute('/open-source')({
  server: { middleware: [applyLoaderStatus] },
  loader: () => loadPullRequests(),
  head: () => ({ meta: [{ title: pageTitle('Open source') }] }),
  component: OpenSourcePage,
})

function OpenSourcePage() {
  const pullRequests = Route.useLoaderData() ?? []
  const pinned = pinnedPullRequests.map(({ title, detail, figure, url }) => ({
    title,
    url,
    status: pullRequests.find((pullRequest) => pullRequest.url === url)?.status,
    description: (
      <>
        {detail}{' '}
        {figure && (
          <b className="text-ink font-medium whitespace-nowrap">{figure}</b>
        )}
      </>
    ),
  }))
  const pinnedUrls = pinned.map(({ url }) => url)
  const recent = pullRequests.filter(
    ({ url, status }) => status !== 'closed' && !pinnedUrls.includes(url),
  )

  return (
    <DetailPage title="Open source">
      <p className="text-soft mt-1 text-center md:mt-3">
        Pull requests I've made to other people's projects
      </p>
      <PullRequestLists>
        <PullRequestList title="Pinned" pullRequests={pinned} />
        {recent.length > 0 && (
          <PullRequestList title="Recent" pullRequests={recent} />
        )}
      </PullRequestLists>
    </DetailPage>
  )
}
