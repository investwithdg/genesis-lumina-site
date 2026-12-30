import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import SectionDark from "@/components/SectionDark";
import SectionLight from "@/components/SectionLight";
import Footer from "@/components/Footer";
import MobileStickyBar from "@/components/MobileStickyBar";
import LawsGrid from "@/components/LawsGrid";
import EngineFamiliesGrid from "@/components/EngineFamiliesGrid";
import EngineHealthBar from "@/components/EngineHealthBar";
import { ArrowRight, CheckCircle2, XCircle } from "lucide-react";

const comparisonOptions = [
  {
    name: "Full-Time COO / VP of Systems",
    cost: "$250K – $350K+ / yr",
    subtitle: "Salary + benefits, payroll taxes, recruiting fees, and equity",
    highlight: false,
    points: [
      { ok: false, text: "3–6 months to recruit, hire, and ramp before real output starts" },
      { ok: false, text: "Fixed executive payroll obligation even if priorities shift" },
      { ok: false, text: "Single perspective limited to one person's past industry playbook" },
      { ok: true, text: "Dedicated daily internal leadership presence" },
    ],
  },
  {
    name: "Traditional AI / Automation Agency",
    cost: "$60K – $180K / yr",
    subtitle: "Monthly retainers, custom tool builds, and ongoing maintenance fees",
    highlight: false,
    points: [
      { ok: false, text: "Builds brittle zaps and automations over broken processes" },
      { ok: false, text: "You rent their systems — when you cancel, everything breaks" },
      { ok: false, text: "Incentivized to bill more hours instead of simplifying operations" },
      { ok: false, text: "Rarely transfers clear documentation or team ownership" },
    ],
  },
  {
    name: "Genesis Lumina (BPE)",
    cost: "$297 Audit → Right-Sized Tier",
    subtitle: "Start with Audit by Lumina, then Labs, Compass, or Ignite ($3.5K–$25K/mo)",
    highlight: true,
    points: [
      { ok: true, text: "Immediate objective score across all 5 dimensions in 20 minutes" },
      { ok: true, text: "Blueprints & installed engines your existing team fully owns" },
      { ok: true, text: "Zero payroll overhead, equity dilution, or vendor lock-in" },
      { ok: true, text: "Clear ROI: removes founder drag and protects profit margins" },
    ],
  },
];

