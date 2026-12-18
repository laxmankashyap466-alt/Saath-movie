let syncMode=false,applying=false;
const _cg=callGuest;
callGuest=function(c,t){if(syncMode)return;_cg(c,t);};
const _w=wire;
wire=function(c){
  _w(c);
  c.on('data',onSyncData);
  const hi=()=>{if(syncMode)c.send({s:{mode:'sync'}});};
  if(c.open)hi();else c.on('open',hi);
};
function onSyncData(d){
  if(!d||!d.s)return;
  const s=d.s;
  if(s.mode==='sync'){
    if(!syncMode){
      syncMode=true;hide('wait');show('pick');
      $('pick').querySelector('b').textContent='Wahi movie file chuno (host jaisi)';
      hint('Apni file chuno. Phir host play karega to dono saath chalenge.');
    }
    return;
  }
  if(typeof s.t==='number')apply(s);
}
function apply(s){
  if(!v.src)return;
  applying=true;
  if(Math.abs(v.currentTime-s.t)>1)v.currentTime=s.t;
  if(s.p&&v.paused)v.play().catch(()=>{$('tap').style.display='block';});
  else if(!s.p&&!v.paused)v.pause();
  setTimeout(()=>{applying=false;},1200);
}
function sendS(){
  if(!syncMode||applying||!v.src)return;
  conns.forEach(c=>c.open&&c.send({s:{p:!v.paused,t:v.currentTime}}));
}
['play','pause','seeked'].forEach(e=>v.addEventListener(e,sendS));
setInterval(()=>{
  if(syncMode&&!v.paused&&peer&&peer.id&&peer.id.startsWith('sm'))sendS();
},5000);
const b=document.createElement('button');
b.className='big';b.style.marginTop='8px';
b.textContent='🎞️ Dono ke paas file hai (HD sync)';
$('bHost').after(b);
b.onclick=()=>{syncMode=true;enter();startHost();};
$('file').addEventListener('change',()=>{
  v.addEventListener('loadedmetadata',()=>{
    if(syncMode)hint('Dono same movie file chuno. Jo bhi play/pause/seek kare, dono mein hoga.');
  },{once:true});
});
