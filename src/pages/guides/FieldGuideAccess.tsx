import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import Navigation from "@/components/Navigation";
import SectionDark from "@/components/SectionDark";
import SectionLight from "@/components/SectionLight";
import Footer from "@/components/Footer";
import MobileStickyBar from "@/components/MobileStickyBar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Download,
  ExternalLink,
  KeyRound,
  Loader2,
  Lock,
  Mail,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";

const ROE_API_BASE = import.meta.env.VITE_ROE_API_BASE || "https://donovan-os.vercel.app";

type GuideSlug = "analog" | "harvest";

interface GuideMeta {
  slug: GuideSlug;
  title: string;
  brandTitle: string;
  subtitle: string;
  edition: string;
  pages: number;
  purchaseUrl: string;
  salesPath: string;
  companionSlug: GuideSlug;
  companionLabel: string;
  companionPath: string;
  waypointLabel: string;
}

const GUIDE_META: Record<GuideSlug, GuideMeta> = {
  analog: {
    slug: "analog",
    title: "The Analog Guide",
    brandTitle: "Analog by Lumina",
    subtitle: "The Pre-Build System Design Guide",
    edition: "Sovereign Operator Edition • Remastered v2.0",
    pages: 20,
    purchaseUrl: "https://buy.stripe.com/4gM4gz61qfpgaTD4oL1Fe09",
    salesPath: "/field-guides/analog",
    companionSlug: "harvest",
    companionLabel: "Harvest by Lumina — $47",
    companionPath: "/field-guides/harvest",
    waypointLabel: "AI Literacy Waypoint • Verified Buyer Vault",
  },
  harvest: {
    slug: "harvest",
    title: "The Harvest Guide",
    brandTitle: "Harvest by Lumina",
    subtitle: "The AI Extraction & Synthesis Playbook",
    edition: "Sovereign Operator Edition • Remastered v2.0",
    pages: 16,
    purchaseUrl: "https://buy.stripe.com/9B6aEX89ydh8f9T5sP1Fe08",
    salesPath: "/field-guides/harvest",
    companionSlug: "analog",
    companionLabel: "Analog by Lumina — $47",
    companionPath: "/field-guides/analog",
    waypointLabel: "System Integration Waypoint • Verified Buyer Vault",
  },
};

interface VerifiedAccessPayload {
  ok: true;
  verified: true;
  guide: GuideSlug;
  title: string;
  subtitle: string;
  edition: string;
  pages: number;
  filename: string;
  customer_name: string | null;
  customer_email_masked: string | null;
  settled_at: string | null;
  download_url: string;
  view_url: string;
  expires_in_seconds: number;
}

function storageKeyFor(slug: GuideSlug): string {
  return `gl_field_guide_session_${slug}`;
}

function resolveSlug(propSlug?: GuideSlug, paramSlug?: string): GuideSlug {
  const raw = (propSlug || paramSlug || "analog").toLowerCase();
  return raw === "harvest" ? "harvest" : "analog";
}

interface FieldGuideAccessProps {
  guideSlug?: GuideSlug;
}

