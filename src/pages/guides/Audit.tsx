import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import SectionDark from "@/components/SectionDark";
import SectionLight from "@/components/SectionLight";
import Footer from "@/components/Footer";
import MobileStickyBar from "@/components/MobileStickyBar";
import NewsletterCTA from "@/components/NewsletterCTA";
import { ClipboardCheck, BarChart3, FileText, Shield, CheckCircle, ArrowRight, ArrowLeft, TrendingUp, ShieldCheck } from "lucide-react";

const Audit = () => {
  const purchaseUrl = "https://buy.stripe.com/7sY4gzdtS3GygdX3kH1Fe0a";

  return (
    <div className="min-h-screen bg-white text-foreground">
      <Navigation />

      {/* Hero Section - DARK */}
      <SectionDark className="min-h-[70vh] flex items-center" motif="supercar-side">
        <div className="px-8 py-32 md:py-40 max-w-5xl mx-auto relative z-10">
          <div className="animate-fade-in">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-14 h-14 rounded-2xl bg-[hsl(var(--waypoint-s3))] text-[hsl(var(--waypoint-s3-foreground))] flex items-center justify-center glow-s3">
                <TrendingUp className="w-7 h-7" />
              </div>
              <span className="text-sm font-medium text-white/70 tracking-wider label-mono uppercase">
                ENTRYWAY TO GENESIS LUMINA · 50-QUESTION DIAGNOSTIC
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl font-light leading-tight mb-6 tracking-tight text-white">
              Audit <span className="font-medium">by Lumina</span>
            </h1>

            <p className="text-xl md:text-2xl text-white/80 leading-relaxed mb-4">
              The complete organizational readiness audit — 100% self-serve.
            </p>

            <p className="text-base text-white/65 max-w-2xl mb-8 leading-relaxed">
              Every Genesis Lumina engagement starts here. Answer 50 clear questions in 20 minutes and see your scores across eight engines and five dimensions the moment you finish. A written report on your business follows by email, showing which part is holding back the rest and what to fix first.
            </p>

            <div className="flex items-center gap-4 mb-8">
              <p className="text-4xl font-medium text-white">$297</p>
              <span className="text-xs uppercase tracking-widest text-emerald-300 font-mono">Instant Scores · Written Report by Email</span>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <Button asChild size="lg" className="text-base px-7 py-4 h-auto bg-white !text-black hover:bg-white/90">
                <a href={purchaseUrl} target="_blank" rel="noopener noreferrer">
                  Get Your Score — $297
                  <ArrowRight className="w-4 h-4 ml-2" />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg" className="text-base px-7 py-4 h-auto border-white/30 text-white bg-transparent hover:bg-white/10">
                <Link to="/audit/assessment">
                  Already Purchased? Launch Audit
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </SectionDark>

      {/* The Problem - LIGHT */}
      <SectionLight className="px-8 py-24 md:py-32">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-light mb-8">The <span className="font-medium">Problem</span></h2>
          <p className="text-xl text-foreground/70 leading-relaxed max-w-3xl mx-auto">
            Most leadership teams guess at what is slowing them down. They buy new tools, hire extra help, or experiment with AI without ever measuring where the real breakdown is — and those gaps stay hidden until growth stalls or a buyer exposes them.
          </p>
        </div>
      </SectionLight>

      {/* What You'll Get - DARK */}
      <SectionDark className="px-8 py-24 md:py-32" motif="none">
        <div className="max-w-6xl mx-auto relative z-10">
          <h2 className="text-3xl md:text-4xl font-light mb-4 text-center text-white">What You'll <span className="font-medium">Get</span></h2>
          <p className="text-lg text-white/60 text-center mb-12">A clear, objective read on your entire business — from about 20 minutes of your time.</p>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                icon: ClipboardCheck,
                title: "50-Question Diagnostic",
                desc: "Ten questions about your business and forty on how its eight engines run today."
              },
              {
                icon: BarChart3,
                title: "Instant Scores",
                desc: "See your scores and heatmap the moment you finish — no waiting days for a deck."
              },
              {
                icon: FileText,
                title: "Designed PDF Report",
                desc: "A written diagnosis, all eight engines and a 90-day plan, built from your answers with AI and emailed to you."
              },
              {
                icon: Shield,
                title: "Clear Next Steps",
                desc: "Know whether to fix it yourself, run a Labs workshop, or step into Compass or Ignite."
              }
            ].map((item, idx) => (
              <div key={idx} className="p-6 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all">
                <div className="w-10 h-10 rounded-lg bg-[hsl(var(--waypoint-s3))] text-white flex items-center justify-center mb-4">
                  <item.icon className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-medium mb-3 text-white">{item.title}</h3>
                <p className="text-white/70 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </SectionDark>

      {/* Assessment Dimensions - LIGHT */}
      <SectionLight className="px-8 py-24 md:py-32" muted>
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-light mb-4 text-center">Five Core <span className="font-medium">Dimensions Scored</span></h2>
          <p className="text-center text-foreground/60 mb-12">
            Every business engine is evaluated across these five practical areas.
          </p>

          <div className="space-y-4">
            {[
              "Reliability — does it deliver the same result every time?",
              "Efficiency — how much effort and time does it waste?",
              "Measurability — can you see how it is doing?",
              "Transferability — does it run without the founder?",
              "Adaptability — can it change and grow without breaking?"
            ].map((item, idx) => (
              <div key={idx} className="flex items-start gap-4 p-4 rounded-lg bg-white border border-foreground/10">
                <CheckCircle className="w-5 h-5 text-[hsl(var(--waypoint-s3))] flex-shrink-0 mt-0.5" />
                <p className="text-foreground/80 text-lg">{item}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link to="/dimensions" className="text-sm font-medium text-foreground underline underline-offset-4 hover:text-ember">
              Learn how the 5 Engine Dimensions work →
            </Link>
          </div>
        </div>
      </SectionLight>

      {/* Outcome Guarantee - DARK */}
      <SectionDark className="px-8 py-24 md:py-32" motif="none">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <ShieldCheck className="w-12 h-12 mx-auto mb-6 text-[hsl(var(--waypoint-s3))]" />
          <h2 className="text-3xl font-light mb-4 text-white">Outcome <span className="font-medium">Guarantee</span></h2>
          <p className="text-xl text-white/80 italic mb-6">
            "You will receive a documented, operationally sound read that shows you exactly where your business is strong, where it's leaking, and what to fix first."
          </p>
          <p className="text-white/60">
            If Audit by Lumina doesn't give you clear, actionable insight, email us for a full refund. No questions asked.
          </p>
        </div>
      </SectionDark>

      {/* Who This Is For - LIGHT */}
      <SectionLight className="px-8 py-24 md:py-32">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-light mb-12 text-center">Audit by Lumina Is <span className="font-medium">For You</span> If:</h2>

          <div className="space-y-6">
            {[
              "You want to know exactly what is slowing down growth before hiring or buying new tools",
              "Too much of the day-to-day still depends on you stepping in personally",
              "You are considering Lumina Labs, Compass, Ignite, or S³ and want an objective starting point",
              "You are preparing your business to scale, sell, or hand off to new leadership",
              "You want clarity in 20 minutes without sitting through a sales call"
            ].map((item, idx) => (
              <div key={idx} className="flex items-start gap-4">
                <div className="w-2 h-2 rounded-full bg-[hsl(var(--waypoint-s3))] flex-shrink-0 mt-3" />
                <p className="text-xl text-foreground/80">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </SectionLight>

      {/* CTA - LIGHT */}
      <SectionLight className="px-8 py-24 md:py-32" muted>
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-light mb-6">Ready to Know Where <span className="font-medium">You Stand</span>?</h2>
          <p className="text-lg text-foreground/70 mb-8">
            Start with Audit by Lumina and uncover your organization's true operational score today.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button asChild size="lg" className="text-base px-7 py-4 h-auto">
              <a href={purchaseUrl} target="_blank" rel="noopener noreferrer">
                Get Your Score — $297
                <ArrowRight className="w-4 h-4 ml-2" />
              </a>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-base px-7 py-4 h-auto">
              <Link to="/audit/assessment">
                Already Purchased? Launch Audit
              </Link>
            </Button>
          </div>

          <div className="inline-flex items-center gap-2 text-sm text-foreground/60 mb-12">
            <span>Other Field Guides:</span>
            <Link to="/field-guides/analog" className="font-medium hover:underline">Analog ($47)</Link>
            <span>·</span>
            <Link to="/field-guides/harvest" className="font-medium hover:underline flex items-center gap-1">
              <ArrowLeft className="w-3.5 h-3.5" />
              Harvest ($47)
            </Link>
          </div>

          <div className="pt-8 border-t border-foreground/10">
            <p className="text-foreground/60 mb-4">Not ready yet? Get weekly notes instead:</p>
            <NewsletterCTA compact />
          </div>
        </div>
      </SectionLight>

      <Footer />
      <MobileStickyBar />
    </div>
  );
};

export default Audit;
