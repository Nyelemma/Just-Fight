import "server-only";

/**
 * New-member records.
 *
 * Each record is POSTed to a Google Apps Script web app owned by Just Fight
 * (see docs/member-signups-setup.md). The script appends a row to the
 * "Members" Google Sheet and emails the gym the member's details.
 */

export type MemberStatus = "Paid" | "Checkout started — payment not confirmed";

export type MemberRecord = {
  status: MemberStatus;
  plan: string;
  memberName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  childName?: string;
  childDateOfBirth?: string;
  emergencyName: string;
  emergencyPhone: string;
  medical?: string;
  amount?: string;
  stripeCustomer?: string;
  stripeSubscription?: string;
  stripeSession?: string;
};

/** Fields collected on the join form, as stored in Stripe Checkout metadata. */
export const memberFields = [
  "memberName",
  "email",
  "phone",
  "dateOfBirth",
  "childName",
  "childDateOfBirth",
  "emergencyName",
  "emergencyPhone",
  "medical",
] as const;

export function membersWebhookConfigured() {
  return Boolean(process.env.MEMBERS_WEBHOOK_URL && process.env.MEMBERS_WEBHOOK_SECRET);
}

export async function recordMember(record: MemberRecord) {
  const url = process.env.MEMBERS_WEBHOOK_URL;
  const secret = process.env.MEMBERS_WEBHOOK_SECRET;
  if (!url || !secret) {
    console.warn("[members] MEMBERS_WEBHOOK_URL / MEMBERS_WEBHOOK_SECRET not set — member not recorded", {
      plan: record.plan,
      status: record.status,
    });
    return false;
  }

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ secret, submittedAt: new Date().toISOString(), ...record }),
    redirect: "follow",
  });
  const text = await response.text();
  if (!response.ok || !text.includes('"ok":true')) {
    throw new Error(`Member sheet webhook failed (${response.status}): ${text.slice(0, 200)}`);
  }
  return true;
}
