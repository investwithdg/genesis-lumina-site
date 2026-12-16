import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import SectionDark from "@/components/SectionDark";
import Footer from "@/components/Footer";
import MobileStickyBar from "@/components/MobileStickyBar";
import { submitForm, SAVE_FAILED_MESSAGE } from "@/lib/submitForm";
import { AlertCircle, ArrowRight, CheckCircle2 } from "lucide-react";

type Option = { key: string; label: string };

const ROLES: Option[] = [
  { key: "leadership", label: "I lead the organization" },
  { key: "management", label: "I manage a team or program" },
  { key: "frontline", label: "I do the day-to-day work with people" },
  { key: "crossfunctional", label: "I support several teams" },
];

const BOTTLENECKS: Option[] = [
  { key: "manual_data", label: "Typing the same information more than once, and reports" },
  { key: "endless_todo", label: "Urgent requests crowding out everything else" },
  { key: "handoff_friction", label: "Waiting on or chasing coworkers" },
  { key: "repetitive_inquiries", label: "Answering the same questions over and over" },
  { key: "process_inconsistency", label: "Each person doing it differently" },
  { key: "other", label: "Something else" },
];

const TOOLS = [
  "Google Workspace (Gmail, Docs, Sheets, Drive)",
  "Microsoft 365 (Outlook, Teams, Excel, SharePoint)",
  "Case management system (ETO, Apricot, etc.)",
  "CRM or database (Salesforce, Bloomerang, Airtable, etc.)",
  "Project tool (Asana, Monday, Trello, Notion, etc.)",
  "Accounting (QuickBooks, etc.)",
  "ChatGPT",
  "Microsoft Copilot",
  "Claude",
  "Gemini",
  "Another AI tool",
];

const AI_USE: Option[] = [
  { key: "never", label: "I have not used it" },
  { key: "tried", label: "I have tried it a few times" },
  { key: "weekly", label: "I use it most weeks" },
  { key: "daily", label: "I use it every day" },
];

const HOURS: Option[] = [
  { key: "under1", label: "Less than 1 hour" },
  { key: "1-3", label: "1 to 3 hours" },
  { key: "4-8", label: "4 to 8 hours" },
  { key: "9-15", label: "9 to 15 hours" },
  { key: "15+", label: "More than 15 hours" },
];

// Same five dimensions, in the same words, as the in-room scoring exercise.
const DIMENSIONS = [
  { key: "reliability", label: "Reliability", ask: "Does the work run the same way every time, without last-minute scrambles?" },
  { key: "efficiency", label: "Efficiency", ask: "Does your time go to people, not to re-typing and chasing?" },
  { key: "measurability", label: "Measurability", ask: "Can you see today where each request stands?" },
  { key: "transferability", label: "Transferability", ask: "Could a new teammate do your job tomorrow from what is written down?" },
  { key: "adaptability", label: "Adaptability", ask: "Could your team change a step or add a tool without confusion?" },
] as const;

const LOCKED: Option[] = [
  { key: "yes", label: "Yes, we are doing it" },
  { key: "partly", label: "Partly" },
  { key: "no", label: "Not yet" },
];

const labelOf = (options: Option[], key: string) => options.find((o) => o.key === key)?.label ?? key;

const choice = (selected: boolean) =>
  `text-left text-sm p-3 rounded-md border transition-all ${
    selected ? "border-foreground bg-foreground text-white" : "border-foreground/15 bg-white hover:border-foreground/40"
  }`;

function Question({ title, hint, required, children }: { title: string; hint?: string; required?: boolean; children: React.ReactNode }) {
  return (
    <fieldset>
      <legend className="text-sm font-medium text-foreground mb-1">
        {title} {required && <span className="text-red-500">*</span>}
      </legend>
      {hint && <p className="text-xs text-foreground/60 mb-2">{hint}</p>}
      {children}
    </fieldset>
  );
}

function Pick({ options, value, onChange }: { options: Option[]; value: string; onChange: (key: string) => void }) {
  return (
    <div className="grid sm:grid-cols-2 gap-2">
      {options.map((o) => (
        <button type="button" key={o.key} aria-pressed={value === o.key} onClick={() => onChange(o.key)} className={choice(value === o.key)}>
          {o.label}
        </button>
      ))}
    </div>
  );
}

