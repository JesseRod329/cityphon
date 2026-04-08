import { BUSINESS } from "@/lib/constants";

export default function Location() {
  return (
    <section id="location" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section heading */}
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-brand-navy sm:text-4xl">
            Find Us
          </h2>
          <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-brand-blue" />
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Info */}
          <div className="flex flex-col justify-center">
            {/* Address */}
            <div className="flex items-start gap-4">
              <div className="rounded-xl bg-brand-light p-3 text-brand-blue">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
              </div>
              <div>
                <h3 className="font-bold text-brand-navy">Address</h3>
                <address className="mt-1 not-italic text-brand-gray">
                  {BUSINESS.address.street}
                  <br />
                  {BUSINESS.address.city}, {BUSINESS.address.state}{" "}
                  {BUSINESS.address.zip}
                </address>
              </div>
            </div>

            {/* Phone */}
            <div className="mt-6 flex items-start gap-4">
              <div className="rounded-xl bg-brand-light p-3 text-brand-blue">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
              </div>
              <div>
                <h3 className="font-bold text-brand-navy">Phone</h3>
                <a
                  href={`tel:${BUSINESS.phoneRaw}`}
                  className="mt-1 text-lg font-semibold text-brand-blue transition-colors hover:text-brand-navy"
                >
                  {BUSINESS.phone}
                </a>
              </div>
            </div>

            {/* Hours */}
            <div className="mt-6 flex items-start gap-4">
              <div className="rounded-xl bg-brand-light p-3 text-brand-blue">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h3 className="font-bold text-brand-navy">Hours</h3>
                <div className="mt-1 space-y-1">
                  {BUSINESS.hours.map((h) => (
                    <div
                      key={h.days}
                      className="flex justify-between gap-4 text-sm text-brand-gray"
                    >
                      <span className="font-medium text-brand-navy">
                        {h.days}
                      </span>
                      <span>{h.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Directions button */}
            <a
              href={BUSINESS.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-brand-blue px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-brand-navy"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 6.75V15m6-6v8.25m.503 3.498l4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 00-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0z" />
              </svg>
              Get Directions
            </a>
          </div>

          {/* Map */}
          <div className="overflow-hidden rounded-2xl shadow-lg">
            <iframe
              src={BUSINESS.mapsEmbed}
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Google Maps showing Cityphon Electronics location"
              className="h-[300px] w-full sm:h-[400px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
