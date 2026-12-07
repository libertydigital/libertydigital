import {mkdtemp,rm} from "node:fs/promises";
import {tmpdir} from "node:os";
import {join} from "node:path";
import {execFile} from "node:child_process";
import {promisify} from "node:util";
import {fitNarrationToDuration,probeDurationSeconds,verifyAudioHasSound} from "./audio.mjs";

const run=promisify(execFile);
const voices=new Set(["en-NG-EzinneNeural","en-NG-AbeoNeural"]);

export function validateEdgeTtsScenes(scenes) {
  if(!Array.isArray(scenes)||scenes.length<2||scenes.length>8||
    scenes.some(scene=>!Number.isInteger(scene.seconds)||scene.seconds<2||scene.seconds>20||
      typeof scene.narration!=="string"||!scene.narration.trim()||!voices.has(scene.voice))) {
    throw new Error("Conversation scenes need valid dialogue, durations and supported Nigerian English voices.");
  }
  return true;
}

/** Generate natural Nigerian English dialogue with the free Microsoft Edge neural TTS endpoint. */
export async function generateTimedEdgeNarration({scenes,outputPath,python="python3"}) {
  validateEdgeTtsScenes(scenes);
  const directory=await mkdtemp(join(tmpdir(),"liberty-edge-tts-"));
  try {
    const padded=[];
    const speechSeconds=[];
    for(let index=0;index<scenes.length;index++) {
      const scene=scenes[index];
      const speech=join(directory,`speech-${index}.mp3`);
      await run(python,["-m","edge_tts","--voice",scene.voice,"--text",scene.narration,"--write-media",speech],{timeout:120000});
      await verifyAudioHasSound(speech);
      const fitted=await fitNarrationToDuration(speech,scene.seconds);
      speechSeconds.push(Number(fitted.after.toFixed(3)));
      const paddedPath=join(directory,`padded-${index}.wav`);
      await run("ffmpeg",["-hide_banner","-loglevel","error","-y","-i",speech,"-af","apad","-t",String(scene.seconds),
        "-ar","24000","-ac","1","-c:a","pcm_s16le",paddedPath],{timeout:60000});
      padded.push(paddedPath);
    }
    const list=join(directory,"scenes.txt");
    const {writeFile}=await import("node:fs/promises");
    await writeFile(list,padded.map(path=>`file '${path.replaceAll("'","'\\''")}'`).join("\n")+"\n");
    await run("ffmpeg",["-hide_banner","-loglevel","error","-y","-f","concat","-safe","0","-i",list,
      "-ar","24000","-ac","1","-c:a","libmp3lame","-q:a","3",outputPath],{timeout:90000});
    await verifyAudioHasSound(outputPath);
    const expected=scenes.reduce((sum,scene)=>sum+scene.seconds,0);
    if(Math.abs((await probeDurationSeconds(outputPath))-expected)>0.3) throw new Error("Timed dialogue duration mismatch.");
    return {speechSeconds,totalSeconds:expected};
  } finally {
    await rm(directory,{recursive:true,force:true});
  }
}
