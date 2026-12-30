import { useCallback, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useSearchParams } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SectionDark from "@/components/SectionDark";
import SectionLight from "@/components/SectionLight";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ArrowLeft, ArrowRight, Download, Loader2 } from "lucide-react";
import {
  AuditError,
  AuditState,
  DIMENSIONS,
  ENGINES,
  Engine,
  PROFILE_QUESTIONS,
  PROFILE_TEXT_MAX,
  SCORED_QUESTIONS,
  auditPdfUrl,
  fetchAudit,
  recoverAccess,
  submitAudit,
} from "@/lib/auditApi";

const SESSION_KEY = "gl_audit_session";
const draftKey = (sessionId: string) => `gl_audit_draft_${sessionId}`;
const PURCHASE_URL = "https://buy.stripe.com/7sY4gzdtS3GygdX3kH1Fe0a";
const SUPPORT_EMAIL = "info@wearegenesislumina.com";
const TOTAL = PROFILE_QUESTIONS.length + SCORED_QUESTIONS.length;

interface Draft {
  step: number; // -1 intro, then one per question
  profile: Record<string, string | string[]>;
  answers: Record<string, number>;
}
const EMPTY: Draft = { step: -1, profile: {}, answers: {} };

function loadDraft(sessionId: string): Draft {
  try {
    const saved = JSON.parse(localStorage.getItem(draftKey(sessionId)) || "null");
    return saved?.profile && saved?.answers ? saved : EMPTY;
  } catch {
    return EMPTY;
  }
}

const heat = [
  { word: "Missing", className: "bg-[#c2410c] text-white" },
  { word: "Weak", className: "bg-[#f6b9a5] text-black" },
  { word: "Workable", className: "bg-[#f3e3ae] text-black" },
  { word: "Strong", className: "bg-[#1b6f50] text-white" },
];

const Shell = ({ title, intro, children }: { title: ReactNode; intro?: string; children: ReactNode }) => (
  <div className="min-h-screen bg-white text-foreground">
    <Navigation />
    <SectionDark className="pt-28 pb-14" motif="schematic">
      <div className="max-w-3xl mx-auto px-6 text-center relative z-10">
        <span className="label-mono uppercase text-emerald-400">Audit by Lumina</span>
        <h1 className="text-3xl md:text-5xl font-light text-white mt-4">{title}</h1>
        {intro && <p className="text-lg text-white/70 mt-4">{intro}</p>}
      </div>
    </SectionDark>
    <SectionLight className="px-6 py-14">
      <div className="max-w-3xl mx-auto">{children}</div>
    </SectionLight>
    <Footer />
  </div>
);

const Locked = ({ message }: { message: string }) => {
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState("");

  const send = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      setNote(await recoverAccess(email.trim()));
    } catch (err) {
      setNote(err instanceof Error ? err.message : "Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <Shell title="Open your Audit from your purchase link" intro={message}>
      <Card className="p-6 mb-6">
        <h2 className="text-xl font-medium mb-2">Already bought it?</h2>
        <p className="text-foreground/70 mb-4">Enter your purchase email and we will send your personal link again.</p>
        <form onSubmit={send} className="flex flex-col sm:flex-row gap-3">
          <Input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" aria-label="Purchase email" />
          <Button type="submit" disabled={busy}>{busy ? "Sending…" : "Send my link"}</Button>
        </form>
        {note && <p role="status" className="text-sm text-foreground/70 mt-3">{note}</p>}
        <p className="text-sm text-foreground/60 mt-3">Still stuck? Email {SUPPORT_EMAIL} with your receipt.</p>
      </Card>
      <Button asChild size="lg">
        <a href={PURCHASE_URL} target="_blank" rel="noopener noreferrer">
          Buy Audit by Lumina — $297 <ArrowRight className="w-4 h-4 ml-2" />
        </a>
      </Button>
    </Shell>
  );
};

