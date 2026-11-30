"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { site } from "@/lib/content";

const NAV = [
  { href: "/showreel", label: "Showreel" },
  { href: "/matte-paint", label: "Matte Paint" },
  { href: "/concept", label: "Concept" },
  { href: "/etc", label: "Etc" },
];

export default function Header() {
  const pathname = usePathname() || "/";
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const solid = !isHome || scrolled || open;
  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-700 ${
          solid ? "border-b border-line/70 bg-ink/85 backdrop-blur-md" : "border-b border-transparent bg-transparent"
        }`}
      >
        <nav className="mx-auto flex h-16 max-w-site items-center justify-between px-5 md:h-20 md:px-10" aria-label="Main">
          <Link
            href="/"
            className="font-display text-[13px] font-semibold tracking-[0.34em] text-paper focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4"
          >
            {site.artistName}
          </Link>

          <ul className="hidden items-center gap-10 md:flex">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  aria-current={isActive(n.href) ? "page" : undefined}
                  className={`relative py-2 text-[11px] font-medium uppercase tracking-[0.3em] transition-colors duration-500 hover:text-paper ${
                    isActive(n.href) ? "text-paper" : "text-paper/55"
                  }`}
                >
                  {n.label}
                  <span
                    className={`absolute -bottom-0.5 left-0 h-px bg-paper transition-all duration-500 ${
                      isActive(n.href) ? "w-full" : "w-0"
                    }`}
                  />
                </Link>
              </li>
            ))}
          </ul>

          <button
            type="button"
            className="relative -mr-2 h-10 w-10 md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className={`absolute left-2 right-2 h-px bg-paper transition-all duration-500 ${open ? "top-1/2 rotate-45" : "top-[15px]"}`} />
            <span className={`absolute left-2 right-2 h-px bg-paper transition-all duration-500 ${open ? "top-1/2 -rotate-45" : "top-[24px]"}`} />
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
            className="fixed inset-0 z-40 flex flex-col justify-end bg-ink px-5 pb-16 md:hidden"
          >
            <ul className="space-y-2">
              {NAV.map((n, i) => (
                <motion.li
                  key={n.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 * i + 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link
                    href={n.href}
                    aria-current={isActive(n.href) ? "page" : undefined}
                    className={`font-display text-[2.6rem] font-semibold uppercase leading-tight tracking-[-0.01em] ${
                      isActive(n.href) ? "text-paper" : "text-paper/40"
                    }`}
                  >
                    {n.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <p className="mt-12 text-[11px] tracking-[0.25em] text-mute">{site.email}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
