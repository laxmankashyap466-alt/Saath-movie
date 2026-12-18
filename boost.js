callGuest=function(c,tries){
  if(!stream)return;
  if(!stream.getTracks().length){if((tries||0)<8)setTimeout(()=>callGuest(c,(tries||0)+1),1000);return;}
  stream.getVideoTracks().forEach(t=>{t.contentHint='detail';});
  const call=peer.call(c.peer,stream);
  const tune=()=>{try{call.peerConnection.getSenders().forEach(x=>{
    if(x.track&&x.track.kind==='video'){
      const p=x.getParameters();
      if(!p.encodings||!p.encodings.length)p.encodings=[{}];
      p.encodings[0].maxBitrate=2500000;
      p.degradationPreference='maintain-resolution';
      x.setParameters(p).catch(()=>{});
    }});}catch(e){}};
  setTimeout(tune,1500);setTimeout(tune,5000);
};
