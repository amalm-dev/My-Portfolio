import { FileIcon, GitHubIcon, LinkedInIcon, MailIcon } from './Icons';

export function Hero({ profile }) {
  const heroVars = {
    '--hero-bg-desktop': `url("${profile.heroDesktop}")`,
    '--hero-bg-mobile': `url("${profile.heroMobile}")`,
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[96vh] w-full items-end justify-center overflow-hidden bg-[#121316] pt-[300px] pb-14 sm:min-h-[94vh] sm:items-center sm:pt-28 sm:pb-16"
    >
      {/* Responsive WebP background layer positioned below fixed navbar */}
      <div
        aria-hidden="true"
        style={heroVars}
        className="hero-bg pointer-events-none absolute inset-x-0 top-16 bottom-0 md:top-10"
      />
      {/* Dark atmospheric overlay for crisp text legibility while preserving face */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0f1013]/75 via-[#121316]/68 to-[#17181b]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#121316]/25"
      />

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-4 text-center sm:px-6">
        <p className="text-lg font-medium tracking-[0.06em] text-[#e5e7eb] sm:text-2xl">
          {profile.greeting}
        </p>

        <h1 className="mt-2 text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-6xl lg:text-[64px]">
          {profile.heroHeadline}
        </h1>

        <p className="mt-5 inline-block border border-white/25 bg-[#121316]/65 px-4 py-2 text-[10px] font-medium tracking-[0.2em] text-[#f0f2f5] uppercase sm:px-6 sm:text-xs">
          {profile.tagline}
        </p>

        {/* Social icons */}
        <ul className="mt-7 flex items-center gap-5" aria-label="Social links">
          <li>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#121316]/55 text-[#f0f2f5] transition-colors duration-200 hover:border-[#d90b0b] hover:bg-[#d90b0b] hover:text-white"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
          </li>
          <li>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#121316]/55 text-[#f0f2f5] transition-colors duration-200 hover:border-[#d90b0b] hover:bg-[#d90b0b] hover:text-white"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
          </li>
          <li>
            <a
              href={`mailto:${profile.email}`}
              aria-label={`Email ${profile.email}`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#121316]/55 text-[#f0f2f5] transition-colors duration-200 hover:border-[#d90b0b] hover:bg-[#d90b0b] hover:text-white"
            >
              <MailIcon className="h-4 w-4" />
            </a>
          </li>
        </ul>

        {/* Primary & Secondary CTAs */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a href="#projects" className="btn-red">
            View Projects
          </a>
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            <FileIcon className="h-3.5 w-3.5" />
            Resume (PDF)
          </a>
        </div>
      </div>
    </section>
  );
}
