"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

import { nav, site } from "@/content/site";

/**
 * Sticky site header. On desktop the links sit inline; on phones they collapse
 * behind a two-bar icon that morphs into a cross, matching the original site.
 */
export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  // Prevent the page behind an open menu from scrolling.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 bg-canvas">
      <div className="mx-auto w-full max-w-[1300px] px-5 md:px-[30px] xl:px-10">
        <div className="flex items-center justify-between py-[10px] md:h-16 md:py-0">
          <Link href="/" aria-label={site.name} className="block shrink-0">
            <Image
              src="/images/logo-dark.png"
              alt={site.name}
              width={183}
              height={154}
              priority
              className="h-8 w-auto"
            />
          </Link>

          {/* Desktop navigation */}
          <nav className="hidden items-center gap-5 md:flex">
            {nav.map((item) => (
              <NavLink
                key={item.href}
                href={item.href}
                label={item.label}
                active={pathname.startsWith(item.href)}
              />
            ))}
          </nav>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Menyunu bağla" : "Menyunu aç"}
            className="relative h-11 w-11 md:hidden"
          >
            <motion.span
              aria-hidden
              className="absolute left-1/2 block h-0.5 w-5 rounded-full bg-[#999]"
              initial={false}
              animate={
                open
                  ? { top: "50%", x: "-50%", y: "-50%", rotate: 45 }
                  : { top: "37.5%", x: "-50%", y: "-50%", rotate: 0 }
              }
              transition={{ duration: 0.3, ease: [0.44, 0, 0.56, 1] }}
            />
            <motion.span
              aria-hidden
              className="absolute left-1/2 block h-0.5 w-5 rounded-full bg-[#999]"
              initial={false}
              animate={
                open
                  ? { top: "50%", x: "-50%", y: "-50%", rotate: -45 }
                  : { top: "62.5%", x: "-50%", y: "-50%", rotate: 0 }
              }
              transition={{ duration: 0.3, ease: [0.44, 0, 0.56, 1] }}
            />
          </button>
        </div>

        {/* Mobile navigation */}
        <nav
          id="mobile-nav"
          inert={!open}
          className="grid overflow-hidden transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.44,0,0.56,1)] md:hidden"
          style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
        >
          <div className="min-h-0 overflow-hidden">
            <div className="flex flex-col items-start gap-2 py-5">
              {nav.map((item) => (
                <NavLink
                  key={item.href}
                  href={item.href}
                  label={item.label}
                  active={pathname.startsWith(item.href)}
                  onNavigate={close}
                />
              ))}
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}

function NavLink({
  href,
  label,
  active,
  onNavigate,
}: {
  href: string;
  label: string;
  active: boolean;
  onNavigate?: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      className={`type-nav transition-colors duration-200 hover:text-white ${
        active ? "text-white" : "text-ink"
      }`}
    >
      {label}
    </Link>
  );
}
