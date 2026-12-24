import React from "react";
import {AbsoluteFill,Img,interpolate,staticFile,useCurrentFrame,useVideoConfig} from "remotion";

type Props={backgroundFile?:string;logoFile?:string};
const gold="#E5A923";
const sparks=Array.from({length:34},(_,i)=>({angle:(i*137.5)%360,distance:180+(i%7)*68,size:4+(i%4)*2,delay:i%9}));

const Fireworks:React.FC=()=>{
 const frame=useCurrentFrame();
 return <AbsoluteFill style={{pointerEvents:"none"}}>
  {sparks.map((s,i)=>{
   const p=interpolate(frame-s.delay*2,[0,42],[0,1],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});
   const rad=s.angle*Math.PI/180;
   return <div key={i} style={{position:"absolute",left:"50%",top:"35%",width:s.size,height:s.size,
    borderRadius:99,background:i%3===0?"#fff4cf":gold,
    boxShadow:"0 0 16px "+(i%3===0?"#fff4cf":gold),
    transform:"translate("+Math.cos(rad)*s.distance*p+"px,"+Math.sin(rad)*s.distance*p+"px)",
    opacity:1-p*.85}}/>;
  })}
 </AbsoluteFill>;
};

export const LibertyChristmas:React.FC<Props>=({backgroundFile="liberty-office-hero.jpeg",logoFile="liberty-logo-light.png"})=>{
 const frame=useCurrentFrame(),{fps}=useVideoConfig();
 const reveal=interpolate(frame,[42,78],[0,1],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});
 const outro=interpolate(frame,[195,225],[0,1],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});
 const imageScale=interpolate(frame,[0,240],[1.12,1.02]);
 return <AbsoluteFill style={{background:"#071426",color:"#fff",fontFamily:"Arial,Helvetica,sans-serif",overflow:"hidden"}}>
  <AbsoluteFill style={{opacity:interpolate(frame,[0,42],[0,1],{extrapolateRight:"clamp"})}}>
   <Img src={staticFile(backgroundFile)} style={{width:"100%",height:"100%",objectFit:"cover",transform:"scale("+imageScale+")"}}/>
   <AbsoluteFill style={{background:"linear-gradient(180deg,rgba(4,12,28,.25),rgba(4,12,28,.88))"}}/>
  </AbsoluteFill>
  <Fireworks/>
  <AbsoluteFill style={{justifyContent:"center",alignItems:"center",padding:76,textAlign:"center",opacity:reveal,transform:"translateY("+(1-reveal)*38+"px)"}}>
   <div style={{fontSize:34,letterSpacing:8,fontWeight:700,color:gold,marginBottom:24}}>SEASON'S GREETINGS</div>
   <div style={{fontSize:112,lineHeight:.98,fontWeight:900,letterSpacing:-4,textShadow:"0 8px 32px rgba(0,0,0,.6)"}}>MERRY<br/>CHRISTMAS</div>
   <div style={{width:170,height:4,background:gold,margin:"36px auto"}}/>
   <div style={{fontSize:43,lineHeight:1.3,fontWeight:600}}>From all of us at</div>
   <div style={{fontSize:44,lineHeight:1.15,fontWeight:900,color:gold,marginTop:10}}>LIBERTY DIGITAL<br/>CONSULTING SERVICES</div>
   <div style={{fontSize:31,lineHeight:1.4,marginTop:30}}>Wishing you joy, peace and a wonderful festive season.</div>
  </AbsoluteFill>
  <AbsoluteFill style={{alignItems:"center",justifyContent:"flex-end",paddingBottom:95,opacity:outro}}>
   <Img src={staticFile(logoFile)} style={{width:330,height:120,objectFit:"contain",filter:"drop-shadow(0 4px 18px rgba(0,0,0,.55))"}}/>
  </AbsoluteFill>
  <AbsoluteFill style={{background:"rgba(4,12,28,.9)",opacity:outro,justifyContent:"center",alignItems:"center",padding:80}}>
   <Img src={staticFile(logoFile)} style={{width:420,height:180,objectFit:"contain"}}/>
   <div style={{fontSize:58,fontWeight:900,color:gold,marginTop:36}}>MERRY CHRISTMAS</div>
   <div style={{fontSize:30,marginTop:20}}>Liberty Digital Consulting Services</div>
  </AbsoluteFill>
 </AbsoluteFill>;
};
