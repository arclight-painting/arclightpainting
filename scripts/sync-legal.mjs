// Copies a live legal document from the master (public.legal_documents on the spine) into the site.
// Usage: node scripts/sync-legal.mjs privacy_policy [YYYY-MM-DD]
// Never edit src/data/legal/*.json by hand: change the master, run this, open a pull request.
// The optional date is the go-live day, shown as "Last Updated"; the master's last_updated must be set to match.
import { writeFileSync } from "node:fs";

const [key, goLive] = process.argv.slice(2);
if (!key) throw new Error("Usage: node scripts/sync-legal.mjs <doc_key> [YYYY-MM-DD]");
// Publishable key: safe to commit, it can only call functions opened to the public.
const apikey = "sb_publishable_VYfCE7wQVMxHyWxaEs5w2Q_R3MwHyPX";
const res = await fetch("https://bwrdinsdhsirzouiqyic.supabase.co/rest/v1/rpc/fn_legal_document_public", {
  method: "POST",
  headers: { apikey, "Content-Type": "application/json" },
  body: JSON.stringify({ p_doc_key: key }),
});
if (!res.ok) throw new Error(`Master not readable: ${res.status} ${await res.text()}`);
const doc = await res.json();
if (!doc?.body_md) throw new Error(`No live version of ${key}`);
const long = iso => new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
if (goLive) {
  const shown = long(doc.last_updated);
  if (doc.body_md.split(shown).length !== 2) throw new Error(`Expected "${shown}" exactly once in the master text`);
  doc.body_md = doc.body_md.replace(shown, long(goLive));
  doc.last_updated = goLive;
}
writeFileSync(`src/data/legal/${key}.json`, JSON.stringify(doc, null, 2) + "\n");
console.log(`${key} v${doc.version}, last updated ${doc.last_updated}, ${doc.body_md.length} characters`);