export default function PreEngagementIntake() {
  // A client link can carry the organization name, e.g. /intake?org=CAFE
  const [orgName, setOrgName] = useState(() => new URLSearchParams(window.location.search).get("org") ?? "");
  // The follow-up link adds &round=after. Same questions, so the two rounds can be compared.
  const [after] = useState(() => new URLSearchParams(window.location.search).get("round") === "after");
  const [locked, setLocked] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [title, setTitle] = useState("");
  const [team, setTeam] = useState("");
  const [role, setRole] = useState("");
  const [bottleneck, setBottleneck] = useState("");
  const [weeklyTask, setWeeklyTask] = useState("");
  const [tools, setTools] = useState<string[]>([]);
  const [otherTools, setOtherTools] = useState("");
  const [aiUse, setAiUse] = useState("");
  const [scores, setScores] = useState<Record<string, number>>({});
  const [hours, setHours] = useState("");
  const [win, setWin] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const toggleTool = (tool: string) =>
    setTools((prev) => (prev.includes(tool) ? prev.filter((t) => t !== tool) : [...prev, tool]));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    const missing = !orgName.trim() || !name.trim() || !email.trim() || !title.trim() || !team.trim()
      ? "Please fill in your organization, name, email, job title and team."
      : !role ? "Please choose your role."
      : !bottleneck ? "Please choose what slows you down most."
      : !aiUse ? "Please choose how often you use AI."
      : !hours ? "Please choose your weekly hours."
      : "";
    if (missing) {
      setErrorMsg(missing);
      return;
    }

    setSubmitting(true);

    // Unanswered scores are saved as null, never as a middle value.
    const scorecard = Object.fromEntries(DIMENSIONS.map((d) => [d.key, scores[d.key] ?? null]));
    const given = Object.values(scores);
    const average = given.length ? (given.reduce((a, b) => a + b, 0) / given.length).toFixed(1) : "";
    const toolStack = [...tools, otherTools.trim()].filter(Boolean).join("; ");

    const answers = {
      formType: after ? "Follow-Up Questions" : "Pre-Session Questions",
      round: after ? "after" : "before",
      client_name: orgName.trim(),
      participant_name: name.trim(),
      participant_title: title.trim(),
      participant_role: role,
      team: team.trim(),
      work_email: email.trim(),
      primary_bottleneck: bottleneck,
      weekly_task: weeklyTask.trim(),
      tool_stack: toolStack,
      ai_adoption_status: aiUse,
      baseline_scorecard: scorecard,
      average_baseline_score: average,
      personal_drag_hours: hours,
      win_definition: after ? "" : win.trim(),
      ...(after ? { change_locked: locked, change_note: win.trim() } : {}),
      submitted_at: new Date().toISOString(),
    };

    const notes = [
      ...(after ? ["FOLLOW-UP", ...(locked ? [`Change in place: ${labelOf(LOCKED, locked)}`] : [])] : []),
      `Team: ${team.trim()}`,
      `Bottleneck: ${labelOf(BOTTLENECKS, bottleneck)}`,
      `AI use: ${labelOf(AI_USE, aiUse)}`,
      `Scores: ${DIMENSIONS.map((d) => `${d.label[0]}=${scores[d.key] ?? "-"}`).join(" ")}`,
      `Weekly hours: ${labelOf(HOURS, hours)}`,
      ...(toolStack ? [`Tools: ${toolStack}`] : []),
      ...(weeklyTask.trim() ? [`Weekly task: ${weeklyTask.trim()}`] : []),
      ...(win.trim() ? [`${after ? "What changed" : "Worth it if"}: ${win.trim()}`] : []),
    ].join(" | ");

    try {
      await submitForm(
        {
          kind: "pre_engagement_intake" as const,
          companyName: orgName.trim(),
          fullName: name.trim(),
          workEmail: email.trim(),
          leadershipRole: `${title.trim()} (${role})`,
          constrainingEngine: labelOf(BOTTLENECKS, bottleneck),
          revenueScale: "",
          notes,
        },
        answers
      );
    } catch (err) {
      console.warn("Intake not saved", err);
      setSubmitting(false);
      setErrorMsg(SAVE_FAILED_MESSAGE);
      return;
    }

    setSubmitting(false);
    setCompleted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-white text-foreground">
      <Navigation />

      <SectionDark className="pt-28 md:pt-36 pb-16 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h1 className="text-3xl md:text-5xl font-light tracking-tight text-white mb-6 leading-tight">
            {after ? "After our session" : "Before our session"}
          </h1>
          <p className="text-lg text-white/80 leading-relaxed">
            About 3 minutes. Answer from your own daily work. There are no right answers, and you can skip anything not marked with a star.
          </p>
        </div>
      </SectionDark>

      <section className="px-6 md:px-8 py-16 bg-neutral-50 border-y border-foreground/10">
        <div className="max-w-2xl mx-auto">
          {completed ? (
            <Card className="p-8 md:p-12 border-2 border-emerald-600 bg-white text-center">
              <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto mb-4" />
              <h2 className="text-2xl md:text-3xl font-light mb-4">Thank you, {name}</h2>
              <p className="text-foreground/70 leading-relaxed">
                {after
                  ? "Your answers were received. We will compare them with where your team started."
                  : "Your answers were received. In the session, your team will map one real workflow and work on its weakest step."}
                {" "}If teammates have not filled this in yet, please send them the link.
              </p>
            </Card>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <Card className="p-6 md:p-8 space-y-8 border border-foreground/15 bg-white">
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    { label: "Organization", value: orgName, set: setOrgName, type: "text" },
                    { label: "Your name", value: name, set: setName, type: "text" },
                    { label: "Work email", value: email, set: setEmail, type: "email" },
                    { label: "Job title", value: title, set: setTitle, type: "text" },
                    { label: "Team or program", value: team, set: setTeam, type: "text" },
                  ].map((f) => (
                    <label key={f.label} className="block text-sm font-medium">
                      {f.label} <span className="text-red-500">*</span>
                      <Input type={f.type} value={f.value} onChange={(e) => f.set(e.target.value)} className="mt-1 bg-neutral-50" />
                    </label>
                  ))}
                </div>

                <Question title="Which best describes your role?" required>
                  <Pick options={ROLES} value={role} onChange={setRole} />
                </Question>

                <Question title="What slows you down most?" required>
                  <Pick options={BOTTLENECKS} value={bottleneck} onChange={setBottleneck} />
                </Question>

                <Question title="One task you repeat every week that you wish were easier">
                  <Input value={weeklyTask} onChange={(e) => setWeeklyTask(e.target.value)} className="bg-neutral-50" />
                </Question>

                <Question title="Which tools do you use?" hint="Check all that apply.">
                  <div className="grid sm:grid-cols-2 gap-2">
                    {TOOLS.map((tool) => (
                      <label key={tool} className="flex items-start gap-2 text-sm">
                        <input type="checkbox" className="mt-1" checked={tools.includes(tool)} onChange={() => toggleTool(tool)} />
                        {tool}
                      </label>
                    ))}
                  </div>
                  <Input placeholder="Anything else you use" value={otherTools} onChange={(e) => setOtherTools(e.target.value)} className="mt-3 bg-neutral-50" />
                </Question>

                <Question title="How often do you use AI for work?" hint="Just you, not your team." required>
                  <Pick options={AI_USE} value={aiUse} onChange={setAiUse} />
                </Question>

                <Question title="How does your work run today?" hint="1 = not at all, 5 = every time. Skip any you are unsure about.">
                  <div className="space-y-4">
                    {DIMENSIONS.map((d) => (
                      <div key={d.key}>
                        <p className="text-sm mb-1.5">
                          <strong>{d.label}:</strong> {d.ask}
                        </p>
                        <div className="grid grid-cols-5 gap-2">
                          {[1, 2, 3, 4, 5].map((n) => (
                            <button
                              type="button"
                              key={n}
                              aria-label={`${d.label} ${n}`}
                              aria-pressed={scores[d.key] === n}
                              onClick={() => setScores((s) => ({ ...s, [d.key]: n }))}
                              className={`${choice(scores[d.key] === n)} text-center`}
                            >
                              {n}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </Question>

                <Question title="Hours a week you spend on repeat paperwork, re-typing or chasing updates" required>
                  <Pick options={HOURS} value={hours} onChange={setHours} />
                </Question>

                {after && (
                  <Question title="Is the change your group chose in place?">
                    <Pick options={LOCKED} value={locked} onChange={setLocked} />
                  </Question>
                )}

                <Question title={after ? "What is different since our session?" : "What would make this session worth your time?"}>
                  <textarea
                    rows={3}
                    value={win}
                    onChange={(e) => setWin(e.target.value)}
                    className="w-full rounded-md border border-foreground/15 bg-neutral-50 p-3 text-sm"
                  />
                </Question>

                {errorMsg && (
                  <p role="alert" className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 text-red-700 rounded-md text-sm">
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    {errorMsg}
                  </p>
                )}

                <Button type="submit" size="lg" disabled={submitting} className="w-full bg-foreground text-white hover:bg-foreground/90 gap-2">
                  {submitting ? "Sending..." : "Send my answers"}
                  <ArrowRight className="w-4 h-4 text-ember" />
                </Button>
                <p className="text-xs text-center text-foreground/60">
                  Donovan sees your answers. Anything shared with your organization is summarized without names.
                </p>
              </Card>
            </form>
          )}
        </div>
      </section>

      <Footer />
      <MobileStickyBar />
    </div>
  );
}
