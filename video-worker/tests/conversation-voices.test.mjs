import test from "node:test";
import assert from "node:assert/strict";
import {mkdtemp,readFile,writeFile,rm} from "node:fs/promises";
import {tmpdir} from "node:os";
import {join} from "node:path";
import {execFile} from "node:child_process";
import {promisify} from "node:util";
import {generateTimedSceneNarration} from "../kokoro.mjs";

const run=promisify(execFile);
const makeDir=()=>mkdtemp(join(tmpdir(),"liberty-dialogue-tts-"));

async function tone(path){
  await run("ffmpeg",["-hide_banner","-loglevel","error","-y","-f","lavfi","-i","sine=frequency=420:sample_rate=24000","-t","0.8","-ac","1","-c:a","pcm_s16le",path]);
}

test("timed conversation scenes use the voice assigned to each speaker",async()=>{
  const dir=await makeDir();
  try{
    const wav=join(dir,"tone.wav");
    await tone(wav);
    const bytes=await readFile(wav);
    const requests=[];
    const model={generate:async(text,options)=>{
      requests.push({text,voice:options.voice});
      return {save:async(path)=>writeFile(path,bytes)};
    }};
    await generateTimedSceneNarration({
      scenes:[
        {seconds:3,narration:"How do I get my NIN sorted out?",voice:"af_heart"},
        {seconds:4,narration:"Liberty Digital can guide you.",voice:"am_michael"},
      ],
      outputPath:join(dir,"conversation.mp3"),
      loadModel:async()=>model,
    });
    assert.deepEqual(requests.map(item=>item.voice),["af_heart","am_michael"]);
  }finally{await rm(dir,{recursive:true,force:true});}
});

test("timed conversation scenes reject unsupported speaker voices before model loading",async()=>{
  const dir=await makeDir();
  try{
    let loaded=false;
    await assert.rejects(generateTimedSceneNarration({
      scenes:[
        {seconds:3,narration:"How do I get my NIN sorted out?",voice:"not-a-real-voice"},
        {seconds:4,narration:"Liberty Digital can guide you.",voice:"am_michael"},
      ],
      outputPath:join(dir,"conversation.mp3"),
      loadModel:async()=>{loaded=true;throw new Error("model should not load");},
    }),/KOKORO_VOICE/);
    assert.equal(loaded,false);
  }finally{await rm(dir,{recursive:true,force:true});}
});
