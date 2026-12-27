import { useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { flushSync } from 'react-dom'
import ExternalLink from '#/components/external-link'
import { repoName } from '#/lib/github'
import type { PullRequest } from '#/types'

const FIRST_COUNT = 10
const MORE_COUNT = 20

const statusColors = {
  open: 'text-open',
  merged: 'text-merged',
  closed: 'text-closed',
}

/** Lines up the numbers and titles of the lists inside it. */
export function PullRequestLists({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto mt-(--lists-top) grid max-w-164 grid-cols-[auto_1fr] gap-x-4 pb-(--lists-gap) md:gap-x-6">
      {children}
    </div>
  )
}

interface PullRequestListProps {
  title: string
  pullRequests: {
    title: string
    url: string
    /** Missing when GitHub couldn't be reached, which leaves the number grey. */
    status?: PullRequest['status']
    description?: ReactNode
  }[]
}

export function PullRequestList({ title, pullRequests }: PullRequestListProps) {
  const [visibleCount, setVisibleCount] = useState(FIRST_COUNT)
  const list = useRef<HTMLUListElement>(null)

  function loadMore() {
    flushSync(() => setVisibleCount(visibleCount + MORE_COUNT))
    // Keyboard users carry on from the first new one, as the button may be gone.
    const firstNew = list.current?.children[visibleCount]
    firstNew?.querySelector('a')?.focus({ preventScroll: true })
  }

  return (
    <section className="col-span-full grid grid-cols-subgrid not-first:mt-(--lists-gap)">
      <h2 className="text-label text-soft col-span-full mb-1.5">{title}</h2>
      <ul ref={list} className="col-span-full grid grid-cols-subgrid">
        {pullRequests.slice(0, visibleCount).map((pullRequest) => (
          <li
            key={pullRequest.url}
            className="col-span-full grid grid-cols-subgrid"
          >
            <PullRequestRow {...pullRequest} />
          </li>
        ))}
      </ul>
      {pullRequests.length > visibleCount && (
        <button
          type="button"
          onClick={loadMore}
          className="text-soft hover:text-ink col-start-2 min-h-11 justify-self-start transition-colors"
        >
          Load more
        </button>
      )}
    </section>
  )
}

function PullRequestRow({
  title,
  url,
  status,
  description,
}: PullRequestListProps['pullRequests'][number]) {
  return (
    <ExternalLink
      href={url}
      className="group col-span-full grid grid-cols-subgrid items-baseline py-2 md:py-1.5"
    >
      <span
        title={status}
        className={`text-[0.9375rem] tabular-nums ${status ? statusColors[status] : 'text-soft'}`}
      >
        #{url.split('/').at(-1)}
        {status && <span className="sr-only"> {status}</span>}
      </span>
      <span className="text-pretty md:flex md:items-baseline md:justify-between md:gap-x-6">
        <span
          className={`decoration-line underline-offset-4 group-hover:underline ${description ? 'text-[1.0625rem] font-medium tracking-[-0.012em] md:text-[1.1875rem]' : ''}`}
        >
          {title}
        </span>{' '}
        <span className="text-soft ml-1 text-[0.9375rem] whitespace-nowrap">
          {repoName(url)}
        </span>
      </span>
      {description && (
        <span className="text-soft col-start-2 pb-1 text-[0.9375rem] md:pb-1.5 md:text-[length:inherit]">
          {description}
        </span>
      )}
    </ExternalLink>
  )
}
