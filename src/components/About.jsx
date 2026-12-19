import { CapabilityIcon } from './Icons';
import { Reveal } from './Reveal';

export function About({
  profile,
  aboutSkillGroups,
  education,
  memberships,
  capabilities,
}) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-[#17181b] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Centered Beyond-style heading with vertical red divider */}
        <Reveal className="flex flex-col items-center text-center">
          <h2
            id="about-heading"
            className="text-3xl font-bold tracking-tight text-white sm:text-4xl"
          >
            About Me
          </h2>
          <span
            aria-hidden="true"
            className="mt-4 block h-6 w-[2px] bg-[#d90b0b]"
          />
        </Reveal>

        {/* Three columns: Personal Info & Tags | Tall Portrait | Education & Memberships */}
        <div className="mt-10 grid items-start gap-10 lg:grid-cols-[1fr_320px_1fr] lg:gap-9">
          {/* Left Column: Summary, Personal Info, Skill Tags */}
          <Reveal>
            <h3 className="text-sm font-semibold tracking-wide text-white">
              Personal Info
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#a6aab2]">
              {profile.summary}
            </p>

            <dl className="mt-5 space-y-2 border-t border-[#2a2c32] pt-4 text-xs sm:text-sm">
              <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-2">
                <dt className="font-semibold text-[#e5e7eb] shrink-0">Location:</dt>
                <dd className="text-[#a6aab2]">{profile.locationShort}</dd>
              </div>
              <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-2">
                <dt className="font-semibold text-[#e5e7eb] shrink-0">Email:</dt>
                <dd>
                  <a
                    href={`mailto:${profile.email}`}
                    className="text-[#a6aab2] transition-colors hover:text-[#d90b0b]"
                  >
                    {profile.email}
                  </a>
                </dd>
              </div>
              <div className="flex flex-col gap-0.5">
                <dt className="font-semibold text-[#e5e7eb]">Looking for:</dt>
                <dd className="text-[#a6aab2]">{profile.lookingFor}</dd>
              </div>
            </dl>

            <div className="mt-6 border-t border-[#2a2c32] pt-5">
              <h3 className="text-sm font-semibold tracking-wide text-white">
                Skills &amp; tools
              </h3>
              <div className="mt-3 space-y-3">
                {aboutSkillGroups.map((group) => (
                  <div key={group.label}>
                    <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#d90b0b]">
                      {group.label}
                    </p>
                    <ul className="mt-1.5 flex flex-wrap gap-1.5">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="rounded-[2px] border border-[#2a2c32] bg-[#1b1c20] px-2 py-0.5 text-[11px] text-[#d0d3d9]"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Center Column: Tall crop portrait using <picture> */}
          <Reveal delay={80} className="mx-auto w-full max-w-[340px]">
            <div className="overflow-hidden rounded-[3px] border border-[#2a2c32] bg-[#121316]">
              <picture>
                <source
                  media="(max-width: 768px)"
                  srcSet={profile.heroMobile}
                />
                <img
                  src={profile.heroDesktop}
                  alt={profile.name}
                  width={profile.heroDesktopWidth}
                  height={profile.heroDesktopHeight}
                  loading="lazy"
                  className="aspect-[3/4] w-full object-cover object-[71%_20%]"
                />
              </picture>
            </div>
          </Reveal>

          {/* Right Column: Education & Memberships ("Jobs & Education" style) */}
          <Reveal delay={140}>
            <div id="education">
              <h3 className="text-sm font-semibold tracking-wide text-white">
                Education &amp; Memberships
              </h3>

              <ul className="mt-4 space-y-5">
                {education.map((edu) => (
                  <li
                    key={edu.degree}
                    className="border-l-2 border-[#2a2c32] pl-4 transition-colors duration-200 hover:border-[#d90b0b]"
                  >
                    <p className="text-[11px] font-medium tracking-[0.06em] text-[#a6aab2]">
                      {edu.period}
                    </p>
                    <h4 className="mt-0.5 text-sm font-semibold text-[#d90b0b]">
                      {edu.degree}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-[#e5e7eb]">
                      {edu.institution}
                    </p>
                    {edu.note && (
                      <p className="mt-1.5 text-xs leading-relaxed text-[#a6aab2]">
                        {edu.note}
                      </p>
                    )}
                  </li>
                ))}
              </ul>

              <ul className="mt-5 space-y-4 border-t border-[#2a2c32] pt-5">
                {memberships.map((item) => (
                  <li
                    key={item.title}
                    className="border-l-2 border-[#2a2c32] pl-4 transition-colors duration-200 hover:border-[#d90b0b]"
                  >
                    <p className="text-[11px] font-medium tracking-[0.06em] text-[#a6aab2]">
                      {item.period}
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-[#d90b0b]">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#a6aab2]">
                      {item.detail}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* Three numbered capability cards (01, 02, 03) with folded bottom-right corner */}
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {capabilities.map((cap, idx) => (
            <Reveal key={cap.number} delay={idx * 70}>
              <article className="dark-card corner-fold flex h-full flex-col p-7">
                <div className="flex items-start justify-between">
                  <span className="text-4xl font-bold leading-none tracking-tight text-[#d90b0b]">
                    {cap.number}
                  </span>
                  <CapabilityIcon
                    name={cap.icon}
                    className="h-9 w-9 text-[#5a5e69]"
                  />
                </div>
                <h3 className="mt-6 text-base font-semibold text-white">
                  {cap.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#a6aab2]">
                  {cap.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
