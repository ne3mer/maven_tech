"use client";

import { ArrowRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import { MavenLogo } from "@/components/MavenLogo";
import { EASE_OUT_EXPO } from "@/components/motion/MotionPrimitives";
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
                "inline-flex items-center rounded-control px-3 py-2 text-sm font-medium transition-colors duration-200",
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
            className="inline-flex items-center rounded-control px-3 py-2 text-sm font-medium text-deep-navy hover:text-tech-teal hover:bg-light-surface/70 transition-colors duration-200"
          >
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

function RouteChangeCloser({ onRouteChange }: { onRouteChange: () => void }) {
  const pathname = usePathname();
  const prevPathnameRef = useRef(pathname);

  useEffect(() => {
    if (prevPathnameRef.current !== pathname) {
      prevPathnameRef.current = pathname;
      onRouteChange();
    }
  }, [pathname, onRouteChange]);

  return null;
}

function MobileEditorialNavLinks({ onNavigate }: { onNavigate: () => void }) {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();

  return (
    <ul className="divide-y divide-slate-200/70 border-t border-b border-slate-200/70">
      {PRIMARY_NAV_LINKS.map((item, index) => {
        const isActive =
          pathname === item.href || pathname.startsWith(`${item.href}/`);
        const indexLabel = `0${index + 1}`;

        return (
          <motion.li
            key={item.href}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: 8 }}
            transition={{
              duration: 0.46,
              delay: prefersReducedMotion ? 0 : 0.06 + index * 0.055,
              ease: EASE_OUT_EXPO,
            }}
          >
            <Link
              href={item.href}
              onClick={onNavigate}
              aria-current={isActive ? "page" : undefined}
              className="group flex items-center justify-between gap-4 py-4 active:opacity-75 transition-opacity"
            >
              <span className="flex items-baseline gap-4">
                <span className="font-mono text-xs font-medium tabular-nums text-tech-teal">
                  {indexLabel}
                </span>
                <span
                  className={cn(
                    "text-3xl font-semibold tracking-tight leading-[1.15] transition-colors duration-200",
                    isActive
                      ? "text-tech-teal"
                      : "text-deep-navy group-hover:text-tech-teal"
                  )}
                >
                  {item.label}
                </span>
              </span>

              <span className="flex items-center gap-2.5 shrink-0">
                {isActive && (
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-bright-teal"
                    aria-hidden="true"
                  />
                )}
                <ArrowRight
                  className={cn(
                    "h-5 w-5 transition-all duration-300 ease-out",
                    isActive
                      ? "text-tech-teal opacity-100 translate-x-0"
                      : "text-tech-teal/70 opacity-45 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-active:opacity-100 group-active:translate-x-0"
                  )}
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
              </span>
            </Link>
          </motion.li>
        );
      })}
    </ul>
  );
}

