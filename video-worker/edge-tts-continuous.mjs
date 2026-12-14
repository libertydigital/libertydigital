import {mkdir,readFile,rm,writeFile} from "node:fs/promises";
import {tmpdir} from "node:os";
import {dirname,join,resolve} from "node:path";
import {execFile} from "node:child_process";
import {promisify} from "node:util";
import {probeDurationSeconds,verifyAudioHasSound} from "./audio.mjs";

const run=promisify(execFile);

/**
 * Render one TTS clip per scene, trim only clip-boundary silence, then concatenate
 * the clips directly. No scene padding is added: measured speech durations are
 * the single source of truth for the Remotion scene and caption timeline.
 */
export async function generateContinuousEdgeNarration({scenes,outputPath,python="python3"}) {
  if(!Array.isArray(scenes)||scenes.length<2||scenes.length>8||
    scenes.some(scene=>typeof scene.narration!=="string"||!scene.narration.trim()||
      !["en-NG-AbeoNeural","en-NG-EzinneNeural"].includes(scene.voice))) {
    throw new Error("Continuous narration needs two to eight non-empty scenes with supported Nigerian English voices.");
  }
  const voice=scenes[0].voice;
  if(scenes.some(scene=>scene.voice!==voice))throw new Error("A single voice must be used throughout the advert.");
  await mkdir(dirname(resolve(outputPath)),{recursive:true});
  const directory=await import("node:fs/promises").then(fs=>fs.mkdtemp(join(tmpdir(),"liberty-continuous-")));
  try {
    const clips=[];
    const speechSeconds=[];
    for(let index=0;index<scenes.length;index++) {
      const source=join(directory,`source-${index}.mp3`);
      const trimmed=join(directory,`trimmed-${index}.wav`);
      await run(python,["-m","edge_tts","--voice",voice,"--text",scenes[index].narration,"--write-media",source],{timeout:120000});
      await verifyAudioHasSound(source);
      await run("ffmpeg",["-hide_banner","-loglevel","error","-y","-i",source,
        "-af","silenceremove=start_periods=1:start_duration=0.04:start_threshold=-48dB,areverse,silenceremove=start_periods=1:start_duration=0.08:start_threshold=-48dB,areverse",
        "-ar","24000","-ac","1","-c:a","pcm_s16le",trimmed],{timeout:60000});
      await verifyAudioHasSound(trimmed);
      const seconds=Number((await probeDurationSeconds(trimmed)).toFixed(3));
      if(seconds<0.45)throw new Error(`Narration segment ${index+1} is unexpectedly short after silence trimming.`);
      clips.push(trimmed);
      speechSeconds.push(seconds);
    }
    const concatList=join(directory,"clips.txt");
    await writeFile(concatList,clips.map(file=>`file '${file.replaceAll("'","'\\''")}'`).join("\n")+"\n");
    const joined=join(directory,"joined.wav");
    await run("ffmpeg",["-hide_banner","-loglevel","error","-y","-f","concat","-safe","0","-i",concatList,
      "-ar","24000","-ac","1","-c:a","pcm_s16le",joined],{timeout:90000});
    await run("ffmpeg",["-hide_banner","-loglevel","error","-y","-i",joined,
      "-c:a","libmp3lame","-q:a","3",resolve(outputPath)],{timeout:90000});
    await verifyAudioHasSound(outputPath);
    const totalSeconds=Number((await probeDurationSeconds(joined)).toFixed(3));
    const measuredSum=Number(speechSeconds.reduce((sum,seconds)=>sum+seconds,0).toFixed(3));
    if(Math.abs(totalSeconds-measuredSum)>0.08)throw new Error("Gapless narration duration does not match the measured scene durations.");
    return {speechSeconds,totalSeconds,voice,gapless:true};
  } finally {
    await rm(directory,{recursive:true,force:true});
  }
}
