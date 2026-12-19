import React from "react";
import {AbsoluteFill,Audio,Img,interpolate,Sequence,staticFile,useCurrentFrame,useVideoConfig} from "remotion";

export type ConversationScene={
  speaker:"A"|"B";
  visual:"speaker-a"|"speaker-b";
  seconds:number;
  voice:string;
  dialogue:string;
  caption:string;
  mediaFile?:string;
  mediaKind?:"photo"|"video";
};
export type ConversationProps={
  hook:string;
  durationSeconds:number;
  scenes:ConversationScene[];
  sceneSpeechSeconds?:number[];
};
const palette={navy:"#071525",gold:"#E8C77D",cream:"#FFF9EF",muted:"#D9E1E8"};
const SpeakerScene:React.FC<{scene:ConversationScene;index:number;total:number}> = ({scene,index,total})=>{
  const frame=useCurrentFrame(),{fps}=useVideoConfig();
  const opacity=interpolate(frame,[0,12],[0,1],{extrapolateRight:"clamp"});
  const zoom=interpolate(frame,[0,scene.seconds*fps],[1.02,1.09],{extrapolateRight:"clamp"});
  const isA=scene.speaker==="A";
  return <AbsoluteFill style={{background:palette.navy,color:palette.cream,fontFamily:"Arial,Helvetica,sans-serif",overflow:"hidden"}}>
    {scene.mediaFile&&<Img src={staticFile(scene.mediaFile)} style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover",objectPosition:"center",scale:zoom}}/>}
    <AbsoluteFill style={{background:isA
      ?"linear-gradient(90deg,rgba(2,12,22,.05) 0%,rgba(2,12,22,.12) 44%,rgba(2,12,22,.78) 100%),linear-gradient(0deg,rgba(2,12,22,.96) 0%,rgba(2,12,22,.05) 65%)"
      :"linear-gradient(270deg,rgba(2,12,22,.05) 0%,rgba(2,12,22,.12) 44%,rgba(2,12,22,.78) 100%),linear-gradient(0deg,rgba(2,12,22,.96) 0%,rgba(2,12,22,.05) 65%)"}}/>
    <div style={{position:"absolute",top:92,left:70,right:70,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
      <div style={{fontSize:27,fontWeight:900,letterSpacing:3}}>LIBERTY DIGITAL</div>
      <div style={{fontSize:22,color:palette.gold,fontWeight:700,letterSpacing:2}}>ITALY</div>
    </div>
    <div style={{position:"absolute",top:790,left:72,right:72,opacity,transform:"translateY("+(1-opacity)*20+"px)"}}>
      <div style={{display:"inline-flex",padding:"13px 20px",borderRadius:99,background:isA?palette.cream:palette.gold,color:palette.navy,fontSize:25,fontWeight:900,letterSpacing:1}}>
        {isA?"PERSON 1":"PERSON 2"}
      </div>
      <div style={{marginTop:26,fontSize:66,lineHeight:1.12,fontWeight:800,letterSpacing:-1.8,textShadow:"0 5px 22px rgba(0,0,0,.55)"}}>
        {scene.caption}
      </div>
    </div>
    <div style={{position:"absolute",left:72,right:72,bottom:240,display:"flex",justifyContent:isA?"flex-start":"flex-end"}}>
      <div style={{maxWidth:900,padding:"22px 28px",borderRadius:isA?"24px 24px 24px 5px":"24px 24px 5px 24px",background:isA?"rgba(255,249,239,.96)":"rgba(232,199,125,.96)",color:palette.navy,fontSize:38,lineHeight:1.22,fontWeight:700,boxShadow:"0 12px 36px rgba(0,0,0,.3)"}}>
        {scene.dialogue}
      </div>
    </div>
    <div style={{position:"absolute",left:72,right:72,bottom:170,height:5,background:"rgba(255,255,255,.3)"}}>
      <div style={{height:"100%",width:((frame/(scene.seconds*fps))*100)+"%",background:palette.gold}}/>
    </div>
    <div style={{position:"absolute",left:72,right:72,bottom:95,display:"flex",justifyContent:"space-between",fontSize:23,color:palette.muted}}>
      <span>Document support for Nigerians in Italy</span><span>{index+1}/{total}</span>
    </div>
    <div style={{position:"absolute",left:72,bottom:45,fontSize:22,fontWeight:700}}>libertydigitalconsulting.com</div>
  </AbsoluteFill>;
};
export const NinConversation:React.FC<ConversationProps>=({scenes,durationSeconds})=><AbsoluteFill style={{background:palette.navy}}>
  {scenes.map((scene,index)=>{
    const from=scenes.slice(0,index).reduce((sum,item)=>sum+item.seconds*30,0);
    return <Sequence key={index} from={from} durationInFrames={scene.seconds*30}>
      <SpeakerScene scene={scene} index={index} total={scenes.length}/>
    </Sequence>;
  })}
  <Audio src={staticFile("nin-conversation.mp3")} volume={1}/>
  <Audio src={staticFile("nin-conversation-music.wav")} loop volume={(frame)=>{
    const fadeIn=Math.min(1,frame/45);
    const fadeOut=Math.min(1,Math.max(0,(durationSeconds*30-frame)/90));
    return .105*Math.min(fadeIn,fadeOut);
  }}/>
</AbsoluteFill>;
