import Link from "next/link";

export default function PodcastDeskHero() {
  return (
    <section className="w-full bg-[#EBE6DC] text-[#2B3E4A] border-b border-[#2B3E4A]/20">
      <div className="max-w-7xl mx-auto px-6 md:px-14 py-12 md:py-16">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#2B3E4A]/20 pb-4 mb-10 text-xs uppercase tracking-[0.18em]">
          <span className="text-[#417D7A] font-semibold">
            Pillar 02 // Media, Podcast &amp; Production Desk
          </span>
          <span className="text-[#2B3E4A]/70">
            Flat Editorial Architecture · Zero Shadow
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.06] text-[#2B3E4A] mb-6">
              Executive Broadcasts, Built Like an Editorial Desk.
            </h1>
            <p className="text-base md:text-lg text-[#2B3E4A]/85 max-w-2xl leading-relaxed">
              Multi-camera podcasting, founder documentaries, and commercial
              direction structured for boardrooms, investors, and category
              authority — without template cards.
            </p>
          </div>

          <div className="lg:col-span-4 border-l border-[#2B3E4A]/25 pl-6 flex flex-col gap-5">
            <div>
              <p className="text-xs uppercase tracking-widest text-[#2B3E4A]/60">
                Signal Spec
              </p>
              <p className="text-lg font-semibold text-[#2B3E4A]">
                4K Multi-Cam · Broadcast PCM
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="px-5 py-3 bg-[#C85A32] text-[#EBE6DC] text-sm font-semibold border border-[#2B3E4A] hover:bg-[#2B3E4A] transition-colors"
              >
                Book Studio Slot
              </Link>
              <Link
                href="#podcast-ledger"
                className="px-5 py-3 bg-transparent text-[#2B3E4A] text-sm font-semibold border border-[#2B3E4A] hover:bg-[#417D7A] hover:text-[#EBE6DC] hover:border-[#417D7A] transition-colors"
              >
                View Index
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}