const Results = ({ state, sessionId }: { state: Exclude<AuditState, { status: "not_submitted" }>; sessionId: string }) => {
  const { scores, report, status, pdfReady } = state;
  return (
    <Shell title={<>{scores.overall} out of 100 · <span className="font-medium">{scores.band.title}</span></>} intro={`Primary constraint: your ${scores.primaryConstraint} engine.`}>
      {status === "generating" && (
        <Card className="p-5 mb-8 flex gap-3 items-start" role="status">
          <Loader2 className="w-5 h-5 animate-spin shrink-0 mt-0.5" />
          <p>Your written report is being prepared. This usually takes a few minutes. You can leave this page: we will email you the link.</p>
        </Card>
      )}
      {status === "held" && (
        <Card className="p-5 mb-8" role="status">
          <p>Your scores are ready. Your written report needs a review on our side before we send it. You will get it by email, or write to {SUPPORT_EMAIL}.</p>
        </Card>
      )}
      {status === "ready" && pdfReady && (
        <Button asChild size="lg" className="mb-8">
          <a href={auditPdfUrl(sessionId)}>
            <Download className="w-4 h-4 mr-2" /> Download your full report (PDF)
          </a>
        </Button>
      )}

      <h2 className="text-2xl font-light mb-4">Your <span className="font-medium">scores</span></h2>
      <div className="overflow-x-auto mb-10">
        <table className="w-full min-w-[640px] text-sm border-separate border-spacing-0.5">
          <thead>
            <tr className="text-foreground/60">
              <th className="text-left font-normal">Engine</th>
              {DIMENSIONS.map((d) => <th key={d} className="font-normal text-xs">{d}</th>)}
              <th className="text-right font-normal">Score</th>
            </tr>
          </thead>
          <tbody>
            {ENGINES.map((engine) => (
              <tr key={engine}>
                <th className="text-left font-medium pr-2">{engine}</th>
                {scores.heatmap[engine].map((points, i) => (
                  <td key={DIMENSIONS[i]} className={`text-center text-xs rounded py-2 ${heat[points].className}`}>{heat[points].word}</td>
                ))}
                <td className="text-right font-medium pl-2">{scores.engines[engine]}</td>
              </tr>
            ))}
            <tr>
              <th className="text-left font-medium pt-2">All engines</th>
              {DIMENSIONS.map((d) => <td key={d} className="text-center font-medium pt-2">{scores.dimensions[d]}</td>)}
              <td className="text-right font-medium pt-2">{scores.overall}</td>
            </tr>
          </tbody>
        </table>
      </div>

      {report && (
        <div className="space-y-8">
          <section>
            <h2 className="text-2xl font-medium mb-3">{report.diagnosis.headline}</h2>
            {report.diagnosis.paragraphs.map((p) => <p key={p} className="text-foreground/80 leading-relaxed mb-3">{p}</p>)}
            <p className="text-foreground/80 leading-relaxed">{report.pattern}</p>
          </section>
          <section>
            <h2 className="text-2xl font-light mb-3">Root <span className="font-medium">cause</span></h2>
            <p className="text-foreground/80 leading-relaxed">{report.constraint.rootCause}</p>
          </section>
          <section>
            <h2 className="text-2xl font-light mb-3">Your <span className="font-medium">90-day plan</span></h2>
            {report.plan.phases.map((phase) => (
              <Card key={phase.weeks} className="p-5 mb-3">
                <h3 className="font-medium mb-2">Weeks {phase.weeks}: {phase.title}</h3>
                <ul className="space-y-2">
                  {phase.actions.map((a) => (
                    <li key={a.action}>
                      {a.action}
                      <span className="block text-sm text-foreground/60">{a.owner} · Done when: {a.doneWhen}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </section>
        </div>
      )}
    </Shell>
  );
};

const AuditAssessment = () => {
  const [searchParams] = useSearchParams();
  const fromUrl = (searchParams.get("session_id") || "").trim();
  const [sessionId] = useState(() => fromUrl || localStorage.getItem(SESSION_KEY) || "");

  const [state, setState] = useState<AuditState | null>(null);
  const [locked, setLocked] = useState("");
  const [loadError, setLoadError] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [draft, setDraft] = useState<Draft>(() => (sessionId ? loadDraft(sessionId) : EMPTY));
  const polls = useRef(0);

  const load = useCallback(async () => {
    if (!sessionId) return setLocked("Your Audit opens from the personal link in your purchase email.");
    setLoadError("");
    // Straight after checkout the payment record can lag by a few seconds.
    for (let attempt = 0; ; attempt++) {
      try {
        const next = await fetchAudit(sessionId);
        localStorage.setItem(SESSION_KEY, sessionId);
        return setState(next);
      } catch (err) {
        const unverified = err instanceof AuditError && err.httpStatus === 403;
        if (unverified && attempt < 5) {
          await new Promise((r) => setTimeout(r, 2000));
          continue;
        }
        if (unverified) return setLocked("We could not verify a purchase for this link.");
        return setLoadError(err instanceof Error ? err.message : "Could not load your audit.");
      }
    }
  }, [sessionId]);

  useEffect(() => {
    // Left over from the old, unverified version of this page.
    localStorage.removeItem("gl_audit_authorized");
    localStorage.removeItem("gl_audit_progress_v2");
    load();
  }, [load]);

  // Keep checking while the report or its PDF is still being made.
  useEffect(() => {
    if (!state || state.status === "not_submitted") return;
    const waiting = state.status === "generating" || (state.status === "ready" && !state.pdfReady);
    if (!waiting || polls.current >= 120) return;
    const timer = window.setTimeout(async () => {
      polls.current += 1;
      try {
        setState(await fetchAudit(sessionId));
      } catch {
        setState({ ...state }); // try again on the next tick
      }
    }, 5000);
    return () => window.clearTimeout(timer);
  }, [state, sessionId]);

  const update = (next: Draft) => {
    setDraft(next);
    try {
      localStorage.setItem(draftKey(sessionId), JSON.stringify(next));
    } catch {
      /* private browsing: the answers stay in memory */
    }
  };

  const submit = async (finished: Draft) => {
    setSubmitting(true);
    setSubmitError("");
    try {
      setState(await submitAudit(sessionId, finished.profile, finished.answers));
      localStorage.removeItem(draftKey(sessionId));
      window.scrollTo({ top: 0 });
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Could not send your answers.");
    } finally {
      setSubmitting(false);
    }
  };

  if (locked) return <Locked message={locked} />;
  if (loadError) {
    return (
      <Shell title="We could not load your Audit" intro={loadError}>
        <Button onClick={load}>Try again</Button>
      </Shell>
    );
  }
  if (!state) {
    return (
      <Shell title="Checking your purchase…">
        <Loader2 className="w-6 h-6 animate-spin mx-auto" />
      </Shell>
    );
  }
  if (state.status !== "not_submitted") return <Results state={state} sessionId={sessionId} />;

  if (draft.step < 0) {
    return (
      <Shell title={<>Find what is <span className="font-medium">holding you back</span></>} intro={`${TOTAL} questions, about 20 minutes. Your progress is saved on this device.`}>
        <p className="text-foreground/80 leading-relaxed mb-4">
          First, {PROFILE_QUESTIONS.length} questions about your business, then {SCORED_QUESTIONS.length} about how it runs today. Answer for how things are, not how you would like them to be. You see your scores as soon as you finish, and your written report follows by email.
        </p>
        <p className="text-sm text-foreground/60 mb-8">
          Your answers are stored and processed by AI to write your report. Do not include passwords, client names or other sensitive details. One Audit is one report, so check your answers before you send them.
        </p>
        <Button size="lg" onClick={() => update({ ...draft, step: 0 })}>Start <ArrowRight className="w-4 h-4 ml-2" /></Button>
      </Shell>
    );
  }

  const step = Math.min(draft.step, TOTAL - 1);
  const profileQ = step < PROFILE_QUESTIONS.length ? PROFILE_QUESTIONS[step] : null;
  const scoredQ = profileQ ? null : SCORED_QUESTIONS[step - PROFILE_QUESTIONS.length];
  const isLast = step === TOTAL - 1;

  const value = profileQ ? draft.profile[profileQ.id] : undefined;
  const critical = (draft.profile.critical as Engine[] | undefined) ?? [];
  const choices = profileQ?.format.includes("|") ? profileQ.format.split("|").map((c) => c.trim()) : null;
  const answered = scoredQ
    ? draft.answers[scoredQ.id] !== undefined
    : profileQ!.id === "critical"
    ? critical.length === 3
    : Boolean(String(value ?? "").trim());

  const goTo = (next: Draft, to: number) => {
    update({ ...next, step: to });
    window.scrollTo({ top: 0 });
  };
  const setProfile = (id: string, v: string | string[]) => ({ ...draft, profile: { ...draft.profile, [id]: v } });
  const toggleEngine = (engine: Engine) =>
    update(setProfile("critical", critical.includes(engine) ? critical.filter((e) => e !== engine) : [...critical, engine].slice(0, 3)));
  const optionClass = (on: boolean) =>
    `w-full text-left rounded-lg border p-4 transition-colors ${on ? "border-foreground bg-foreground text-white" : "border-foreground/15 hover:border-foreground/50"}`;

  return (
    <Shell title={scoredQ ? <>{scoredQ.engine} <span className="font-medium">engine</span></> : <>Your <span className="font-medium">business</span></>}>
      <div className="flex justify-between text-sm text-foreground/60 mb-2">
        <span>Question {step + 1} of {TOTAL}</span>
        {scoredQ && <span>{scoredQ.dimension}</span>}
      </div>
      <div className="h-1.5 rounded bg-foreground/10 mb-8">
        <div className="h-full rounded bg-foreground" style={{ width: `${(step / TOTAL) * 100}%` }} />
      </div>

      <h2 className="text-2xl font-medium mb-6">{scoredQ ? scoredQ.question : profileQ!.question}</h2>

      {scoredQ && (
        <div className="space-y-3">
          {scoredQ.options.map((o) => (
            <button
              key={o.points}
              type="button"
              aria-pressed={draft.answers[scoredQ.id] === o.points}
              className={optionClass(draft.answers[scoredQ.id] === o.points)}
              onClick={() => {
                const next = { ...draft, answers: { ...draft.answers, [scoredQ.id]: o.points } };
                // The last answer waits for the send button.
                if (isLast) update(next);
                else goTo(next, step + 1);
              }}
            >
              {o.text}
            </button>
          ))}
        </div>
      )}

      {profileQ?.id === "critical" && (
        <div className="grid grid-cols-2 gap-3">
          {ENGINES.map((engine) => {
            const rank = critical.indexOf(engine) + 1;
            return (
              <button key={engine} type="button" aria-pressed={rank > 0} className={optionClass(rank > 0)} onClick={() => toggleEngine(engine)}>
                {rank > 0 && <span className="font-medium mr-2">{rank}.</span>}
                {engine}
              </button>
            );
          })}
        </div>
      )}

      {choices && (
        <div className="space-y-3">
          {choices.map((c) => (
            <button key={c} type="button" aria-pressed={value === c} className={optionClass(value === c)} onClick={() => goTo(setProfile(profileQ!.id, c), step + 1)}>
              {c}
            </button>
          ))}
        </div>
      )}

      {profileQ?.format === "short text" && (
        <textarea
          key={profileQ.id}
          autoFocus
          rows={3}
          maxLength={PROFILE_TEXT_MAX}
          aria-label={profileQ.question}
          className="w-full rounded-lg border border-foreground/20 p-4 focus:outline-none focus:ring-2 focus:ring-ring"
          value={String(value ?? "")}
          onChange={(e) => update(setProfile(profileQ.id, e.target.value))}
        />
      )}

      {submitError && <p role="alert" className="text-destructive mt-4">{submitError}</p>}

      <div className="flex justify-between mt-8">
        <Button variant="ghost" onClick={() => goTo(draft, step - 1)}>
          <ArrowLeft className="w-4 h-4 mr-2" /> Back
        </Button>
        {isLast ? (
          <Button size="lg" disabled={!answered || submitting} onClick={() => submit(draft)}>
            {submitting ? "Sending…" : "Send my answers"}
          </Button>
        ) : (
          <Button disabled={!answered} onClick={() => goTo(draft, step + 1)}>
            Next <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        )}
      </div>
    </Shell>
  );
};

export default AuditAssessment;
