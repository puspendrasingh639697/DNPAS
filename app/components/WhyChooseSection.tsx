import Image from "next/image";

const pillars = [
  {
    title: "Business Strategy",
    icon: "/icons/growth.png",
  },
  {
    title: "Operational Excellence",
    icon: "/icons/check.png",
  },
  {
    title: "Brand Building",
    icon: "/icons/branding.png",
  },
  {
    title: "Digital Growth",
    icon: "/icons/stock-market.png",
  },
  {
    title: "Technology Solutions",
    icon: "/icons/technology.png",
  },
  {
    title: "Long-Term Partnerships",
    icon: "/icons/partnership.png",
  },
  {
    title: "Content Strategy",
    icon: "/icons/content.png",
  },
];

const stats = [
  {
    value: "130+",
    label: "Projects Delivered",
    icon: "/icons/deliverable.png",
  },
  {
    value: "10+",
    label: "Brands Served",
    icon: "/icons/brand.png",
  },
  {
    value: "8+",
    label: "Years in Business",
    icon: "/icons/cooperation.png",
  },
  {
    value: "95%",
    label: "Client Retention",
    icon: "/icons/value.png",
  },
];

export default function WhyChooseSection() {
  return (
    <section
      className="relative w-full overflow-hidden pt-14 lg:pt-16 bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/image/homebaner.png')" }}
    >
      {/* Light Overlay so dark text stays readable */}
      <div className="absolute inset-0 bg-white/90" />

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14 lg:pb-16">
        {/* Top Text */}
        <div className="text-center max-w-4xl mx-auto">
          <p className="text-xs font-bold tracking-[0.22em] uppercase text-[#0077ff]">
            Why Choose DNPAS Techno
          </p>

          <h2
            className="mt-3 pb-1 text-2xl sm:text-4xl lg:text-[42px] font-extrabold leading-normal tracking-tight bg-clip-text text-transparent sm:whitespace-nowrap"
            style={{
              backgroundImage:
                "linear-gradient(90deg, #0b44b8, #0077ff, #00d2ff, #33ffd1)",
            }}
          >
            Business Brand Technology Growth.
          </h2>

          <p className="mt-3 max-w-3xl mx-auto text-sm sm:text-base text-[#0b101d]/80 leading-relaxed">
            We bring together multidisciplinary experts, giving you{" "}
            <strong className="font-semibold text-[#0077ff]">
              one strategic partner
            </strong>{" "}
            instead of many service providers.
          </p>
        </div>

        {/* 7 Clean Cards */}
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-4">
          {pillars.map((item) => (
            <div
              key={item.title}
              className="h-full px-4 py-6 flex flex-col items-center justify-center text-center  hover:border-[#0077ff]/40 hover:-translate-y-0.5 transition"
            >
              <div className="w-16 h-16 flex items-center justify-center mb-3">
                <Image
                  src={item.icon}
                  alt={item.title}
                  width={48}
                  height={48}
                  className="w-12 h-12 object-contain"
                />
              </div>
              <h3 className="text-sm font-bold text-[#0b101d] leading-snug">
                {item.title}
              </h3>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Stats Strip with WHITE big icons */}
      <div
        className="relative z-10 w-full py-10"
        style={{
          backgroundImage:
            "linear-gradient(90deg, #0b44b8, #0077ff, #00d2ff)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col items-center gap-2"
              >
                {/* White Icon — same size as top pillar icons */}
                <div className="w-16 h-16 flex items-center justify-center mb-1">
                  <Image
                    src={stat.icon}
                    alt={stat.label}
                    width={52}
                    height={52}
                    className="w-13 h-13 object-contain brightness-0 invert"
                  />
                </div>

                <p className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  {stat.value}
                </p>
                <p className="text-sm font-medium text-white/90">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}