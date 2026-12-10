import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import docs from "../shared/pilot-documents.json";
import { leadSchema } from "../shared/lead.js";
test("all three web samples have real downloadable PDFs and explicit illustrative approval boundaries", async () => {
  assert.equal(docs.length, 3);
  for (const doc of docs) {
    const pdf = await readFile(`client/public/samples/${doc.id}.pdf`);
    assert.equal(pdf.subarray(0, 5).toString(), "%PDF-");
    assert.ok(pdf.length > 2000);
    assert.ok(doc.sections.some(([title]) => /Human review/.test(title)));
    assert.match(JSON.stringify(doc), /illustrative|Illustrative/);
  }
  assert.match(JSON.stringify(docs[0]), /not calculated/);
});
test("pilot optional fields are accepted and bounded without making them required", () => {
  const base = {
    intent: "pilot",
    name: "Sample User",
    email: "user@example.org",
    company: "Sample Utility",
    jobTitle: "Manager",
    industry: "water",
  };
  assert.ok(leadSchema.safeParse(base).success);
  assert.ok(
    leadSchema.safeParse({
      ...base,
      facilitySize: "200 beds",
      pilotTimeline: "After assessment",
      additionalInfo: "Discovery call",
    }).success
  );
  assert.equal(
    leadSchema.safeParse({ ...base, additionalInfo: "x".repeat(2001) }).success,
    false
  );
});
