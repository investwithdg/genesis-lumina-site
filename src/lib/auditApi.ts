// Audit by Lumina: questions and the server calls. Scoring and access checks happen on the server.
import bank from "@/data/auditBank.json";

const ROE_API_BASE = import.meta.env.VITE_ROE_API_BASE || "https://donovan-os.vercel.app";

export const ENGINES = ["Growth", "Operations", "Intelligence", "People", "Financial", "Customer", "Product", "Leadership"] as const;
export const DIMENSIONS = ["Reliability", "Efficiency", "Measurability", "Transferability", "Adaptability"] as const;
export type Engine = (typeof ENGINES)[number];
export type Dimension = (typeof DIMENSIONS)[number];

export const SCORED_QUESTIONS = bank.scored as Array<{
  id: string;
  engine: Engine;
  dimension: Dimension;
  question: string;
  options: Array<{ points: number; text: string }>;
}>;

export const PROFILE_QUESTIONS = bank.profile as Array<{ id: string; question: string; format: string }>;
export const PROFILE_TEXT_MAX = 600;

export interface AuditScores {
  overall: number;
  band: { title: string; badge: string };
  engines: Record<Engine, number>;
  dimensions: Record<Dimension, number>;
  heatmap: Record<Engine, number[]>;
  primaryConstraint: Engine;
}

export interface AuditReport {
  diagnosis: { headline: string; paragraphs: string[] };
  pattern: string;
  constraint: { rootCause: string };
  plan: {
    phases: Array<{ weeks: string; title: string; actions: Array<{ action: string; owner: string; doneWhen: string }> }>;
  };
}

export type AuditState =
  | { status: "not_submitted" }
  | { status: "generating" | "held" | "ready"; scores: AuditScores; report: AuditReport | null; pdfReady: boolean };

export class AuditError extends Error {
  constructor(message: string, readonly httpStatus: number) {
    super(message);
  }
}

async function read(res: Response): Promise<AuditState> {
  const body = await res.json().catch(() => null);
  if (!res.ok || body?.ok !== true) throw new AuditError(body?.error || "Something went wrong. Please try again.", res.status);
  return body as AuditState;
}

export async function fetchAudit(sessionId: string): Promise<AuditState> {
  const res = await fetch(`${ROE_API_BASE}/api/gl/audit?session_id=${encodeURIComponent(sessionId)}`, {
    signal: AbortSignal.timeout(20000),
  });
  return read(res);
}

export async function submitAudit(sessionId: string, profile: object, answers: Record<string, number>): Promise<AuditState> {
  const res = await fetch(`${ROE_API_BASE}/api/gl/audit`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ session_id: sessionId, profile, answers }),
    signal: AbortSignal.timeout(30000),
  });
  return read(res);
}

export const auditPdfUrl = (sessionId: string) =>
  `${ROE_API_BASE}/api/gl/audit/report?session_id=${encodeURIComponent(sessionId)}`;

/** Sends the buyer their personal access link again. */
export async function recoverAccess(email: string): Promise<string> {
  const res = await fetch(`${ROE_API_BASE}/api/gl/guide-access`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ guide: "audit", email }),
    signal: AbortSignal.timeout(20000),
  });
  const body = await res.json().catch(() => null);
  if (!res.ok || body?.ok !== true) throw new Error(body?.error || "We could not send the link. Please try again.");
  return body.message as string;
}
