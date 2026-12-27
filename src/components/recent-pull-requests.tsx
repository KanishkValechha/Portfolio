import ExternalLink from '#/components/external-link'
import PullRequestNumber from '#/components/pull-request-number'
import { repoName } from '#/lib/github'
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
    <section className="mt-(--recent-top) pb-(--recent-top) text-left max-md:grid max-md:grid-cols-[auto_1fr] max-md:gap-x-4 md:col-span-full md:grid md:grid-cols-subgrid">
      <h2 className="text-label text-soft max-md:col-span-full max-md:text-center md:text-right">
        Recent
      </h2>
      <ul className="col-span-full grid grid-cols-subgrid">
        {pullRequests.map(({ title, url, status }) => (
          <li
            key={url}
            className="col-span-full mt-3 grid grid-cols-subgrid items-baseline"
          >
            <span className="text-right text-[0.9375rem]">
              <PullRequestNumber url={url} status={status} />
            </span>
            <p className="text-soft text-pretty contain-inline-size md:-mr-7 lg:-mr-40">
              <ExternalLink href={url} className="text-link">
                {title}
              </ExternalLink>{' '}
              <span className="ml-1 text-[0.9375rem] whitespace-nowrap">
                {repoName(url)}
              </span>
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}
