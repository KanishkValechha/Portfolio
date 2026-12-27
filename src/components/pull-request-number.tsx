import type { PullRequest } from '#/types'

const statusColors = {
  open: 'text-open',
  merged: 'text-merged',
  closed: 'text-closed',
}

interface PullRequestNumberProps {
  url: string
  /** Missing when GitHub couldn't be reached, which leaves the number grey. */
  status?: PullRequest['status']
}

/** The number in GitHub's color for the status, which screen readers hear. */
export default function PullRequestNumber({
  url,
  status,
}: PullRequestNumberProps) {
  return (
    <span
      title={status}
      className={`font-medium tabular-nums ${status ? statusColors[status] : ''}`}
    >
      #{url.split('/').at(-1)}
      {status && <span className="sr-only"> {status}</span>}
    </span>
  )
}
