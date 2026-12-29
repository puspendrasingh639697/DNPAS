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
  { value: "130+", label: "Projects Delivered" },
  { value: "10+", label: "Brands Served" },
  { value: "8+", label: "Years in Business" },
  { value: "95%", label: "Client Retention" },
];

export default function WhyChooseSection() {
  return (
    <section
      className="relative w-full overflow-hidden pt-14 lg:pt-16 bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/image/homebaner.png')" }}
    >
      {/* Light Overlay */}
      <div className="absolute inset-0 bg-white/45" />

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14 lg:pb-16">
        {/* Top Text */}
        <div className="text-center max-w-4xl mx-auto">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#20534C]">
            Why Choose DNPAS Techno
          </p>

          <h2
            className="mt-3 pb-1 text-2xl sm:text-4xl lg:text-[42px] font-extrabold leading-normal tracking-tight bg-clip-text text-transparent sm:whitespace-nowrap"
            style={{
              backgroundImage:
                "linear-gradient(90deg, #20534C, #2E7D5F, #C85A32)",
            }}
          >
            Business Brand Technology Growth.
          </h2>

          <p className="mt-2 max-w-3xl mx-auto text-sm sm:text-base text-[#2B3E4A] leading-relaxed">
            We bring together multidisciplinary experts, giving you{" "}
            <strong className="font-semibold text-[#20534C]">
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
              className="h-full  px-4 py-6 flex flex-col items-center justify-center text-center shadow-sm hover:shadow-md hover:-translate-y-0.5 transition"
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
              <h3 className="text-sm font-bold text-[#2B3E4A] leading-snug">
                {item.title}
              </h3>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Stats Strip (#C85A32) */}
      <div className="relative z-10 w-full bg-[#C85A32] py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col items-center">
                <p className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm font-medium text-white/90">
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