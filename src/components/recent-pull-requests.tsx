import ExternalLink from '#/components/external-link'
import PullRequestStatus from '#/components/pull-request-status'
import type { PullRequest } from '#/types'

/**
 * Goes inside a FactList and follows its two columns. The titles come from
 * GitHub and can be long, so they wrap instead of moving the columns.
 */
export default function RecentPullRequests({
  pullRequests,
}: {
  pullRequests: PullRequest[]
}) {
  return (
    <section className="mt-(--recent-top) pb-(--recent-top) md:col-span-full md:grid md:grid-cols-subgrid">
      <h2 className="text-label text-soft md:text-right">Recent</h2>
      <ul className="md:col-span-full md:grid md:grid-cols-subgrid">
        {pullRequests.map(({ title, url, status }) => (
          <li
            key={url}
            className="mt-3.5 md:col-span-full md:grid md:grid-cols-subgrid md:items-baseline"
          >
            <p className="text-balance md:col-start-2 md:-mr-7 md:text-pretty md:contain-inline-size lg:-mr-24">
              <ExternalLink href={url} className="text-link">
                {title}
              </ExternalLink>
            </p>
            <p className="text-soft text-[0.9375rem] md:col-start-1 md:row-start-1 md:-ml-7 md:text-right md:contain-inline-size">
              <PullRequestStatus url={url} status={status} />
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}
