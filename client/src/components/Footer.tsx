import Link from "next/link";
import { MavenLogo } from "@/components/MavenLogo";
import { FOOTER_NAV_LINKS, LEGAL_LINKS } from "@/data/navigation";
import { SITE_CONFIG } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-deep-navy text-white border-t border-border-dark">
      <div className="container-site py-18 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-8">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <Link
              href="/"
              aria-label="Maven Tech home"
              className="inline-flex items-center rounded-control py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bright-teal"
            >
              <MavenLogo variant="light" size="md" />
            </Link>
            <p className="max-w-sm text-sm leading-[1.65] text-on-dark-muted">
              Hungary-based software development partner for digital agencies
              and growing businesses.
            </p>
            <div className="pt-1">
              <a
                href={SITE_CONFIG.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="MavenTech Computers Kft. on LinkedIn"
                className="inline-flex items-center gap-2 rounded-control border border-border-dark px-3 py-1.5 text-xs font-medium text-on-dark-muted transition-colors duration-150 hover:border-bright-teal/50 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bright-teal"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-3.5 w-3.5 text-bright-teal"
                  aria-hidden="true"
                >
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3 space-y-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.08em] text-bright-teal">
              Navigation
            </h2>
            <ul className="space-y-2.5">
              {FOOTER_NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-block text-sm text-on-dark-muted transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bright-teal rounded-[4px]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Company Column */}
          <div className="md:col-span-4 space-y-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.08em] text-bright-teal">
              Legal &amp; Company
            </h2>
            <div className="space-y-1 text-sm">
              <p className="font-medium text-white">
                {SITE_CONFIG.legalName}
              </p>
              <p className="text-on-dark-muted">Budapest, Hungary</p>
            </div>
            <ul className="pt-2 space-y-2.5">
              {LEGAL_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-block text-sm text-on-dark-muted transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bright-teal rounded-[4px]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border-dark flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs text-on-dark-muted">
          <p className="tabular-nums">
            &copy; 2026 {SITE_CONFIG.legalName} All rights reserved.
          </p>
          <p>
            Information on this site is provided for general reference; project
            terms are governed by written agreements.
          </p>
        </div>
      </div>
    </footer>
  );
}
