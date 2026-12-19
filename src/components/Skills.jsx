import { Reveal } from './Reveal';

export function Skills({ skillGroups }) {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="bg-[#17181b] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <span className="section-eyebrow">Technical Stack</span>
          <h2
            id="skills-heading"
            className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl"
          >
            Skills
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {skillGroups.map((group, idx) => (
            <Reveal key={group.title} delay={idx * 60}>
              <div className="dark-card h-full p-6 sm:p-7">
                <h3 className="text-sm font-semibold uppercase tracking-[0.08em] text-[#d90b0b]">
                  {group.title}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-[2px] border border-[#2a2c32] bg-[#121316] px-3 py-1.5 text-xs font-medium text-[#d8dbe0]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
