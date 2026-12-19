import React from "react";
import {Composition} from "remotion";
import {LibertyShort, type VideoProps} from "./short";
import {NinConversation, type ConversationProps} from "./NinConversation";
import {DocumentRequestTracking, type DocumentRequestProps} from "./DocumentRequestTracking";
import {NewWeekDocuments, type NewWeekDocumentsProps} from "./NewWeekDocuments";
import newWeekCampaign from "../campaigns/2026-12-14-new-week-documents.json" with {type:"json"};
import {YearEndDocuments,type YearEndDocsProps} from "./YearEndDocuments";
import yearEndCampaign from "../campaigns/2026-12-19-year-end-documents.json" with {type:"json"};
import conversation from "../campaigns/2026-12-07-nin-conversation.json" with {type:"json"};
import documentCampaign from "../campaigns/2026-12-12-document-request-tracking.json" with {type:"json"};

const initial:VideoProps={
  hook:"3 document-preparation mistakes to avoid",
  durationSeconds:32,
  scenes:[
    {caption:"3 document-preparation mistakes to avoid",visual:"hook",seconds:5},
    {caption:"Check that your names match across records.",visual:"document",seconds:7},
    {caption:"Do not rely on outdated third-party instructions.",visual:"warning",seconds:7},
    {caption:"Keep clear copies and verified appointment details.",visual:"checklist",seconds:7},
    {caption:"Need preparation support in Italy? Ask Liberty Digital. Confirm current official rules.",visual:"cta",seconds:6},
  ],
};
const documentDefaults:DocumentRequestProps={
  durationSeconds:documentCampaign.durationSeconds,
  scenes:documentCampaign.scenes as DocumentRequestProps["scenes"],
  speechSeconds:[5.5,8,6.5,11.5,7.5,5.5,3.5],
  musicVolume:.075,
};
const newWeekDefaults:NewWeekDocumentsProps={
  scenes:newWeekCampaign.scenes as NewWeekDocumentsProps["scenes"],
  speechSeconds:[4.2,7.1,8.2,7.4,8.7,7.5],
  musicVolume:.055,
};
const yearEndDefaults:YearEndDocsProps={scenes:yearEndCampaign.scenes as YearEndDocsProps["scenes"],speechSeconds:[8,12,17,15,16,17,12],musicVolume:.05};
export const VideoRoot=()=> <>
  <Composition id="YearEndDocuments" component={YearEndDocuments} width={1080} height={1920} fps={30} durationInFrames={3000} defaultProps={yearEndDefaults} calculateMetadata={({props})=>({durationInFrames:Math.round(props.speechSeconds.reduce((sum,seconds)=>sum+seconds,0)*30)})}/>
  <Composition id="DocumentRequestTracking" component={DocumentRequestTracking} width={1080} height={1920} fps={30}
    durationInFrames={documentCampaign.durationSeconds*30} defaultProps={documentDefaults}/>
  <Composition id="NewWeekDocuments" component={NewWeekDocuments} width={1080} height={1920} fps={30}
    durationInFrames={43*30} defaultProps={newWeekDefaults}
    calculateMetadata={({props})=>({durationInFrames:Math.round(props.speechSeconds.reduce((sum,seconds)=>sum+seconds,0)*30)})}/>
  <Composition id="NinConversation" component={NinConversation} width={1080} height={1920} fps={30}
    durationInFrames={conversation.durationSeconds*30}
    defaultProps={{hook:conversation.hook,durationSeconds:conversation.durationSeconds,scenes:conversation.scenes as ConversationProps["scenes"]}} />
  <Composition id="LibertyShort" component={LibertyShort}
  width={1080} height={1920} fps={30} durationInFrames={960}
  defaultProps={initial} calculateMetadata={({props})=>({
    durationInFrames:Math.round(props.durationSeconds*30),
    props,
  })}/>
</>;
