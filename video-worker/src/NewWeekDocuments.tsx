import React from "react";
import {AbsoluteFill,Audio,interpolate,Sequence,staticFile,useCurrentFrame,useVideoConfig} from "remotion";

type Scene={id:string;visual:string;narration:string;caption:string};
export type NewWeekDocumentsProps={scenes:Scene[];speechSeconds:number[];musicVolume?:number};
const navy="#071525",navy2="#102943",gold="#E5A923",cream="#FFF9EF",muted="#A9B7C7",green="#38A77B";
const font="Arial, Helvetica, sans-serif";

const CaptionBar:React.FC<{text:string}> = ({text})=>{
 const frame=useCurrentFrame();
 const opacity=1;
 const rise=interpolate(frame,[0,8],[22,0],{extrapolateRight:"clamp"});
 return <div style={{position:"absolute",left:56,right:56,bottom:120,display:"flex",justifyContent:"center",opacity,transform:"translateY("+rise+"px)"}}>
  <div style={{maxWidth:960,padding:"20px 26px",borderRadius:18,background:"rgba(3,12,22,.94)",border:"1px solid rgba(229,169,35,.75)",boxShadow:"0 16px 45px rgba(0,0,0,.28)",fontSize:text.length>105?29:text.length>78?33:37,lineHeight:1.25,fontWeight:800,textAlign:"center",color:cream}}>{text}</div>
 </div>;
};
const Brand:React.FC=()=> <div style={{position:"absolute",top:76,left:64,right:64,display:"flex",justifyContent:"space-between",alignItems:"center",fontFamily:font}}>
 <div style={{fontSize:26,fontWeight:900,letterSpacing:2,color:cream}}>LIBERTY DIGITAL</div>
 <div style={{fontSize:17,fontWeight:900,letterSpacing:2,color:gold}}>DOCUMENT SUPPORT</div>
