import test from "node:test";
import assert from "node:assert/strict";
import {validateEdgeTtsScenes} from "../edge-tts.mjs";

const scenes=[
  {seconds:7,narration:"How do I get my N I N sorted out?",voice:"en-NG-EzinneNeural"},
  {seconds:8,narration:"Liberty Digital can guide you.",voice:"en-NG-AbeoNeural"},
];

test("conversation uses two supported Nigerian English neural voices",()=>{
  assert.equal(validateEdgeTtsScenes(scenes),true);
});

test("conversation rejects unsupported voice IDs before synthesis",()=>{
  assert.throws(()=>validateEdgeTtsScenes(scenes.map((scene,index)=>index===1?{...scene,voice:"am_michael"}:scene)),/supported Nigerian English voices/);
});

test("conversation rejects invalid scene durations",()=>{
  assert.throws(()=>validateEdgeTtsScenes(scenes.map((scene,index)=>index===0?{...scene,seconds:1}:scene)),/supported Nigerian English voices/);
});
