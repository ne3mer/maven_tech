"use client";

import { ArrowRight, Menu, X } from "lucide-react";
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
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > 12);
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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
    <header
      className={cn(
        "sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow,backdrop-filter] duration-200",
        isScrolled
          ? "border-border-subtle bg-white/95 backdrop-blur-md shadow-card-subtle"
          : "border-border-subtle/80 bg-white"
      )}
    >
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

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 lg:gap-8"
          >
            <Suspense fallback={<NavLinksDesktopFallback />}>
              <NavLinksDesktop />
            </Suspense>

            <Button
              href="/contact"
              variant="primary"
              size="sm"
              className="group"
            >
              <span>Discuss Your Project</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                strokeWidth={1.75}
                aria-hidden="true"
              />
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
                className="group"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span>Discuss Your Project</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
