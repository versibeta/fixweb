(()=>{'use strict';
const $=id=>document.getElementById(id);
const themes=[
['Formal Navy','#062b61','#00132f','#8fb9e8','formal'],
['Royal Blue','#123f83','#061b45','#a8cfff','formal'],
['Midnight Blue','#071a32','#020b1d','#7da9d8','formal'],
['Burgundy','#641d32','#260b1b','#e5a9b8','formal'],
['Emerald','#075344','#022b29','#9bd7c2','formal'],
['Forest Green','#244b3a','#0b241d','#b6d4bd','formal'],
['Teal Prestige','#075568','#032b3c','#9bd9e5','formal'],
['Royal Purple','#45245f','#1c1033','#c7a8e5','formal'],
['Plum Elegance','#612d50','#291426','#e0b4d0','formal'],
['Charcoal Silver','#343b48','#10151e','#c4cedb','formal'],
['Classic Black','#242424','#050505','#d6d6d6','formal'],
['Cocoa Brown','#65432e','#24170f','#e5c3a1','formal']
];
const formats=[['ig-feed','Instagram Feed',1080,1080],['ig-portrait','Instagram Portrait',1080,1350],['ig-story','Instagram Story',1080,1920],['tiktok','TikTok',1080,1920],['fb-feed','Facebook Feed',1200,630],['fb-square','Facebook Square',1080,1080],['fb-story','Facebook Story',1080,1920],['wa-status','WhatsApp Status',1080,1920],['wa-chat','WhatsApp Chat',1080,1080],['landscape','Landscape',1200,900]];
let selected=0,photo=null,version=0,wallpaper="none";
const canvas=$('canvas');
if(!canvas)return;

function setStatus(msg){const el=$('status');if(el)el.textContent=msg;}
function text(c,s,x,y,max,size,color,font='Arial'){c.fillStyle=color;c.textAlign='center';c.textBaseline='middle';do{c.font=`bold ${size}px ${font}`;if(c.measureText(s).width<=max)break;size--}while(size>10);c.fillText(s,x,y,max)}
function art(c,w,h,t){const [,a,b,accent,kind]=t;const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(0,0,w,h);const u=Math.min(w,h);c.save();c.strokeStyle=accent;c.fillStyle=accent;c.globalAlpha=.65;c.lineWidth=u*.003;
if(kind==='fire'){for(const [x,y,r] of [[.16,.14,.12],[.84,.13,.10],[.91,.31,.05]]){for(let i=0;i<32;i++){const a=i*Math.PI/16;c.beginPath();c.moveTo(w*x+Math.cos(a)*u*r*.25,h*y+Math.sin(a)*u*r*.25);c.lineTo(w*x+Math.cos(a)*u*r,h*y+Math.sin(a)*u*r);c.stroke()}}}
if(kind==='frame'){c.strokeRect(u*.035,u*.035,w-u*.07,h-u*.07);c.strokeRect(u*.05,u*.05,w-u*.1,h-u*.1)}
if(kind==='geo'){for(let i=0;i<5;i++){c.beginPath();c.moveTo(0,h*(.08+i*.035));c.lineTo(w*(.28+i*.035),0);c.lineTo(0,0);c.closePath();c.fill();c.beginPath();c.moveTo(w,h*(.92-i*.035));c.lineTo(w*(.72-i*.035),h);c.lineTo(w,h);c.closePath();c.fill()}}
if(kind==='sun'){c.beginPath();c.arc(w*.5,h*.12,u*.09,0,Math.PI*2);c.fill();for(let j=0;j<3;j++){c.beginPath();c.moveTo(0,h*(.24+j*.035));c.lineTo(w*.35,h*(.13+j*.04));c.lineTo(w*.65,h*(.23+j*.03));c.lineTo(w,h*(.14+j*.05));c.stroke()}}
if(kind==='confetti'){for(let i=0;i<70;i++){const x=((i*137)%997)/997*w,y=((i*79)%983)/983*h;if(y<h*.23||y>h*.82)c.fillRect(x,y,u*.012,u*.025)}}c.restore()}

const wallpapers=[
 ['none','Tanpa gambar',''],
 ['fireworks','Kembang api','fire'],['gold','Gold luxury','gold'],['confetti','Confetti meriah','confetti'],['bokeh','Bokeh cahaya','bokeh'],
 ['geometric','Geometris modern','geo'],['stars','Langit berbintang','stars'],['sparkle','Kilau elegan','sparkle'],['ribbon','Pita perayaan','ribbon'],['ornament','Ornamen klasik','ornament'],
 ['floral','Floral lembut','floral'],['rose','Mawar elegan','rose'],['leaves','Daun tropis','leaves'],['orchid','Anggrek','orchid'],['blossom','Bunga sakura','blossom'],
 ['mountain','Pegunungan','mountain'],['ocean','Laut tenang','ocean'],['forest','Hutan hijau','forest'],['sunrise','Cahaya fajar','sunrise'],['marble','Marmer','marble'],['minimal','Minimalis','minimal'],
 ['monas-night','Night city · Monas Jakarta','monas']
];

function paintWallpaper(c,w,h,id,accent,thumb=false){
 if(id==='none')return;const u=Math.min(w,h),alpha=thumb?.72:.24;
 c.save();c.globalAlpha=alpha;c.strokeStyle=accent;c.fillStyle=accent;c.lineWidth=Math.max(1,u*.0025);
 const dot=(x,y,r)=>{c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()};
 if(id==='fireworks'||id==='sparkle'||id==='stars'||id==='bokeh'||id==='confetti'){
  const sets=id==='fireworks'?[[.13,.17,.10],[.86,.20,.12],[.78,.77,.07]]:[[.12,.13,.07],[.88,.18,.09],[.84,.83,.07],[.14,.79,.06]];
  sets.forEach(([x,y,r])=>{if(id==='bokeh'){for(let i=0;i<12;i++)dot(w*x+Math.cos(i*Math.PI/6)*u*r,h*y+Math.sin(i*Math.PI/6)*u*r,u*.012)}else if(id==='confetti'){for(let i=0;i<18;i++){const xx=w*x+Math.cos(i*Math.PI/9)*u*r,yy=h*y+Math.sin(i*Math.PI/9)*u*r;c.save();c.translate(xx,yy);c.rotate(i*.4);c.fillRect(-u*.008,-u*.018,u*.016,u*.036);c.restore()}}else{for(let i=0;i<20;i++){const a=i*Math.PI/10;c.beginPath();c.moveTo(w*x+Math.cos(a)*u*r*.2,h*y+Math.sin(a)*u*r*.2);c.lineTo(w*x+Math.cos(a)*u*r,h*y+Math.sin(a)*u*r);c.stroke()}dot(w*x,h*y,u*.009)}});
 }else if(id==='gold'||id==='ornament'||id==='ribbon'){
  c.lineWidth=u*.012;c.beginPath();c.moveTo(-w*.05,h*.20);c.bezierCurveTo(w*.25,-h*.02,w*.38,h*.32,w*.62,h*.12);c.stroke();c.beginPath();c.moveTo(w*.35,h*1.05);c.bezierCurveTo(w*.65,h*.72,w*.82,h*.98,w*1.05,h*.72);c.stroke();
  if(id!=='ribbon'){for(let i=0;i<7;i++){const x=w*(.08+i*.14);c.beginPath();c.arc(x,h*(i%2?.09:.9),u*.025,0,Math.PI*2);c.stroke()}}
 }else if(id==='geo'||id==='geometric'||id==='marble'||id==='minimal'){
  c.lineWidth=u*.004;for(let i=0;i<5;i++){c.beginPath();c.moveTo(0,h*(.08+i*.035));c.lineTo(w*(.18+i*.04),0);c.stroke();c.beginPath();c.moveTo(w,h*(.92-i*.035));c.lineTo(w*(.82-i*.04),h);c.stroke()}
  if(id==='marble'){c.lineWidth=u*.009;c.beginPath();c.moveTo(0,h*.28);c.bezierCurveTo(w*.35,h*.05,w*.52,h*.48,w,h*.22);c.stroke()}
 }else if(['floral','rose','orchid','blossom','leaves','forest'].includes(id)){
  for(const [x,y] of [[.08,.16],[.91,.18],[.09,.83],[.91,.82]]){c.save();c.translate(w*x,h*y);for(let i=0;i<5;i++){c.rotate(Math.PI*2/5);c.beginPath();c.ellipse(0,-u*.035,u*.018,u*.045,0,0,Math.PI*2);c.fill()}dot(0,0,u*.012);c.restore()}
  if(id==='leaves'||id==='forest'){c.lineWidth=u*.008;c.beginPath();c.moveTo(0,h*.12);c.quadraticCurveTo(w*.18,h*.2,w*.28,h*.02);c.moveTo(w,h*.9);c.quadraticCurveTo(w*.82,h*.8,w*.72,h*.98);c.stroke()}
 }else if(['mountain','ocean','sunrise'].includes(id)){
  c.lineWidth=u*.008;c.beginPath();if(id==='mountain'){c.moveTo(0,h*.24);c.lineTo(w*.2,h*.08);c.lineTo(w*.37,h*.25);c.lineTo(w*.56,h*.07);c.lineTo(w*.78,h*.24);c.lineTo(w,h*.12)}else{for(let i=0;i<5;i++){c.moveTo(0,h*(.12+i*.035));c.quadraticCurveTo(w*.5,h*(.08+i*.035),w,h*(.13+i*.035))}}c.stroke();if(id==='sunrise')dot(w*.5,h*.13,u*.055)
 }else if(id==='monas-night'){
  const baseY=thumb?h*.88:h*.79;
  const mx=w*.50,mw=Math.max(3,u*.022),mh=thumb?h*.52:h*.34;
  for(let i=0;i<18;i++){
   const lx=((i*73)%97)/97*w,ly=((i*41)%53)/53*(baseY-mh*.65);
   dot(lx,ly,Math.max(1,u*(i%3===0?.007:.004)));
  }
  const bld=[[0,.18,.12],[.12,.11,.09],[.21,.15,.08],[.71,.14,.09],[.80,.19,.10],[.90,.12,.10]];
  bld.forEach(([bx,bw,bhRatio])=>{
   const bh=h*bhRatio;
   c.fillRect(w*bx,baseY-bh,w*bw,bh);
   c.save();c.globalAlpha=thumb?.95:.55;
   const cols=Math.max(2,Math.floor(w*bw/(u*.035)));
   const rows=Math.max(2,Math.floor(bh/(u*.045)));
   for(let r=1;r<rows;r++)for(let col=1;col<cols;col++){
    if((r+col)%2===0)dot(w*bx+(w*bw/cols)*col,baseY-bh+(bh/rows)*r,Math.max(1,u*.0032));
   }
   c.restore();
  });
  c.fillRect(mx-mw*3.4,baseY-mw*.55,mw*6.8,mw*.55);
  c.fillRect(mx-mw*2.1,baseY-mw*1.25,mw*4.2,mw*.75);
  c.fillRect(mx-mw*.45,baseY-mh,mw*.9,mh-mw*1.1);
  c.beginPath();
  c.moveTo(mx,baseY-mh-mw*1.55);
  c.quadraticCurveTo(mx+mw*.75,baseY-mh-mw*.4,mx,baseY-mh+mw*.15);
  c.quadraticCurveTo(mx-mw*.75,baseY-mh-mw*.4,mx,baseY-mh-mw*1.55);
  c.fill();
  c.beginPath();c.moveTo(0,baseY);c.lineTo(w,baseY);c.stroke();
 }
 c.restore();
}

function addWallpaperPicker(){
 const fmt=$('format');
 if(!fmt||!fmt.parentElement||!fmt.parentElement.parentElement)return;
 const formatGrid=fmt.parentElement.parentElement;
 const wrap=document.createElement('div');wrap.className='wallpaper-control';wrap.innerHTML='<label>Background gambar (opsional)</label><details class="wallpaper-picker"><summary><canvas width="52" height="38" aria-hidden="true"></canvas><span class="wallpaper-current">Tanpa gambar</span><span class="wallpaper-chevron">▾</span></summary><div class="wallpaper-options" role="listbox" aria-label="Pilih background gambar"></div></details><p class="wallpaper-help">Pilih gambar dekorasi; warna dasar kartu tetap mengikuti tema di atas.</p>';
 const style=document.createElement('style');style.textContent='.wallpaper-control{margin-top:16px}.wallpaper-picker{position:relative}.wallpaper-picker summary{display:flex;align-items:center;gap:10px;list-style:none;cursor:pointer;border:1px solid #526176;border-radius:10px;padding:7px 10px;background:#f8fafc;color:#172033}.wallpaper-picker summary::-webkit-details-marker{display:none}.wallpaper-picker summary canvas,.wallpaper-options canvas{width:60px;height:44px;object-fit:cover;border-radius:6px;flex:none;border:1px solid #64748b}.wallpaper-current{flex:1}.wallpaper-chevron{opacity:.75}.wallpaper-options{position:absolute;z-index:20;top:calc(100% + 5px);left:0;right:0;max-height:270px;overflow:auto;padding:6px;background:#ffffff;color:#172033;border:1px solid #94a3b8;border-radius:10px;box-shadow:0 12px 30px #0008}.wallpaper-option{display:flex;align-items:center;gap:10px;width:100%;padding:6px;border:0;border-radius:7px;background:transparent;color:#172033;text-align:left;font:inherit;cursor:pointer}.wallpaper-option:hover,.wallpaper-option[aria-selected=true]{background:#e2e8f0;color:#172033}.wallpaper-help{font-size:.82rem;opacity:.75;margin:6px 0 0}';document.head.append(style);
 const details=wrap.querySelector('details'),summary=wrap.querySelector('summary'),thumb=summary.querySelector('canvas'),current=wrap.querySelector('.wallpaper-current'),list=wrap.querySelector('.wallpaper-options');
 function preview(cv,id){const c=cv.getContext('2d');const grad=c.createLinearGradient(0,0,cv.width,cv.height);grad.addColorStop(0,'#17365b');grad.addColorStop(1,'#081629');c.fillStyle=grad;c.fillRect(0,0,cv.width,cv.height);paintWallpaper(c,cv.width,cv.height,id,'#e7c77b',true)}
 wallpapers.forEach(([id,name])=>{const b=document.createElement('button');b.type='button';b.className='wallpaper-option';b.setAttribute('role','option');b.setAttribute('aria-selected',String(id===wallpaper));const cv=document.createElement('canvas');cv.width=104;cv.height=76;preview(cv,id);const span=document.createElement('span');span.textContent=name;b.append(cv,span);b.addEventListener('click',()=>{wallpaper=id;current.textContent=name;preview(thumb,id);list.querySelectorAll('button').forEach(x=>x.setAttribute('aria-selected',String(x===b)));details.open=false;render()});list.append(b)});
 preview(thumb,'none');formatGrid.insertAdjacentElement('afterend',wrap);
}

function wrap(c,s,max){let lines=[],line='';for(const word of s.split(/\s+/)){const n=line?line+' '+word:word;if(line&&c.measureText(n).width>max){lines.push(line);line=word}else line=n}if(line)lines.push(line);return lines}

function formalBackground(c,w,h,t){
 const [,base,deep,accent]=t;
 const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,base);g.addColorStop(.48,deep);g.addColorStop(1,base);c.fillStyle=g;c.fillRect(0,0,w,h);
 c.save();c.lineCap='round';
 let rg=c.createLinearGradient(0,0,w*.42,h*.22);rg.addColorStop(0,deep);rg.addColorStop(.55,accent);rg.addColorStop(1,'#e7edf5');
 c.strokeStyle=rg;c.lineWidth=Math.min(w,h)*.022;c.beginPath();c.moveTo(-w*.08,h*.22);c.bezierCurveTo(w*.04,h*.02,w*.17,-h*.06,w*.43,-h*.08);c.stroke();
 c.strokeStyle=accent;c.globalAlpha=.42;c.lineWidth=Math.min(w,h)*.055;c.beginPath();c.moveTo(-w*.12,h*.29);c.bezierCurveTo(w*.02,h*.05,w*.20,-h*.05,w*.47,-h*.09);c.stroke();
 const y=h*1.03;c.globalAlpha=1;c.lineWidth=Math.min(w,h)*.035;rg=c.createLinearGradient(0,h*.82,w,h);rg.addColorStop(0,deep);rg.addColorStop(.45,'#e7edf5');rg.addColorStop(.72,accent);rg.addColorStop(1,deep);
 c.strokeStyle=rg;c.beginPath();c.moveTo(-w*.08,h*.99);c.bezierCurveTo(w*.24,h*.84,w*.63,h*.91,w*1.08,h*.69);c.stroke();
 c.strokeStyle=accent;c.globalAlpha=.52;c.lineWidth=Math.min(w,h)*.075;c.beginPath();c.moveTo(-w*.08,h*1.04);c.bezierCurveTo(w*.25,h*.88,w*.69,h*.97,w*1.08,h*.73);c.stroke();
 c.restore();
}

function parseHex(h){
 if(typeof h!=='string')return [0,0,0];
 const clean=h.replace('#','').trim();
 if(clean.length===3)return clean.split('').map(ch=>parseInt(ch+ch,16));
 if(clean.length===6)return [1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
 return [0,0,0];
}
function mixColor(a,b,k){
 const x=parseHex(a),y=parseHex(b);
 return '#'+x.map((v,i)=>Math.round(v+(y[i]-v)*k).toString(16).padStart(2,'0')).join('');
}

function drawGoldHeadline(c,label,x,y,maxW,fontSize,accent,italic=false,tiltRad=0){
 c.save();
 c.translate(x,y);
 if(tiltRad)c.rotate(tiltRad);
 c.textAlign='center';
 c.textBaseline='middle';
 const stylePrefix=italic?'italic ':'';
 c.font=`${stylePrefix}700 ${fontSize}px Arial`;
 const grad=c.createLinearGradient(0,-fontSize*.58,0,fontSize*.58);
 grad.addColorStop(0,'#fff3b0');
 grad.addColorStop(.32,'#f6c959');
 grad.addColorStop(.68,mixColor('#d99b26',accent,.28));
 grad.addColorStop(1,'#fff0a8');
 c.shadowColor='rgba(0,0,0,.55)';
 c.shadowBlur=Math.max(4,fontSize*.16);
 c.shadowOffsetY=Math.max(2,fontSize*.06);
 c.strokeStyle='rgba(28,16,6,.68)';
 c.lineWidth=Math.max(1.5,fontSize*.042);
 c.strokeText(label,0,0,maxW);
 c.fillStyle=grad;
 c.fillText(label,0,0,maxW);
 c.restore();
}

function roundRectPath(c,x,y,w,h,r){
 const rad=Math.max(0,Math.min(r,w/2,h/2));
 c.beginPath();
 c.moveTo(x+rad,y);
 c.lineTo(x+w-rad,y);c.quadraticCurveTo(x+w,y,x+w,y+rad);
 c.lineTo(x+w,y+h-rad);c.quadraticCurveTo(x+w,y+h,x+w-rad,y+h);
 c.lineTo(x+rad,y+h);c.quadraticCurveTo(x,y+h,x,y+h-rad);
 c.lineTo(x,y+rad);c.quadraticCurveTo(x,y,x+rad,y);
 c.closePath();
}

function drawSenderBadge(c,{cx,cy,avatarSize,labelText,theme,photoImg,isThumb=false}){
 const [,base,deep,accent]=theme;
 const outerR=avatarSize*.58;
 const ringGoldW=Math.max(2.5,outerR*.115);
 const innerGapW=Math.max(1.2,outerR*.045);
 const photoR=outerR-ringGoldW-innerGapW;
 const pillH=avatarSize*.72;
 // Kapsul masuk ke balik cincin avatar agar batas kirinya menyatu (tidak menjorok ke kanan).
 const overlap=outerR*.78;
 const labelPad=Math.max(14,avatarSize*.28);
 const maxPillW=isThumb?196:Math.max(avatarSize*2.3,avatarSize*4.1);
 let fontSize=isThumb?Math.max(11,avatarSize*.26):Math.max(14,avatarSize*.33);

 c.save();
 c.font=`700 ${fontSize}px Arial`;
 while(c.measureText(labelText).width+labelPad*2+overlap>maxPillW&&fontSize>(isThumb?9:12)){
  fontSize--;
  c.font=`700 ${fontSize}px Arial`;
 }
 const textW=Math.min(maxPillW-labelPad*2-overlap,c.measureText(labelText).width);
 const pillW=Math.max(avatarSize*1.35,textW+labelPad*2+overlap);
 const totalW=outerR+pillW;
 const ax=cx-totalW/2+outerR;
 const px=ax+outerR-overlap;
 const pillY=cy-pillH/2;

 const goldGrad=c.createLinearGradient(ax-outerR,cy-outerR,px+pillW,cy+outerR);
 goldGrad.addColorStop(0,'#fff0a6');
 goldGrad.addColorStop(.35,'#f1c453');
 goldGrad.addColorStop(.72,mixColor('#d39624',accent,.22));
 goldGrad.addColorStop(1,'#ffe999');

 const pillFill=mixColor(deep,'#000000',.18);
 const pillTint=mixColor(base,'#ffffff',.10);

 // 1. Kapsul nama menyatu di belakang sisi kanan cincin avatar.
 c.save();
 c.shadowColor='rgba(0,0,0,.48)';
 c.shadowBlur=Math.max(6,avatarSize*.20);
 c.shadowOffsetY=Math.max(2,avatarSize*.07);
 roundRectPath(c,px,pillY,pillW,pillH,pillH/2);
 const pGrad=c.createLinearGradient(px,pillY,px,pillY+pillH);
 pGrad.addColorStop(0,pillTint);
 pGrad.addColorStop(1,pillFill);
 c.fillStyle=pGrad;
 c.fill();
 c.shadowColor='transparent';
 c.lineWidth=Math.max(2,ringGoldW*.62);
 c.strokeStyle=goldGrad;
 c.stroke();
 c.restore();

 // Teks nama pengirim.
 c.save();
 c.fillStyle='#ffffff';
 c.textAlign='center';
 c.textBaseline='middle';
 c.font=`700 ${fontSize}px Arial`;
 c.shadowColor='rgba(0,0,0,.45)';
 c.shadowBlur=Math.max(2,fontSize*.14);
 c.shadowOffsetY=1;
 const textLeft=ax+outerR*.55;
 const textRight=px+pillW-labelPad*.55;
 c.fillText(labelText,(textLeft+textRight)/2,cy+Math.max(0.5,fontSize*.04),Math.max(20,textRight-textLeft));
 c.restore();

 // 2. Cincin emas ganda di sekeliling foto avatar.
 c.save();
 c.shadowColor='rgba(0,0,0,.55)';
 c.shadowBlur=Math.max(8,avatarSize*.22);
 c.shadowOffsetY=Math.max(2,avatarSize*.08);
 c.beginPath();c.arc(ax,cy,outerR,0,Math.PI*2);
 c.fillStyle=goldGrad;c.fill();
 c.restore();

 c.save();
 c.beginPath();c.arc(ax,cy,outerR-ringGoldW*.45,0,Math.PI*2);
 c.strokeStyle=mixColor(deep,'#000000',.35);
 c.lineWidth=Math.max(1.2,ringGoldW*.28);
 c.stroke();
 c.beginPath();c.arc(ax,cy,photoR,0,Math.PI*2);
 c.fillStyle=deep;c.fill();
 c.clip();
 if(photoImg){
  const k=Math.max((photoR*2)/photoImg.width,(photoR*2)/photoImg.height);
  const dw=photoImg.width*k,dh=photoImg.height*k;
  c.drawImage(photoImg,ax-dw/2,cy-dh/2,dw,dh);
 }else{
  c.fillStyle='#e8edf4';c.fillRect(ax-photoR,cy-photoR,photoR*2,photoR*2);
  c.fillStyle='#7d8999';c.beginPath();c.arc(ax,cy-photoR*.20,photoR*.27,0,Math.PI*2);c.fill();
  c.beginPath();c.arc(ax,cy+photoR*.55,photoR*.48,Math.PI,0);c.fill();
 }
 c.restore();
 c.restore();
}

function render(){
 const fmtEl=$('format');
 const f=formats.find(x=>x[0]===(fmtEl?fmtEl.value:formats[0][0]))||formats[0];
 const [,,w,h]=f;
 canvas.width=w;canvas.height=h;
 const c=canvas.getContext('2d'),t=themes[selected],u=Math.min(w,h),accent=t[3];
 art(c,w,h,t);
 if(t[4]==='formal'){
  const white='#f7f9fc',soft='#d5deea',line='#8190a6';
  formalBackground(c,w,h,t);
  paintWallpaper(c,w,h,wallpaper,accent);
  const sender=($('sender')?$('sender').value:'').trim();
  const rec=($('recipient')?$('recipient').value:'').trim();
  const msg=($('message')?$('message').value:'').trim();
  const isSplit=w>h*1.15;
  const padX=w*.055;

  if(isSplit){
   // Tata letak split seperti referensi: penerima di kiri atas, 2027 miring di kiri, ucapan di kanan.
   c.fillStyle=soft;c.textAlign='left';c.textBaseline='middle';
   c.font=`400 ${Math.min(u*.043,h*.030)}px Arial`;
   c.fillText('Kepada:',padX,h*.14,w*.42);
   let recSize=Math.min(u*.064,h*.050);c.font=`700 ${recSize}px Arial`;
   while(rec&&c.measureText(rec.toUpperCase()).width>w*.44&&recSize>12){recSize--;c.font=`700 ${recSize}px Arial`}
   c.fillStyle=white;if(rec)c.fillText(rec.toUpperCase(),padX,h*.22,w*.45);

   const yearSize=Math.min(u*.112,h*.088);
   const yearX=w*.245,yearY=h*.46;
   drawGoldHeadline(c,'2027',yearX,yearY,w*.36,yearSize,accent,true,-0.22);
   c.save();
   const sGrad=c.createLinearGradient(w*.07,h*.61,w*.44,h*.45);
   sGrad.addColorStop(0,'rgba(255,243,176,0)');
   sGrad.addColorStop(.55,'rgba(255,243,176,.9)');
   sGrad.addColorStop(1,'rgba(255,243,176,0)');
   c.strokeStyle=sGrad;c.lineWidth=Math.max(2,u*.004);
   c.beginPath();c.moveTo(w*.07,h*.61);c.quadraticCurveTo(w*.26,h*.54,w*.44,h*.45);c.stroke();
   c.restore();

   let titleSize=Math.min(u*.070,h*.055);c.font=`600 ${titleSize}px Arial`;
   while(c.measureText('Selamat Tahun Baru').width>w*.48&&titleSize>12){titleSize--;c.font=`600 ${titleSize}px Arial`}
   drawGoldHeadline(c,'Selamat Tahun Baru',w*.70,h*.36,w*.50,titleSize,accent,true,0);

   const msgTop=h*.44,msgBottom=h*.71,maxW=w*.48;let msgSize=Math.min(u*.050,h*.040),lines=[];
   do{c.font=`italic 500 ${msgSize}px Arial`;lines=wrap(c,msg,maxW);if(lines.length*msgSize*1.45<=msgBottom-msgTop)break;msgSize-=1}while(msgSize>12);
   c.save();
   c.font=`italic 500 ${msgSize}px Arial`;c.fillStyle=white;c.textAlign='center';c.textBaseline='middle';
   c.shadowColor='rgba(0,0,0,.55)';c.shadowBlur=Math.max(3,msgSize*.18);c.shadowOffsetY=1;
   const lineH=msgSize*1.45,totalH=lines.length*lineH,bodyY=msgTop+Math.max(0,(msgBottom-msgTop-totalH)/2)+lineH/2;
   lines.forEach((ln,i)=>c.fillText(ln,w*.70,bodyY+i*lineH,maxW));
   c.restore();

   const avatar=Math.min(u*.195,h*.142,w*.245),ay=h*.855;
   const senderLabel=(sender||'NAMA PENGIRIM').toUpperCase();
   drawSenderBadge(c,{cx:w/2,cy:ay,avatarSize:avatar,labelText:senderLabel,theme:t,photoImg:photo,isThumb:false});
  } else {
   c.fillStyle=soft;c.textAlign='center';c.textBaseline='middle';
   c.font=`400 ${Math.min(u*.043,h*.030)}px Arial`;
   c.fillText('Kepada:',w/2,h*.105,w*.82);
   let recSize=Math.min(u*.064,h*.050);c.font=`700 ${recSize}px Arial`;
   while(rec&&c.measureText(rec.toUpperCase()).width>w*.86&&recSize>12){recSize--;c.font=`700 ${recSize}px Arial`}
   c.fillStyle=white;if(rec)c.fillText(rec.toUpperCase(),w/2,h*.158,w*.88);
   c.strokeStyle=line;c.lineWidth=Math.max(2,u*.0025);c.beginPath();c.moveTo(padX,h*.215);c.lineTo(w-padX,h*.215);c.stroke();
   let titleSize=Math.min(u*.070,h*.055);c.font=`600 ${titleSize}px Arial`;
   while(c.measureText('Selamat Tahun Baru').width>w*.88&&titleSize>12){titleSize--;c.font=`600 ${titleSize}px Arial`}
   drawGoldHeadline(c,'Selamat Tahun Baru',w/2,h*.305,w*.89,titleSize,accent,true,0);
   const yearSize=Math.min(u*.112,h*.088);
   drawGoldHeadline(c,'2027',w/2,h*.405,w*.82,yearSize,accent,true,-0.16);
   c.save();
   const streakGrad=c.createLinearGradient(w*.22,h*.452,w*.78,h*.452);
   streakGrad.addColorStop(0,'rgba(255,243,176,0)');
   streakGrad.addColorStop(.5,'rgba(255,243,176,.85)');
   streakGrad.addColorStop(1,'rgba(255,243,176,0)');
   c.strokeStyle=streakGrad;c.lineWidth=Math.max(1.5,u*.0032);
   c.beginPath();c.moveTo(w*.22,h*.452);c.quadraticCurveTo(w*.5,h*.442,w*.78,h*.452);c.stroke();
   c.restore();
   const msgTop=h*.485,msgBottom=h*.715,maxW=w*.80;let msgSize=Math.min(u*.050,h*.040),lines=[];
   do{c.font=`italic 500 ${msgSize}px Arial`;lines=wrap(c,msg,maxW);if(lines.length*msgSize*1.48<=msgBottom-msgTop)break;msgSize-=1}while(msgSize>12);
   c.save();
   c.font=`italic 500 ${msgSize}px Arial`;c.fillStyle=soft;c.textAlign='center';c.textBaseline='middle';
   c.shadowColor='rgba(0,0,0,.45)';c.shadowBlur=Math.max(2,msgSize*.14);c.shadowOffsetY=1;
   const lineH=msgSize*1.48,totalH=lines.length*lineH,bodyY=msgTop+Math.max(0,(msgBottom-msgTop-totalH)/2)+lineH/2;
   lines.forEach((ln,i)=>c.fillText(ln,w/2,bodyY+i*lineH,maxW));
   c.restore();
   c.strokeStyle=line;c.lineWidth=Math.max(2,u*.0025);c.beginPath();c.moveTo(padX,h*.785);c.lineTo(w-padX,h*.785);c.stroke();
   const avatar=Math.min(u*.195,h*.142,w*.245),ay=h*.876;
   const senderLabel=(sender||'NAMA PENGIRIM').toUpperCase();
   drawSenderBadge(c,{cx:w/2,cy:ay,avatarSize:avatar,labelText:senderLabel,theme:t,photoImg:photo,isThumb:false});
  }
 } else {
  text(c,'HAPPY NEW YEAR',w/2,h*.28,w*.83,u*.065,accent,'Georgia');text(c,'2027',w/2,h*.40,w*.8,u*.15,accent,'Georgia');let top=h*.49;
  if(photo){const s=Math.min(u*.17,h*.15);c.save();c.beginPath();c.arc(w/2,top+s/2,s/2,0,Math.PI*2);c.clip();const k=Math.max(s/photo.width,s/photo.height);c.drawImage(photo,w/2-photo.width*k/2,top+s/2-photo.height*k/2,photo.width*k,photo.height*k);c.restore();top+=s+h*.015}
  const rec=($('recipient')?$('recipient').value:'').trim();if(rec){text(c,'Untuk: '+rec,w/2,top+h*.025,w*.8,u*.035,accent);top+=h*.065}
  const msg=($('message')?$('message').value:'').trim(),bottom=h*.79;let size=u*.035,lines=[];do{c.font=`${size}px Arial`;lines=wrap(c,msg,w*.78);if(lines.length*size*1.3<=bottom-top)break;size-=1}while(size>10);c.font=`${size}px Arial`;c.fillStyle=accent;c.textAlign='center';c.textBaseline='middle';const y=top+Math.max(0,(bottom-top-lines.length*size*1.3)/2);lines.forEach((l,i)=>c.fillText(l,w/2,y+(i+.5)*size*1.3,w*.8));text(c,($('sender')?$('sender').value:'').trim(),w/2,h*.87,w*.8,u*.038,accent);text(c,'fixweb.id',w/2,h*.95,w*.5,u*.018,accent);
 }
 const sizeEl=$('size');if(sizeEl)sizeEl.textContent=`${f[1]} · ${w} × ${h} px`;
 const shareEl=$('share');if(shareEl)shareEl.textContent='Bagikan ke '+f[1];
}

const templatesEl=$('templates');
if(templatesEl){
 themes.forEach((t,i)=>{
  const b=document.createElement('button');b.type='button';b.className='template';b.setAttribute('aria-pressed',String(i===0));
  const c=document.createElement('canvas');c.width=360;c.height=360;const ctx=c.getContext('2d');art(ctx,360,360,t);
  if(t[4]==='formal'){formalBackground(ctx,360,360,t);ctx.fillStyle='#d5deea';ctx.textAlign='center';ctx.font='12px Arial';ctx.fillText('Kepada:',180,43);ctx.fillStyle='#f7f9fc';ctx.font='bold 17px Arial';ctx.fillText('NAMA PENERIMA',180,67);ctx.strokeStyle='#8190a6';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(18,91);ctx.lineTo(342,91);ctx.stroke();drawGoldHeadline(ctx,'Selamat Tahun Baru',180,130,320,22,t[3],true,0);drawGoldHeadline(ctx,'2027',180,170,300,34,t[3],true,-0.16);ctx.fillStyle='#d5deea';ctx.font='italic 13px Arial';ctx.fillText('Isi ucapan yang mudah dibaca',180,220);ctx.beginPath();ctx.moveTo(18,275);ctx.lineTo(342,275);ctx.stroke();drawSenderBadge(ctx,{cx:180,cy:316,avatarSize:52,labelText:'NAMA PENGIRIM',theme:t,photoImg:null,isThumb:true})}
  else{text(ctx,'HAPPY NEW YEAR',180,130,300,22,t[3],'Georgia');text(ctx,'2027',180,200,300,64,t[3],'Georgia')}
  b.append(c,document.createTextNode(t[0]));
  b.onclick=()=>{selected=i;document.querySelectorAll('.template').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));render()};
  templatesEl.append(b);
 });
}

