#!/usr/bin/env node
// No network, no browser actions, no external dependencies. Node.js 18+.
// Usage: node coverage-validator.mjs manifest.json [--require-complete]
// Metadata-only validation; independently verify artifact bytes and interactions.
import fs from "node:fs";
import { pathToFileURL } from "node:url";
function validateAudit(a) {
  const errors = [], warnings = [];
  const statuses = new Set(["OBSERVED_PASS","OBSERVED_FAIL","PARTIAL","BLOCKED","NOT_TESTED","NOT_APPLICABLE","TEXT_ONLY"]);
  const observed = new Set(["OBSERVED_PASS","OBSERVED_FAIL"]);
  const hex = x => typeof x === "string" && /^[a-f0-9]{64}$/i.test(x);
  const nonempty = x => typeof x === "string" && x.trim().length > 0;
  if (!a || typeof a !== "object" || Array.isArray(a)) return {valid:false,complete_for_scope:false,errors:["root must be an object"]};
  if (!nonempty(a.scope_id) || !nonempty(a.scope_revision)) errors.push("scope_id and scope_revision required");
  if (typeof a.claims_visual_recording !== "boolean") errors.push("claims_visual_recording must be an explicit boolean");
  if (a.inventory_frozen !== true) warnings.push("inventory is not frozen");
  const states = Array.isArray(a.states) ? a.states : [];
  const groups = Array.isArray(a.groups) ? a.groups : [];
  if (!states.length) errors.push("no state records");
  if (!groups.length) errors.push("no control groups");
  const ids = new Map(), keys = new Set(), groupIds = new Set(); let groupsObserved=0, groupsSampleComplete=0;
  for (const s of states) {
    if (!s || typeof s !== "object") {errors.push("invalid state row"); continue;}
    if (!nonempty(s.id) || ids.has(s.id)) {errors.push("missing/duplicate state id"); continue;} ids.set(s.id,s);
    if (!nonempty(s.state_key) || keys.has(s.state_key)) errors.push(s.id+": missing/duplicate canonical state_key");
    keys.add(s.state_key);
    if (!statuses.has(s.status)) errors.push(s.id+": invalid status");
    if (s.status === "NOT_APPLICABLE" && !nonempty(s.reason)) errors.push(s.id+": missing N/A reason");
    if (!nonempty(s.group_id)) errors.push(s.id+": missing group_id");
    if (observed.has(s.status)) {
      for (const k of ["route","viewport","action","expected","actual","evidence_ref","before_ref","after_ref","back_result"]) if (!nonempty(s[k])) errors.push(s.id+": missing "+k);
      if (!(Number.isFinite(s.t_start) && Number.isFinite(s.t_end) && s.t_start >= 0 && s.t_end >= s.t_start)) errors.push(s.id+": invalid timing");
      if (s.safe !== true || s.rights_verified !== true) errors.push(s.id+": observed without safe/rights flags");
    } else if (!nonempty(s.reason)) errors.push(s.id+": missing limitation reason");
  }
  for (const s of ids.values()) {
    if (s.parent_id != null && !ids.has(s.parent_id)) errors.push(s.id+": missing parent");
    const seen = new Set([s.id]); let p=s.parent_id;
    while (p != null && ids.has(p)) { if(seen.has(p)){errors.push(s.id+": cyclic parent path");break;} seen.add(p);p=ids.get(p).parent_id; }
  }
  for (const g of groups) {
    if (!g || !nonempty(g.id) || groupIds.has(g.id)) {errors.push("missing/duplicate group id");continue;}
    groupIds.add(g.id);
    if (!Number.isInteger(g.applicable_count) || g.applicable_count < 0 || typeof g.equivalent !== "boolean" || typeof g.expand !== "boolean") errors.push(g.id+": invalid group metadata");
    if (g.applicable_count===0 && !nonempty(g.reason)) errors.push(g.id+": no applicable-count reason");
    const members = [...ids.values()].filter(s=>s.group_id===g.id && s.status!=="NOT_APPLICABLE");
    if (members.length!==g.applicable_count) errors.push(g.id+": declared count differs from inventoried applicable states");
    const n=members.filter(s=>observed.has(s.status)).length;
    const fail=members.some(s=>s.status==="OBSERVED_FAIL");
    const required=g.equivalent===true && g.expand===false && !fail ? Math.min(3,g.applicable_count) : g.applicable_count;
    if(n>0) groupsObserved++; if(n>=required) groupsSampleComplete++; else warnings.push(g.id+": required observed "+required+", got "+n);
    if (g.equivalent===true && g.applicable_count>3 && g.expand===false && !nonempty(g.equivalence_reason)) errors.push(g.id+": equivalence reason required");
    if(fail&&g.equivalent===true&&n<g.applicable_count) warnings.push(g.id+": failure requires expanded observation");
  }
  for (const s of ids.values()) if (!groupIds.has(s.group_id)) errors.push(s.id+": unknown group");
  const applicable=[...ids.values()].filter(s=>s.status!=="NOT_APPLICABLE");
  const passed=applicable.filter(s=>s.status==="OBSERVED_PASS").length,failed=applicable.filter(s=>s.status==="OBSERVED_FAIL").length;
  const covered=passed+failed;
  const v=a.video;
  const videoClaim=a.claims_visual_recording===true;
  let videoMetaOk=false;
  if (v && typeof v==="object") videoMetaOk=hex(v.sha256)&&Number.isInteger(v.bytes)&&v.bytes>0&&Number.isFinite(v.duration_seconds)&&v.duration_seconds>0&&v.audio_streams===0&&nonempty(v.codec)&&Number.isFinite(v.fps)&&v.fps>0&&Number.isInteger(v.width)&&v.width>0&&Number.isInteger(v.height)&&v.height>0&&v.kind==="ACTUAL_SESSION_RAW"&&v.readback_verified===true;
  if(videoClaim&&!videoMetaOk) errors.push("visual recording claim lacks verified silent raw video metadata");
  const complete=errors.length===0&&warnings.length===0&&a.inventory_frozen===true&&applicable.length>0&&covered===applicable.length&&(!videoClaim||videoMetaOk); const sampledComplete=errors.length===0&&warnings.length===0&&a.inventory_frozen===true&&applicable.length>0&&groups.length>0&&groupsSampleComplete===groups.length&&(!videoClaim||videoMetaOk)&&applicable.filter(s=>!observed.has(s.status)).every(s=>s.status==="NOT_TESTED"&&s.sample_omitted===true&&nonempty(s.reason));
  return {valid:errors.length===0,complete_for_scope:complete,complete_for_explicit_sampled_scope:sampledComplete,group_coverage:{observed:groupsObserved,sample_complete:groupsSampleComplete,total:groups.length},coverage:{observed:covered,applicable:applicable.length},functional_success:{pass:passed,observed:covered},recording_metadata_valid:videoMetaOk,errors,warnings,notice:"Validates evidence manifest structure only; cannot prove actual interaction, video content/audio, rights or runtime behavior. Independent reviewer must verify raw artifacts. A successful audit can record failed functionality."};
}
export { validateAudit };
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const input = process.argv[2];
  if (!input || input.startsWith("--")) { console.error("Usage: node coverage-validator.mjs manifest.json [--require-complete]"); process.exitCode = 2; }
  else {
    try {
      const data = JSON.parse(fs.readFileSync(input, "utf8"));
      const result = validateAudit(data);
      console.log(JSON.stringify(result,null,2));
      process.exitCode = !result.valid ? 2 : process.argv.includes("--require-complete") && !result.complete_for_scope ? 1 : 0;
    } catch (e) { console.error("Invalid input: "+e.message); process.exitCode = 2; }
  }
}
