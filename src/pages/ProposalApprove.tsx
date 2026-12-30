import { useEffect, useState, type FormEvent } from "react";
import { useParams, Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import SectionDark from "@/components/SectionDark";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import {
  ShieldCheck,
  CheckCircle2,
  FileText,
  ExternalLink,
  AlertCircle,
  Lock,
  ChevronDown,
  Loader2,
  ArrowRight,
} from "lucide-react";

const ROE_API_BASE = import.meta.env.VITE_ROE_API_BASE || "https://donovan-os.vercel.app";
const TOKEN_RE = /^glp_[A-Za-z0-9_-]{12,64}$/;

interface PublicProposal {
  proposal_token: string;
  company_name: string;
  contact_name: string;
  contact_title: string;
  contact_email: string;
  tier: string;
  tier_label: string;
  billing_mode: string;
  price_cents: number;
  contract_value_cents: number;
  minimum_months: number;
  stripe_payment_url: string;
  engine_family: string;
  health_dimension: string;
  constraining_problem: string;
  scope_summary: string;
  deliverables: string[];
  build_spec_markdown: string;
  commercial_display: string;
  terms_version: string;
  status: string;
  created_at: string | null;
}

interface ExecutedAgreement {
  signer_name: string;
  signer_title: string;
  signer_email: string;
  signed_at: string;
  terms_version: string;
  terms_sha256: string;
}

function safeStripeHref(raw: unknown): string | null {
  if (typeof raw !== "string" || !raw.trim()) return null;
  try {
    const parsed = new URL(raw.trim());
    if (
      parsed.protocol === "https:" &&
      (parsed.hostname === "stripe.com" || parsed.hostname.endsWith(".stripe.com"))
    ) {
      return parsed.toString();
    }
  } catch {
    return null;
  }
  return null;
}

function formatDollars(cents: number): string {
  return (
    "$" +
    (cents / 100).toLocaleString("en-US", {
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    })
  );
}

function commercialSummary(p: PublicProposal): { headline: string; commitmentClause: string } {
  const unit = formatDollars(p.price_cents);
  const total = formatDollars(p.contract_value_cents);
  const isPif = ["pif", "paid_in_full", "one_time", "upfront"].includes(p.billing_mode);
  const tierLower = (p.tier || "").toLowerCase();

  if (tierLower === "spark" && !isPif) {
    return {
      headline: `${unit}/mo · 3-Month Minimum (${total})`,
      commitmentClause: `I understand and agree to the binding 3-month minimum sprint commitment (${unit}/month = ${total} minimum contract value, billed monthly in advance and continuing month-to-month thereafter until canceled on 30 days' written notice, or $9,500 Paid-in-Full).`,
    };
  }
  if (tierLower === "spark" && isPif) {
    return {
      headline: `${unit} Paid-in-Full · 90-Day Sprint ($1,000 Savings)`,
      commitmentClause: `I understand and agree to the upfront Paid-in-Full 90-Day Transitional Sprint fee of ${unit} (reflecting $1,000 PIF savings off the $10,500 3-month rate), due immediately upon execution.`,
    };
  }
  if (tierLower === "compass") {
    return {
      headline: p.commercial_display || `${unit} · 4-Week Engine Engagement`,
      commitmentClause: `I understand and agree to the binding Lumina Compass engagement fee of ${unit} (${total} contract value) for ${p.tier_label}, due upon execution per the Order Schedule.`,
    };
  }
  if (!isPif && p.minimum_months > 1) {
    return {
      headline: `${unit}/mo · ${p.minimum_months}-Month Minimum (${total})`,
      commitmentClause: `I understand and agree to the binding ${p.minimum_months}-month minimum retainer commitment (${unit}/month = ${total} minimum contract value, billed monthly in advance and continuing monthly thereafter until canceled on 30 days' written notice).`,
    };
  }
  return {
    headline: p.commercial_display || `${unit} Fixed Engagement`,
    commitmentClause: `I understand and agree to the binding engagement fee of ${unit} for ${p.tier_label}, due upfront upon execution of this Order Form.`,
  };
}

export default function ProposalApprove() {
  const { token = "" } = useParams<{ token: string }>();

  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [proposal, setProposal] = useState<PublicProposal | null>(null);
  const [signed, setSigned] = useState(false);
  const [agreement, setAgreement] = useState<ExecutedAgreement | null>(null);
  const [checkoutUrl, setCheckoutUrl] = useState<string | null>(null);

  // Collapsible disclosure drawers
  const [specOpen, setSpecOpen] = useState(true);
  const [termsOpen, setTermsOpen] = useState(false);

  // Indiana IC 26-2-8 clickwrap consents MUST start unchecked
  const [uetaConsent, setUetaConsent] = useState(false);
  const [minimumTermConsent, setMinimumTermConsent] = useState(false);
  const [signerName, setSignerName] = useState("");
  const [signerTitle, setSignerTitle] = useState("");
  const [signerEmail, setSignerEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    if (!TOKEN_RE.test(token)) {
      setLoadError("This executive order form link is invalid or malformed.");
      setLoading(false);
      return;
    }

    let alive = true;
    setLoading(true);
    setLoadError(null);

    fetch(`${ROE_API_BASE.replace(/\/$/, "")}/api/gl/proposals/${encodeURIComponent(token)}`, {
      cache: "no-store",
    })
      .then(async (res) => {
        const json = await res.json().catch(() => ({}));
        if (!res.ok) {
          throw new Error(json.error || `Proposal unavailable (${res.status})`);
        }
        if (!alive) return;
        const p = json.proposal as PublicProposal;
        setProposal(p);
        setSigned(Boolean(json.signed));
        setAgreement((json.agreement as ExecutedAgreement) || null);
        setCheckoutUrl(safeStripeHref(json.checkout_url) || safeStripeHref(p?.stripe_payment_url));
        if (p?.contact_name) setSignerName((prev) => prev || p.contact_name);
        if (p?.contact_title) setSignerTitle((prev) => prev || p.contact_title);
        if (p?.contact_email) setSignerEmail((prev) => prev || p.contact_email);
      })
      .catch((err: unknown) => {
        if (alive) {
          const msg = err instanceof Error ? err.message : "Unable to load this order form.";
          setLoadError(msg);
        }
      })
      .finally(() => {
        if (alive) setLoading(false);
      });

    return () => {
      alive = false;
    };
  }, [token]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!proposal || submitting) return;
    setSubmitError(null);
    setSubmitting(true);

    try {
      const res = await fetch(
        `${ROE_API_BASE.replace(/\/$/, "")}/api/gl/proposals/${encodeURIComponent(token)}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            ueta_consent: uetaConsent,
            minimum_term_consent: minimumTermConsent,
            signer_name: signerName.trim(),
            signer_title: signerTitle.trim(),
            signer_email: signerEmail.trim(),
          }),
        }
      );
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(json.error || "Agreement execution failed.");
      }

      const nextRedirect = safeStripeHref(json.redirect_url) || checkoutUrl;
      setSigned(true);
      setCheckoutUrl(nextRedirect);
      setAgreement({
        signer_name: signerName.trim(),
        signer_title: signerTitle.trim(),
        signer_email: signerEmail.trim(),
        signed_at: json.signed_at || new Date().toISOString(),
        terms_version: proposal.terms_version || "2026-12-03-v1",
        terms_sha256: json.terms_sha256 || "",
      });

      if (nextRedirect) {
        window.location.assign(nextRedirect);
      }
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : "Could not record signature. Please verify all fields.";
      setSubmitError(msg);
      setSubmitting(false);
    }
  };

  const readyToSign =
    uetaConsent &&
    minimumTermConsent &&
    signerName.trim().length >= 2 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(signerEmail.trim());

  const comm = proposal ? commercialSummary(proposal) : null;

  return (
    <div className="min-h-screen bg-neutral-950 text-white flex flex-col">
      <Navigation />

      {/* Dark Executive Header */}
      <SectionDark className="pt-28 md:pt-36 pb-14 border-b border-white/10" motif="schematic">
        <div className="max-w-4xl mx-auto px-6 md:px-8 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-400/25 text-xs font-mono text-emerald-300 mb-5 tracking-wider uppercase">
            <Lock className="w-3.5 h-3.5" />
            Genesis Lumina · Executive Order Form &amp; Indiana UETA Execution
          </div>

          {loading && (
            <div className="py-6 flex items-center gap-3 text-white/80">
              <Loader2 className="w-6 h-6 animate-spin text-emerald-400" />
              <span className="text-xl md:text-2xl font-light">Loading Executive Order Schedule…</span>
            </div>
          )}

          {!loading && loadError && (
            <div>
              <h1 className="text-3xl md:text-5xl font-light tracking-tight text-white mb-3">
                Order Form Unavailable
              </h1>
              <p className="text-base md:text-lg text-white/70 max-w-2xl">{loadError}</p>
            </div>
          )}

          {!loading && proposal && comm && (
            <div>
              <h1 className="text-3xl md:text-5xl font-light tracking-tight text-white mb-3">
                {proposal.company_name}
              </h1>
              <p className="text-lg md:text-xl text-white/80 font-light">
                {proposal.tier_label} <span className="text-emerald-300 font-normal">· {comm.headline}</span>
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-3 text-xs font-mono text-white/55">
                <span className="px-2.5 py-1 rounded bg-white/5 border border-white/10">
                  TOKEN: {proposal.proposal_token}
                </span>
                <span className="px-2.5 py-1 rounded bg-white/5 border border-white/10">
                  ENGINE: {[proposal.engine_family, proposal.health_dimension].filter(Boolean).join(" · ")}
                </span>
                <span className="px-2.5 py-1 rounded bg-white/5 border border-white/10 uppercase">
                  STATUS: {signed ? "CONTRACTED" : proposal.status}
                </span>
              </div>
            </div>
          )}
        </div>
      </SectionDark>

      {/* Main Content */}
      <main className="flex-1 px-6 md:px-8 py-12 md:py-16 bg-neutral-950">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Error State Card */}
          {!loading && loadError && (
            <Card className="p-8 bg-neutral-900 border border-white/15 text-white">
              <div className="flex items-start gap-4">
                <AlertCircle className="w-6 h-6 text-amber-400 shrink-0 mt-0.5" />
                <div className="space-y-4">
                  <p className="text-sm md:text-base text-white/80 leading-relaxed">
                    This proposal token could not be loaded or may have expired. Contact{" "}
                    <a
                      href="mailto:info@wearegenesislumina.com"
                      className="text-emerald-300 underline underline-offset-4 hover:text-white"
                    >
                      info@wearegenesislumina.com
                    </a>{" "}
                    for an updated execution link, or return to Genesis Lumina.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <Button asChild className="bg-white !text-black hover:bg-white/90">
                      <Link to="/field-guides/audit">
                        Audit by Lumina ($297)
                        <ArrowRight className="w-4 h-4 ml-1.5" />
                      </Link>
                    </Button>
                    <Button
                      asChild
                      variant="outline"
                      className="border-white/25 text-white bg-transparent hover:bg-white/10"
                    >
                      <Link to="/">Return Home</Link>
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          )}

          {!loading && proposal && comm && (
            <>
              {/* Executed Certificate Banner */}
              {signed && (
                <Card
                  role="status"
                  className="p-6 md:p-8 bg-emerald-950/40 border-2 border-emerald-500/50 text-white"
                >
                  <div className="flex items-start gap-3.5 mb-4">
                    <ShieldCheck className="w-6 h-6 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-mono uppercase tracking-widest text-emerald-300 mb-1">
                        EXECUTED ELECTRONIC RECORD · INDIANA UETA (IC 26-2-8)
                      </div>
                      <h2 className="text-xl font-medium text-white">
                        Agreement Executed — Proceed to Stripe Settlement
                      </h2>
                    </div>
                  </div>

                  {agreement ? (
                    <div className="p-4 rounded-lg bg-black/40 border border-emerald-500/20 font-mono text-xs text-white/80 space-y-1 mb-6 break-all">
                      <div>
                        Signer: /s/ {agreement.signer_name}
                        {agreement.signer_title ? `, ${agreement.signer_title}` : ""} ({agreement.signer_email})
                      </div>
                      <div>Executed (UTC): {agreement.signed_at}</div>
                      <div>
                        Token: {proposal.proposal_token} · Terms: {agreement.terms_version}
                      </div>
                      {agreement.terms_sha256 && <div>SHA-256 Digest: {agreement.terms_sha256}</div>}
                    </div>
                  ) : (
                    <p className="text-xs font-mono text-white/75 mb-6">
                      Agreement recorded for token {proposal.proposal_token}. Complete initial payment via Stripe below.
                    </p>
                  )}

                  {checkoutUrl && (
                    <Button
                      asChild
                      size="lg"
                      className="w-full py-6 text-base font-medium bg-emerald-500 hover:bg-emerald-400 text-neutral-950 gap-2"
                    >
                      <a href={checkoutUrl}>
                        Continue to Verified Stripe Checkout ({formatDollars(proposal.price_cents)})
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </Button>
                  )}
                </Card>
              )}

              {/* 1. Order Schedule */}
              <Card className="p-6 md:p-8 bg-neutral-900 border border-white/15 text-white">
                <div className="text-xs font-mono uppercase tracking-widest text-emerald-400 mb-2">
                  01 // Order Schedule
                </div>
                <h2 className="text-2xl font-light text-white mb-6">Commercial &amp; Scope Summary</h2>

                <div className="divide-y divide-white/10 text-sm">
                  <div className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <span className="text-white/60">Client Organization</span>
                    <span className="font-medium text-white">{proposal.company_name}</span>
                  </div>

                  {proposal.contact_name && (
                    <div className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <span className="text-white/60">Executive Sponsor</span>
                      <span className="font-medium text-white">
                        {proposal.contact_name}
                        {proposal.contact_title ? ` · ${proposal.contact_title}` : ""}
                      </span>
                    </div>
                  )}

                  <div className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <span className="text-white/60">Engagement Tier</span>
                    <span className="font-medium text-white">{proposal.tier_label}</span>
                  </div>

                  <div className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <div>
                      <div className="text-white/60">Commercial Schedule</div>
                      <div className="text-xs text-white/45 mt-0.5">{comm.headline}</div>
                    </div>
                    <div className="text-right">
                      <span className="text-lg font-medium text-emerald-300">
                        {formatDollars(proposal.price_cents)}
                      </span>
                      {proposal.contract_value_cents > proposal.price_cents && (
                        <div className="text-xs font-mono text-white/50">
                          {formatDollars(proposal.contract_value_cents)} minimum contract value
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <span className="text-white/60">Target Engine &amp; Health Axis</span>
                    <span className="font-mono text-xs text-white/85">
                      {[proposal.engine_family, proposal.health_dimension].filter(Boolean).join(" · ")}
                    </span>
                  </div>

                  <div className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <span className="text-white/60">Reference Token</span>
                    <span className="font-mono text-xs text-white/75">{proposal.proposal_token}</span>
                  </div>
                </div>
              </Card>

              {/* 2. Deliverables & 1-Page Systems Build Summary */}
              <Card className="p-6 md:p-8 bg-neutral-900 border border-white/15 text-white space-y-6">
                <div>
                  <div className="text-xs font-mono uppercase tracking-widest text-emerald-400 mb-2">
                    02 // Systems Architecture &amp; Deliverables
                  </div>
                  <h2 className="text-2xl font-light text-white">Engineered Target State</h2>
                </div>

                {(proposal.constraining_problem || proposal.scope_summary) && (
                  <div className="grid md:grid-cols-2 gap-4">
                    {proposal.constraining_problem && (
                      <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                        <div className="text-xs font-mono uppercase tracking-wider text-amber-300 mb-1.5">
                          Diagnosed Constraint
                        </div>
                        <p className="text-sm text-white/80 leading-relaxed">
                          {proposal.constraining_problem}
                        </p>
                      </div>
                    )}
                    {proposal.scope_summary && (
                      <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                        <div className="text-xs font-mono uppercase tracking-wider text-emerald-300 mb-1.5">
                          Target Architecture Scope
                        </div>
                        <p className="text-sm text-white/80 leading-relaxed">{proposal.scope_summary}</p>
                      </div>
                    )}
                  </div>
                )}

                {proposal.deliverables.length > 0 && (
                  <div>
                    <div className="text-xs font-mono uppercase tracking-wider text-white/55 mb-3">
                      Included Deliverables
                    </div>
                    <div className="grid md:grid-cols-2 gap-3">
                      {proposal.deliverables.map((item, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-2.5 p-3.5 rounded-lg bg-black/30 border border-white/10"
                        >
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          <span className="text-xs md:text-sm text-white/85 leading-relaxed">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {proposal.build_spec_markdown && (
                  <div className="rounded-xl border border-white/15 bg-black/40 overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setSpecOpen((prev) => !prev)}
                      className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
                    >
                      <span className="flex items-center gap-2.5 text-sm font-medium text-white">
                        <FileText className="w-4 h-4 text-emerald-400" />
                        1-Page Systems Build Specification
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-white/60 transition-transform ${
                          specOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {specOpen && (
                      <div className="px-5 pb-5 pt-2 border-t border-white/10">
                        <pre className="whitespace-pre-wrap font-mono text-xs text-white/80 leading-relaxed overflow-x-auto">
                          {proposal.build_spec_markdown}
                        </pre>
                      </div>
                    )}
                  </div>
                )}
              </Card>

              {/* 3. Collapsible Indiana IC 26-2-8 UETA & Master Commercial Terms */}
              <Card className="p-6 md:p-8 bg-neutral-900 border border-white/15 text-white">
                <div className="text-xs font-mono uppercase tracking-widest text-emerald-400 mb-2">
                  03 // Master Commercial Terms &amp; Indiana UETA Disclosure
                </div>
                <div className="rounded-xl border border-white/15 bg-black/40 overflow-hidden mt-3">
                  <button
                    type="button"
                    onClick={() => setTermsOpen((prev) => !prev)}
                    className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
                  >
                    <span className="text-sm font-medium text-white">
                      Review Master Commercial Terms &amp; Indiana IC 26-2-8 Disclosure ({proposal.terms_version})
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-white/60 transition-transform ${
                        termsOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {termsOpen && (
                    <div className="px-5 pb-5 pt-3 border-t border-white/10 space-y-3.5 text-xs text-white/75 leading-relaxed">
                      <p>
                        <strong className="text-white">1. Electronic Execution (Indiana IC 26-2-8):</strong>{" "}
                        Pursuant to the Indiana Uniform Electronic Transactions Act (IC 26-2-8) and federal ESIGN
                        Act (15 U.S.C. § 7001), Client and Genesis Lumina LLC agree that checking the affirmative
                        consent boxes and typing the authorized representative&apos;s legal name below constitutes a
                        binding legal signature with the same force and effect as an ink signature. A cryptographic
                        SHA-256 digest, UTC timestamp, IP address, and user-agent audit record are sealed upon
                        submission.
                      </p>
                      <p>
                        <strong className="text-white">2. Commercial Term &amp; Payment Schedule:</strong> Lumina
                        Ignite — Spark engagements carry either (a) a binding 3-month minimum sprint commitment at
                        $3,500/month ($10,500 minimum contract value), billed monthly in advance via Stripe and
                        continuing month-to-month thereafter until terminated upon at least thirty (30) days&apos;
                        prior written notice, or (b) a $9,500 upfront Paid-in-Full 90-day sprint fee ($1,000
                        savings), as designated in the Order Schedule above. Lumina Compass ($35,000+) and custom or
                        higher-tier retainers follow the fee and minimum commitment stated in the Order Schedule.
                        Delivery sprint timelines commence once upfront payment clears and technical intake access is
                        provisioned.
                      </p>
                      <p>
                        <strong className="text-white">3. Work Product &amp; Client Ownership:</strong> Upon full
                        payment of applicable fees, Client owns all custom workflows, automations, prompts,
                        configurations, and documentation deployed specifically into Client&apos;s environment.
                        Genesis Lumina retains ownership of its pre-existing Business Performance Engineering (BPE)
                        frameworks, diagnostic methodologies, and reusable tooling templates, granting Client a
                        perpetual, royalty-free internal business license thereto.
                      </p>
                      <p>
                        <strong className="text-white">
                          4. Confidentiality, Liability Cap &amp; Governing Law:
                        </strong>{" "}
                        Both parties shall keep non-public operational data, credentials, and pricing strictly
                        confidential. Each party&apos;s aggregate liability under this Order Form shall not exceed
                        the fees paid by Client under this Order Form during the preceding three (3) months. Neither
                        party is liable for indirect or consequential damages. This Agreement is governed by the laws
                        of the State of Indiana, with exclusive venue in the state or federal courts located in
                        Marion County, Indiana.
                      </p>
                    </div>
                  )}
                </div>
              </Card>

              {/* 4. Electronic Consent & Signature Form */}
              {!signed && (
                <Card className="p-6 md:p-8 bg-neutral-900 border-2 border-emerald-500/35 text-white">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <div className="text-xs font-mono uppercase tracking-widest text-emerald-400 mb-2">
                        04 // Electronic Consent &amp; Authorized Signature
                      </div>
                      <h2 className="text-2xl font-light text-white">
                        Execute Order Form &amp; Proceed to Payment
                      </h2>
                    </div>

                    <div className="space-y-3.5">
                      <label className="flex items-start gap-3.5 p-4 rounded-xl bg-black/40 border border-white/15 cursor-pointer hover:border-emerald-400/50 transition-colors">
                        <input
                          type="checkbox"
                          checked={uetaConsent}
                          onChange={(e) => setUetaConsent(e.target.checked)}
                          className="mt-1 h-4 w-4 rounded border-white/30 accent-emerald-500 shrink-0"
                        />
                        <span className="text-xs md:text-sm text-white/85 leading-relaxed">
                          <strong className="text-white">
                            Indiana UETA (IC 26-2-8) &amp; Master Terms Consent:
                          </strong>{" "}
                          I have reviewed the Order Schedule, Systems Build Summary, and Master Commercial Terms (
                          {proposal.terms_version}), confirm I am authorized to bind{" "}
                          <strong className="text-white">{proposal.company_name}</strong>, and consent to execute
                          this Agreement electronically.
                        </span>
                      </label>

                      <label className="flex items-start gap-3.5 p-4 rounded-xl bg-black/40 border border-white/15 cursor-pointer hover:border-emerald-400/50 transition-colors">
                        <input
                          type="checkbox"
                          checked={minimumTermConsent}
                          onChange={(e) => setMinimumTermConsent(e.target.checked)}
                          className="mt-1 h-4 w-4 rounded border-white/30 accent-emerald-500 shrink-0"
                        />
                        <span className="text-xs md:text-sm text-white/85 leading-relaxed">
                          <strong className="text-white">Commercial Minimum-Term Commitment:</strong>{" "}
                          {comm.commitmentClause}
                        </span>
                      </label>
                    </div>

                    <div className="grid md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs font-mono uppercase tracking-wider text-white/60 mb-1.5">
                          Full Legal Name *
                        </label>
                        <Input
                          type="text"
                          required
                          placeholder="e.g. Jane Doe"
                          value={signerName}
                          onChange={(e) => setSignerName(e.target.value)}
                          className="bg-black/50 border-white/20 text-white placeholder:text-white/35"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-mono uppercase tracking-wider text-white/60 mb-1.5">
                          Title
                        </label>
                        <Input
                          type="text"
                          placeholder="e.g. Chief Executive Officer"
                          value={signerTitle}
                          onChange={(e) => setSignerTitle(e.target.value)}
                          className="bg-black/50 border-white/20 text-white placeholder:text-white/35"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-mono uppercase tracking-wider text-white/60 mb-1.5">
                          Work Email *
                        </label>
                        <Input
                          type="email"
                          required
                          placeholder="jane@company.com"
                          value={signerEmail}
                          onChange={(e) => setSignerEmail(e.target.value)}
                          className="bg-black/50 border-white/20 text-white placeholder:text-white/35"
                        />
                      </div>
                    </div>

                    {submitError && (
                      <div
                        role="alert"
                        className="p-3.5 rounded-lg bg-rose-950/60 border border-rose-500/40 text-xs text-rose-200 flex items-center gap-2.5"
                      >
                        <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                        <span>{submitError}</span>
                      </div>
                    )}

                    <Button
                      type="submit"
                      size="lg"
                      disabled={!readyToSign || submitting}
                      className="w-full py-6 text-base font-medium bg-white !text-black hover:bg-white/90 disabled:opacity-40 gap-2"
                    >
                      {submitting
                        ? "Recording UETA Signature & Opening Stripe…"
                        : `Sign Agreement & Continue to Stripe Checkout (${formatDollars(
                            proposal.price_cents
                          )}) →`}
                    </Button>

                    <p className="text-center text-xs font-mono text-white/45">
                      Signing seals an immutable SHA-256 execution record under Indiana IC 26-2-8 and redirects
                      immediately to Genesis Lumina&apos;s verified Stripe payment link.
                    </p>
                  </form>
                </Card>
              )}
            </>
          )}
        </div>
      </main>

      <Footer dark />
    </div>
  );
}