const formatEl=$('format');
if(formatEl){
 formats.forEach(f=>{const o=document.createElement('option');o.value=f[0];o.textContent=`${f[1]} (${f[2]} × ${f[3]})`;formatEl.append(o)});
}
['sender','recipient','message','format'].forEach(id=>{const el=$(id);if(el)el.addEventListener('input',render)});
addWallpaperPicker();

function clear(){version++;photo=null;const p=$('photo');if(p)p.value='';render()}
const clearBtn=$('clear');if(clearBtn)clearBtn.onclick=clear;
const photoInput=$('photo');
if(photoInput)photoInput.onchange=()=>{const f=photoInput.files[0];if(!f)return;const v=++version;const url=URL.createObjectURL(f),img=new Image();img.onload=()=>{if(v===version){photo=img;render()}URL.revokeObjectURL(url)};img.onerror=()=>{URL.revokeObjectURL(url);setStatus('Foto tidak dapat dibaca.')};img.src=url};
const resetBtn=$('reset');
if(resetBtn)resetBtn.onclick=()=>{if($('sender'))$('sender').value='Keluarga Besar';if($('recipient'))$('recipient').value='';if($('message'))$('message').value='Semoga tahun 2027 membawa kesehatan, kebahagiaan, dan kesuksesan untuk kita semua.';if(formatEl)formatEl.selectedIndex=0;clear();const firstTpl=document.querySelector('.template');if(firstTpl)firstTpl.click();setStatus('Form direset.')};
const dlBtn=$('download');
if(dlBtn)dlBtn.onclick=()=>{const a=document.createElement('a');const curFmt=formats.find(f=>f[0]===(formatEl?formatEl.value:formats[0][0]))||formats[0];a.download=`fixweb-2027-${curFmt[0]}.png`;a.href=canvas.toDataURL('image/png');a.click();setStatus('Unduhan diproses.')};
const shareBtn=$('share');
if(shareBtn)shareBtn.onclick=async()=>{try{const blob=await new Promise(r=>canvas.toBlob(r,'image/png'));if(!blob)throw Error();const file=new File([blob],'kartu-2027.png',{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:'Kartu Tahun Baru 2027'})}else setStatus('Unduh PNG lalu bagikan melalui aplikasi tujuan.')}catch(e){if(e.name!=='AbortError')setStatus('Berbagi tidak tersedia. Unduh PNG lalu bagikan.')}};

render();
})();
