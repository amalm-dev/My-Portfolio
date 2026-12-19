import { GitHubIcon, LinkedInIcon, MailIcon } from './Icons';

export function Footer({ profile }) {
  return (
    <footer className="border-t border-[#2a2c32] bg-[#0e0f12] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center px-4 text-center sm:px-6">
        <a
          href="#home"
          className="brand-wordmark text-lg text-[#f5f5f5] hover:text-white"
        >
          {profile.brandMark.slice(0, 1)}
          <span className="text-[#d90b0b]">{profile.brandMark.slice(1, 2)}</span>
          {profile.brandMark.slice(2)}
          <span className="text-[#d90b0b]">.</span>
        </a>

        <ul className="mt-5 flex items-center gap-4" aria-label="Footer social links">
          <li>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#2a2c32] text-[#a6aab2] transition-colors duration-200 hover:border-[#d90b0b] hover:bg-[#d90b0b] hover:text-white"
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
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#2a2c32] text-[#a6aab2] transition-colors duration-200 hover:border-[#d90b0b] hover:bg-[#d90b0b] hover:text-white"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
          </li>
          <li>
            <a
              href={`mailto:${profile.email}`}
              aria-label={`Email ${profile.email}`}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#2a2c32] text-[#a6aab2] transition-colors duration-200 hover:border-[#d90b0b] hover:bg-[#d90b0b] hover:text-white"
            >
              <MailIcon className="h-4 w-4" />
            </a>
          </li>
        </ul>

        <p className="mt-5 text-xs text-[#8d929d]">
          © 2026 {profile.name}
        </p>
      </div>
    </footer>
  );
}