const FieldGuideAccess = ({ guideSlug }: FieldGuideAccessProps) => {
  const { slug: routeSlug } = useParams<{ slug?: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const slug = resolveSlug(guideSlug, routeSlug);
  const meta = GUIDE_META[slug];

  const [status, setStatus] = useState<"idle" | "verifying" | "pending" | "verified" | "locked">("idle");
  const [accessData, setAccessData] = useState<VerifiedAccessPayload | null>(null);
  const [activeSessionId, setActiveSessionId] = useState<string>("");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [refreshingLink, setRefreshingLink] = useState<boolean>(false);

  // Recovery forms
  const [recoveryEmail, setRecoveryEmail] = useState<string>("");
  const [recoveryBusy, setRecoveryBusy] = useState<boolean>(false);
  const [recoveryMessage, setRecoveryMessage] = useState<string>("");
  const [manualSessionId, setManualSessionId] = useState<string>("");

  const pollTimerRef = useRef<number | null>(null);

  const clearPollTimer = () => {
    if (pollTimerRef.current !== null) {
      window.clearTimeout(pollTimerRef.current);
      pollTimerRef.current = null;
    }
  };

  const verifySession = useCallback(
    async (sessionId: string, opts?: { allowWait?: boolean; attempt?: number; isRefresh?: boolean }) => {
      const cleanSession = sessionId.trim();
      const attempt = opts?.attempt ?? 0;
      const allowWait = opts?.allowWait ?? false;

      if (!cleanSession) {
        setStatus("locked");
        return;
      }

      if (opts?.isRefresh) {
        setRefreshingLink(true);
      } else if (attempt === 0) {
        setStatus("verifying");
        setErrorMessage("");
      }

      try {
        const qs = new URLSearchParams({
          guide: slug,
          session_id: cleanSession,
          ...(allowWait && attempt < 10 ? { wait: "1" } : {}),
        });
        const res = await fetch(`${ROE_API_BASE}/api/gl/guide-access?${qs.toString()}`, {
          method: "GET",
          cache: "no-store",
        });

        const json = await res.json().catch(() => ({}));

        if (res.status === 202 && json?.status === "pending_webhook" && attempt < 10) {
          setStatus("pending");
          const retryMs = Math.min(3000, Math.max(1000, Number(json?.retry_after_ms) || 1500));
          clearPollTimer();
          pollTimerRef.current = window.setTimeout(() => {
            verifySession(cleanSession, { allowWait: true, attempt: attempt + 1 });
          }, retryMs);
          return;
        }

        if (res.ok && json?.ok && json?.verified && json?.download_url) {
          clearPollTimer();
          try {
            localStorage.setItem(storageKeyFor(slug), cleanSession);
          } catch {
            // ignore storage quota errors
          }
          setActiveSessionId(cleanSession);
          setAccessData(json as VerifiedAccessPayload);
          setStatus("verified");
          setErrorMessage("");
          return;
        }

        // Verification failed
        clearPollTimer();
        try {
          if (localStorage.getItem(storageKeyFor(slug)) === cleanSession) {
            localStorage.removeItem(storageKeyFor(slug));
          }
        } catch {
          // ignore
        }
        setAccessData(null);
        setStatus("locked");
        setErrorMessage(
          typeof json?.error === "string"
            ? json.error
            : "We could not verify a completed payment for that session."
        );
      } catch {
        clearPollTimer();
        setStatus("locked");
        setErrorMessage(
          "Could not reach the verification service. Please try again in a moment."
        );
      } finally {
        setRefreshingLink(false);
      }
    },
    [slug]
  );

  useEffect(() => {
    clearPollTimer();
    setAccessData(null);
    setErrorMessage("");
    setRecoveryMessage("");

    const urlSession = (searchParams.get("session_id") || "").trim();
    if (urlSession) {
      verifySession(urlSession, { allowWait: true, attempt: 0 });
      return () => clearPollTimer();
    }

    let savedSession = "";
    try {
      savedSession = (localStorage.getItem(storageKeyFor(slug)) || "").trim();
    } catch {
      savedSession = "";
    }

    if (savedSession) {
      verifySession(savedSession, { allowWait: false, attempt: 0 });
    } else {
      setStatus("locked");
    }

    return () => clearPollTimer();
  }, [slug, searchParams, verifySession]);

  const handleManualVerify = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = manualSessionId.trim();
    if (!trimmed) return;
    setSearchParams({ session_id: trimmed }, { replace: true });
    verifySession(trimmed, { allowWait: false, attempt: 0 });
  };

  const handleEmailRecovery = async (e: FormEvent) => {
    e.preventDefault();
    const email = recoveryEmail.trim();
    if (!email) return;

    setRecoveryBusy(true);
    setRecoveryMessage("");
    try {
      const res = await fetch(`${ROE_API_BASE}/api/gl/guide-access`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ guide: slug, email }),
      });
      const json = await res.json().catch(() => ({}));
      setRecoveryMessage(
        typeof json?.message === "string"
          ? json.message
          : typeof json?.error === "string"
          ? json.error
          : "Request received. Please check your inbox or contact info@wearegenesislumina.com."
      );
    } catch {
      setRecoveryMessage(
        "Unable to contact the recovery service right now. Please email info@wearegenesislumina.com with your Stripe receipt."
      );
    } finally {
      setRecoveryBusy(false);
    }
  };

  const handleRefreshLink = () => {
    if (!activeSessionId) return;
    verifySession(activeSessionId, { allowWait: false, attempt: 0, isRefresh: true });
  };

  return (
    <div className="min-h-screen bg-white text-foreground">
      <Navigation />

      <SectionDark className="min-h-[75vh] flex items-center" withParticles withShapes>
        <div className="px-6 sm:px-8 py-28 md:py-36 max-w-4xl mx-auto w-full relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-medium text-white/80 mb-6">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>{meta.waypointLabel}</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-light leading-tight tracking-tight text-white mb-4">
            {meta.title} <span className="font-medium">(Remastered)</span>
          </h1>
          <p className="text-lg md:text-xl text-white/70 mb-10 max-w-2xl">
            {meta.subtitle} — {meta.edition} ({meta.pages} pages).
          </p>

          {(status === "idle" || status === "verifying" || status === "pending") && (
            <Card className="p-8 bg-white/5 border-white/15 text-white">
              <div className="flex items-center gap-4">
                <Loader2 className="w-7 h-7 animate-spin text-emerald-400 flex-shrink-0" />
                <div>
                  <h2 className="text-xl font-medium">
                    {status === "pending"
                      ? "Finalizing your Stripe checkout…"
                      : "Verifying your purchase…"}
                  </h2>
                  <p className="text-sm text-white/65 mt-1">
                    Confirming your payment and minting a private, time-limited download link for your copy.
                  </p>
                </div>
              </div>
            </Card>
          )}

          {status === "verified" && accessData && (
            <Card className="p-8 md:p-10 bg-white/5 border-emerald-400/40 text-white space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-7 h-7 text-emerald-400 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-emerald-300 uppercase tracking-wider">
                      Purchase Verified
                    </p>
                    <h2 className="text-2xl font-medium text-white">
                      {accessData.title} — {accessData.pages} Pages
                    </h2>
                  </div>
                </div>
                {accessData.customer_email_masked && (
                  <span className="text-xs px-3 py-1 rounded-full bg-white/10 text-white/75">
                    Licensed to {accessData.customer_email_masked}
                  </span>
                )}
              </div>

              <p className="text-white/75 leading-relaxed">
                Your remastered <strong>{accessData.edition}</strong> PDF is ready. For your protection, download links are generated uniquely for your verified session and expire after{" "}
                <strong>{Math.round(accessData.expires_in_seconds / 60)} minutes</strong>. Bookmark this page if you ever need to mint a fresh download link later.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <Button
                  asChild
                  size="lg"
                  className="text-base px-8 py-6 h-auto bg-white !text-black hover:bg-white/90"
                >
                  <a href={accessData.download_url} rel="noopener noreferrer">
                    <Download className="w-5 h-5 mr-2" />
                    Download Remastered PDF
                  </a>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="text-base px-7 py-6 h-auto border-white/30 text-white bg-transparent hover:bg-white/10"
                >
                  <a href={accessData.view_url} target="_blank" rel="noopener noreferrer">
                    <BookOpen className="w-5 h-5 mr-2" />
                    Read in Browser
                    <ExternalLink className="w-4 h-4 ml-2" />
                  </a>
                </Button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10 text-xs text-white/60">
                <span>File: {accessData.filename}</span>
                <button
                  type="button"
                  onClick={handleRefreshLink}
                  disabled={refreshingLink}
                  className="inline-flex items-center gap-1.5 text-white/80 hover:text-white underline underline-offset-4 disabled:opacity-50"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${refreshingLink ? "animate-spin" : ""}`} />
                  {refreshingLink ? "Refreshing link…" : "Generate fresh 15-minute link"}
                </button>
              </div>
            </Card>
          )}

          {status === "locked" && (
            <div className="space-y-6">
              <Card className="p-8 bg-white/5 border-white/15 text-white space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                    <Lock className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-medium text-white">
                      Verified Purchase Required
                    </h2>
                    <p className="text-white/70 mt-1.5 leading-relaxed">
                      {errorMessage ||
                        `Access to ${meta.title} (${meta.edition}) is unlocked automatically immediately after completing Stripe checkout.`}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 pt-2">
                  <Button
                    asChild
                    size="lg"
                    className="text-base px-8 py-6 h-auto bg-white !text-black hover:bg-white/90"
                  >
                    <a href={meta.purchaseUrl} target="_blank" rel="noopener noreferrer">
                      Purchase {meta.brandTitle} — $47
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </a>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    size="lg"
                    className="text-base px-7 py-6 h-auto border-white/30 text-white bg-transparent hover:bg-white/10"
                  >
                    <Link to={meta.salesPath}>View Guide Overview</Link>
                  </Button>
                </div>
              </Card>

              <div className="grid md:grid-cols-2 gap-6">
                <Card className="p-6 bg-white/5 border-white/10 text-white space-y-4">
                  <div className="flex items-center gap-2 text-sm font-medium text-white">
                    <Mail className="w-4 h-4 text-emerald-400" />
                    <span>Already bought it? Email my access link</span>
                  </div>
                  <p className="text-xs text-white/65">
                    Enter the email you used at Stripe checkout to request your personal access link.
                  </p>
                  <form onSubmit={handleEmailRecovery} className="space-y-3">
                    <Input
                      type="email"
                      required
                      value={recoveryEmail}
                      onChange={(e) => setRecoveryEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/40"
                    />
                    <Button
                      type="submit"
                      variant="secondary"
                      disabled={recoveryBusy}
                      className="w-full"
                    >
                      {recoveryBusy ? "Checking…" : "Send My Access Link"}
                    </Button>
                  </form>
                  {recoveryMessage && (
                    <p className="text-xs text-emerald-300 leading-relaxed">{recoveryMessage}</p>
                  )}
                </Card>

                <Card className="p-6 bg-white/5 border-white/10 text-white space-y-4">
                  <div className="flex items-center gap-2 text-sm font-medium text-white">
                    <KeyRound className="w-4 h-4 text-emerald-400" />
                    <span>Have a Stripe Checkout Session ID?</span>
                  </div>
                  <p className="text-xs text-white/65">
                    Paste your verified checkout session ID (<code className="text-white/80">cs_live_…</code>) to unlock immediately.
                  </p>
                  <form onSubmit={handleManualVerify} className="space-y-3">
                    <Input
                      type="text"
                      required
                      value={manualSessionId}
                      onChange={(e) => setManualSessionId(e.target.value)}
                      placeholder="cs_live_..."
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/40 font-mono text-xs"
                    />
                    <Button type="submit" variant="secondary" className="w-full">
                      Verify & Unlock Guide
                    </Button>
                  </form>
                </Card>
              </div>
            </div>
          )}
        </div>
      </SectionDark>

      <SectionLight className="px-8 py-16">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-medium mb-1">Continue the Field Guide Sequence</h3>
            <p className="text-sm text-foreground/65">
              Pair both remastered handbooks with the 50-Question Audit by Lumina diagnostic.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild variant="outline">
              <Link to={meta.companionPath}>{meta.companionLabel}</Link>
            </Button>
            <Button asChild>
              <Link to="/field-guides/audit">
                Audit by Lumina — $297
                <ArrowRight className="w-4 h-4 ml-2" />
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

export default FieldGuideAccess;
