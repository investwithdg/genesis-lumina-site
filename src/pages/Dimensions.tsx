import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import SectionDark from "@/components/SectionDark";
import SectionLight from "@/components/SectionLight";
import Footer from "@/components/Footer";
import MobileStickyBar from "@/components/MobileStickyBar";
import EngineHealthBar from "@/components/EngineHealthBar";
import { ALL_ENGINE_DIMENSIONS } from "@/data/engineDimensions";
import { ArrowRight } from "lucide-react";

const Dimensions = () => {
  return (
    <div className="min-h-screen bg-white text-foreground">
      <Navigation />

      <SectionDark className="min-h-[50vh] flex items-center" motif="chassis">
        <div className="px-8 py-32 md:py-40 max-w-5xl mx-auto relative z-10">
          <span className="inline-block text-xs tracking-[0.2em] font-semibold text-white/50 mb-6 uppercase">
            ENGINE HEALTH MEASUREMENT
          </span>
          <h1 className="text-5xl md:text-7xl font-light tracking-tight text-white mb-8">
            Five <span className="font-medium">dimensions</span> of engine health.
          </h1>
          <p className="text-xl text-white/70 max-w-3xl leading-relaxed">
            Every business engine — whether it's sales, delivery, finance, or leadership — is graded on the exact same five standards. That's how we replace guesswork with an honest score.
          </p>
        </div>
      </SectionDark>

      <SectionLight className="px-8 py-24">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-light mb-4 tracking-tight">How every engine gets graded.</h2>
          <p className="text-lg text-foreground/60 mb-10 max-w-3xl">
            Click any dimension below to see what it means in plain English, warning signs to watch for, and real before-and-after examples.
          </p>
          <EngineHealthBar />
        </div>
      </SectionLight>

      <SectionLight className="px-8 py-24" muted>
        <div className="max-w-5xl mx-auto space-y-5">
          <h2 className="text-3xl md:text-4xl font-light mb-8 tracking-tight">
            The five questions behind every Audit.
          </h2>
          {ALL_ENGINE_DIMENSIONS.map((d) => (
            <Link
              key={d.slug}
              to={`/dimensions/${d.slug}`}
              className="block p-6 md:p-8 rounded-xl border border-foreground/10 bg-white hover:border-foreground/30 hover:shadow-sm transition-all group"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="max-w-3xl">
                  <div className="text-xs font-mono text-foreground/40 mb-1.5">
                    DIMENSION {d.number} OF 05
                  </div>
                  <h3 className="text-2xl font-medium mb-2 group-hover:text-ember transition-colors">
                    {d.name} — <span className="font-light text-foreground/75">{d.headline}</span>
                  </h3>
                  <p className="text-sm text-foreground/65 leading-relaxed">{d.plainSummary}</p>
                </div>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-foreground shrink-0">
                  Read guide
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </SectionLight>

      <SectionDark className="px-8 py-24" motif="schematic">
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-light text-white mb-6">
            Want to see your actual scores across <span className="font-medium">all five dimensions?</span>
          </h2>
          <p className="text-lg text-white/70 mb-10">
            Audit by Lumina ($297) scores your entire business in 20 minutes and shows you which dimension is holding back the rest.
          </p>
          <Button asChild size="lg" className="text-lg px-8 py-6 h-auto bg-white !text-black hover:bg-white/90">
            <Link to="/field-guides/audit" className="gap-2">
              Start Audit by Lumina — $297
              <ArrowRight className="w-5 h-5" />
            </Link>
          </Button>
        </div>
      </SectionDark>

      <Footer dark />
      <MobileStickyBar />
    </div>
  );
};

export default Dimensions;
