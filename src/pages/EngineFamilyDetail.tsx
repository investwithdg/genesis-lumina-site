import { useState } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import SectionDark from "@/components/SectionDark";
import SectionLight from "@/components/SectionLight";
import Footer from "@/components/Footer";
import MobileStickyBar from "@/components/MobileStickyBar";
import {
  getEngineFamilyBySlug,
  ALL_ENGINE_FAMILIES,
} from "@/data/engineFamilies";
import {
  ArrowRight,
  ArrowLeft,
  TrendingUp,
  Cog,
  Brain,
  Users,
  DollarSign,
  Heart,
  Package,
  Compass,
  AlertTriangle,
  CheckCircle2,
  Sliders,
  Sparkles,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

// Map string icon names to Lucide icon components
const ICONS: Record<string, React.ElementType> = {
  TrendingUp,
  Cog,
  Brain,
  Users,
  DollarSign,
  Heart,
  Package,
  Compass,
};

export default function EngineFamilyDetail() {
  const { familySlug } = useParams<{ familySlug: string }>();
  const [isScorecardOpen, setIsScorecardOpen] = useState(false);

  if (!familySlug) {
    return <Navigate to="/engines" replace />;
  }

  const family = getEngineFamilyBySlug(familySlug);

  if (!family) {
    return <Navigate to="/engines" replace />;
  }

  const IconComponent = ICONS[family.iconName] || Cog;

  // Determine prev and next family for carousel navigation
  const currentIndex = ALL_ENGINE_FAMILIES.findIndex((f) => f.slug === family.slug);
  const prevFamily =
    currentIndex > 0
      ? ALL_ENGINE_FAMILIES[currentIndex - 1]
      : ALL_ENGINE_FAMILIES[ALL_ENGINE_FAMILIES.length - 1];
  const nextFamily =
    currentIndex < ALL_ENGINE_FAMILIES.length - 1
      ? ALL_ENGINE_FAMILIES[currentIndex + 1]
      : ALL_ENGINE_FAMILIES[0];

  const scrollToInstall = () => {
    const el = document.getElementById("install-engines");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-white text-foreground">
      <Navigation />

      {/* Hero Section — Sleek Telemetry Motif */}
      <SectionDark className="pt-28 md:pt-36 pb-16 md:pb-20" motif="chassis">
        <div className="max-w-5xl mx-auto px-6 relative z-10">
          {/* Breadcrumb navigation */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-8">
            <Button
              asChild
              variant="outline"
              size="sm"
              className="gap-2 border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white"
            >
              <Link to="/engines" aria-label="Back to the Engine Room">
                <ArrowLeft className="w-3.5 h-3.5" />
                Back to Engine Room
              </Link>
            </Button>
            <span className="text-xs font-mono text-ember font-semibold tracking-wider uppercase">
              Family {family.number} of 08 · {family.name}
            </span>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 md:w-16 md:h-16 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center text-ember shadow-lg">
                <IconComponent className="w-7 h-7 md:w-8 md:h-8" />
              </div>
              <div>
                <span className="text-[11px] font-mono tracking-widest text-white/50 uppercase block">
                  BPE Engine Family {family.number}
                </span>
                <h1 className="text-3xl md:text-5xl font-light tracking-tight text-white leading-tight">
                  {family.name}
                </h1>
              </div>
            </div>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-white/70 self-start md:self-auto">
              <Sparkles className="w-3.5 h-3.5 text-ember" />
              Repeatable · Measurable · Transferable
            </div>
          </div>

          <p className="text-lg md:text-2xl text-white/80 max-w-3xl leading-relaxed mb-8 font-light">
            {family.tagline}
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button asChild size="lg" className="bg-white !text-black hover:bg-white/90 gap-2 font-medium">
              <Link to="/strategy-session">
                Diagnose This Engine
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={scrollToInstall}
              className="border-white/20 text-white hover:bg-white/10 gap-2"
            >
              See What We Install
              <Sliders className="w-4 h-4 text-ember" />
            </Button>
          </div>
        </div>
      </SectionDark>

      {/* SECTION 1: THE MECHANISM & WHAT IT GOVERNS */}
      <SectionLight className="px-6 md:px-8 py-16 md:py-20 border-b border-foreground/10">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-12 gap-8 md:gap-12 items-start">
            <div className="md:col-span-5">
              <div className="text-xs font-mono text-ember font-semibold tracking-wider uppercase mb-2">
                01 // THE MECHANISM
              </div>
              <h2 className="text-2xl md:text-3xl font-light text-foreground mb-4 leading-snug">
                What the {family.name} Governs.
              </h2>
              <p className="text-sm text-foreground/70 leading-relaxed mb-6">
                In Business Performance Engineering doctrine, an engine is not a software tool or an organizational chart box. It is a repeatable, closed-loop mechanism that turns operational inputs into predictable business outputs.
              </p>

              <div className="p-4 rounded-lg bg-foreground text-white">
                <div className="text-[11px] font-mono text-ember uppercase mb-1.5">
                  Governing Principle
                </div>
                <p className="text-xs text-white/85 leading-relaxed italic">
                  &ldquo;{family.governingThesis}&rdquo;
                </p>
              </div>
            </div>

            <div className="md:col-span-7">
              <div className="text-xs font-mono text-foreground/50 uppercase mb-3">
                Operational Scope &amp; Responsibilities
              </div>
              <div className="grid sm:grid-cols-2 gap-2.5">
                {family.whatItGoverns.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 p-3 rounded-lg border border-foreground/10 bg-neutral-50/60"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span className="text-xs font-medium text-foreground leading-snug">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </SectionLight>

      {/* SECTION 2: THE FRICTION VS. THE ENGINEERED FIX (CONSOLIDATED 2-COLUMN VIEW) */}
      <SectionLight className="px-6 md:px-8 py-16 md:py-20" muted>
        <div className="max-w-5xl mx-auto">
          <div className="mb-10">
            <div className="text-xs font-mono text-ember font-semibold tracking-wider uppercase mb-2">
              02 // FRICTION VS. THE ENGINEERED FIX
            </div>
            <h2 className="text-2xl md:text-4xl font-light tracking-tight text-foreground">
              Where Horsepower Bleeds — and What We Install.
            </h2>
            <p className="text-sm text-foreground/60 max-w-2xl mt-2">
              How to identify if your {family.name} is bounding performance, and the production-grade sub-engines we install to restore throughput.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            {/* COLUMN 1: WHERE HORSEPOWER BLEEDS (WARNING SIGNS) */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b border-foreground/15">
                <div className="w-6 h-6 rounded bg-red-100 text-red-700 flex items-center justify-center shrink-0">
                  <AlertTriangle className="w-3.5 h-3.5" />
                </div>
                <h3 className="text-base font-semibold text-foreground uppercase tracking-tight text-xs font-mono">
                  Primary Failure Modes &amp; Drag
                </h3>
              </div>

              {family.warningSigns.map((sign, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl border border-red-200/70 bg-white shadow-sm space-y-1.5"
                >
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className="text-red-700 font-semibold uppercase">
                      Warning Sign 0{idx + 1}
                    </span>
                    <span className="text-foreground/40">Symptom</span>
                  </div>
                  <h4 className="text-sm font-semibold text-foreground leading-snug">
                    {sign.symptom}
                  </h4>
                  <p className="text-xs text-foreground/70 leading-relaxed pt-1 border-t border-foreground/5">
                    {sign.impact}
                  </p>
                </div>
              ))}
            </div>

            {/* COLUMN 2: THE ENGINEERED FIX (PRODUCTION SUB-ENGINES) */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b border-foreground/15">
                <div className="w-6 h-6 rounded bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                </div>
                <h3 className="text-base font-semibold text-foreground uppercase tracking-tight text-xs font-mono">
                  Engineered Sub-Engines We Install
                </h3>
              </div>

              {family.subEngines.map((sub, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl border border-foreground/15 bg-white shadow-sm space-y-2.5"
                >
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className="text-ember font-semibold uppercase">
                      SUB-ENGINE 0{idx + 1}
                    </span>
                    <span className="text-foreground/50">{sub.tagline}</span>
                  </div>
                  <div>
                    <h4 className="text-base font-semibold text-foreground leading-snug">
                      {sub.name}
                    </h4>
                    <p className="text-xs text-foreground/70 leading-relaxed mt-1">
                      {sub.description}
                    </p>
                  </div>
                  <div className="pt-2 border-t border-foreground/10 flex flex-col gap-1.5 text-xs">
                    <div className="text-[11px] font-mono text-foreground/60">
                      <strong className="text-foreground">Mechanism:</strong> {sub.mechanism}
                    </div>
                    <div className="px-2.5 py-1 rounded bg-emerald-50 border border-emerald-200 text-[11px] font-mono text-emerald-800">
                      <strong>Measured ROI:</strong> {sub.impactMetric}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionLight>

      {/* SECTION 3: PROGRESSIVE DISCLOSURE TELEMETRY SCORECARD */}
      <SectionLight className="px-6 md:px-8 py-16 md:py-20 border-b border-foreground/10">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <div className="text-xs font-mono text-ember font-semibold tracking-wider uppercase mb-2">
                03 // THE TELEMETRY SCORECARD
              </div>
              <h2 className="text-2xl md:text-3xl font-light tracking-tight text-foreground">
                The 5 Dimensions of {family.name} Health.
              </h2>
              <p className="text-sm text-foreground/60 max-w-xl mt-1">
                Every engine is audited against five objective axes to determine whether it is compounding value or leaking margin.
              </p>
            </div>

            <Button
              variant="outline"
              onClick={() => setIsScorecardOpen(!isScorecardOpen)}
              className="gap-2 text-xs font-mono border-foreground/20 self-start md:self-auto shrink-0"
            >
              {isScorecardOpen ? (
                <>
                  Collapse Diagnostic Rubric
                  <ChevronUp className="w-3.5 h-3.5" />
                </>
              ) : (
                <>
                  Inspect Full 5-Dimension Rubric
                  <ChevronDown className="w-3.5 h-3.5" />
                </>
              )}
            </Button>
          </div>

          {/* Clean 5-dimension summary bar (always visible) */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 p-4 rounded-xl bg-neutral-50 border border-foreground/10 mb-6">
            {family.dimensions.map((dim, idx) => (
              <div key={dim.dimension} className="text-center p-2">
                <span className="text-[10px] font-mono text-foreground/40 block mb-0.5">
                  DIMENSION 0{idx + 1}
                </span>
                <span className="text-xs font-semibold text-foreground block">
                  {dim.dimension}
                </span>
              </div>
            ))}
          </div>

          {/* Collapsible deep rubric */}
          {isScorecardOpen && (
            <div className="space-y-4 animate-in fade-in-50 duration-200">
              {family.dimensions.map((dim) => (
                <Card key={dim.dimension} className="p-4 md:p-5 border border-foreground/15 bg-white shadow-sm">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                    <h4 className="text-sm font-semibold text-foreground">{dim.dimension}</h4>
                    <span className="text-xs font-mono text-foreground/50 italic">
                      &ldquo;{dim.question}&rdquo;
                    </span>
                  </div>

                  <div className="grid md:grid-cols-2 gap-3 pt-2 border-t border-foreground/10 text-xs">
                    <div className="p-2.5 rounded bg-emerald-50/70 border border-emerald-200/60 text-emerald-900">
                      <span className="font-mono font-bold block mb-1 uppercase text-[10px] text-emerald-800">
                        ✓ Healthy Read (Score 4–5):
                      </span>
                      {dim.healthyRead}
                    </div>
                    <div className="p-2.5 rounded bg-red-50/70 border border-red-200/60 text-red-900">
                      <span className="font-mono font-bold block mb-1 uppercase text-[10px] text-red-800">
                        ✗ Impaired Read (Score 1–2):
                      </span>
                      {dim.impairedRead}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </SectionLight>

      {/* SECTION 4: CASE STUDY IN PRODUCTION (IF APPLICABLE) */}
      {family.caseStudy && (
        <SectionLight className="px-6 md:px-8 py-16 md:py-20 border-b border-foreground/10">
          <div className="max-w-5xl mx-auto">
            <Card className="p-8 md:p-10 border-2 border-foreground/20 bg-foreground text-white relative overflow-hidden">
              <div className="relative z-10 max-w-3xl">
                <span className="text-xs font-mono text-emerald-400 uppercase tracking-widest block mb-2">
                  CASE STUDY IN PRODUCTION · {family.caseStudy.client}
                </span>
                <h3 className="text-2xl md:text-3xl font-light mb-3">
                  {family.caseStudy.headline}
                </h3>
                <p className="text-sm md:text-base text-white/70 leading-relaxed mb-6">
                  {family.caseStudy.description}
                </p>
                <Button asChild size="lg" className="bg-white !text-black hover:bg-white/90 gap-2">
                  <Link to={`/case-studies/${family.caseStudy.slug}`}>
                    Read Full Installation Case Study
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
              </div>
            </Card>
          </div>
        </SectionLight>
      )}

      {/* SECTION 5: SINGLE FOCUSED CONVERSION CALLOUT (NO MALL DIRECTORY) */}
      <section id="install-engines" className="px-6 md:px-8 py-20 md:py-24 bg-neutral-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-xs font-mono text-ember mb-4 uppercase tracking-wider">
            04 // INSTALLATION &amp; GOVERNANCE
          </div>
          <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white mb-4">
            Ready to eliminate drag in your {family.name} Engine?
          </h2>
          <p className="text-base text-white/70 leading-relaxed max-w-2xl mx-auto mb-8">
            Every engine engagement begins with a 45-minute working diagnostic session. We inspect your operational systems, isolate where throughput is bounding performance, and calculate the exact return of an engineered fix.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-10">
            <Button asChild size="lg" className="bg-white !text-black hover:bg-white/90 gap-2 font-medium px-8 py-6 text-base">
              <Link to="/strategy-session">
                Reserve Strategy Session (No Fee)
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-white/20 text-white hover:bg-white/10 px-8 py-6 text-base">
              <Link to="/engines">Explore All 8 Engine Families</Link>
            </Button>
          </div>

          {/* Clean pathway breakdown */}
          <div className="p-6 rounded-xl bg-white/[0.04] border border-white/10 text-left max-w-3xl mx-auto">
            <div className="text-xs font-mono text-white/50 uppercase mb-3">
              How This Engine Gets Installed into Production:
            </div>
            <div className="grid md:grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-lg bg-white/[0.03] border border-white/10">
                <span className="text-emerald-400 font-mono font-semibold uppercase block mb-1">
                  Lumina Compass · 4-Week Sprint
                </span>
                <p className="text-white/70 leading-relaxed mb-2">
                  We engineer, deploy, and transfer complete team ownership of one production-grade engine.
                </p>
                <div className="font-mono text-white/90 font-medium">Starting at $35,000</div>
              </div>

              <div className="p-4 rounded-lg bg-white/[0.03] border border-white/10">
                <span className="text-ember font-mono font-semibold uppercase block mb-1">
                  Lumina Ignite · Fractional Architect
                </span>
                <p className="text-white/70 leading-relaxed mb-2">
                  Monthly engine specifications, telemetry oversight, and executive governance.
                </p>
                <div className="font-mono text-white/90 font-medium">$3,500 – $25,000 / mo</div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] text-white/50">
              <span>Prefer immediate automated evaluation without a call?</span>
              <Link to="/audit" className="text-ember hover:underline font-mono">
                Run 50-Question Engine Audit ($297) →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: CLEAN CAROUSEL NAVIGATION */}
      <section className="px-6 md:px-8 py-8 bg-white border-t border-foreground/10">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-4">
          <Link
            to={`/engines/${prevFamily.slug}`}
            className="flex items-center gap-2.5 text-xs font-mono text-foreground/70 hover:text-foreground transition-colors group"
          >
            <div className="w-8 h-8 rounded-full border border-foreground/15 flex items-center justify-center group-hover:border-foreground transition-colors">
              <ArrowLeft className="w-3.5 h-3.5" />
            </div>
            <div>
              <span className="text-[10px] text-foreground/40 block">PREVIOUS</span>
              <span className="font-semibold">{prevFamily.name}</span>
            </div>
          </Link>

          <Link
            to="/engines"
            className="text-xs font-mono text-foreground/50 hover:text-foreground uppercase tracking-wider"
          >
            All 8 Families
          </Link>

          <Link
            to={`/engines/${nextFamily.slug}`}
            className="flex items-center gap-2.5 text-xs font-mono text-foreground/70 hover:text-foreground transition-colors group text-right"
          >
            <div>
              <span className="text-[10px] text-foreground/40 block">NEXT</span>
              <span className="font-semibold">{nextFamily.name}</span>
            </div>
            <div className="w-8 h-8 rounded-full border border-foreground/15 flex items-center justify-center group-hover:border-foreground transition-colors">
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </Link>
        </div>
      </section>

      <Footer />
      <MobileStickyBar />
    </div>
  );
}
