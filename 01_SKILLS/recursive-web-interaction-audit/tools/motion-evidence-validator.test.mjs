import { validateMotionEvidence } from "./motion-evidence-validator.mjs";
import assert from "node:assert/strict";
const fixture=()=>({run_id:"synthetic",route_state_id:"r1",target_id:"t1",status:"MOTION_PASS_SCOPED",
  rights_verified:true,safe:true,raw_readback_verified:true,actual_trigger_observed:true,eligible_trigger:true,window_complete:true,capture_healthy:true,target_visible:true,continuity_verified:true,native_frame_verified:true,no_interpolation_verified:true,
  pointer_log_verified:true,pointer_log_ref:"synthetic:event",native_pointer_visibility:"NOT_VISIBLE",
  target_movement_verified:true,black_cut_only:false,rigid_translation_only:false,static_change_only:false,
  trigger_kind:"HOVER_ENTER",motion_preference_expected:"no-preference",motion_preference_observed:"no-preference",motion_kind:"TARGET_LINKED",audio_streams:0,
  raw_sha256:"a".repeat(64),action_log_sha256:"b".repeat(64),frame_evidence_ref:"synthetic:frames",trigger_ref:"synthetic:trigger",reviewer_ref:"synthetic:review",route_readiness_ref:"synthetic:ready",
  raw_width:1280,raw_height:720,viewport_width:1280,viewport_height:720,dpr:1,
  raw_duration_ms:2000,trigger_ms:600,effect_start_ms:600,effect_end_ms:1000,frame_pts_ms:Array.from({length:51},(_,i)=>i*40),frame_count:51,intermediate_pts_ms:[680,800,920]});
const no=a=>{a.status="NO_MOTION_OBSERVED";a.motion_kind="NONE";a.target_movement_verified=false;a.intermediate_pts_ms=[];a.observation_scope_reason="specified target and eligible trigger only";a.expected_observation_ms=1000;a.effect_end_ms=1600;a.frame_pts_ms=Array.from({length:66},(_,i)=>i*40);a.frame_count=66;a.raw_duration_ms=2600;return a};
const cases=[
 ["positive target-linked",a=>a,r=>r.valid&&r.eligible_metadata_claim==="MOTION_PASS_SCOPED"],
 ["negative no actual trigger",a=>{a.actual_trigger_observed=false;return a},r=>!r.valid&&!r.eligible_metadata_claim],
 ["negative no pointer log",a=>{delete a.pointer_log_ref;return a},r=>!r.valid],
 ["negative static-only",a=>{a.static_change_only=true;a.motion_kind="STATIC_CHANGE";return a},r=>!r.valid],
 ["negative rigid scroll",a=>{a.rigid_translation_only=true;a.motion_kind="RIGID_SCROLL";return a},r=>!r.valid],
 ["negative black cut",a=>{a.black_cut_only=true;return a},r=>!r.valid],
 ["negative unknown motion preference",a=>{a.motion_preference_observed="unknown";return a},r=>!r.valid],
 ["negative frame gap",a=>{a.frame_pts_ms=a.frame_pts_ms.filter(x=>x<720||x>920);a.frame_count=a.frame_pts_ms.length;return a},r=>!r.valid],
 ["negative no rights",a=>{a.rights_verified="true";return a},r=>!r.valid],
 ["negative missing pre",a=>{a.frame_pts_ms=a.frame_pts_ms.filter(x=>x>=200);a.frame_count=a.frame_pts_ms.length;return a},r=>!r.valid],
 ["negative insufficient intermediate",a=>{a.intermediate_pts_ms=[];return a},r=>!r.valid],
 ["negative missing post",a=>{a.frame_pts_ms=a.frame_pts_ms.filter(x=>x<1800);a.frame_count=a.frame_pts_ms.length;return a},r=>!r.valid],
 ["healthy no motion",no,r=>r.valid&&r.eligible_metadata_claim==="NO_MOTION_OBSERVED"],
 ["no motion observation too short",a=>{a=no(a);a.expected_observation_ms=1400;return a},r=>!r.valid],
 ["no motion late observation start (independent C)",a=>{a=no(a);a.effect_start_ms=1550;return a},r=>!r.valid],
 ["inconsistent none flags (independent D)",a=>{a=no(a);a.static_change_only=true;a.rigid_translation_only=true;return a},r=>!r.valid],
 ["duration beyond stream (independent E)",a=>{a.raw_duration_ms=1000;return a},r=>!r.valid],
 ["duration absent",a=>{delete a.raw_duration_ms;return a},r=>!r.valid],
 ["duration string",a=>{a.raw_duration_ms="2000";return a},r=>!r.valid],
 ["no motion PTS exceeds duration",a=>{a=no(a);a.raw_duration_ms=1600;return a},r=>!r.valid],
 ["no motion valid static change",a=>{a=no(a);a.motion_kind="STATIC_CHANGE";a.static_change_only=true;return a},r=>r.valid&&r.eligible_metadata_claim==="NO_MOTION_OBSERVED"],
 ["no motion valid rigid translation",a=>{a=no(a);a.motion_kind="RIGID_SCROLL";a.rigid_translation_only=true;return a},r=>r.valid&&r.eligible_metadata_claim==="NO_MOTION_OBSERVED"],
 ["no motion static flag missing",a=>{a=no(a);a.motion_kind="STATIC_CHANGE";return a},r=>!r.valid],
 ["no motion rigid flags mixed",a=>{a=no(a);a.motion_kind="RIGID_SCROLL";a.rigid_translation_only=true;a.static_change_only=true;return a},r=>!r.valid],
 ["wrong reduced motion preference",a=>{a.motion_preference_observed="reduce";return a},r=>!r.valid],
 ["unhealthy no motion",a=>{a=no(a);a.capture_healthy=false;return a},r=>!r.valid],
 ["cut no motion",a=>{a=no(a);a.black_cut_only=true;return a},r=>!r.valid],
 ["partial legitimately untested",a=>({run_id:a.run_id,route_state_id:a.route_state_id,target_id:a.target_id,status:"MOTION_PARTIAL",reason:"recording stalls",}),r=>r.valid&&r.eligible_metadata_claim===null],
 ["intermediate frame non-observed",a=>{a.intermediate_pts_ms=[681,800];return a},r=>!r.valid],
 ["audio stream",a=>{a.audio_streams=1;return a},r=>!r.valid],
 ["short transition",a=>{a.effect_end_ms=760;a.intermediate_pts_ms=[680];return a},r=>r.valid]
 ];
for (const [name,mut,check] of cases){assert.ok(check(validateMotionEvidence(mut(fixture()))),name);console.log("PASS "+name)}
console.log(cases.length+"/"+cases.length+" synthetic cases");
