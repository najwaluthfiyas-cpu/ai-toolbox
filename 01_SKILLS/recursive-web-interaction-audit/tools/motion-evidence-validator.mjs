#!/usr/bin/env node
// Optional offline metadata gate for a single motion window. No browser/network/media inspection.
import fs from "node:fs";
import { pathToFileURL } from "node:url";

export function validateMotionEvidence(a) {
  const errors = [];
  const nonempty = v => typeof v === "string" && v.trim().length > 0;
  const finite = v => Number.isFinite(v);
  const hex = v => typeof v === "string" && /^[a-f0-9]{64}$/i.test(v);
  const states = new Set(["MOTION_PASS_SCOPED","NO_MOTION_OBSERVED","MOTION_PARTIAL","BLOCKED","NOT_TESTED"]);
  const green = new Set(["MOTION_PASS_SCOPED","NO_MOTION_OBSERVED"]);
  const triggers = new Set(["HOVER_ENTER","HOVER_LEAVE","WHEEL","CLICK","KEY","TOUCH","NAVIGATION"]);
  const pointer = new Set(["HOVER_ENTER","HOVER_LEAVE","WHEEL","CLICK"]);
  const preferences = new Set(["no-preference","reduce"]);
  const motionKinds = new Set(["TARGET_LINKED","NONE","STATIC_CHANGE","RIGID_SCROLL","AUTONOMOUS","BLACK_CUT","UNKNOWN"]);
  const finish = (claim, metrics = {}) => ({
    valid: errors.length === 0,
    eligible_metadata_claim: errors.length === 0 && green.has(claim) ? claim : null,
    metrics, errors,
    notice: "Metadata structure only. Does not decode frames, verify rights, prove actual triggers, motion, visual quality, recording health or site behavior. Independent evidence review is mandatory."
  });
  if (!a || typeof a !== "object" || Array.isArray(a)) {
    errors.push("root must be an object");
    return finish(null);
  }
  for (const k of ["run_id","route_state_id","target_id"]) if (!nonempty(a[k])) errors.push("missing " + k);
  if (!states.has(a.status)) errors.push("invalid motion status");
  if (!green.has(a.status)) {
    if (!nonempty(a.reason)) errors.push("missing limitation reason");
    return finish(a.status);
  }
  // Positive/negative scoped motion observations require explicit, typed and affirmative evidence.
  for (const k of ["rights_verified","safe","raw_readback_verified","actual_trigger_observed","eligible_trigger","window_complete","capture_healthy","target_visible","continuity_verified","native_frame_verified","no_interpolation_verified"]) {
    if (a[k] !== true) errors.push(k + " must be explicit true");
  }
  for (const k of ["pointer_log_verified","target_movement_verified","black_cut_only","rigid_translation_only","static_change_only"]) {
    if (typeof a[k] !== "boolean") errors.push(k + " must be explicit boolean");
  }
  if (!triggers.has(a.trigger_kind)) errors.push("missing/invalid actual trigger kind");
  if (pointer.has(a.trigger_kind) && (a.pointer_log_verified !== true || !nonempty(a.pointer_log_ref))) errors.push("pointer action requires verified actual pointer input log");
  if (!new Set(["VISIBLE","NOT_VISIBLE","UNKNOWN"]).has(a.native_pointer_visibility)) errors.push("invalid pointer visibility");
  if (!preferences.has(a.motion_preference_expected) || !preferences.has(a.motion_preference_observed) || a.motion_preference_expected !== a.motion_preference_observed) errors.push("motion preference unknown or mismatched");
  if (!motionKinds.has(a.motion_kind)) errors.push("invalid motion kind");
  if (a.black_cut_only !== false) errors.push("black cut only or unknown cannot establish motion observation");
  if (a.audio_streams !== 0) errors.push("raw silent video must have zero audio streams");
  if (!finite(a.raw_duration_ms) || a.raw_duration_ms <= 0) errors.push("raw_duration_ms must be finite and positive");
  for (const k of ["raw_sha256","action_log_sha256"]) if (!hex(a[k])) errors.push("missing/invalid " + k);
  for (const k of ["frame_evidence_ref","trigger_ref","reviewer_ref","route_readiness_ref"]) if (!nonempty(a[k])) errors.push("missing " + k);
  for (const k of ["raw_width","raw_height","viewport_width","viewport_height"]) if (!Number.isInteger(a[k]) || a[k] <= 0) errors.push("invalid " + k);
  if (!finite(a.dpr) || a.dpr <= 0) errors.push("invalid dpr");
  const pts = a.frame_pts_ms;
  let fps = null, maxGap = null, pre = null, post = null;
  if (!Array.isArray(pts) || pts.length < 2 || !pts.every((x,i) => finite(x) && x >= 0 && (i===0 || x > pts[i-1]))) {
    errors.push("frame PTS must be finite, nonnegative, strictly increasing");
  } else {
    if (!Number.isInteger(a.frame_count) || a.frame_count !== pts.length) errors.push("frame_count mismatches actual PTS list");
    if (!finite(a.raw_duration_ms) || pts.at(-1) > a.raw_duration_ms) errors.push("frame PTS exceeds declared raw duration");
    fps = (pts.length - 1) * 1000 / (pts.at(-1) - pts[0]);
    maxGap = pts.slice(1).reduce((m,x,i) => Math.max(m,x-pts[i]),0);
    if (fps < 23.9 || maxGap > 100) errors.push("motion window has insufficient decoded frame cadence or a PTS gap >100ms");
    const times = [a.trigger_ms,a.effect_start_ms,a.effect_end_ms];
    if (!times.every(finite) || !(pts[0] <= a.trigger_ms && a.trigger_ms <= a.effect_start_ms && a.effect_start_ms < a.effect_end_ms && a.effect_end_ms <= pts.at(-1))) {
      errors.push("invalid ordered trigger/effect times");
    } else {
      pre = a.trigger_ms - pts[0]; post = pts.at(-1)-a.effect_end_ms;
      if (pre < 500 || post < 1000) errors.push("need >=500ms pre-trigger and >=1000ms settled post-effect");
    }
  }
  const intermediate = a.intermediate_pts_ms;
  if (!Array.isArray(intermediate) || !intermediate.every((p,i) => finite(p) && p > a.effect_start_ms && p < a.effect_end_ms && (i===0 || p > intermediate[i-1]) && Array.isArray(pts) && pts.includes(p))) errors.push("intermediate PTS must be distinct decoded frame points inside effect");
  if (a.status === "MOTION_PASS_SCOPED") {
    if (a.motion_kind !== "TARGET_LINKED" || a.target_movement_verified !== true || a.rigid_translation_only !== false || a.static_change_only !== false) errors.push("target-linked intermediate motion beyond rigid scroll/static change required");
    const min = finite(a.effect_end_ms-a.effect_start_ms) && a.effect_end_ms-a.effect_start_ms < 200 ? 1 : 2;
    if (!Array.isArray(intermediate) || intermediate.length < min) errors.push("insufficient distinct intermediate target frame evidence");
  } else {
    if (a.target_movement_verified !== false || !["NONE","STATIC_CHANGE","RIGID_SCROLL"].includes(a.motion_kind) || !Array.isArray(intermediate) || intermediate.length !== 0) errors.push("NO_MOTION_OBSERVED requires no verified target motion and no intermediate-motion claims");
    if (!nonempty(a.observation_scope_reason)) errors.push("NO_MOTION_OBSERVED requires eligible observation scope, not source-wide absence");
    if (a.effect_start_ms !== a.trigger_ms || !finite(a.expected_observation_ms) || a.expected_observation_ms < 1000 || !finite(a.effect_end_ms-a.effect_start_ms) || a.effect_end_ms-a.effect_start_ms < a.expected_observation_ms) errors.push("NO_MOTION_OBSERVED requires a complete predeclared >=1000ms interval beginning at the actual trigger");
    const kindFlags = {NONE:[false,false],STATIC_CHANGE:[true,false],RIGID_SCROLL:[false,true]};
    const flags = Object.hasOwn(kindFlags,a.motion_kind) ? kindFlags[a.motion_kind] : null;
    if (!flags || a.static_change_only !== flags[0] || a.rigid_translation_only !== flags[1]) errors.push("NO_MOTION_OBSERVED motion kind/flags must be mutually consistent; mixed/unknown is partial");
  }
  return finish(a.status, {decoded_pts_fps:fps, max_pts_gap_ms:maxGap, pre_trigger_ms:pre, post_effect_ms:post});
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const input = process.argv[2];
  if (!input || input.startsWith("--")) { console.error("Usage: node motion-evidence-validator.mjs manifest.json [--require-motion]"); process.exitCode=2; }
  else {
    try {
      const result=validateMotionEvidence(JSON.parse(fs.readFileSync(input,"utf8")));
      console.log(JSON.stringify(result,null,2));
      process.exitCode=!result.valid?2:(process.argv.includes("--require-motion") && result.eligible_metadata_claim!=="MOTION_PASS_SCOPED"?1:0);
    } catch(e) {console.error("Invalid input: "+e.message);process.exitCode=2;}
  }
}
