const brands = [
  {
    name: "T-Mobile",
    color: "#E20074",
    textStyle: "font-extrabold tracking-tight",
  },
  {
    name: "AT&T",
    color: "#009FDB",
    textStyle: "font-extrabold tracking-wide",
  },
  {
    name: "Verizon",
    color: "#CD040B",
    textStyle: "font-bold",
    checkmark: true,
  },
  {
    name: "Metro",
    subtitle: "by T-Mobile",
    color: "#46196E",
    textStyle: "font-extrabold",
  },
  {
    name: "Cricket",
    color: "#6EBD44",
    textStyle: "font-bold",
  },
  {
    name: "Ultra Mobile",
    color: "#7B2D8E",
    textStyle: "font-bold",
  },
  {
    name: "Boost",
    subtitle: "Mobile",
    color: "#F36F21",
    textStyle: "font-extrabold",
  },
  {
    name: "Mint Mobile",
    color: "#00B17A",
    textStyle: "font-bold",
  },
  {
    name: "Simple Mobile",
    color: "#8CC63F",
    textStyle: "font-bold",
  },
  {
    name: "Lycamobile",
    color: "#003DA5",
    textStyle: "font-bold",
  },
];

export default function Brands() {
  return (
    <section className="relative z-10 -mt-1 bg-white py-8 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="mb-6 text-center text-sm font-semibold uppercase tracking-widest text-brand-gray">
          Authorized Dealer — All Major Carriers
        </p>

        {/* Scrollable on mobile, grid on desktop */}
        <div className="flex items-center gap-6 overflow-x-auto pb-2 sm:gap-8 lg:justify-center lg:gap-10 lg:overflow-visible">
          {brands.map((brand) => (
            <div
              key={brand.name}
              className="flex shrink-0 flex-col items-center"
            >
              <span
                className={`whitespace-nowrap text-lg sm:text-xl ${brand.textStyle}`}
                style={{ color: brand.color }}
              >
                {brand.checkmark && (
                  <svg
                    className="mr-0.5 -mt-0.5 inline h-4 w-4 sm:h-5 sm:w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke={brand.color}
                    strokeWidth={4}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                )}
                {brand.name}
              </span>
              {brand.subtitle && (
                <span
                  className="text-[10px] font-semibold uppercase tracking-wider"
                  style={{ color: brand.color }}
                >
                  {brand.subtitle}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
