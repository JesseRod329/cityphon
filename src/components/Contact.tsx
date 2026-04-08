import { BUSINESS } from "@/lib/constants";

export default function Contact() {
  return (
    <section id="contact" className="bg-brand-navy py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
            Get in Touch
          </h2>
          <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-brand-sky" />
          <p className="mx-auto mt-4 max-w-xl text-lg text-white/70">
            Ready to get your phone fixed or need accessories? Give us a call or
            stop by — we&apos;re here to help.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {/* Call */}
          <a
            href={`tel:${BUSINESS.phoneRaw}`}
            className="group rounded-2xl bg-white/10 p-6 text-center backdrop-blur-sm transition-all hover:bg-white/20 sm:p-8"
          >
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-brand-blue text-white transition-transform group-hover:scale-110">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-white">Call Us</h3>
            <p className="mt-2 text-xl font-bold text-brand-sky">
              {BUSINESS.phone}
            </p>
          </a>

          {/* Visit */}
          <a
            href={BUSINESS.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-2xl bg-white/10 p-6 text-center backdrop-blur-sm transition-all hover:bg-white/20 sm:p-8"
          >
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-brand-blue text-white transition-transform group-hover:scale-110">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-white">Visit Us</h3>
            <p className="mt-2 text-sm text-white/70">
              {BUSINESS.address.full}
            </p>
          </a>

          {/* Hours */}
          <div className="rounded-2xl bg-white/10 p-6 text-center backdrop-blur-sm sm:p-8">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-brand-blue text-white">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-white">Hours</h3>
            <div className="mt-2 space-y-1">
              {BUSINESS.hours.map((h) => (
                <p key={h.days} className="text-sm text-white/70">
                  <span className="font-medium text-white/90">{h.days}</span>
                  <br />
                  {h.time}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
