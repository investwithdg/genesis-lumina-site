const ROE_API_BASE = import.meta.env.VITE_ROE_API_BASE || "https://donovan-os.vercel.app";

export const NOTIFICATION_EMAIL = "info@wearegenesislumina.com";

export const SAVE_FAILED_MESSAGE = `We could not save your answers. They are still on this page, so please try again in a moment, or email ${NOTIFICATION_EMAIL}.`;

const JSON_HEADERS = { "Content-Type": "application/json", Accept: "application/json" };

/**
 * Saves a form submission to the database and throws if the save is not confirmed.
 * The email copy is best-effort and never decides whether the submit succeeded.
 */
export async function submitForm(record: Record<string, unknown>, answers: object): Promise<void> {
  fetch(`https://formsubmit.co/ajax/${NOTIFICATION_EMAIL}`, {
    method: "POST",
    headers: JSON_HEADERS,
    body: JSON.stringify(answers),
    keepalive: true,
  }).catch((err) => console.warn("Email copy not sent", err));

  const res = await fetch(`${ROE_API_BASE}/api/gl/intake`, {
    method: "POST",
    headers: JSON_HEADERS,
    body: JSON.stringify({ ...record, answers }),
    signal: AbortSignal.timeout(20000),
  });
  const result = await res.json().catch(() => null);
  if (!res.ok || result?.ok !== true) {
    throw new Error(result?.error || `Save failed with status ${res.status}`);
  }
}
