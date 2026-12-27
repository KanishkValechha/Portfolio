import { createFileRoute } from '@tanstack/react-router'
import DetailPage from '#/components/detail-page'
import FactList from '#/components/fact-list'
import PullRequestNumber from '#/components/pull-request-number'
import RecentPullRequests from '#/components/recent-pull-requests'
import { pageTitle } from '#/lib/constants'
import { pinnedPullRequests } from '#/lib/constants/open-source'
import { repoName } from '#/lib/github'
import { applyLoaderStatus, loadPullRequests } from '#/lib/pull-requests'

export const Route = createFileRoute('/open-source')({
  server: { middleware: [applyLoaderStatus] },
  loader: () => loadPullRequests(),
  head: () => ({ meta: [{ title: pageTitle('Open source') }] }),
  component: OpenSourcePage,
})

function OpenSourcePage() {
  const pullRequests = Route.useLoaderData() ?? []
  const pinnedUrls = pinnedPullRequests.map(({ url }) => url)
  const recent = pullRequests.filter(
    ({ url, status }) => status !== 'closed' && !pinnedUrls.includes(url),
  )
  const pinned = pinnedPullRequests.map((fact) => ({
    ...fact,
    note: (
      <>
        <PullRequestNumber
          url={fact.url}
          status={pullRequests.find(({ url }) => url === fact.url)?.status}
        />{' '}
        {repoName(fact.url)}
      </>
    ),
  }))

  return (
    <DetailPage title="Open source">
      <p className="text-soft mt-1 text-center md:mt-3">
        Pull requests I've made to other people's projects
      </p>
      <FactList sections={[{ title: 'Pinned', facts: pinned }]}>
        {recent.length > 0 && <RecentPullRequests pullRequests={recent} />}
      </FactList>
    </DetailPage>
  )
}
