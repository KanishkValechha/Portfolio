import { useState } from 'react'
import ExpandIcon from '#/components/expand-icon'
import ProjectPanel from '#/components/project-panel'
import type { Project } from '#/types'

/**
 * On phones this is an accordion. On wider screens the names stay on the left
 * and every panel shares the space on the right, where only the open one shows.
 */
export default function ProjectList({ projects }: { projects: Project[] }) {
  const [openId, setOpenId] = useState(projects[0].id)

  return (
    <ul
      className="mx-auto mt-(--projects-top) max-w-[clamp(21.5rem,160vh-43rem,27rem)] md:grid md:max-w-none md:grid-cols-[11rem_max(16rem,min(36rem,100vw-18rem,(100vh-22.75rem)*1.6))] md:justify-center md:gap-x-12"
      style={{ gridTemplateRows: `repeat(${projects.length}, auto) 1fr` }}
    >
      {projects.map((project) => {
        const isOpen = project.id === openId

        return (
          <li key={project.id} className="md:contents">
            <h2 className="md:text-right">
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={project.id}
                onClick={() => setOpenId(project.id)}
                className="group text-soft hover:text-ink aria-expanded:text-ink flex min-h-11 w-full items-center justify-between py-[0.4rem] text-[1.25rem] font-medium tracking-[-0.012em] transition-colors md:inline-block md:min-h-0 md:w-auto md:text-[1.375rem]"
              >
                {project.name}
                <span className="md:hidden">
                  <ExpandIcon />
                </span>
              </button>
            </h2>
            <div
              id={project.id}
              className={`ease-smooth grid transition-[grid-template-rows,opacity,visibility] duration-300 md:col-start-2 md:row-span-full md:grid-rows-[1fr] ${
                isOpen
                  ? 'grid-rows-[1fr]'
                  : 'invisible grid-rows-[0fr] opacity-0'
              }`}
            >
              <ProjectPanel project={project} isOpen={isOpen} />
            </div>
          </li>
        )
      })}
    </ul>
  )
}
