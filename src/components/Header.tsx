"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { NAV_ITEMS, BUSINESS } from "@/lib/constants";
import MobileNav from "./MobileNav";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-sm"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between sm:h-20">
            {/* Logo */}
            <a href="#" className="flex items-center gap-3">
              <Image
                src="/images/logo.png"
                alt="Cityphone logo"
                width={40}
                height={40}
                className="h-10 w-10 rounded-full"
              />
              <div
                className={`text-xl font-extrabold tracking-tight sm:text-2xl transition-colors ${
                  scrolled ? "text-brand-navy" : "text-white"
                }`}
              >
                CITY<span className="text-brand-blue">PHONE</span>
              </div>
            </a>

            {/* Desktop Nav */}
            <nav className="hidden items-center gap-8 lg:flex">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className={`text-sm font-medium transition-colors hover:text-brand-blue ${
                    scrolled ? "text-brand-navy" : "text-white/90"
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            {/* Phone CTA + Hamburger */}
            <div className="flex items-center gap-3">
              <a
                href={`tel:${BUSINESS.phoneRaw}`}
                className="hidden items-center gap-2 rounded-full bg-brand-blue px-4 py-2 text-sm font-semibold text-white transition-all hover:bg-brand-navy sm:inline-flex"
              >
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
                  />
                </svg>
                {BUSINESS.phone}
              </a>

              {/* Hamburger */}
              <button
                onClick={() => setMobileOpen(true)}
                className={`lg:hidden rounded-lg p-2 transition-colors ${
                  scrolled
                    ? "text-brand-navy hover:bg-brand-light"
                    : "text-white hover:bg-white/10"
                }`}
                aria-label="Open menu"
              >
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
