import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";

const campaign=JSON.parse(readFileSync(new URL("../campaigns/2026-12-14-new-week-documents.json",import.meta.url),"utf8"));

test("new-week campaign has a continuous, ordered six-scene narrative",()=>{
  assert.equal(campaign.scenes.length,6);
  assert.deepEqual(campaign.scenes.map(scene=>scene.id),["hook","requirements","verify-details","organize","support","cta"]);
  assert.ok(campaign.scenes.every(scene=>scene.narration.trim().length>0));
  assert.ok(campaign.scenes.every(scene=>scene.visual));
});

test("captions exactly reproduce narration and the campaign uses Nigerian English TTS",()=>{
  assert.equal(campaign.voice,"en-NG-AbeoNeural");
  assert.ok(campaign.scenes.every(scene=>scene.caption===scene.narration));
});

test("message asks viewers to confirm requirements and contact Liberty Digital",()=>{
  const script=campaign.scenes.map(scene=>scene.narration).join(" ").toLowerCase();
  for(const phrase of ["new week","confirm the exact documents","names, dates","clear copies","liberty digital consulting","before you submit"]) {
    assert.ok(script.includes(phrase),`Missing required message: ${phrase}`);
  }
  assert.equal(campaign.websiteUrl,"https://www.libertydigitalconsulting.com");
});

test("campaign does not promise approvals, fixed processing times or outcomes",()=>{
  const script=campaign.scenes.map(scene=>scene.narration).join(" ").toLowerCase();
  for(const phrase of ["guaranteed approval","guaranteed in 24 hours","instant processing","approved in one day"]) {
    assert.ok(!script.includes(phrase),`Unsupported promise found: ${phrase}`);
  }
});

test("continuous voice renderer trims only clip boundaries and does not pad scene gaps",()=>{
  const renderer=readFileSync(new URL("../scripts/render-new-week-documents.mjs",import.meta.url),"utf8");
  const audio=readFileSync(new URL("../edge-tts-continuous.mjs",import.meta.url),"utf8");
  assert.match(renderer,/generateContinuousEdgeNarration/);
  assert.match(renderer,/speechSeconds/);
  assert.match(audio,/silenceremove/);
  assert.match(audio,/areverse/);
  assert.doesNotMatch(audio,/stop_periods=1/);
  assert.doesNotMatch(audio,/apad/);
  assert.match(audio,/gapless/i);
});

test("Remotion composition positions each scene and its matching caption on measured speech duration",()=>{
  const composition=readFileSync(new URL("../src/NewWeekDocuments.tsx",import.meta.url),"utf8");
  assert.match(composition,/speechSeconds/);
  assert.match(composition,/scene\.caption/);
  assert.match(composition,/scene\.narration/);
  assert.match(composition,/durationInFrames/);
});
