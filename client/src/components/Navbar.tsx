"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { MavenLogo } from "@/components/MavenLogo";
import { Button } from "@/components/ui/Button";
import { PRIMARY_NAV_LINKS } from "@/data/navigation";
import { cn } from "@/lib/cn";

function NavLinksDesktop() {
  const pathname = usePathname();

  return (
    <ul className="flex items-center gap-1 lg:gap-2">
      {PRIMARY_NAV_LINKS.map((item) => {
        const isActive =
          pathname === item.href || pathname.startsWith(`${item.href}/`);

        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "inline-flex items-center rounded-control px-3 py-2 text-sm font-medium transition-colors duration-150",
                isActive
                  ? "text-tech-teal bg-light-surface"
                  : "text-deep-navy hover:text-tech-teal hover:bg-light-surface/70"
              )}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function NavLinksDesktopFallback() {
  return (
    <ul className="flex items-center gap-1 lg:gap-2">
      {PRIMARY_NAV_LINKS.map((item) => (
        <li key={item.href}>
          <Link
            href={item.href}
            className="inline-flex items-center rounded-control px-3 py-2 text-sm font-medium text-deep-navy hover:text-tech-teal hover:bg-light-surface/70 transition-colors duration-150"
          >
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

function MobileNavLinks({ onNavigate }: { onNavigate: () => void }) {
  const pathname = usePathname();

  return (
    <ul className="space-y-1">
      {PRIMARY_NAV_LINKS.map((item) => {
        const isActive =
          pathname === item.href || pathname.startsWith(`${item.href}/`);

        return (
          <li key={item.href}>
            <Link
              href={item.href}
              onClick={onNavigate}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "flex items-center justify-between rounded-control px-3 py-2.5 text-sm font-medium transition-colors duration-150",
                isActive
                  ? "bg-light-surface text-tech-teal"
                  : "text-deep-navy hover:bg-light-surface hover:text-tech-teal"
              )}
            >
              <span>{item.label}</span>
              {isActive && (
                <span
                  className="h-1.5 w-1.5 rounded-full bg-bright-teal"
                  aria-hidden="true"
                />
              )}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-border-subtle bg-white">
      <div className="container-site">
        <div className="flex h-[72px] items-center justify-between gap-6">
          <Link
            href="/"
            aria-label="Maven Tech home"
            className="inline-flex items-center rounded-control py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tech-teal"
            onClick={() => setMobileMenuOpen(false)}
          >
            <MavenLogo variant="dark" size="md" />
          </Link>

          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6 lg:gap-8">
            <Suspense fallback={<NavLinksDesktopFallback />}>
              <NavLinksDesktop />
            </Suspense>

            <Button href="/contact" variant="primary" size="sm">
              Discuss Your Project
            </Button>
          </nav>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-control border border-border-subtle bg-white text-deep-navy transition-colors duration-150 hover:bg-light-surface md:hidden cursor-pointer"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={
              mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-border-subtle bg-white md:hidden"
        >
          <nav
            aria-label="Mobile navigation"
            className="container-site py-4 space-y-4"
          >
            <Suspense fallback={null}>
              <MobileNavLinks onNavigate={() => setMobileMenuOpen(false)} />
            </Suspense>

            <div className="pt-3 border-t border-border-subtle">
              <Button
                href="/contact"
                variant="primary"
                size="md"
                fullWidth
                onClick={() => setMobileMenuOpen(false)}
              >
                Discuss Your Project
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
