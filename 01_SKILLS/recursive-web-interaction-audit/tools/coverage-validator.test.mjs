import { validateAudit } from "./coverage-validator.mjs";
import assert from "node:assert/strict";
const fixture=(n=3)=>({scope_id:"synthetic",scope_revision:"r1",inventory_frozen:true,claims_visual_recording:false,groups:[{id:"g",applicable_count:n,equivalent:true,expand:false,equivalence_reason:"same template behavior"}],states:Array.from({length:n},(_,i)=>({id:"s"+i,state_key:"key"+i,group_id:"g",status:"OBSERVED_PASS",route:"/fixture",viewport:"390x844",action:"click",expected:"detail",actual:"detail",before_ref:"synthetic:1",after_ref:"synthetic:2",evidence_ref:"synthetic-log:1",back_result:"restored",t_start:i,t_end:i+1,safe:true,rights_verified:true}))});
const cases=[
 ["complete three",a=>a,r=>r.complete_for_scope],
 ["missing one",a=>{a.states[2].status="NOT_TESTED";a.states[2].reason="pending";return a},r=>!r.complete_for_scope&&r.coverage.observed===2],
 ["duplicate state",a=>{a.states[1].id="s0";return a},r=>!r.valid],
 ["unsafe flag",a=>{a.states[0].safe=false;return a},r=>!r.valid],
 ["missing evidence",a=>{delete a.states[0].after_ref;return a},r=>!r.valid],
 ["recursive cycle",a=>{a.states[0].parent_id="s1";a.states[1].parent_id="s0";return a},r=>!r.valid],
 ["fake video",a=>{a.claims_visual_recording=true;return a},r=>!r.valid],
 ["failed observed",a=>{a.states[0].status="OBSERVED_FAIL";return a},r=>r.complete_for_scope&&r.functional_success.pass===2],
 ["sample 3 of 5",a=>{a=fixture(5);for(let i=3;i<5;i++){a.states[i].status="NOT_TESTED";a.states[i].sample_omitted=true;a.states[i].reason="equivalent sample omitted"}return a},r=>r.valid&&!r.complete_for_scope&&r.complete_for_explicit_sampled_scope&&r.coverage.observed===3],
 ["failure expands",a=>{a=fixture(5);a.states[0].status="OBSERVED_FAIL";for(let i=3;i<5;i++){a.states[i].status="NOT_TESTED";a.states[i].sample_omitted=true;a.states[i].reason="pending"}return a},r=>!r.complete_for_explicit_sampled_scope&&r.warnings.some(w=>w.includes("expanded"))],
 ["N/A no reason",a=>{a.states[2].status="NOT_APPLICABLE";a.groups[0].applicable_count=2;return a},r=>!r.valid],
 ["missing group",a=>{a.states[0].group_id="absent";return a},r=>!r.valid],
 ["unfrozen",a=>{a.inventory_frozen=false;return a},r=>!r.complete_for_scope],
 ["visual claim missing",a=>{delete a.claims_visual_recording;return a},r=>!r.valid&&!r.complete_for_scope],
 ["visual claim string",a=>{a.claims_visual_recording="true";return a},r=>!r.valid&&!r.complete_for_scope],
 ["audio metadata invalid",a=>{a.claims_visual_recording=true;a.video={sha256:"a".repeat(64),bytes:1,duration_seconds:5,audio_streams:1,codec:"h264",fps:25,width:1280,height:720,kind:"ACTUAL_SESSION_RAW",readback_verified:true};return a},r=>!r.valid]
];
let passed=0;for(const [name,mut,check] of cases){assert.ok(check(validateAudit(mut(fixture()))),name);passed++;console.log("PASS "+name)}console.log(passed+"/"+cases.length+" synthetic cases");