</div>;
const Document:React.FC<{label:string;detail:string;index:number}> = ({label,detail,index})=>{
 const frame=useCurrentFrame(),offset=interpolate(frame,[index*7,index*7+18],[55,0],{extrapolateRight:"clamp"});
 return <div style={{transform:"translateY("+offset+"px)",padding:"19px 22px",borderRadius:15,background:"#F8FAFC",color:"#14263B",display:"flex",alignItems:"center",gap:16,boxShadow:"0 10px 24px rgba(0,0,0,.14)",marginBottom:14}}>
  <div style={{width:42,height:48,borderRadius:9,background:"#E8EDF3",display:"flex",alignItems:"center",justifyContent:"center",color:"#49627D",fontSize:24,fontWeight:900}}>▤</div>
  <div style={{flex:1}}><div style={{fontSize:21,fontWeight:900}}>{label}</div><div style={{fontSize:16,color:"#64748B",marginTop:4}}>{detail}</div></div>
  <div style={{width:34,height:34,borderRadius:99,background:"#E1F4EB",color:green,display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,fontWeight:900}}>✓</div>
 </div>;
};
const SceneVisual:React.FC<{scene:Scene;index:number}> = ({scene,index})=>{
 const frame=useCurrentFrame(),{fps}=useVideoConfig();
 const progress=interpolate(frame,[0,Math.max(1,fps*2)],[0,1],{extrapolateRight:"clamp"});
 const drift=interpolate(frame,[0,Math.max(1,fps*8)],[28,-18],{extrapolateRight:"clamp"});
 return <AbsoluteFill style={{background:"radial-gradient(ellipse at 50% 28%,#183652 0%,#0A1C2F 54%,#061321 100%)",fontFamily:font,color:cream,overflow:"hidden"}}>
  <div style={{position:"absolute",inset:35,borderRadius:34,border:"1px solid rgba(229,169,35,.16)"}}/>
  <div style={{position:"absolute",top:260,left:-130,width:480,height:480,borderRadius:"50%",border:"1px solid rgba(229,169,35,.12)",transform:"translateY("+drift+"px)"}}/>
  <div style={{position:"absolute",right:-160,bottom:360,width:560,height:560,borderRadius:"50%",border:"1px solid rgba(255,255,255,.08)",transform:"translateY("+(-drift)+"px)"}}/>
  <Brand/>
  {scene.id==="hook"&&<AbsoluteFill style={{justifyContent:"center",alignItems:"center",padding:80}}>
    <div style={{fontSize:23,color:gold,fontWeight:900,letterSpacing:6,marginBottom:32}}>MONDAY RESET</div>
    <div style={{fontSize:100,lineHeight:1.02,fontWeight:900,textAlign:"center",maxWidth:920,transform:"translateY("+((1-progress)*34)+"px)"}}>New week.<br/>New plans.</div>
    <div style={{fontSize:43,color:"#D6E0EA",fontWeight:700,marginTop:34,textAlign:"center"}}>Are your documents ready?</div>
    <div style={{display:"flex",gap:18,marginTop:56}}>{["PLAN","PREPARE","PROCEED"].map((x,i)=><div key={x} style={{padding:"17px 22px",border:"1px solid rgba(229,169,35,.55)",borderRadius:12,color:i===1?gold:cream,fontSize:17,fontWeight:900,letterSpacing:2,background:"rgba(8,25,42,.75)"}}>{x}</div>)}</div>
  </AbsoluteFill>}
  {scene.id==="requirements"&&<div style={{position:"absolute",top:330,left:74,right:74}}>
    <div style={{fontSize:46,fontWeight:900,lineHeight:1.12,marginBottom:18}}>Start with the right requirements.</div>
    <div style={{fontSize:22,color:muted,marginBottom:32}}>Confirm what applies to your situation before you begin.</div>
    <Document label="Required documents" detail="Check the current official list" index={0}/>
    <Document label="Application details" detail="Know what information is needed" index={1}/>
    <Document label="Supporting records" detail="Confirm any additional evidence" index={2}/>
    <div style={{marginTop:24,fontSize:18,color:gold,fontWeight:800,letterSpacing:1}}>CHECK FIRST. SUBMIT WITH CONFIDENCE.</div>
  </div>}
  {scene.id==="verify-details"&&<div style={{position:"absolute",top:350,left:68,right:68}}>
    <div style={{fontSize:45,fontWeight:900,marginBottom:16}}>Check every detail.</div>
    <div style={{fontSize:21,color:muted,marginBottom:34}}>Names, dates and key information should match across your records.</div>
    <div style={{display:"flex",gap:16}}>
     {["IDENTITY RECORD","APPLICATION FORM"].map((label,i)=><div key={label} style={{flex:1,background:"#F8FAFC",color:"#17283B",padding:22,borderRadius:18,minHeight:330,transform:"translateY("+((1-progress)*(i?34:0))+"px)"}}>
      <div style={{fontSize:15,fontWeight:900,color:"#66788D",letterSpacing:1.2,marginBottom:24}}>{label}</div>
      {["Full name","Date of birth","Document number"].map((field,j)=><div key={field} style={{padding:"15px 12px",marginBottom:13,borderRadius:9,background:j===0?"#FFF2D6":"#EDF2F7",border:j===0?"1px solid #E5A923":"1px solid transparent"}}>
       <div style={{fontSize:13,color:"#738195",fontWeight:700}}>{field}</div><div style={{fontSize:17,fontWeight:900,marginTop:5}}>{["SAMPLE PERSON","12 AUG 1999","•••• 4821"][j]}</div>
      </div>)}
      <div style={{fontSize:14,color:green,fontWeight:900}}>✓ DETAILS CHECKED</div>
     </div>)}
    </div>
    <div style={{marginTop:25,padding:18,borderRadius:12,background:"rgba(229,169,35,.12)",border:"1px solid rgba(229,169,35,.4)",color:gold,fontSize:19,fontWeight:800,textAlign:"center"}}>Small errors can cause avoidable delays.</div>
  </div>}
  {scene.id==="organize"&&<div style={{position:"absolute",top:360,left:76,right:76}}>
    <div style={{fontSize:47,fontWeight:900,marginBottom:14}}>Get everything together.</div>
    <div style={{fontSize:22,color:muted,marginBottom:42}}>A simple preparation checklist for the week.</div>
    {["Prepare clear, readable copies","Check document expiry dates","Keep appointment details together","Save submission confirmations"].map((item,i)=><div key={item} style={{display:"flex",alignItems:"center",gap:22,marginBottom:23,padding:"22px 24px",borderRadius:16,background:"rgba(248,250,252,.08)",border:"1px solid rgba(255,255,255,.12)",transform:"translateX("+((1-progress)*((i%2===0)?40:-40))+"px)"}}>
      <div style={{width:48,height:48,borderRadius:13,background:"rgba(56,167,123,.18)",border:"1px solid rgba(56,167,123,.55)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:27,color:"#62D4A4",fontWeight:900}}>✓</div><div style={{fontSize:23,fontWeight:800}}>{item}</div>
    </div>)}
  </div>}
  {scene.id==="support"&&<AbsoluteFill style={{justifyContent:"center",alignItems:"center",padding:75}}>
    <div style={{fontSize:20,color:gold,fontWeight:900,letterSpacing:4,marginBottom:28}}>NEED A CLEAR START?</div>
    <div style={{fontSize:65,lineHeight:1.08,fontWeight:900,textAlign:"center",maxWidth:900}}>Get guidance before you apply.</div>
    <div style={{marginTop:36,fontSize:25,lineHeight:1.5,textAlign:"center",color:"#D5E0EA",maxWidth:850}}>Liberty Digital Consulting can help you understand the requirements and prepare your documents.</div>
    <div style={{marginTop:52,padding:"20px 30px",borderRadius:14,background:gold,color:"#15283B",fontSize:22,fontWeight:900,letterSpacing:1}}>DOCUMENTATION SUPPORT</div>
  </AbsoluteFill>}
  {scene.id==="cta"&&<AbsoluteFill style={{justifyContent:"center",alignItems:"center",padding:72}}>
    <div style={{fontSize:25,color:gold,fontWeight:900,letterSpacing:5}}>START THE WEEK PREPARED</div>
    <div style={{fontSize:66,lineHeight:1.1,fontWeight:900,textAlign:"center",marginTop:35}}>Don't guess your requirements.</div>
    <div style={{fontSize:27,color:"#D5E0EA",textAlign:"center",lineHeight:1.4,marginTop:28}}>Contact Liberty Digital Consulting before you submit.</div>
    <div style={{height:4,width:120,background:gold,margin:"42px 0"}}/>
    <div style={{fontSize:35,fontWeight:900,textAlign:"center"}}>libertydigitalconsulting.com</div>
  </AbsoluteFill>}
  <div style={{position:"absolute",bottom:74,left:64,right:64,display:"flex",justifyContent:"space-between",fontSize:15,color:muted,letterSpacing:1}}>
   <span>PREPARE • VERIFY • PROCEED</span><span>{String(index+1).padStart(2,"0")} / 06</span>
  </div>
 </AbsoluteFill>;
};
export const NewWeekDocuments:React.FC<NewWeekDocumentsProps>=({scenes,speechSeconds,musicVolume=.055})=>{
 if(scenes.some(scene=>scene.caption!==scene.narration))throw new Error("Caption text must exactly match its spoken narration.");
 if(scenes.length!==speechSeconds.length||speechSeconds.some(seconds=>!Number.isFinite(seconds)||seconds<=0))throw new Error("Every scene requires a positive measured speech duration.");
 const {fps}=useVideoConfig();
 let start=0;
 const entries=scenes.map((scene,index)=>{
  const durationInFrames=Math.max(1,Math.round(speechSeconds[index]*fps));
  const entry={scene,index,from:start,durationInFrames};
  start+=durationInFrames;
  return entry;
 });
 return <AbsoluteFill style={{background:navy}}>
  {entries.map(({scene,index,from,durationInFrames})=><Sequence key={scene.id} from={from} durationInFrames={durationInFrames}>
    <SceneVisual scene={scene} index={index}/>
    <CaptionBar text={scene.caption}/>
  </Sequence>)}
  <Audio src={staticFile("new-week-documents.mp3")} volume={1}/>
  <Audio src={staticFile("new-week-documents-music.wav")} loop volume={(frame)=>{
   const totalFrames=speechSeconds.reduce((sum,seconds)=>sum+Math.round(seconds*fps),0);
   const fadeIn=Math.min(1,frame/45),fadeOut=Math.min(1,Math.max(0,(totalFrames-frame)/90));
   return musicVolume*Math.min(fadeIn,fadeOut);
  }}/>
 </AbsoluteFill>;
};
