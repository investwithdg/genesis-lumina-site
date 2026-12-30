import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronLeft, ChevronRight, Sprout } from "lucide-react";

interface Tier {
  step: string;
  band: string;
  title: string;
  price: string;
  tag: string;
  desc: string;
  outcome: string;
  href: string;
  edgeColor: string;
}

const GREEN = "hsl(157 61% 40%)";
const BLUE = "hsl(233 100% 62%)";
const EMBER = "hsl(13 79% 57%)";

const tiers: Tier[] = [
  {
    step: "01",
    band: "ENTRYWAY",
    title: "Audit by Lumina",
    price: "$297 · Self-Serve",
    tag: "50-QUESTION DIAGNOSTIC",
    desc: "Every engagement begins here. Complete a 20-minute self-serve audit that scores your business across all five health dimensions and shows you exactly which engine needs attention first.",
    outcome: "Instant scored report + weakest engine identified + clear next steps",
    href: "/field-guides/audit",
    edgeColor: GREEN,
  },
  {
    step: "02",
    band: "WORKSHOP",
    title: "Lumina Labs",
    price: "$7,500 – $15,000",
    tag: "FOR TEAMS · WORKSHOP",
    desc: "Your leadership team learns how to spot, measure, and manage the engines running your business — so everyone speaks the same language before spending on new tools or hires.",
    outcome: "Shared team language + management cadence + first engine diagnosed live",
    href: "/labs",
    edgeColor: GREEN,
  },
  {
    step: "03",
    band: "THE SPRINT",
    title: "Lumina Compass",
    price: "Starting at $35,000",
    tag: "FOR BUSINESS · 4-WEEK SPRINT",
    desc: "One critical business engine built from scratch, repaired, or upgraded in four weeks — then handed over with clear playbooks so your team owns it without depending on us.",
    outcome: "One production engine built, measured, and fully owned by your team",
    href: "/compass",
    edgeColor: BLUE,
  },
  {
    step: "04",
    band: "ONGOING",
    title: "Lumina Ignite",
    price: "$3.5K – $25K / mo",
    tag: "FOR LEADERSHIP · RETAINER",
    desc: "Your fractional systems partner. Every month we review your numbers, deliver clear blueprints your team can build from, and guide leadership so the business runs smoothly without you in every detail.",
    outcome: "Monthly engine map + step-by-step build plans + executive steering",
    href: "/ignite",
    edgeColor: EMBER,
  },
  {
    step: "05",
    band: "TRANSFORMATION",
    title: "S³ Transformation",
    price: "$150K – $500K",
    tag: "SCALE · SALE · SUCCESSION",
    desc: "The complete overhaul. Re-engineer your entire business so it scales without burning out the founder, commands a higher multiple if you sell, or transfers cleanly to the next generation.",
    outcome: "A business that performs independently — scalable, sellable, succession-ready",
    href: "/s3",
    edgeColor: `linear-gradient(90deg, ${GREEN}, ${BLUE})`,
  },
];

interface OfferStackLadderProps {
  dark?: boolean;
}

