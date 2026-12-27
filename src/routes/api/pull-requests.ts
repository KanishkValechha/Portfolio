import { createFileRoute } from '@tanstack/react-router'
import { getPullRequests } from '#/lib/pull-requests.server'

export const Route = createFileRoute('/api/pull-requests')({
  server: {
    handlers: {
      GET: async () => {
        const { pullRequests, status } = await getPullRequests()
        return Response.json(pullRequests, { status })
      },
    },
  },
})
