"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { LogoLockup } from "@/components/brand/Logo";
import { nav, site } from "@/lib/site";
import { cn } from "@/lib/cn";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close drawer on navigation
  useEffect(() => setOpen(false), [pathname]);

  // Lock scroll + Escape to close
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const desktopNav = nav.filter((n) => n.href !== "/contact");

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:text-black"
      >
        Skip to content
      </a>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500",
          scrolled || open
            ? "border-b border-white/[0.07] bg-black/75 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        )}
      >
        <div className="container-k flex h-16 items-center justify-between md:h-20">
          <Link href="/" aria-label={`${site.name} — home`} className="relative z-10 -m-2 p-2">
            <LogoLockup priority />
          </Link>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-2">
              {desktopNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={cn(
                      "relative rounded-full px-4 py-2 text-[0.875rem] tracking-[0.005em] transition-colors duration-300",
                      isActive(item.href) ? "text-white" : "text-white/60 hover:text-white"
                    )}
                  >
                    {item.label}
                    {isActive(item.href) && (
                      <motion.span
                        layoutId="nav-dot"
                        className="absolute inset-x-3.5 -bottom-0.5 mx-auto h-px bg-white/70"
                        transition={{ type: "spring", stiffness: 380, damping: 34 }}
                      />
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/contact"
              className="group hidden h-10 items-center gap-1.5 rounded-full border border-white/25 px-4 text-[0.8125rem] font-medium text-white transition-all duration-500 hover:border-white hover:bg-white hover:text-black sm:inline-flex"
            >
              Let&apos;s Build
              <ArrowUpRight className="size-3.5 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.75} />
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              className="relative z-10 -mr-2 grid size-11 place-items-center lg:hidden"
            >
              <span className="relative block h-3 w-5">
                <span
                  className={cn(
                    "absolute left-0 top-0 h-px w-5 bg-white transition-transform duration-500 ease-[var(--ease-calibrated)]",
                    open && "translate-y-1.5 rotate-45"
                  )}
                />
                <span
                  className={cn(
                    "absolute bottom-0 left-0 h-px w-5 bg-white transition-transform duration-500 ease-[var(--ease-calibrated)]",
                    open && "-translate-y-1.5 -rotate-45"
                  )}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-40 flex flex-col bg-black/95 pt-16 backdrop-blur-xl md:pt-20 lg:hidden"
          >
            <div className="grid-bg pointer-events-none absolute inset-0 opacity-40" />
            <nav aria-label="Mobile" className="container-k relative flex flex-1 flex-col justify-between overflow-y-auto pb-[max(2rem,env(safe-area-inset-bottom))] pt-8">
              <ul className="space-y-1">
                {nav.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 + i * 0.045, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Link
                      href={item.href}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className="group flex items-baseline gap-4 border-b border-white/[0.07] py-4"
                    >
                      <span className="label-k w-6">{String(i + 1).padStart(2, "0")}</span>
                      <span
                        className={cn(
                          "text-[1.75rem] font-medium tracking-[-0.03em] transition-colors",
                          isActive(item.href) ? "text-white" : "text-white/60 group-hover:text-white"
                        )}
                      >
                        {item.label}
                      </span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="mt-10 space-y-6"
              >
                <Link
                  href="/contact"
                  className="flex h-13 w-full items-center justify-center gap-2 rounded-full bg-white text-[0.95rem] font-medium text-black"
                >
                  Let&apos;s Build <ArrowUpRight className="size-4" strokeWidth={1.75} />
                </Link>
                <p className="label-k text-center">Kaltrid Technologies — Calibrated Flow</p>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
