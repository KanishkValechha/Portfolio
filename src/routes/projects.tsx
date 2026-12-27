import { createFileRoute } from '@tanstack/react-router'
import DetailPage from '#/components/detail-page'
import ProjectList from '#/components/project-list'
import { pageTitle } from '#/lib/constants'
import { projects } from '#/lib/constants/projects'

export const Route = createFileRoute('/projects')({
  head: () => ({ meta: [{ title: pageTitle('Projects') }] }),
  component: ProjectsPage,
})

function ProjectsPage() {
  return (
    <DetailPage title="Projects">
      <ProjectList projects={projects} />
    </DetailPage>
  )
}
