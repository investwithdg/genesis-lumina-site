import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import SectionDark from "@/components/SectionDark";
import SectionLight from "@/components/SectionLight";
import Footer from "@/components/Footer";
import MobileStickyBar from "@/components/MobileStickyBar";
import { ArrowRight, BookOpen } from "lucide-react";

const guides = [
  {
    title: "Analog by Lumina",
    slug: "analog",
    price: "$47",
    tag: "SYSTEM DESIGN GUIDE",
    desc: "Learn how to map your processes and design clean workflows on paper before you ever buy software or add AI.",
  },
  {
    title: "Harvest by Lumina",
    slug: "harvest",
    price: "$47",
    tag: "AI EXTRACTION PLAYBOOK",
    desc: "Stop losing your best work in scattered AI chats. Turn everyday prompts and conversations into reusable company assets.",
  },
  {
    title: "Audit by Lumina",
    slug: "audit",
    price: "$297",
    tag: "ENTRYWAY DIAGNOSTIC · 50 QUESTIONS",
    highlight: true,
    desc: "Our complete self-serve 50-question diagnostic. Score your business across all five health dimensions in 20 minutes and see exactly where to focus first.",
  },
];

const FieldGuides = () => {
  return (
    <div className="min-h-screen bg-white text-foreground">
      <Navigation />

      <SectionDark className="min-h-[50vh] flex items-center" motif="supercar-side">
        <div className="px-8 py-32 md:py-40 max-w-5xl mx-auto relative z-10 text-center">
          <BookOpen className="w-8 h-8 text-white/50 mx-auto mb-4" />
          <span className="inline-block text-xs tracking-[0.2em] font-semibold text-white/50 mb-6">
            SELF-SERVE · $47 – $297
          </span>
          <h1 className="text-5xl md:text-7xl font-light tracking-tight text-white mb-8">
            <span className="font-medium">Field Guides.</span>
          </h1>
          <p className="text-xl text-white/70 max-w-3xl mx-auto leading-relaxed">
            Practical, self-serve playbooks and our 50-question Audit — built to help you see where your business is leaking time, margin, and energy before spending a dollar on tools or retainers.
          </p>
        </div>
      </SectionDark>

      <SectionLight className="px-8 py-24">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6">
            {guides.map((g) => (
              <Link
                key={g.slug}
                to={`/field-guides/${g.slug}`}
                className={`flex flex-col justify-between p-7 rounded-xl border bg-white transition-all hover:shadow-sm ${
                  g.highlight
                    ? "border-foreground/40 ring-1 ring-foreground/15 hover:border-foreground"
                    : "border-foreground/10 hover:border-foreground/30"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-xs font-mono uppercase tracking-wider text-foreground/45">
                      {g.tag}
                    </span>
                  </div>
                  <div className="text-2xl font-light text-foreground mb-2">{g.price}</div>
                  <h3 className="text-xl font-medium mb-3">{g.title}</h3>
                  <p className="text-sm text-foreground/65 leading-relaxed mb-6">{g.desc}</p>
                </div>
                <span className="text-sm font-medium flex items-center gap-1.5 text-foreground">
                  {g.highlight ? "Explore Audit by Lumina" : "Read the guide"}
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-16 p-8 rounded-xl bg-neutral-50 border border-foreground/10 text-center max-w-2xl mx-auto">
            <h3 className="text-xl font-medium mb-2">Want to work directly with Genesis Lumina?</h3>
            <p className="text-sm text-foreground/65 mb-6 leading-relaxed">
              Every engagement starts with <strong>Audit by Lumina ($297)</strong> so we both walk in looking at the same objective score — not guesswork.
            </p>
            <Button asChild size="lg" className="bg-foreground text-white hover:bg-foreground/90 px-7 py-4 h-auto text-sm">
              <Link to="/field-guides/audit" className="gap-2">
                Get Your Score
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </SectionLight>

      <Footer />
      <MobileStickyBar />
    </div>
  );
};

export default FieldGuides;
