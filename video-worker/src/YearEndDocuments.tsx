import React from "react";
import {AbsoluteFill,Audio,interpolate,Sequence,staticFile,useCurrentFrame,useVideoConfig} from "remotion";
type Scene={id:string;visual:string;narration:string;caption:string};
export type YearEndDocsProps={scenes:Scene[];speechSeconds:number[];musicVolume?:number};
const navy="#071525",gold="#E5A923",cream="#FFF9EF",muted="#B7C5D4";
const Character:React.FC<{side:"left"|"right";frame:number;talking:boolean}>=({side,frame,talking})=>{
 const bob=Math.sin(frame/7)*6,skin=side==="left"?"#8D573B":"#A96C4A",shirt=side==="left"?"#326B83":"#A36C25";
 return <div style={{width:250,height:390,position:"relative",transform:"translateY("+bob+"px)"}}>
 <svg viewBox="0 0 250 390" width="100%" height="100%">
 <path d="M25 390 Q25 250 65 230 L185 230 Q225 250 225 390Z" fill={shirt}/>
 <rect x="105" y="190" width="40" height="55" rx="16" fill={skin}/>
 <ellipse cx="125" cy="125" rx="78" ry="95" fill={skin}/>
 <path d="M48 115 Q38 22 128 25 Q218 24 203 122 Q190 70 155 66 Q95 89 55 70Z" fill="#171A20"/>
 <ellipse cx="95" cy="125" rx="8" ry="11" fill="#171A20"/><ellipse cx="155" cy="125" rx="8" ry="11" fill="#171A20"/>
 <path d="M119 135 L113 158 Q125 166 137 158" stroke="#75412F" strokeWidth="4" fill="none"/>
 <ellipse cx="125" cy="184" rx="talking && Math.floor(frame/4)%2===0?13:8" ry={talking && Math.floor(frame/4)%2===0?15:5} fill="#4A1F20"/>
 <path d="M92 180 Q125 205 158 180" stroke="#fff" strokeWidth="4" fill="none"/>
 </svg></div>;
};
const Caption:React.FC<{text:string}>=({text})=><div style={{position:"absolute",bottom:105,left:55,right:55,padding:"20px 24px",borderRadius:18,background:"rgba(3,12,22,.95)",border:"1px solid "+gold,color:cream,fontSize:text.length>250?23:text.length>170?27:31,fontWeight:800,lineHeight:1.25,textAlign:"center"}}>{text}</div>;
const Visual:React.FC<{scene:Scene;index:number}>=({scene,index})=>{
 const frame=useCurrentFrame(),talking=frame%40<33;
 const heading=["THE YEAR IS ENDING","DON'T LEAVE IT LATE","PASSPORT & IDENTITY","TRAVEL & LEGAL","OTHER DOCUMENTS","PREPARE AHEAD","START THE YEAR READY"][index];
 const cards=[
 [],[],["Passport applications and renewals","Replacement, reissue and data changes","NIN and BVN support","NPC birth records and certificates"],
 ["Nigeria eVisa and Emergency Travel Certificate","Embassy document legalisation","Court e-affidavits","Nulla Osta for marriage in Italy"],
 ["Nationality and Citizenship letters","Same Person and Family Income documents","Letter of Single and Child Recognition","Newspaper Publication and Letter to Prison"],
 ["Confirm current requirements","Check names, dates and expiry","Prepare clear copies","Keep supporting records together"],[]
 ][index];
 return <AbsoluteFill style={{background:"radial-gradient(ellipse at 50% 24%,#1B3B59,#071525 72%)",color:cream,fontFamily:"Arial, sans-serif",overflow:"hidden"}}>
 <div style={{position:"absolute",inset:34,border:"1px solid #E5A92344",borderRadius:30}}/>
 <div style={{position:"absolute",top:70,left:65,fontSize:25,fontWeight:900,letterSpacing:3}}>LIBERTY DIGITAL</div>
 <div style={{position:"absolute",top:75,right:65,fontSize:16,color:gold,fontWeight:900}}>DOCUMENT SUPPORT</div>
 <div style={{position:"absolute",top:190,left:45,right:45,textAlign:"center",fontSize:43,fontWeight:900,color:gold}}>{heading}</div>
 {(index===0||index===1)&&<><div style={{position:"absolute",top:360,left:35}}><Character side="left" frame={frame} talking={talking}/></div><div style={{position:"absolute",top:360,right:35}}><Character side="right" frame={frame+9} talking={!talking}/></div><div style={{position:"absolute",top:780,left:60,right:60,textAlign:"center",fontSize:28,color:gold,fontWeight:900}}>DECEMBER → JANUARY</div></>}
 {index>=2&&index<=5&&<><div style={{position:"absolute",top:300,left:30}}><Character side={index%2?"right":"left"} frame={frame} talking={talking}/></div><div style={{position:"absolute",top:420,left:70,right:70,padding:25,borderRadius:24,background:"#F6F8FB",color:"#17283B",boxShadow:"0 20px 50px #0005"}}>
 <div style={{fontSize:31,fontWeight:900,marginBottom:20}}>{heading}</div>{cards.map((item,i)=><div key={item} style={{padding:14,marginBottom:10,borderRadius:10,background:"#E9EFF5",fontSize:21,fontWeight:800,opacity:interpolate(frame,[i*8,i*8+12],[0,1],{extrapolateRight:"clamp"})}}>✓　{item}</div>)}</div></>}
 {index===6&&<div style={{position:"absolute",top:350,left:50,right:50,textAlign:"center"}}><Character side="left" frame={frame} talking={talking}/><div style={{fontSize:48,fontWeight:900,marginTop:20}}>DON'T WAIT UNTIL JANUARY</div><div style={{fontSize:31,color:gold,marginTop:25}}>Get prepared now.</div><div style={{fontSize:29,fontWeight:900,marginTop:32}}>libertydigitalconsulting.com</div></div>}
 <div style={{position:"absolute",bottom:48,left:65,right:65,display:"flex",justifyContent:"space-between",fontSize:16,color:muted}}><span>PREPARE • VERIFY • PROCEED</span><span>{index+1} / 07</span></div>
 </AbsoluteFill>;
};
export const YearEndDocuments:React.FC<YearEndDocsProps>=({scenes,speechSeconds,musicVolume=.05})=>{
 if(scenes.length!==7||scenes.some(s=>s.caption!==s.narration))throw new Error("Seven scenes with exact captions required.");
 if(speechSeconds.length!==7||speechSeconds.some(s=>!Number.isFinite(s)||s<=0))throw new Error("Measured speech durations required.");
 const {fps}=useVideoConfig();let start=0;const entries=scenes.map((scene,index)=>{const durationInFrames=Math.round(speechSeconds[index]*fps);const e={scene,index,from:start,durationInFrames};start+=durationInFrames;return e;});
 return <AbsoluteFill style={{background:navy}}>{entries.map((entry)=>{return (<Sequence key={entry.scene.id} from={entry.from} durationInFrames={entry.durationInFrames}><Visual scene={entry.scene} index={entry.index}/><Caption text={entry.scene.caption}/></Sequence>);})}<Audio src={staticFile("year-end-documents.mp3")}/><Audio src={staticFile("new-week-documents-music.wav")} loop volume={musicVolume}/></AbsoluteFill>;
};