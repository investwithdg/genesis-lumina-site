import { useState } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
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
  CheckCircle2,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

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
  const [showRubric, setShowRubric] = useState(false);

  if (!familySlug) {
    return <Navigate to="/engines" replace />;
  }

  const family = getEngineFamilyBySlug(familySlug);

  if (!family) {
    return <Navigate to="/engines" replace />;
  }

  const IconComponent = ICONS[family.iconName] || Cog;

  const currentIndex = ALL_ENGINE_FAMILIES.findIndex((f) => f.slug === family.slug);
  const prevFamily =
    currentIndex > 0
      ? ALL_ENGINE_FAMILIES[currentIndex - 1]
      : ALL_ENGINE_FAMILIES[ALL_ENGINE_FAMILIES.length - 1];
  const nextFamily =
    currentIndex < ALL_ENGINE_FAMILIES.length - 1
      ? ALL_ENGINE_FAMILIES[currentIndex + 1]
      : ALL_ENGINE_FAMILIES[0];

  return (
    <div className="min-h-screen bg-white text-foreground">
      <Navigation />

      {/* Hero — Clean Editorial Style matching Compass, Labs & Engines */}
      <SectionDark className="min-h-[55vh] flex items-center" motif="chassis">
        <div className="px-8 py-32 md:py-40 max-w-5xl mx-auto relative z-10 w-full">
          <Link
            to="/engines"
            className="inline-flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Engine Library
          </Link>

          <div className="flex items-center gap-3 mb-6">
            <IconComponent className="w-5 h-5 text-white/70" />
            <span className="text-xs tracking-[0.2em] font-semibold text-white/55 uppercase">
              ENGINE FAMILY {family.number} OF 08
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-light tracking-tight text-white mb-6">
            The <span className="font-medium">{family.name}</span> engine.
          </h1>

          <p className="text-xl text-white/75 max-w-3xl leading-relaxed mb-10">
            {family.tagline}
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button asChild size="lg" className="text-base px-8 py-6 h-auto bg-white !text-black hover:bg-white/90">
              <Link to="/field-guides/audit" className="gap-2">
                Score This Engine with Audit by Lumina ($297)
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </SectionDark>

      {/* What This Engine Covers */}
      <SectionLight className="px-8 py-24">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-light mb-6 tracking-tight">
            What it covers.
          </h2>
          <p className="text-lg text-foreground/70 leading-relaxed mb-8">
            {family.plainSummary}
          </p>

          <div className="p-6 rounded-xl bg-neutral-50 border border-foreground/10 mb-10">
            <p className="text-lg text-foreground/85 leading-relaxed">
              {family.governingThesis}
            </p>
          </div>

          <h3 className="text-2xl font-light mb-6">What lives inside {family.name}</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {family.whatItGoverns.map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 p-4 rounded-lg bg-white border border-foreground/10"
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-foreground/80 leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </SectionLight>

      {/* Signs It Needs Attention */}
      <SectionLight className="px-8 py-24" muted>
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-light mb-4 tracking-tight">
            Common signs it's holding you back.
          </h2>
          <p className="text-lg text-foreground/60 mb-10 max-w-3xl">
            If any of these sound familiar, your {family.name} engine may be the bottleneck slowing down the rest of your business.
          </p>

          <div className="grid md:grid-cols-2 gap-5">
            {family.warningSigns.map((sign) => (
              <div
                key={sign.symptom}
                className="p-6 rounded-xl border border-foreground/10 bg-white"
              >
                <h3 className="font-medium text-lg mb-2 text-foreground">
                  {sign.symptom}
                </h3>
                <p className="text-sm text-foreground/65 leading-relaxed">
                  {sign.impact}
                </p>
              </div>
            ))}
          </div>
        </div>
      </SectionLight>

      {/* What We Build & Improve */}
      <SectionLight className="px-8 py-24">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-light mb-4 tracking-tight">
            What a healthy {family.name} engine looks like.
          </h2>
          <p className="text-lg text-foreground/60 mb-10 max-w-3xl">
            Three practical systems we help install so your team can run this part of the business reliably on their own.
          </p>

          <div className="grid md:grid-cols-3 gap-5">
            {family.subEngines.map((sub) => (
              <div
                key={sub.name}
                className="p-6 rounded-xl border border-foreground/10 bg-white flex flex-col justify-between"
              >
                <div>
                  <div className="font-medium text-lg mb-1">{sub.name}</div>
                  <div className="text-sm text-foreground/50 italic mb-4">{sub.tagline}</div>
                  <p className="text-sm text-foreground/70 leading-relaxed mb-6">
                    {sub.description}
                  </p>
                </div>
                <div className="pt-4 border-t border-foreground/10">
                  <p className="text-xs text-foreground/60 leading-relaxed">
                    <span className="font-medium text-foreground">Result: </span>
                    {sub.impactMetric}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionLight>

      {/* Five Dimensions Health Check */}
      <SectionLight className="px-8 py-24" muted>
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="text-3xl md:text-4xl font-light mb-3 tracking-tight">
                How we score {family.name} health.
              </h2>
              <p className="text-lg text-foreground/60 max-w-2xl">
                Every engine is measured on the same five plain-English dimensions. Click any dimension to see how it works, or expand the full comparison below.
              </p>
            </div>
            <Button
              variant="outline"
              onClick={() => setShowRubric(!showRubric)}
              className="gap-2 self-start md:self-auto shrink-0"
            >
              {showRubric ? "Hide healthy vs. broken examples" : "See healthy vs. broken examples"}
              {showRubric ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </Button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-8">
            {family.dimensions.map((dim, idx) => (
              <Link
                key={dim.dimension}
                to={`/dimensions/${dim.slug}`}
                className="edge-hover edge-green p-5 rounded-lg border border-foreground/10 bg-white hover:border-foreground/30 transition-all block"
              >
                <div className="text-xs font-mono text-foreground/40 mb-2">0{idx + 1} / 05</div>
                <div className="font-medium text-foreground mb-1">{dim.dimension}</div>
                <div className="text-xs text-foreground/55 inline-flex items-center gap-1">
                  Learn more <ArrowRight className="w-3 h-3" />
                </div>
              </Link>
            ))}
          </div>

          {showRubric && (
            <div className="space-y-4">
              {family.dimensions.map((dim) => (
                <div
                  key={dim.dimension}
                  className="p-6 rounded-xl border border-foreground/10 bg-white"
                >
                  <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-2 mb-4">
                    <Link
                      to={`/dimensions/${dim.slug}`}
                      className="text-lg font-medium hover:underline"
                    >
                      {dim.dimension}
                    </Link>
                    <span className="text-sm text-foreground/55 italic">{dim.question}</span>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4 text-sm">
                    <div className="p-4 rounded-lg bg-neutral-50 border border-foreground/10">
                      <div className="text-xs font-medium text-emerald-700 uppercase tracking-wider mb-1.5">
                        When it's working well
                      </div>
                      <p className="text-foreground/75 leading-relaxed">{dim.healthyRead}</p>
                    </div>
                    <div className="p-4 rounded-lg bg-neutral-50 border border-foreground/10">
                      <div className="text-xs font-medium text-foreground/55 uppercase tracking-wider mb-1.5">
                        When it needs work
                      </div>
                      <p className="text-foreground/75 leading-relaxed">{dim.impairedRead}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </SectionLight>

      {/* Optional Case Study */}
      {family.caseStudy && (
        <SectionLight className="px-8 py-24">
          <div className="max-w-4xl mx-auto">
            <div className="p-8 md:p-10 rounded-xl border border-foreground/15 bg-white">
              <p className="text-sm text-foreground/50 mb-2">
                Real installation · {family.caseStudy.client}
              </p>
              <h3 className="text-2xl md:text-3xl font-light mb-3 tracking-tight">
                {family.caseStudy.headline}
              </h3>
              <p className="text-base text-foreground/70 leading-relaxed mb-6">
                {family.caseStudy.description}
              </p>
              <Button asChild variant="outline">
                <Link to={`/case-studies/${family.caseStudy.slug}`} className="gap-2">
                  Read Case Study
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>
          </div>
        </SectionLight>
      )}

      {/* Clean Editorial CTA — Matches Compass, Labs & Engines */}
      <SectionDark className="px-8 py-24" motif="schematic">
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-light text-white mb-6">
            Not sure if <span className="font-medium">{family.name}</span> is your biggest bottleneck?
          </h2>
          <p className="text-lg text-white/70 mb-10">
            Start with Audit by Lumina ($297). Twenty minutes, fifty plain-English questions, and a clear score showing where to focus first.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="text-lg px-8 py-6 h-auto bg-white !text-black hover:bg-white/90">
              <Link to="/field-guides/audit" className="gap-2">
                Start Audit by Lumina ($297)
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-lg px-8 py-6 h-auto border-white/30 text-white bg-transparent hover:bg-white/10">
              <Link to="/engines">Explore all 8 engine families</Link>
            </Button>
          </div>
        </div>
      </SectionDark>

      {/* Previous / Next Family */}
      <section className="px-8 py-10 bg-white border-t border-foreground/10">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-4">
          <Link
            to={`/engines/${prevFamily.slug}`}
            className="flex items-center gap-3 text-sm text-foreground/70 hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{prevFamily.name}</span>
          </Link>

          <Link
            to="/engines"
            className="text-xs font-mono uppercase tracking-wider text-foreground/45 hover:text-foreground"
          >
            All 8 Families
          </Link>

          <Link
            to={`/engines/${nextFamily.slug}`}
            className="flex items-center gap-3 text-sm text-foreground/70 hover:text-foreground transition-colors"
          >
            <span>{nextFamily.name}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <Footer dark />
      <MobileStickyBar />
    </div>
  );
}
