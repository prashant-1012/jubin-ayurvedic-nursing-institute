# 04 — Enquiry form (Apply now drawer)

## Current state: demo mode

`js/main.js` has a `CONFIG` block at the top. While `LEAD_ENDPOINT` is empty the form:

1. validates the fields,
2. logs the lead to the browser console (`[demo] enquiry captured (not sent)`),
3. shows the thank-you screen with a pre-filled **WhatsApp** button to +91 90013 57335.

Nothing is sent or stored. The WhatsApp button already works and sends a real chat.

## Fields

| Field | Required | Check |
|---|---|---|
| Full name | yes | at least 2 characters |
| Mobile | yes | Indian mobile, 10 digits starting 6–9. Accepts `+91`, `0`, spaces |
| Email | no | valid format if filled |
| Course | yes | B.Sc. Ayurved Nursing / DAN&P / BNYS / Not sure yet |
| City / District | no | — |
| 12th stream | no | PCB / PCM / Commerce / Arts / Appearing |
| Message | no | — |
| Consent checkbox | yes | — |
| `website` (hidden honeypot) | — | if a bot fills it, show success but send nothing |

Also sent automatically: `page`, `referrer`, `submitted_at` (ISO time), `institute`, and
any `utm_source / utm_medium / utm_campaign / utm_term / utm_content / gclid / fbclid`
from the URL.

## Later: connect Google Sheet + email (no server needed)

One Google Apps Script does both: it adds a row to the sheet and emails the lead.

1. Create a Google Sheet named **Jubin Website Leads**, using the Google account that
   should own the leads. Rename the first tab to `Leads`.
2. **Extensions → Apps Script**, replace the code with the script below, and set `NOTIFY_TO`.
3. **Deploy → New deployment → Web app**. Execute as: *Me*. Who has access: *Anyone*.
   Authorise it, then copy the Web app URL (`https://script.google.com/macros/s/…/exec`).
4. Paste that URL into `LEAD_ENDPOINT` in `js/main.js` and redeploy the site.
5. Test once from the live site and check the sheet and inbox.

```javascript
// Google Apps Script — bound to the "Jubin Website Leads" sheet
const NOTIFY_TO = "leads@example.com";          // ← who gets the email (comma-separate several)
const SHEET_NAME = "Leads";
const COLUMNS = ["submitted_at","name","phone","email","course","city","stream","message",
                 "consent","page","referrer","utm_source","utm_medium","utm_campaign",
                 "utm_term","utm_content","gclid","fbclid","institute"];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const data = JSON.parse(e.postData.contents || "{}");
    if (data.website) return ok_();                         // honeypot
    if (!/^[6-9]\d{9}$/.test(String(data.phone || ""))) return ok_();

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    if (sh.getLastRow() === 0) sh.appendRow(COLUMNS);
    sh.appendRow(COLUMNS.map(c => String(data[c] || "").slice(0, 1000)));

    MailApp.sendEmail({
      to: NOTIFY_TO,
      subject: `New enquiry: ${data.name} — ${data.course}`,
      htmlBody:
        `<h2>New admission enquiry</h2>
         <p><b>Name:</b> ${esc_(data.name)}<br>
         <b>Mobile:</b> <a href="tel:+91${esc_(data.phone)}">+91 ${esc_(data.phone)}</a>
           (<a href="https://wa.me/91${esc_(data.phone)}">WhatsApp</a>)<br>
         <b>Email:</b> ${esc_(data.email)}<br>
         <b>Course:</b> ${esc_(data.course)}<br>
         <b>City:</b> ${esc_(data.city)}<br>
         <b>12th stream:</b> ${esc_(data.stream)}<br>
         <b>Message:</b> ${esc_(data.message)}</p>
         <p style="color:#777">Source: ${esc_(data.utm_source || "direct")} · ${esc_(data.page)}</p>`
    });
    return ok_();
  } finally {
    lock.releaseLock();
  }
}

function ok_() {
  return ContentService.createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}
function esc_(s) {
  return String(s || "").replace(/[&<>"]/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;" }[c]));
}
```

Notes:
- The site posts with `mode: "no-cors"` and `text/plain`, so the browser can't read the
  response and shows success as long as the request was sent. Check the sheet when testing.
- MailApp quota on a free Gmail account is about 100 emails a day, which is plenty here.
- After editing the script, use **Deploy → Manage deployments → Edit → New version**.
  Otherwise the old code keeps running.
- If the client later uses a CRM, add a `UrlFetchApp.fetch(...)` call in `doPost`.
