import { createFileRoute } from '@tanstack/react-router'
import DetailPage from '#/components/detail-page'
import ExternalLink from '#/components/external-link'
import WorkList from '#/components/work-list'
import { pageTitle } from '#/lib/constants'
import { referRushWork } from '#/lib/constants/experience'

export const Route = createFileRoute('/referrush')({
  head: () => ({ meta: [{ title: pageTitle('ReferRush') }] }),
  component: ReferRushPage,
})

function ReferRushPage() {
  return (
    <DetailPage title="ReferRush">
      <div className="mx-auto max-w-164 max-md:pb-6">
        <p className="text-soft mt-2 text-center text-balance md:mt-3">
          Referral and affiliate programs for Shopify brands
          <br />
          Intern, then <b className="text-ink font-medium">
            founding engineer
          </b>{' '}
          since Aug 2025
        </p>
        <WorkList work={referRushWork} />
        <p className="text-soft mt-(--work-gap) flex justify-between gap-x-6 *:py-1.5">
          <ExternalLink href="https://referrush.com/" className="text-link">
            referrush.com
          </ExternalLink>
          <span>430+ pull requests merged</span>
        </p>
      </div>
    </DetailPage>
  )
}
