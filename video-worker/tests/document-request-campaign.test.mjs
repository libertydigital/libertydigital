import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";

const campaign=JSON.parse(readFileSync(new URL("../campaigns/2026-12-12-document-request-tracking.json",import.meta.url),"utf8"));
const sum=campaign.scenes.reduce((total,scene)=>total+scene.seconds,0);

test("document request advert is exactly 60 seconds with seven ordered scenes",()=>{
  assert.equal(campaign.durationSeconds,60);
  assert.equal(sum,60);
  assert.deepEqual(campaign.scenes.map(scene=>scene.id),["hook","request-form","reference","tracking","status","whatsapp","end-card"]);
  assert.ok(campaign.scenes.every(scene=>Number.isInteger(scene.seconds)&&scene.seconds>=2&&scene.seconds<=20));
});

test("one Nigerian English neural voice is used and captions exactly match narration",()=>{
  assert.equal(campaign.voice,"en-NG-AbeoNeural");
  assert.ok(campaign.scenes.every(scene=>scene.caption===scene.narration));
  assert.ok(campaign.scenes.every(scene=>scene.caption.trim().length>0));
});

test("campaign links use the verified canonical website and official WhatsApp channel",()=>{
  assert.equal(campaign.websiteUrl,"https://www.libertydigitalconsulting.com");
  assert.equal(campaign.whatsappChannelUrl,"https://whatsapp.com/channel/0029Vb8z5273gvWbQFIfCA1E");
});

test("campaign accurately explains tracking lookup and privacy without unsupported promises",()=>{
  const script=campaign.scenes.map(scene=>scene.narration).join(" ").toLowerCase();
  for(const phrase of ["same phone number","tracking reference","public update","illustrative","join channel","estimated timeline"]) {
    assert.ok(script.includes(phrase),`Missing required detail: ${phrase}`);
  }
  for(const phrase of ["guaranteed approval","guaranteed in 24 hours","instant processing","approved request"]) {
    assert.ok(!script.includes(phrase),`Unsupported claim found: ${phrase}`);
  }
});

test("WhatsApp banner animates and the pointer moves onto the Join channel action",()=>{
  const composition=readFileSync(new URL("../src/DocumentRequestTracking.tsx",import.meta.url),"utf8");
  assert.match(composition,/tickerOffset/);
  assert.match(composition,/whatsappCursorX/);
  assert.match(composition,/left:\s*whatsappCursorX/);
});
