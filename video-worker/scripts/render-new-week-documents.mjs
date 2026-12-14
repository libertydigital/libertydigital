import {mkdir,readFile,rm,writeFile} from "node:fs/promises";
import {resolve} from "node:path";
import {promisify} from "node:util";
import {execFile} from "node:child_process";
import {generateContinuousEdgeNarration} from "../edge-tts-continuous.mjs";
import {createAmbientMusic,probeDurationSeconds,verifyAudioHasSound,verifyRenderedVideoAudio} from "../audio.mjs";

const root=resolve(import.meta.dirname,"..");
const campaign=JSON.parse(await readFile(resolve(root,"campaigns/2026-12-14-new-week-documents.json"),"utf8"));
const publicDir=resolve(root,"public"),output=resolve(root,"liberty-new-week-documents.mp4"),run=promisify(execFile);
const assert=(condition,message)=>{if(!condition)throw new Error(message);};
assert(campaign.scenes.length===6,"Expected six ordered scenes.");
assert(campaign.voice==="en-NG-AbeoNeural","Unexpected campaign voice.");
assert(campaign.scenes.every(scene=>scene.caption===scene.narration&&scene.caption.trim()),"Captions must exactly match spoken narration.");
assert(campaign.scenes.every(scene=>scene.id&&scene.visual),"Every scene needs an ID and visual.");
await mkdir(publicDir,{recursive:true});
for(const name of ["new-week-documents.mp3","new-week-documents-music.wav"])await rm(resolve(publicDir,name),{force:true});
const speech=await generateContinuousEdgeNarration({
 scenes:campaign.scenes.map(scene=>({narration:scene.narration,voice:campaign.voice})),
 outputPath:resolve(publicDir,"new-week-documents.mp3")
});
assert(speech.gapless===true,"Narration must be concatenated without inserted scene gaps.");
assert(speech.speechSeconds.length===campaign.scenes.length,"Every scene needs a measured speech duration.");
assert(speech.speechSeconds.every(seconds=>Number.isFinite(seconds)&&seconds>0),"Every scene needs a valid speech duration.");
const durationSeconds=Number(speech.speechSeconds.reduce((sum,seconds)=>sum+seconds,0).toFixed(3));
await verifyAudioHasSound(resolve(publicDir,"new-week-documents.mp3"));
await createAmbientMusic({durationSeconds:Math.ceil(durationSeconds),outputPath:resolve(publicDir,"new-week-documents-music.wav")});
const props={scenes:campaign.scenes,speechSeconds:speech.speechSeconds,musicVolume:.055};
const propsPath=resolve(root,"new-week-documents-props.json");
await writeFile(propsPath,JSON.stringify(props));
await run("npx",["remotion","render","src/index.ts","NewWeekDocuments",output,"--props",propsPath,"--codec","h264","--crf","18"],{cwd:root,timeout:900000,maxBuffer:1024*1024});
const info=await run("ffprobe",["-v","error","-show_entries","format=duration:stream=codec_type,width,height","-of","json",output]);
const metadata=JSON.parse(info.stdout),renderedSeconds=Number(metadata.format?.duration);
assert(Number.isFinite(renderedSeconds)&&Math.abs(renderedSeconds-durationSeconds)<.25,"Video duration must match the continuous measured narration.");
assert(metadata.streams?.some(stream=>stream.codec_type==="video"&&stream.width===1080&&stream.height===1920),"Expected 1080x1920 vertical video.");
assert(metadata.streams?.some(stream=>stream.codec_type==="audio"),"Rendered MP4 is missing its audio stream.");
await verifyRenderedVideoAudio(output);
const audioSeconds=await probeDurationSeconds(resolve(publicDir,"new-week-documents.mp3"));
assert(Math.abs(audioSeconds-durationSeconds)<.25,"Narration track duration must match the scene timeline.");
console.log("NEW_WEEK_DOCUMENTS_RENDER_PASS",JSON.stringify({output,duration:renderedSeconds,scenes:campaign.scenes.length,voice:campaign.voice,speechSeconds:speech.speechSeconds,gapless:speech.gapless}));
