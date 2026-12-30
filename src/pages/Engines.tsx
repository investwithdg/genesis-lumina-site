import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import SectionDark from "@/components/SectionDark";
import SectionLight from "@/components/SectionLight";
import Footer from "@/components/Footer";
import MobileStickyBar from "@/components/MobileStickyBar";
import EngineFamiliesGrid, { engineFamilies } from "@/components/EngineFamiliesGrid";
import { ArrowRight } from "lucide-react";

const Engines = () => {
  return (
    <div className="min-h-screen bg-white text-foreground">
      <Navigation />

      <SectionDark className="min-h-[50vh] flex items-center" motif="chassis">
        <div className="px-8 py-32 md:py-40 max-w-5xl mx-auto relative z-10">
          <span className="inline-block text-xs tracking-[0.2em] font-semibold text-white/50 mb-6">ENGINE LIBRARY</span>
          <h1 className="text-5xl md:text-7xl font-light tracking-tight text-white mb-8">
            The <span className="font-medium">engines</span> that determine performance.
          </h1>
          <p className="text-xl text-white/70 max-w-3xl leading-relaxed">
            Genesis Lumina's catalog of proven business engines — repeatable mechanisms that transform organizational potential into measurable business value across industries.
          </p>
        </div>
      </SectionDark>

      <SectionLight className="px-8 py-24">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-light mb-4 tracking-tight">Eight families.</h2>
          <p className="text-lg text-foreground/60 mb-10 max-w-3xl">
            Engines are grouped by the organizational function they serve. Every engine in the library qualifies against four criteria: repeatable, measurable, transferable, and produces a consistent outcome.
          </p>
          <EngineFamiliesGrid />
        </div>
      </SectionLight>

      <SectionLight className="px-8 py-24" muted>
        <div className="max-w-4xl mx-auto space-y-10">
          <div>
            <h2 className="text-3xl md:text-4xl font-light mb-4 tracking-tight">How engines get installed.</h2>
            <p className="text-lg text-foreground/60">
              Every engine we install passes the same test: proven repeatable, measurable, transferable, and producing a consistent business outcome. That's the Engine Library standard.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {[
              { t: "Labs", p: "$7,500 – $15,000", d: "Interactive team workshop. Your leaders learn to see, diagnose, and govern engines across all eight families.", href: "/labs" },
              { t: "Compass", p: "Starting at $35,000", d: "The 4-week sprint. One critical business engine architected, installed, and transferred to your team.", href: "/compass" },
              { t: "Ignite", p: "$3,500 – $25,000 / mo", d: "Your dedicated Systems Architecture Partner. Monthly technical specifications and executive governance.", href: "/ignite" },
              { t: "S³", p: "$150,000 – $500,000", d: "The full network transformation. Re-engineering all 8 engine families for scale, sale, or succession.", href: "/s3" },
            ].map((x) => (
              <Link key={x.t} to={x.href} className="block p-5 rounded-xl border border-foreground/10 bg-white hover:border-foreground/30 hover:shadow-sm transition-all group">
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-baseline gap-2">
                    <span className="font-medium text-foreground text-base group-hover:text-ember transition-colors">{x.t}</span>
                    <span className="text-xs font-mono text-foreground/50">{x.p}</span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-foreground/30 group-hover:text-foreground group-hover:translate-x-0.5 transition-all" />
                </div>
                <p className="text-xs text-foreground/65 leading-relaxed">{x.d}</p>
              </Link>
            ))}
          </div>
        </div>
      </SectionLight>

      <SectionDark className="px-8 py-24" motif="schematic">
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-light text-white mb-6">
            Not sure which engine to engineer first?
          </h2>
          <p className="text-lg text-white/70 mb-10">
            That's what Audit by Lumina ($297) is for. Twenty minutes, fifty questions across five dimensions, and one clear next step.
          </p>
          <Button asChild size="lg" className="text-lg px-8 py-6 h-auto bg-white !text-black hover:bg-white/90">
            <Link to="/field-guides/audit" className="gap-2">Start Audit by Lumina — $297<ArrowRight className="w-5 h-5" /></Link>
          </Button>
        </div>
      </SectionDark>

      <Footer dark />
      <MobileStickyBar />
    </div>
  );
};

export default Engines;
