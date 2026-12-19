import { LinkIcon, MailIcon, MapPinIcon } from './Icons';
import { Reveal } from './Reveal';

export function Contact({ profile }) {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[#121316] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <span className="section-eyebrow">Get In Touch</span>
          <h2
            id="contact-heading"
            className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl"
          >
            Contact Me
          </h2>
        </Reveal>

        {/* Three info boxes styled like Beyond (Location, Email, Links — NO phone box) */}
        <Reveal className="mt-10">
          <div className="grid divide-y divide-[#2a2c32] rounded-[3px] border border-[#2a2c32] bg-[#17181b] md:grid-cols-3 md:divide-x md:divide-y-0">
            {/* Location */}
            <div className="flex flex-col items-center px-6 py-8 text-center">
              <MapPinIcon className="h-7 w-7 text-[#d90b0b]" />
              <h3 className="mt-3 text-sm font-semibold text-white">
                Location:
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#a6aab2] sm:text-sm">
                {profile.location}
              </p>
            </div>

            {/* Email */}
            <div className="flex flex-col items-center px-6 py-8 text-center">
              <MailIcon className="h-7 w-7 text-[#d90b0b]" />
              <h3 className="mt-3 text-sm font-semibold text-white">
                Email Address:
              </h3>
              <a
                href={`mailto:${profile.email}`}
                className="mt-1.5 text-xs text-[#d0d3d9] underline decoration-[#d90b0b]/60 underline-offset-4 transition-colors hover:text-[#d90b0b] sm:text-sm"
              >
                {profile.email}
              </a>
            </div>

            {/* Links */}
            <div className="flex flex-col items-center px-6 py-8 text-center">
              <LinkIcon className="h-7 w-7 text-[#d90b0b]" />
              <h3 className="mt-3 text-sm font-semibold text-white">
                Links:
              </h3>
              <div className="mt-1.5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs sm:text-sm">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#d0d3d9] underline decoration-[#d90b0b]/60 underline-offset-4 transition-colors hover:text-[#d90b0b]"
                >
                  GitHub
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#d0d3d9] underline decoration-[#d90b0b]/60 underline-offset-4 transition-colors hover:text-[#d90b0b]"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Direct mailto CTA button (no form backend) */}
        <Reveal delay={80} className="mt-9 flex flex-col items-center text-center">
          <p className="text-xs text-[#a6aab2] sm:text-sm">
            {profile.lookingFor}
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="btn-red mt-5 w-full max-w-md"
          >
            <MailIcon className="h-4 w-4" />
            Send Email
          </a>
        </Reveal>
      </div>
    </section>
  );
}
