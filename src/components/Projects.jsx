import { useState } from 'react';
import { CapabilityIcon } from './Icons';
import { Reveal } from './Reveal';

export function Projects({ filters, featuredProject, otherProjects }) {
  const [activeFilter, setActiveFilter] = useState('All');

  const showFeatured =
    activeFilter === 'All' || featuredProject.category === activeFilter;
  const visibleProjects =
    activeFilter === 'All'
      ? otherProjects
      : otherProjects.filter((p) => p.category === activeFilter);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="bg-[#121316] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <span className="section-eyebrow">My Recent Work</span>
          <h2
            id="projects-heading"
            className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl"
          >
            Projects
          </h2>
        </Reveal>

        {/* Filter pills */}
        <div
          role="group"
          aria-label="Filter projects by category"
          className="mt-8 flex flex-wrap gap-2"
        >
          {filters.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveFilter(filter)}
                className={`rounded-full px-5 py-1.5 text-xs font-medium tracking-[0.06em] transition-colors duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-[#d90b0b] text-white'
                    : 'bg-transparent text-[#a6aab2] hover:bg-[#1b1c20] hover:text-white'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Featured wide card */}
        {showFeatured && (
          <Reveal className="mt-9">
            <article className="dark-card p-6 sm:p-8 lg:p-10">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="rounded-[2px] bg-[#d90b0b] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-white">
                    Featured · {featuredProject.category}
                  </span>
                  <span className="text-xs font-medium text-[#a6aab2]">
                    {featuredProject.year}
                  </span>
                </div>
              </div>

              <h3 className="mt-4 text-xl font-bold leading-snug text-white sm:text-2xl lg:text-[26px]">
                {featuredProject.title}
              </h3>
              <p className="mt-1.5 text-sm text-[#a6aab2]">
                {featuredProject.context}
              </p>

              <ul
                aria-label="Tools used"
                className="mt-4 flex flex-wrap gap-2"
              >
                {featuredProject.tools.map((tool) => (
                  <li
                    key={tool}
                    className="rounded-[2px] border border-[#2a2c32] bg-[#141519] px-2.5 py-1 text-xs font-medium text-[#d0d3d9]"
                  >
                    {tool}
                  </li>
                ))}
              </ul>

              <div className="mt-7 grid gap-8 lg:grid-cols-[1fr_300px] lg:items-start">
                <ul className="space-y-3 text-sm leading-relaxed text-[#b7bbc2]">
                  {featuredProject.details.map((detail) => (
                    <li key={detail.label} className="flex gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d90b0b]"
                      />
                      <span>
                        <strong className="font-semibold text-white">
                          {detail.label}:
                        </strong>{' '}
                        {detail.text}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* 3-sigma results table */}
                <div className="overflow-x-auto rounded-[3px] border border-[#2a2c32] bg-[#141519]">
                  <table className="w-full border-collapse text-sm">
                    <thead>
                      <tr className="border-b border-[#2a2c32] bg-[#18191e]">
                        <th
                          scope="col"
                          className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.08em] text-[#d0d3d9]"
                        >
                          Scheme
                        </th>
                        <th
                          scope="col"
                          className="px-4 py-3 text-right text-xs font-semibold tracking-[0.04em] text-[#d0d3d9]"
                        >
                          {featuredProject.resultsTable.columnTitle}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {featuredProject.resultsTable.rows.map((row) => (
                        <tr
                          key={row.scheme}
                          className="border-b border-[#2a2c32] last:border-b-0"
                        >
                          <td className="px-4 py-3 text-[#b7bbc2]">
                            {row.scheme}
                          </td>
                          <td
                            className={`px-4 py-3 text-right font-semibold tabular-nums ${
                              row.highlight ? 'text-[#d90b0b]' : 'text-white'
                            }`}
                          >
                            {row.value}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </article>
          </Reveal>
        )}

        {/* Grid of other projects */}
        {visibleProjects.length > 0 && (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
            {visibleProjects.map((project, idx) => (
              <Reveal key={project.id} delay={idx * 60}>
                <article className="dark-card flex h-full flex-col overflow-hidden">
                  {/* Subtle dark grid icon tile instead of stock photo */}
                  <div className="project-tile-bg flex h-32 items-center justify-between border-b border-[#2a2c32] px-6">
                    <span className="rounded-[2px] bg-[#d90b0b] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-white">
                      {project.category}
                    </span>
                    <CapabilityIcon
                      name={project.icon}
                      className="h-12 w-12 text-[#8d929d]"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#d90b0b]">
                      {project.period}
                    </p>
                    <h3 className="mt-1.5 text-base font-semibold leading-snug text-white">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#a6aab2]">
                      {project.description}
                    </p>
                    {project.tools.length > 0 && (
                      <ul
                        aria-label={`Tools for ${project.title}`}
                        className="mt-4 flex flex-wrap gap-1.5"
                      >
                        {project.tools.map((tool) => (
                          <li
                            key={tool}
                            className="rounded-[2px] border border-[#2a2c32] bg-[#141519] px-2 py-0.5 text-[11px] text-[#d0d3d9]"
                          >
                            {tool}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
