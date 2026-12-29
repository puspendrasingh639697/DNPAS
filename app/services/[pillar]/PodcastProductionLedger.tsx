import Link from "next/link";

const PODCAST_MODULES = [
  {
    index: "01",
    code: "STD-4K",
    title: "4K Studio Podcast Production",
    format: "Weekly / Monthly Seasons",
    summary:
      "Multi-camera studio recording, broadcast-grade audio engineering, and structured episode formats for executive hosts.",
    deliverable: "Switchable 4K masters, stems, chaptered transcripts",
  },
  {
    index: "02",
    code: "DOC-IR",
    title: "Corporate & Brand Films",
    format: "Long-form Narrative",
    summary:
      "Documentary shoots, product launch films, and facility showcases tailored for investors, partners, and enterprise buyers.",
    deliverable: "Master cut, investor cut, captioned cutdowns",
  },
  {
    index: "03",
    code: "DIR-CM",
    title: "Commercial Shoot & Art Direction",
    format: "On-Location / Set",
    summary:
      "Production planning, lighting direction, talent coordination, and color-graded deliverables aligned to brand equity.",
    deliverable: "Color-graded masters, campaign stills, usage rights pack",
  },
  {
    index: "04",
    code: "SYN-DT",
    title: "Distribution & Clip Syndication",
    format: "Omnichannel Rollout",
    summary:
      "Episode packaging, show notes, YouTube chapters, and high-retention vertical cutdowns for founders and advisory teams.",
    deliverable: "RSS/YouTube ready queue, vertical reel masters",
  },
  {
    index: "05",
    code: "EX-BR",
    title: "Executive Briefing & Roundtable Series",
    format: "Closed-Door / Live",
    summary:
      "Moderated policy, capital, and technology roundtables recorded with clean multi-guest isolation and archival indexing.",
    deliverable: "Indexed video archive, executive brief deck",
  },
];

export default function PodcastProductionLedger() {
  return (
    <section
      id="podcast-ledger"
      className="w-full bg-[#EBE6DC] text-[#2B3E4A] py-14 px-6 md:px-14"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b-2 border-[#2B3E4A] pb-5">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#417D7A] font-semibold mb-2">
              Editorial Broadcast Index
            </p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              Production Scope Ledger
            </h2>
          </div>
          <Link
            href="/contact"
            className="text-sm font-semibold text-[#C85A32] border-b border-[#C85A32] pb-0.5 hover:text-[#2B3E4A] hover:border-[#2B3E4A] transition-colors w-fit"
          >
            Request Module Scope →
          </Link>
        </div>

        <div className="divide-y divide-[#2B3E4A]/25 border-b border-[#2B3E4A]/25">
          {PODCAST_MODULES.map((item) => (
            <article
              key={item.index}
              className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 py-7 items-start"
            >
              <div className="md:col-span-2 flex items-baseline gap-3">
                <span className="text-2xl font-bold text-[#C85A32] tabular-nums">
                  {item.index}
                </span>
                <span className="text-xs uppercase tracking-widest text-[#417D7A] border border-[#417D7A]/50 px-2 py-0.5">
                  {item.code}
                </span>
              </div>

              <div className="md:col-span-4">
                <h3 className="text-xl font-bold text-[#2B3E4A]">
                  {item.title}
                </h3>
                <p className="text-xs uppercase tracking-wider text-[#2B3E4A]/60 mt-1">
                  {item.format}
                </p>
              </div>

              <div className="md:col-span-4 text-sm text-[#2B3E4A]/85 leading-relaxed">
                {item.summary}
              </div>

              <div className="md:col-span-2 text-xs text-[#2B3E4A]/75 md:text-right border-t md:border-t-0 pt-3 md:pt-0 border-[#2B3E4A]/15">
                <span className="block uppercase tracking-wider text-[#417D7A] font-semibold mb-1">
                  Output
                </span>
                {item.deliverable}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}