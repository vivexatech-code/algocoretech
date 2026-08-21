import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { getClientDb, isFirebaseConfigured } from "@/lib/firebase/client";
import type { ContactInput, NewsletterInput, QuoteInput } from "@/lib/validations";

type SubmissionResult = {
  ok: boolean;
  id?: string;
  error?: string;
  storedLocally?: boolean;
};

async function storeSubmission(
  collectionName: string,
  payload: Record<string, unknown>,
): Promise<SubmissionResult> {
  if (!isFirebaseConfigured()) {
    // Keep UX working in local/dev without credentials.
    // Submissions are not persisted until Firebase env vars are configured.
    console.info(`[firebase:unconfigured] ${collectionName}`, payload);
    return {
      ok: true,
      id: `local-${Date.now()}`,
      storedLocally: true,
    };
  }

  const db = getClientDb();
  if (!db) {
    return { ok: false, error: "Unable to connect to the database." };
  }

  try {
    const docRef = await addDoc(collection(db, collectionName), {
      ...payload,
      createdAt: serverTimestamp(),
      source: "website",
    });
    return { ok: true, id: docRef.id };
  } catch {
    return {
      ok: false,
      error: "We could not save your submission. Please try again or email us directly.",
    };
  }
}

export function submitContact(data: ContactInput) {
  const { website, ...safe } = data;
  void website;
  return storeSubmission("contactSubmissions", safe);
}

export function submitQuote(data: QuoteInput) {
  const { website, ...safe } = data;
  void website;
  return storeSubmission("quoteRequests", safe);
}

export function submitNewsletter(data: NewsletterInput) {
  const { website, ...safe } = data;
  void website;
  return storeSubmission("newsletterSubscribers", safe);
}
