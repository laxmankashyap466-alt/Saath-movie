let curUrl='';
function fixUrl(u){
  u=u.trim();
  const m=u.match(/drive\.google\.com\/file\/d\/([^\/?#]+)/);
  if(m)return 'https://drive.google.com/uc?export=download&id='+m[1];
  return u.replace('www.dropbox.com','dl.dropboxusercontent.com');
}
function loadUrl(u){
  if(!/^https:\/\//.test(u)){hint('Link https:// se shuru hona chahiye.');return;}
  curUrl=u;v.src=u;show('v');hide('pick');hide('wait');
  hint('Video load ho rahi hai. Host play karega to dono mein chalegi.');
}
v.addEventListener('error',()=>{if(curUrl)hint('Ye link seedhe video ki tarah nahi chal raha. Dropbox ya direct .mp4 link try karo.');});
const lb=document.createElement('div');
lb.id='linkBox';lb.className='hide';
lb.innerHTML='<div class="hint" style="text-align:center">ya video ka seedha link</div><div class="row"><input id="lkIn" placeholder="https://... video link"><button id="lkGo">Chalao</button></div>';
$('pick').after(lb);
b.addEventListener('click',()=>show('linkBox'));
$('lkGo').onclick=()=>{
  loadUrl(fixUrl($('lkIn').value));
  if(curUrl)conns.forEach(c=>c.open&&c.send({s:{url:curUrl}}));
};
const _o=onSyncData;
onSyncData=function(d){
  if(d&&d.s&&typeof d.s.url==='string'){syncMode=true;loadUrl(d.s.url);return;}
  _o(d);
};
const _w2=wire;
wire=function(c){
  _w2(c);
  const send=()=>{if(curUrl)c.send({s:{url:curUrl}});};
  if(c.open)send();else c.on('open',send);
};
