import type { PullRequest } from '#/types'

interface PullRequestStatusProps {
  url: string
  /** Missing when GitHub couldn't be reached. */
  status?: PullRequest['status']
}

/** The repository, and whether the pull request is merged. */
export default function PullRequestStatus({
  url,
  status,
}: PullRequestStatusProps) {
  const repo = new URL(url).pathname.split('/').slice(1, 3).join('/')

  return (
    <>
      {repo},{' '}
      <span className={status === 'merged' ? 'text-ink' : undefined}>
        {status ?? 'status on GitHub'}
      </span>
    </>
  )
}
