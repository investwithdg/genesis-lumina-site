import { useParams, Link, Navigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import SectionDark from "@/components/SectionDark";
import SectionLight from "@/components/SectionLight";
import Footer from "@/components/Footer";
import MobileStickyBar from "@/components/MobileStickyBar";
import {
  getEngineDimensionBySlug,
  ALL_ENGINE_DIMENSIONS,
} from "@/data/engineDimensions";
import { ArrowRight, ArrowLeft, CheckCircle2 } from "lucide-react";

export default function DimensionDetail() {
  const { dimensionSlug } = useParams<{ dimensionSlug: string }>();

  if (!dimensionSlug) {
    return <Navigate to="/dimensions" replace />;
  }

  const dimension = getEngineDimensionBySlug(dimensionSlug);

  if (!dimension) {
    return <Navigate to="/dimensions" replace />;
  }

  const currentIndex = ALL_ENGINE_DIMENSIONS.findIndex((d) => d.slug === dimension.slug);
  const prevDim =
    currentIndex > 0
      ? ALL_ENGINE_DIMENSIONS[currentIndex - 1]
      : ALL_ENGINE_DIMENSIONS[ALL_ENGINE_DIMENSIONS.length - 1];
  const nextDim =
    currentIndex < ALL_ENGINE_DIMENSIONS.length - 1
      ? ALL_ENGINE_DIMENSIONS[currentIndex + 1]
      : ALL_ENGINE_DIMENSIONS[0];

  return (
    <div className="min-h-screen bg-white text-foreground">
      <Navigation />

      {/* Hero — Clean Editorial Style */}
      <SectionDark className="min-h-[55vh] flex items-center" motif="chassis">
        <div className="px-8 py-32 md:py-40 max-w-5xl mx-auto relative z-10 w-full">
          <Link
            to="/dimensions"
            className="inline-flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            All 5 Engine Dimensions
          </Link>

          <span className="block text-xs tracking-[0.2em] font-semibold text-white/55 uppercase mb-5">
            ENGINE DIMENSION {dimension.number} OF 05
          </span>

          <h1 className="text-5xl md:text-7xl font-light tracking-tight text-white mb-6">
            <span className="font-medium">{dimension.name}.</span>
          </h1>

          <p className="text-xl md:text-2xl text-white/75 max-w-3xl leading-relaxed mb-10">
            {dimension.headline}
          </p>

          <Button asChild size="lg" className="text-base px-8 py-6 h-auto bg-white !text-black hover:bg-white/90">
            <Link to="/field-guides/audit" className="gap-2">
              Measure Your {dimension.name} with Audit by Lumina ($297)
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>
      </SectionDark>

      {/* Plain-English Explanation */}
      <SectionLight className="px-8 py-24">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-light mb-6 tracking-tight">
            What {dimension.name} means in plain English.
          </h2>
          <p className="text-lg text-foreground/75 leading-relaxed mb-6">
            {dimension.plainSummary}
          </p>
          <p className="text-base text-foreground/65 leading-relaxed mb-10">
            {dimension.whyItMatters}
          </p>

          <div className="p-6 md:p-8 rounded-xl bg-neutral-50 border border-foreground/10">
            <div className="text-xs font-mono uppercase tracking-wider text-foreground/45 mb-2">
              THE CORE QUESTION
            </div>
            <p className="text-xl font-light text-foreground leading-relaxed">
              &ldquo;{dimension.coreQuestion}&rdquo;
            </p>
          </div>
        </div>
      </SectionLight>

      {/* Signs It's Weak */}
      <SectionLight className="px-8 py-24" muted>
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-light mb-4 tracking-tight">
            Signs your {dimension.name.toLowerCase()} score is low.
          </h2>
          <p className="text-lg text-foreground/60 mb-10 max-w-3xl">
            Everyday symptoms that tell you this dimension needs attention first.
          </p>

          <div className="grid md:grid-cols-2 gap-5">
            {dimension.signsWeak.map((sign) => (
              <div
                key={sign.title}
                className="p-6 rounded-xl border border-foreground/10 bg-white"
              >
                <h3 className="font-medium text-lg mb-2 text-foreground">{sign.title}</h3>
                <p className="text-sm text-foreground/65 leading-relaxed">{sign.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </SectionLight>

      {/* What Healthy Looks Like + Real Example */}
      <SectionLight className="px-8 py-24">
        <div className="max-w-4xl mx-auto space-y-14">
          <div>
            <h2 className="text-3xl md:text-4xl font-light mb-8 tracking-tight">
              What strong {dimension.name.toLowerCase()} looks like.
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {dimension.signsHealthy.map((item) => (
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

          <div>
            <h3 className="text-2xl font-light mb-6">Before &amp; After Example</h3>
            <div className="grid md:grid-cols-2 gap-5">
              <div className="p-6 rounded-xl bg-neutral-50 border border-foreground/10">
                <div className="text-xs font-mono uppercase tracking-wider text-foreground/45 mb-2">
                  BEFORE (LOW SCORE)
                </div>
                <p className="text-sm text-foreground/75 leading-relaxed">{dimension.realExample.before}</p>
              </div>
              <div className="p-6 rounded-xl bg-emerald-50/50 border border-emerald-200">
                <div className="text-xs font-mono uppercase tracking-wider text-emerald-800 mb-2">
                  AFTER (ENGINEERED)
                </div>
                <p className="text-sm text-foreground/85 leading-relaxed">{dimension.realExample.after}</p>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-xl border border-foreground/10 bg-neutral-50">
            <h3 className="font-medium mb-2">How Audit by Lumina scores {dimension.name}</h3>
            <p className="text-sm text-foreground/70 leading-relaxed">{dimension.howAuditScoresIt}</p>
          </div>
        </div>
      </SectionLight>

      {/* Final CTA */}
      <SectionDark className="px-8 py-24" motif="schematic">
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-light text-white mb-6">
            Ready to score your <span className="font-medium">{dimension.name}?</span>
          </h2>
          <p className="text-lg text-white/70 mb-10">
            Complete Audit by Lumina ($297) in 20 minutes to see where all five dimensions stand across your business.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="text-lg px-8 py-6 h-auto bg-white !text-black hover:bg-white/90">
              <Link to="/field-guides/audit" className="gap-2">
                Start Audit by Lumina — $297
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-lg px-8 py-6 h-auto border-white/30 text-white bg-transparent hover:bg-white/10">
              <Link to="/engines">Explore the 8 Engine Families</Link>
            </Button>
          </div>
        </div>
      </SectionDark>

      {/* Previous / Next Dimension */}
      <section className="px-8 py-10 bg-white border-t border-foreground/10">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-4">
          <Link
            to={`/dimensions/${prevDim.slug}`}
            className="flex items-center gap-3 text-sm text-foreground/70 hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{prevDim.name}</span>
          </Link>

          <Link
            to="/dimensions"
            className="text-xs font-mono uppercase tracking-wider text-foreground/45 hover:text-foreground"
          >
            All 5 Dimensions
          </Link>

          <Link
            to={`/dimensions/${nextDim.slug}`}
            className="flex items-center gap-3 text-sm text-foreground/70 hover:text-foreground transition-colors"
          >
            <span>{nextDim.name}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <Footer dark />
      <MobileStickyBar />
    </div>
  );
}