const OfferStackLadder = ({ dark = true }: OfferStackLadderProps) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollByCard = (dir: "left" | "right") => {
    if (!scrollRef.current) return;
    const distance = 370;
    scrollRef.current.scrollBy({
      left: dir === "left" ? -distance : distance,
      behavior: "smooth",
    });
  };

  const cardBase = dark
    ? "bg-white/[0.03] border-white/10 hover:bg-white/[0.06] hover:border-white/25 text-white"
    : "bg-white border-foreground/10 hover:border-foreground/30 text-foreground";
  const priceCls = dark ? "text-white/85" : "text-foreground/85";
  const descCls = dark ? "text-white/65" : "text-foreground/65";
  const outcomeCls = dark ? "text-white/60" : "text-foreground/60";
  const bandCls = dark ? "text-white/45" : "text-foreground/45";
  const dividerCls = dark ? "border-white/10" : "border-foreground/10";
  const btnCls = dark
    ? "border-white/20 text-white hover:bg-white/10"
    : "border-foreground/20 text-foreground hover:bg-foreground/5";

  return (
    <div className="w-full">
      {/* Scroll Controls */}
      <div className="flex items-center justify-between mb-6">
        <div className={`label-mono ${bandCls}`}>
          SCROLL HORIZONTALLY · 01 TO 05
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollByCard("left")}
            aria-label="Scroll offer stack left"
            className={`w-10 h-10 rounded-full border flex items-center justify-center transition-colors ${btnCls}`}
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard("right")}
            aria-label="Scroll offer stack right"
            className={`w-10 h-10 rounded-full border flex items-center justify-center transition-colors ${btnCls}`}
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Horizontal Scroll Track */}
      <div
        ref={scrollRef}
        className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-6 -mx-2 px-2 scroll-smooth"
        style={{ scrollbarWidth: "thin" }}
      >
        {tiers.map((t) => (
          <Link
            key={t.title}
            to={t.href}
            className={`group relative flex-shrink-0 w-[85vw] sm:w-[340px] lg:w-[360px] snap-start flex flex-col justify-between p-6 md:p-7 rounded-md border overflow-hidden transition-all ${cardBase}`}
          >
            {/* Top accent bar */}
            <span
              className="absolute left-0 right-0 top-0 h-[3px]"
              style={{ background: t.edgeColor }}
              aria-hidden
            />

            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className={`label-mono ${bandCls}`}>
                  {t.step} · {t.band}
                </span>
                <span className={`text-xs font-mono ${priceCls}`}>{t.price}</span>
              </div>

              <h3 className="font-display text-2xl font-medium tracking-tight mb-1 group-hover:text-ember transition-colors">
                {t.title}
              </h3>
              <p className={`label-mono ${bandCls} mb-4`}>{t.tag}</p>

              <p className={`text-sm leading-relaxed mb-6 ${descCls}`}>
                {t.desc}
              </p>
            </div>

            <div className={`pt-4 border-t ${dividerCls} space-y-4`}>
              <p className={`text-xs leading-relaxed ${outcomeCls}`}>
                <span className={`label-mono mr-2 ${dark ? "text-white/40" : "text-foreground/40"}`}>
                  OUTCOME
                </span>
                {t.outcome}
              </p>

              <div className={`flex items-center gap-1.5 text-xs font-mono ${dark ? "text-white/75 group-hover:text-ember" : "text-foreground/75 group-hover:text-foreground"} transition-colors`}>
                <span>Explore {t.title}</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Engine Tree note + Self-Serve Field Guides */}
      <div className="mt-6 grid md:grid-cols-2 gap-4">
        <div
          className={`flex items-center gap-3 px-5 py-4 rounded-md border ${
            dark
              ? "bg-primary/15 border-primary/40 text-white/85"
              : "bg-emerald-50 border-emerald-200 text-foreground"
          }`}
        >
          <Sprout className="w-4 h-4 text-primary shrink-0" />
          <p className="text-xs leading-relaxed">
            <span className="font-medium">One progression:</span> Audit identifies the weakest engine · Labs &amp; Compass fix it · Ignite keeps it compounding · S³ prepares the whole company.
          </p>
        </div>

        <Link
          to="/field-guides"
          className={`flex items-center justify-between gap-4 px-5 py-4 rounded-md border transition-colors ${
            dark
              ? "border-dashed border-white/20 bg-white/[0.02] hover:bg-white/[0.06] text-white"
              : "border-dashed border-foreground/20 bg-foreground/[0.02] hover:border-foreground/40 text-foreground"
          }`}
        >
          <div>
            <div className={`label-mono mb-1 ${bandCls}`}>SELF-SERVE PLAYBOOKS · $47</div>
            <div className="text-sm font-medium">Analog &amp; Harvest Field Guides</div>
          </div>
          <ArrowRight className={`w-4 h-4 shrink-0 ${dark ? "text-white/60" : "text-foreground/60"}`} />
        </Link>
      </div>
    </div>
  );
};

export default OfferStackLadder;