const Approach = () => {
  return (
    <div className="min-h-screen bg-white text-foreground">
      <Navigation />

      <SectionDark className="min-h-[60vh] flex items-center" motif="supercar-front">
        <div className="px-8 py-32 md:py-40 max-w-5xl mx-auto relative z-10">
          <span className="inline-block text-xs tracking-[0.2em] font-semibold text-white/50 mb-6">
            THE DOCTRINE
          </span>
          <h1 className="text-5xl md:text-7xl font-light tracking-tight text-white mb-8">
            <span className="font-medium">Business</span> is a network of <span className="font-medium">engines.</span>
          </h1>
          <p className="text-xl text-white/70 max-w-3xl leading-relaxed">
            A business is a coordinated network of repeatable engines that transform potential into value and capture value through exchange. Every meaningful outcome your business produces flows through one of them. Business Performance Engineering is the discipline of seeing, diagnosing, and governing those engines.
          </p>
        </div>
      </SectionDark>

      <SectionLight className="px-8 py-24">
        <div className="max-w-5xl mx-auto">
          <div className="text-xs tracking-[0.2em] font-semibold text-foreground/40 mb-3">REALITY</div>
          <h2 className="text-3xl md:text-5xl font-light mb-10 tracking-tight">The four laws.</h2>
          <LawsGrid />
        </div>
      </SectionLight>

      <SectionLight className="px-8 py-24" muted>
        <div className="max-w-5xl mx-auto">
          <div className="text-xs tracking-[0.2em] font-semibold text-foreground/40 mb-3">ARCHITECTURE</div>
          <h2 className="text-3xl md:text-5xl font-light mb-4 tracking-tight">Eight engine families.</h2>
          <p className="text-lg text-foreground/60 mb-10 max-w-3xl">
            Every engine belongs to a family — a category that serves a common organizational function. Click any family to see what it covers in plain English.
          </p>
          <EngineFamiliesGrid />
          <div className="mt-10">
            <Button asChild variant="ghost" className="p-0 h-auto font-medium group">
              <Link to="/engines" className="flex items-center gap-2">
                See the Engine Library
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>
        </div>
      </SectionLight>

      <SectionDark className="px-8 py-24" motif="none">
        <div className="max-w-5xl mx-auto relative z-10">
          <div className="text-xs tracking-[0.2em] font-semibold text-white/40 mb-3">MEASUREMENT</div>
          <h2 className="text-3xl md:text-5xl font-light mb-4 tracking-tight text-white">Engine health.</h2>
          <p className="text-lg text-white/60 mb-10 max-w-3xl">
            Every engine is scored on five dimensions. Health is not an opinion — click any dimension below to see how it works.
          </p>
          <EngineHealthBar dark />
          <div className="mt-8">
            <Button asChild variant="ghost" className="p-0 h-auto font-medium text-white hover:text-white/80 hover:bg-transparent group">
              <Link to="/dimensions" className="flex items-center gap-2">
                Explore all 5 dimensions
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>
        </div>
      </SectionDark>

      <SectionLight className="px-8 py-24">
        <div className="max-w-4xl mx-auto">
          <div className="text-xs tracking-[0.2em] font-semibold text-foreground/40 mb-3">HUMAN &amp; AI</div>
          <h2 className="text-3xl md:text-5xl font-light mb-8 tracking-tight">Who does what.</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 rounded-xl border border-foreground/10 bg-white">
              <h3 className="font-medium mb-3">The human role</h3>
              <p className="text-foreground/70 leading-relaxed mb-4">Provide discernment and accountability. Determine:</p>
              <ul className="space-y-2 text-sm text-foreground/70">
                <li>• What should be multiplied</li>
                <li>• Why it matters</li>
                <li>• When to intervene</li>
                <li>• Where judgment is required</li>
              </ul>
            </div>
            <div className="p-6 rounded-xl border border-foreground/10 bg-white">
              <h3 className="font-medium mb-3">The role of AI</h3>
              <p className="text-foreground/70 leading-relaxed">
                A force multiplier that amplifies the capabilities of a well-designed engine. AI does not replace the engine. It does not replace judgment. It scales what has already been engineered to be worth scaling.
              </p>
              <p className="text-sm text-foreground/50 mt-4 italic">
                Transformation — not technology — is the fundamental work of every business.
              </p>
            </div>
          </div>
        </div>
      </SectionLight>

      {/* Expanded Cost & Ownership Comparison (moved & expanded from Ignite) */}
      <SectionLight id="cost-comparison" className="px-8 py-24" muted>
        <div className="max-w-6xl mx-auto">
          <div className="max-w-3xl mb-12">
            <div className="text-xs tracking-[0.2em] font-semibold text-foreground/40 mb-3">
              THE ECONOMICS
            </div>
            <h2 className="text-3xl md:text-5xl font-light mb-4 tracking-tight">
              Cost &amp; ownership <span className="font-medium">comparison.</span>
            </h2>
            <p className="text-lg text-foreground/65 leading-relaxed">
              Most operators try to solve operational drag by hiring an expensive full-time executive or renting an AI agency. Here is how the real numbers and long-term ownership stack up.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {comparisonOptions.map((opt) => (
              <div
                key={opt.name}
                className={`p-7 rounded-xl border bg-white flex flex-col justify-between ${
                  opt.highlight
                    ? "border-foreground/40 ring-1 ring-foreground/15 shadow-sm"
                    : "border-foreground/10"
                }`}
              >
                <div>
                  {opt.highlight && (
                    <span className="inline-block text-[11px] font-mono uppercase tracking-wider text-emerald-700 mb-3">
                      BUILT FOR OWNERSHIP
                    </span>
                  )}
                  <h3 className="text-xl font-medium mb-1">{opt.name}</h3>
                  <div className="text-2xl font-light text-foreground mb-2">{opt.cost}</div>
                  <p className="text-xs text-foreground/55 mb-6 leading-relaxed">{opt.subtitle}</p>

                  <div className="space-y-3 pt-4 border-t border-foreground/10">
                    {opt.points.map((pt, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-sm leading-relaxed">
                        {pt.ok ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        ) : (
                          <XCircle className="w-4 h-4 text-foreground/30 shrink-0 mt-0.5" />
                        )}
                        <span className={pt.ok ? "text-foreground/85" : "text-foreground/55"}>
                          {pt.text}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {opt.highlight && (
                  <div className="mt-8 pt-4 border-t border-foreground/10">
                    <Button asChild className="w-full bg-foreground text-white hover:bg-foreground/90">
                      <Link to="/field-guides/audit" className="gap-2">
                        Start with Audit by Lumina ($297)
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </Button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </SectionLight>

      <SectionDark className="px-8 py-24" motif="schematic">
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-light text-white mb-6">
            Ready to see <span className="font-medium">your engines?</span>
          </h2>
          <p className="text-lg text-white/70 mb-10">
            Start with Audit by Lumina ($297) to get an objective score across all five dimensions in 20 minutes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="text-lg px-8 py-6 h-auto bg-white !text-black hover:bg-white/90">
              <Link to="/field-guides/audit" className="gap-2">Start Audit by Lumina — $297<ArrowRight className="w-5 h-5" /></Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-lg px-8 py-6 h-auto border-white/30 text-white bg-transparent hover:bg-white/10">
              <Link to="/engines">Explore the Engine Library</Link>
            </Button>
          </div>
        </div>
      </SectionDark>

      <Footer dark />
      <MobileStickyBar />
    </div>
  );
};

export default Approach;
