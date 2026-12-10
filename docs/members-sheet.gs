/**
 * Just Fight — new member sign-ups → Google Sheet + email.
 *
 * Paste this into Extensions → Apps Script on the "Just Fight Members" sheet,
 * set the two values below, then Deploy → New deployment → Web app
 * (Execute as: Me, Who has access: Anyone). See docs/member-signups-setup.md.
 */

// Must match MEMBERS_WEBHOOK_SECRET in Vercel.
const SHARED_SECRET = "PASTE-THE-SAME-SECRET-AS-VERCEL";
// Who gets the "new member" email. Separate several addresses with commas.
const NOTIFY_EMAIL = "PASTE-JUST-FIGHT-EMAIL";

const SHEET_NAME = "Members";
const COLUMNS = [
  ["submittedAt", "Signed up"],
  ["status", "Payment"],
  ["plan", "Membership"],
  ["amount", "Amount"],
  ["memberName", "Name"],
  ["email", "Email"],
  ["phone", "Phone"],
  ["dateOfBirth", "Date of birth"],
  ["childName", "Child's name"],
  ["childDateOfBirth", "Child's date of birth"],
  ["emergencyName", "Emergency contact"],
  ["emergencyPhone", "Emergency phone"],
  ["medical", "Medical / injuries"],
  ["stripeCustomer", "Stripe customer"],
  ["stripeSubscription", "Stripe subscription"],
  ["stripeSession", "Stripe checkout"],
];

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    if (data.secret !== SHARED_SECRET) return json({ ok: false, error: "unauthorised" });

    const sheet = getSheet();
    // Stripe can resend the same event: skip a checkout we already logged.
    if (data.stripeSession) {
      const col = COLUMNS.findIndex(([key]) => key === "stripeSession") + 1;
      const last = sheet.getLastRow();
      if (last > 1) {
        const seen = sheet.getRange(2, col, last - 1, 1).getValues().flat();
        if (seen.indexOf(data.stripeSession) !== -1) return json({ ok: true, duplicate: true });
      }
    }

    const when = data.submittedAt ? new Date(data.submittedAt) : new Date();
    sheet.appendRow(
      COLUMNS.map(([key]) => (key === "submittedAt" ? when : String(data[key] || "")))
    );
    sendEmail(data, when);
    return json({ ok: true });
  } catch (error) {
    return json({ ok: false, error: String(error) });
  }
}

function getSheet() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = book.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = book.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(COLUMNS.map(([, label]) => label));
    sheet.getRange(1, 1, 1, COLUMNS.length).setFontWeight("bold");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function sendEmail(data, when) {
  const rows = COLUMNS.filter(([key]) => key !== "submittedAt" && data[key])
    .map(([key, label]) => `<tr><td style="padding:4px 12px 4px 0;color:#666">${label}</td><td style="padding:4px 0"><b>${escapeHtml(String(data[key]))}</b></td></tr>`)
    .join("");
  const paid = data.status === "Paid";
  MailApp.sendEmail({
    to: NOTIFY_EMAIL,
    replyTo: data.email || undefined,
    subject: `${paid ? "New member" : "Membership sign-up started"}: ${data.memberName || "Unknown"} — ${data.plan || ""}`,
    htmlBody:
      `<p>${paid ? "A new member has joined and paid on the website." : "Someone filled in the join form and was sent to payment. Check Stripe to confirm they paid."}</p>` +
      `<p>Signed up: ${Utilities.formatDate(when, "Europe/London", "d MMM yyyy, HH:mm")}</p>` +
      `<table style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">${rows}</table>` +
      `<p>Already added to the <a href="${SpreadsheetApp.getActiveSpreadsheet().getUrl()}">Just Fight Members sheet</a>.</p>`,
  });
}

function escapeHtml(text) {
  return text.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
}

function json(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(ContentService.MimeType.JSON);
}

/** Run once from the editor to check the sheet + email work. */
function testSignup() {
  const result = doPost({
    postData: {
      contents: JSON.stringify({
        secret: SHARED_SECRET,
        status: "Paid",
        plan: "Full Membership (£60/month)",
        amount: "£60.00/month",
        memberName: "Test Member",
        email: "test@example.com",
        phone: "07000 000000",
        dateOfBirth: "1990-01-01",
        emergencyName: "Test Contact",
        emergencyPhone: "07000 000001",
        stripeSession: "test_" + Date.now(),
      }),
    },
  });
  Logger.log(result.getContent());
}
