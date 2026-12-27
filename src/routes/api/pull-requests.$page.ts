import { createFileRoute } from '@tanstack/react-router'
import { MAX_PAGES } from '#/lib/github'
import { getPullRequests } from '#/lib/pull-requests.server'

export const Route = createFileRoute('/api/pull-requests/$page')({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const page = Number(params.page)
        if (!Number.isInteger(page) || page < 1 || page > MAX_PAGES) {
          return new Response('Not found', { status: 404 })
        }

        const { result, status } = await getPullRequests(page)
        return Response.json(result, { status })
      },
    },
  },
})
