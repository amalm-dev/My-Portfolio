import { useState } from 'react';
import { CapabilityIcon } from './Icons';
import { Reveal } from './Reveal';

function ChevronIcon({ expanded, className = '' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`h-4 w-4 shrink-0 transition-transform duration-300 ease-in-out motion-reduce:transition-none ${
        expanded ? 'rotate-180' : 'rotate-0'
      } ${className}`}
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function Projects({ filters, featuredProject, otherProjects }) {
  const sortedOtherProjects = [...otherProjects].sort((a, b) =>
    (b.sortDate || '').localeCompare(a.sortDate || '')
  );
  const allProjects = [featuredProject, ...sortedOtherProjects];
  const hasRecent = allProjects.some((p) => p.recent);
  const availableCategories = new Set(allProjects.map((p) => p.category));
  const visibleFilters = filters.filter((filter) => {
    if (filter === 'Recent') return hasRecent;
    if (filter === 'All') return true;
    return availableCategories.has(filter);
  });

  const [activeFilter, setActiveFilter] = useState(
    hasRecent ? 'Recent' : 'All'
  );
  const [expandedCards, setExpandedCards] = useState({});

  const toggleCard = (id) => {
    setExpandedCards((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleCardClick = (id) => {
    if (window.getSelection()?.toString()) return;
    toggleCard(id);
  };

  const handleCardKeyDown = (e, id) => {
    if (e.target !== e.currentTarget) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleCard(id);
    }
  };

  const showFeatured =
    activeFilter === 'All' ||
    (activeFilter === 'Recent' && featuredProject.recent) ||
    featuredProject.category === activeFilter;
  const visibleProjects =
    activeFilter === 'All'
      ? sortedOtherProjects
      : activeFilter === 'Recent'
        ? sortedOtherProjects.filter((p) => p.recent)
        : sortedOtherProjects.filter((p) => p.category === activeFilter);

  const featuredRepoUrl = featuredProject.repoUrl?.trim();
  const isFeaturedExpanded = Boolean(expandedCards[featuredProject.id]);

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
          {visibleFilters.map((filter) => {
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

        {/* Flagship wide card (collapsed by default, tap/click anywhere on card to toggle) */}
        {showFeatured && (
          <Reveal className="mt-9">
            <article
              role="button"
              tabIndex={0}
              aria-expanded={isFeaturedExpanded}
              aria-controls={`details-${featuredProject.id}`}
              onClick={() => handleCardClick(featuredProject.id)}
              onKeyDown={(e) => handleCardKeyDown(e, featuredProject.id)}
              className="dark-card cursor-pointer p-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff4a4a] sm:p-8 lg:p-10"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="rounded-[2px] bg-[#d90b0b] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-white">
                    {featuredProject.category}
                  </span>
                  <span className="text-xs font-medium text-[#a6aab2]">
                    {featuredProject.year}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  {featuredRepoUrl && (
                    <a
                      href={featuredRepoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      onKeyDown={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#2a2c32] bg-[#141519] px-3 py-1.5 text-xs font-medium text-[#d8dbe0] transition-colors duration-200 hover:border-[#d90b0b] hover:text-[#f04242]"
                    >
                      View on GitHub →
                    </a>
                  )}
                  <ChevronIcon
                    expanded={isFeaturedExpanded}
                    className="text-[#a6aab2]"
                  />
                </div>
              </div>

              <h3 className="mt-4 text-xl font-bold leading-snug text-white sm:text-2xl lg:text-[26px]">
                {featuredProject.title}
              </h3>
              <p className="mt-1.5 text-sm text-[#a6aab2]">
                {featuredProject.context}
              </p>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#b7bbc2]">
                {featuredProject.summary}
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

              <div
                id={`details-${featuredProject.id}`}
                aria-hidden={!isFeaturedExpanded}
                className={`grid transition-[grid-template-rows,opacity,visibility,margin] duration-300 ease-in-out motion-reduce:transition-none ${
                  isFeaturedExpanded
                    ? 'visible mt-7 grid-rows-[1fr] opacity-100'
                    : 'invisible mt-0 grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="overflow-hidden">
                  <div className="grid gap-8 border-t border-[#2a2c32] pt-6 lg:grid-cols-[1fr_300px] lg:items-start">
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
                                  row.highlight ? 'text-[#f04242]' : 'text-white'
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
                </div>
              </div>
            </article>
          </Reveal>
        )}

        {/* Grid of other projects (collapsed by default, tap/click anywhere on card to toggle) */}
        {visibleProjects.length > 0 && (
          <div className="mt-8 grid items-start gap-6 sm:grid-cols-2 lg:grid-cols-2">
            {visibleProjects.map((project, idx) => {
              const repoUrl = project.repoUrl?.trim();
              const isExpanded = Boolean(expandedCards[project.id]);
              return (
                <Reveal key={project.id} delay={idx * 60}>
                  <article
                    role="button"
                    tabIndex={0}
                    aria-expanded={isExpanded}
                    aria-controls={`details-${project.id}`}
                    onClick={() => handleCardClick(project.id)}
                    onKeyDown={(e) => handleCardKeyDown(e, project.id)}
                    className="dark-card flex cursor-pointer flex-col overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff4a4a]"
                  >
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
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#f04242]">
                          {project.period}
                        </p>
                        <ChevronIcon
                          expanded={isExpanded}
                          className="text-[#a6aab2]"
                        />
                      </div>
                      <h3 className="mt-1.5 text-base font-semibold leading-snug text-white">
                        {project.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#a6aab2]">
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

                      {repoUrl && (
                        <div className="mt-4">
                          <a
                            href={repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            onKeyDown={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#2a2c32] bg-[#141519] px-3 py-1.5 text-xs font-medium text-[#d8dbe0] transition-colors duration-200 hover:border-[#d90b0b] hover:text-[#f04242]"
                          >
                            View on GitHub →
                          </a>
                        </div>
                      )}

                      {project.details?.length > 0 && (
                        <div
                          id={`details-${project.id}`}
                          aria-hidden={!isExpanded}
                          className={`grid transition-[grid-template-rows,opacity,visibility,margin] duration-300 ease-in-out motion-reduce:transition-none ${
                            isExpanded
                              ? 'visible mt-5 grid-rows-[1fr] opacity-100'
                              : 'invisible mt-0 grid-rows-[0fr] opacity-0'
                          }`}
                        >
                          <div className="overflow-hidden">
                            <ul className="space-y-2.5 border-t border-[#2a2c32] pt-4 text-sm leading-relaxed text-[#b7bbc2]">
                              {project.details.map((detail) => (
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
                          </div>
                        </div>
                      )}
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
