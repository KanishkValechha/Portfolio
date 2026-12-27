import { createFileRoute } from '@tanstack/react-router'
import ContactLinks from '#/components/contact-links'
import { InternshipRow, LinkRow } from '#/components/home-row'
import { profile } from '#/lib/constants'
import { internships } from '#/lib/constants/experience'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function HomePage() {
  return (
    <>
      <main className="ease-smooth flex-1 px-5 pt-(--home-top) transition-[padding] duration-300">
        <h1
          tabIndex={-1}
          className="text-title text-center leading-[1.1] font-semibold tracking-[-0.035em]"
        >
          {profile.name}
        </h1>
        <p className="text-soft mx-auto mt-3 max-w-140 text-center text-balance">
          {profile.intro}
        </p>

        <div className="ease-smooth mx-auto mt-(--home-gap) max-w-[27rem] transition-[margin] duration-300 md:w-[36rem] md:max-w-none">
          <h2 className="text-label text-soft mb-1 md:w-68 md:text-right">
            Work experience
          </h2>
          <LinkRow
            to="/referrush"
            name="ReferRush"
            headingLevel="h3"
            isCurrentJob
          >
            Founding engineer
          </LinkRow>
          {internships.map((internship) => (
            <InternshipRow key={internship.company} internship={internship} />
          ))}

          <div className="mt-[calc(var(--home-gap)/2)]">
            <LinkRow to="/projects" name="Projects" headingLevel="h2">
              Going Once, Clippond and more
            </LinkRow>
            {/* The first visit in a while gets an old list and starts a refresh, so ask early. */}
            <LinkRow
              to="/open-source"
              name="Open source"
              headingLevel="h2"
              preload="render"
            >
              My pull requests
            </LinkRow>
          </div>
        </div>
      </main>
      <ContactLinks />
    </>
  )
}
