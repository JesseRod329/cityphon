import Image from "next/image";
import { BUSINESS, TRUST_BADGES } from "@/lib/constants";

const badgeIcons = {
  clock: (
    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  dollar: (
    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  globe: (
    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 21l5.25-11.25L21 21m-9-3h7.5M3 5.621a48.474 48.474 0 016-.371m0 0c1.12 0 2.233.038 3.334.114M9 5.25V3m3.334 2.364C11.176 10.658 7.69 15.08 3 17.502m9.334-12.138c.896.061 1.785.147 2.666.257m-4.589 8.495a18.023 18.023 0 01-3.827-5.802" />
    </svg>
  ),
  door: (
    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9" />
    </svg>
  ),
};

export default function About() {
  return (
    <section id="about" className="bg-brand-light py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Text */}
          <div>
            <h2 className="text-3xl font-extrabold text-brand-navy sm:text-4xl">
              Your Neighborhood
              <br />
              Electronics Experts
            </h2>
            <div className="mt-3 h-1 w-16 rounded-full bg-brand-blue" />

            <p className="mt-6 text-base leading-relaxed text-brand-gray">
              At {BUSINESS.name}, we&apos;re more than just a repair shop — we&apos;re
              part of the Bronx community. Whether you need a cracked screen
              fixed, your phone bill paid, or the perfect gift for someone
              special, we&apos;ve got you covered.
            </p>
            <p className="mt-4 text-base leading-relaxed text-brand-gray">
              Our team brings years of experience in electronics repair and
              customer service. We speak your language — literally. With
              bilingual support in English and Arabic, everyone is welcome here.
            </p>

            {/* Trust badges */}
            <div className="mt-8 grid grid-cols-2 gap-4">
              {TRUST_BADGES.map((badge) => (
                <div
                  key={badge.label}
                  className="flex items-center gap-3 rounded-xl bg-white p-3 shadow-sm"
                >
                  <div className="text-brand-blue">
                    {badgeIcons[badge.icon]}
                  </div>
                  <span className="text-sm font-semibold text-brand-navy">
                    {badge.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Logo */}
          <div className="flex items-center justify-center">
            <div className="relative w-full max-w-md">
              <Image
                src="/images/logo.png"
                alt="Cityphone Repairs & Accessories logo"
                width={500}
                height={500}
                className="h-auto w-full drop-shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