function MobileEditorialNavFallback({
  onNavigate,
}: {
  onNavigate: () => void;
}) {
  return (
    <ul className="divide-y divide-slate-200/70 border-t border-b border-slate-200/70">
      {PRIMARY_NAV_LINKS.map((item, index) => (
        <li key={item.href}>
          <Link
            href={item.href}
            onClick={onNavigate}
            className="flex items-center justify-between gap-4 py-4"
          >
            <span className="flex items-baseline gap-4">
              <span className="font-mono text-xs font-medium tabular-nums text-tech-teal">
                0{index + 1}
              </span>
              <span className="text-3xl font-semibold tracking-tight text-deep-navy">
                {item.label}
              </span>
            </span>
            <ArrowRight
              className="h-5 w-5 text-tech-teal/60"
              strokeWidth={1.6}
              aria-hidden="true"
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > 12);
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock background scroll & close on Escape while mobile drawer is open
  useEffect(() => {
    if (!mobileMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <Suspense fallback={null}>
        <RouteChangeCloser onRouteChange={() => setMobileMenuOpen(false)} />
      </Suspense>

      <header
        className={cn(
          "sticky top-0 z-50 border-b transition-[background-color,border-color,box-shadow,backdrop-filter] duration-200",
          mobileMenuOpen
            ? "border-slate-200/70 bg-white/96 backdrop-blur-2xl"
            : isScrolled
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

            {/* Custom Architectural Two-Line Animated Trigger (44x44px Touch Target) */}
            <button
              type="button"
              className={cn(
                "group relative inline-flex h-11 w-11 items-center justify-center rounded-control border transition-colors duration-200 md:hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tech-teal",
                mobileMenuOpen
                  ? "border-bright-teal/55 bg-ice-teal/45"
                  : "border-border-subtle/85 bg-white hover:border-bright-teal/55 active:border-bright-teal"
              )}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={
                mobileMenuOpen
                  ? "Close navigation menu"
                  : "Open navigation menu"
              }
              onClick={() => setMobileMenuOpen((prev) => !prev)}
            >
              <span
                className="relative flex h-4 w-5 flex-col items-end justify-center"
                aria-hidden="true"
              >
                <motion.span
                  animate={
                    mobileMenuOpen
                      ? { y: 0, rotate: 45, width: 20 }
                      : { y: -3.5, rotate: 0, width: 20 }
                  }
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.34,
                    ease: EASE_OUT_EXPO,
                  }}
                  className={cn(
                    "absolute h-[1.75px] rounded-full transition-colors duration-200",
                    mobileMenuOpen
                      ? "bg-bright-teal"
                      : "bg-deep-navy group-hover:bg-bright-teal group-active:bg-bright-teal"
                  )}
                />
                <motion.span
                  animate={
                    mobileMenuOpen
                      ? { y: 0, rotate: -45, width: 20 }
                      : { y: 3.5, rotate: 0, width: 14 }
                  }
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.34,
                    ease: EASE_OUT_EXPO,
                  }}
                  className={cn(
                    "absolute h-[1.75px] rounded-full transition-colors duration-200",
                    mobileMenuOpen
                      ? "bg-bright-teal"
                      : "bg-deep-navy group-hover:bg-bright-teal group-active:bg-bright-teal"
                  )}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Full-Viewport Frosted Mobile Drawer Overlay (Rendered Outside <header> for Safari fixed-position safety) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.28,
              ease: EASE_OUT_EXPO,
            }}
            className="fixed inset-0 z-40 h-[100dvh] bg-white/96 backdrop-blur-2xl text-deep-navy md:hidden overflow-y-auto"
          >
            {/* Subtle Top-Right Luminous Ambient Wash echoing the Hero FluidRibbon */}
            <div
              aria-hidden="true"
              className="pointer-events-none fixed inset-0 bg-[radial-gradient(66%_44%_at_92%_6%,rgba(6,182,212,0.14)_0%,rgba(0,179,164,0.08)_38%,transparent_76%),radial-gradient(50%_38%_at_76%_24%,rgba(37,99,235,0.07)_0%,transparent_72%)]"
            />

            <div className="container-site relative flex min-h-full flex-col pt-[96px] pb-[max(1.5rem,env(safe-area-inset-bottom))]">
              <nav aria-label="Mobile navigation links" className="my-auto py-4">
                <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-slate mb-4">
                  Navigation
                </p>

                <Suspense
                  fallback={
                    <MobileEditorialNavFallback
                      onNavigate={() => setMobileMenuOpen(false)}
                    />
                  }
                >
                  <MobileEditorialNavLinks
                    onNavigate={() => setMobileMenuOpen(false)}
                  />
                </Suspense>
              </nav>

              {/* Anchored Bottom Action Strip with Safe-Area Clearance */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: 8 }}
                transition={{
                  duration: 0.45,
                  delay: prefersReducedMotion ? 0 : 0.28,
                  ease: EASE_OUT_EXPO,
                }}
                className="mt-auto pt-8 space-y-5"
              >
                <Button
                  href="/contact"
                  variant="primary"
                  size="lg"
                  fullWidth
                  className="group"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <span>Discuss Your Project</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </Button>

                <div className="text-xs leading-[1.6] text-slate">
                  <p className="font-medium text-deep-navy">
                    Maven Tech Computers Kft.
                  </p>
                  <p>Budapest, Hungary · CET / CEST</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
