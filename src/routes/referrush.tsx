import { createFileRoute } from '@tanstack/react-router'
import DetailPage from '#/components/detail-page'
import ExternalLink from '#/components/external-link'
import FactList from '#/components/fact-list'
import { pageTitle } from '#/lib/constants'
import { referRushWork } from '#/lib/constants/experience'

export const Route = createFileRoute('/referrush')({
  head: () => ({ meta: [{ title: pageTitle('ReferRush') }] }),
  component: ReferRushPage,
})

function ReferRushPage() {
  return (
    <DetailPage title="ReferRush">
      <p className="text-soft mt-1 text-center md:mt-3">
        Founding engineer, leading tech since Aug 2025
        <br />
        Software development intern from Mar 2025
      </p>
      <FactList sections={referRushWork} />
      <p className="text-soft mt-(--note-top) flex flex-wrap items-center justify-center gap-x-5">
        430 pull requests merged
        <ExternalLink
          href="https://referrush.com/"
          className="text-link py-(--note-link-padding)"
        >
          referrush.com
        </ExternalLink>
      </p>
    </DetailPage>
  )
}
