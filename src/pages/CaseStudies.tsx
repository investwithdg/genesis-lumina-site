import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import SectionDark from "@/components/SectionDark";
import SectionLight from "@/components/SectionLight";
import Footer from "@/components/Footer";
import MobileStickyBar from "@/components/MobileStickyBar";
import NewsletterCTA from "@/components/NewsletterCTA";
import ClientReviewsSection from "@/components/ClientReviewsSection";
import { ArrowRight, BookOpen, ExternalLink, ShieldCheck } from "lucide-react";

const caseStudies = [
  {
    slug: "pst",
    client: "Preferred Solutions Transport",
    headline: "From Manual to Machine.",
    description:
      "A Compass-grade engagement that installed a connected, 7-stage operational system in a live logistics environment — architected, deployed, and transferred into full team ownership.",
    stats: [
      { value: "7-Stage", label: "Pipeline" },
      { value: "Automated", label: "Handoffs" },
      { value: "Team-Owned", label: "Infrastructure" },
    ],
  },
  {
    slug: "optimist",
    client: "Optimist Business Solutions",
    headline: "From Bottleneck to Breakthrough.",
    description:
      "An infrastructure rebuild that compressed a 2-week manual intake into a 1-day AI-routed system — eliminating 51% of process steps.",
    stats: [
      { value: "AI-Routed", label: "Intake System" },
      { value: "51%", label: "Steps Eliminated" },
      { value: "2wk → 1d", label: "Cycle Time" },
    ],
  },
];

const CaseStudies = () => {
  return (
    <div className="min-h-screen bg-white text-foreground">
      <Navigation />

      {/* Hero - DARK */}
      <SectionDark className="min-h-[50vh] flex items-center" motif="supercar-rear">
        <div className="px-8 py-32 md:py-40 max-w-5xl mx-auto relative z-10 text-center">
          <div className="animate-fade-in">
            <div className="flex items-center justify-center gap-2 mb-6">
              <BookOpen className="w-6 h-6 text-white/60" />
              <span className="text-sm font-medium text-white/60">Case Studies</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-light leading-tight mb-8 tracking-tight text-white">
              Proof of <span className="font-medium">Principle</span>
            </h1>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              Real engagements. Real infrastructure. Verified live revenue and results your team owns.
            </p>
          </div>
        </div>
      </SectionDark>

      {/* Live Verified Revenue (TrustMRR) + Case Studies - LIGHT */}
      <SectionLight className="px-4 md:px-8 py-16 md:py-28">
        <div className="max-w-5xl mx-auto space-y-12">
          {/* Live TrustMRR Embed — updates automatically directly from verified Stripe data */}
          <div className="rounded-2xl border border-foreground/15 bg-neutral-50/70 p-6 md:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-700 mb-1">
                  <ShieldCheck className="w-4 h-4" />
                  Live Verified Revenue · Powered by TrustMRR
                </div>
                <h2 className="text-2xl font-light tracking-tight text-foreground">
                  Independent, real-time verification.
                </h2>
              </div>
              <Button asChild variant="outline" size="sm" className="self-start sm:self-auto gap-1.5">
                <a
                  href="https://trustmrr.com/startup/genesis-lumina"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Verify on TrustMRR
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </Button>
            </div>

            <div className="w-full overflow-hidden rounded-xl border border-foreground/10 bg-white">
              <iframe
                src="https://trustmrr.com/embed/genesis-lumina"
                title="Genesis Lumina Live Verified Revenue on TrustMRR"
                className="w-full border-0"
                style={{ height: "420px" }}
                loading="lazy"
              />
            </div>
          </div>

          {caseStudies.map((cs) => (
            <Card key={cs.slug} className="overflow-hidden border-2 hover:border-[hsl(var(--waypoint-integration))] transition-all">
              <div className="p-8 md:p-12">
                <p className="text-sm font-medium text-foreground/50 mb-2">{cs.client}</p>
                <h2 className="text-3xl md:text-4xl font-light mb-4 tracking-tight">{cs.headline}</h2>
                <p className="text-lg text-foreground/70 leading-relaxed mb-8 max-w-3xl">{cs.description}</p>

                <div className="grid grid-cols-3 gap-6 mb-8">
                  {cs.stats.map((stat, idx) => (
                    <div key={idx} className="text-center p-4 rounded-xl bg-foreground/5">
                      <div className="text-2xl md:text-3xl font-light">{stat.value}</div>
                      <div className="text-xs text-foreground/50 mt-1">{stat.label}</div>
                    </div>
                  ))}
                </div>

                <Button asChild variant="ghost" className="group p-0 h-auto font-medium">
                  <Link to={`/case-studies/${cs.slug}`} className="flex items-center gap-2">
                    Read Case Study
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </SectionLight>

      {/* Verified Client Reviews & ROI */}
      <ClientReviewsSection limit={3} showAllLink={true} />

      {/* CTA - DARK */}
      <SectionDark className="px-4 md:px-8 py-24 md:py-32" motif="schematic">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-light mb-6 text-white">
            Ready to build <span className="font-medium">your case study</span>?
          </h2>
          <p className="text-lg text-white/70 mb-8">
            Start with Audit by Lumina ($297) and see which engines your business runs on — and which one is holding back the rest.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button asChild size="lg" className="text-lg px-8 py-6 h-auto bg-white !text-black hover:bg-white/90">
              <Link to="/field-guides/audit" className="gap-2">
                Start Audit by Lumina — $297
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </div>
          <NewsletterCTA dark compact />
        </div>
      </SectionDark>

      <Footer dark />
      <MobileStickyBar />
    </div>
  );
};

export default CaseStudies;
