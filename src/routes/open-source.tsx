import { createFileRoute } from '@tanstack/react-router'
import DetailPage from '#/components/detail-page'
import FactList from '#/components/fact-list'
import { pageTitle } from '#/lib/constants'
import { pullRequests } from '#/lib/constants/open-source'

export const Route = createFileRoute('/open-source')({
  head: () => ({ meta: [{ title: pageTitle('Open source') }] }),
  component: OpenSourcePage,
})

function OpenSourcePage() {
  return (
    <DetailPage title="Open source">
      <p className="text-soft mt-1 text-center md:mt-3">
        Pull requests to Cap and T3 Code
      </p>
      <FactList sections={pullRequests} />
    </DetailPage>
  )
}
