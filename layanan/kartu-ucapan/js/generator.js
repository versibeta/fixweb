(()=>{'use strict';
const $=id=>document.getElementById(id);

// [Nama, warnaA, warnaB, aksen, tipeLayout]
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
 ['Cocoa Brown','#65432e','#24170f','#e5c3a1','formal'],
 // Tema meriah baru
 ['Firework Gala','#172a7a','#04091d','#ffd166','festive-firework'],
 ['Starry Sky','#0b1638','#030714','#7dd3fc','festive-stars'],
 ['Aurora Fest','#0d3b4c','#061326','#34d399','festive-aurora'],
 ['Golden Gala','#3a2410','#120a05','#fbbf24','festive-gold'],
 ['Festive Crimson','#6b1128','#1e040c','#fda4af','festive-firework'],
 ['Neon Midnight','#2c115e','#070617','#f472b6','festive-stars']
];

const formats=[
 ['ig-feed','Instagram Feed',1080,1080],
 ['ig-portrait','Instagram Portrait',1080,1350],
 ['ig-story','Instagram Story',1080,1920],
 ['tiktok','TikTok',1080,1920],
 ['fb-feed','Facebook Feed',1200,630],
 ['fb-square','Facebook Square',1080,1080],
 ['fb-story','Facebook Story',1080,1920],
 ['wa-status','WhatsApp Status',1080,1920],
 ['wa-chat','WhatsApp Chat',1080,1080],
 ['landscape','Landscape',1200,900]
];

const FONT_SERIF="'Playfair Display','Cormorant Garamond',Georgia,'Times New Roman',serif";
const FONT_SANS="'Plus Jakarta Sans','Inter',system-ui,-apple-system,sans-serif";

let selected=0,photo=null,version=0,wallpaper="none";
const canvas=$('canvas');
if(!canvas)return;

function setStatus(msg){const el=$('status');if(el)el.textContent=msg;}

function bindClearOnFocus(el,defaultHint=''){
 if(!el)return;
 el.dataset.defaultHint=defaultHint;
 el.dataset.cleared='false';
 el.addEventListener('focus',()=>{
  const val=el.value.trim();
  if(el.dataset.cleared==='false'&&(val===''||val===el.dataset.defaultHint)){
   el.value='';
   el.dataset.cleared='true';
   render();
  }
 });
}

function wrap(c,s,max){
 const lines=[];
 let line='';
 for(const word of s.split(/\s+/)){
  if(!word)continue;
  const next=line?line+' '+word:word;
  if(line&&c.measureText(next).width>max){lines.push(line);line=word;}
  else line=next;
 }
 if(line)lines.push(line);
 return lines;
}

function parseHex(h){
 if(typeof h!=='string')return [0,0,0];
 const clean=h.replace('#','').trim();
 if(clean.length===3)return clean.split('').map(ch=>parseInt(ch+ch,16));
 if(clean.length===6)return [1,3,5].map(i=>parseInt(clean.slice(i,i+2),16));
 return [0,0,0];
}
function mixColor(a,b,k){
 const x=parseHex(a),y=parseHex(b);
 return '#'+x.map((v,i)=>Math.round(v+(y[i]-v)*k).toString(16).padStart(2,'0')).join('');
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

function drawGoldText(c,label,x,y,maxW,size,accent,{italic=false,align='center',tilt=0,font=FONT_SERIF}={}){
 c.save();
 c.translate(x,y);
 if(tilt)c.rotate(tilt);
 c.textAlign=align;
 c.textBaseline='middle';
 let fs=size;
 c.font=`${italic?'italic ':''}700 ${fs}px ${font}`;
 while(c.measureText(label).width>maxW&&fs>12){
  fs--;
  c.font=`${italic?'italic ':''}700 ${fs}px ${font}`;
 }
 const grad=c.createLinearGradient(0,-fs*.6,0,fs*.65);
 grad.addColorStop(0,'#fff7c2');
 grad.addColorStop(.35,'#f7ca57');
 grad.addColorStop(.72,mixColor('#d6921d',accent,.25));
 grad.addColorStop(1,'#ffe99e');
 c.shadowColor='rgba(0,0,0,.6)';
 c.shadowBlur=Math.max(4,fs*.18);
 c.shadowOffsetY=Math.max(2,fs*.07);
 c.strokeStyle='rgba(24,12,4,.75)';
 c.lineWidth=Math.max(1.5,fs*.045);
 c.strokeText(label,0,0,maxW);
 c.fillStyle=grad;
 c.fillText(label,0,0,maxW);
 c.restore();
}

function drawFireworksLayer(c,w,h,intensity=1){
 const bursts=[
  [w*.10,h*.22,Math.min(w,h)*.15,'#ff5ca8'],
  [w*.56,h*.14,Math.min(w,h)*.18,'#38bdf8'],
  [w*.76,h*.17,Math.min(w,h)*.16,'#e879f9'],
  [w*.93,h*.18,Math.min(w,h)*.19,'#fbbf24'],
  [w*.83,h*.56,Math.min(w,h)*.08,'#fde68a']
 ];
 c.save();
 for(const [cx,cy,r,col] of bursts){
  const glow=c.createRadialGradient(cx,cy,0,cx,cy,r*1.25);
  glow.addColorStop(0,col+'55');
  glow.addColorStop(1,'rgba(0,0,0,0)');
  c.fillStyle=glow;
  c.beginPath();c.arc(cx,cy,r*1.25,0,Math.PI*2);c.fill();

  c.strokeStyle=col;
  c.globalAlpha=.72*intensity;
  c.lineWidth=Math.max(1.2,r*.016);
  for(let i=0;i<36;i++){
   const a=i*Math.PI/18;
   const len=r*(.55+((i*17)%10)*.05);
   c.beginPath();
   c.moveTo(cx+Math.cos(a)*r*.16,cy+Math.sin(a)*r*.16);
   c.lineTo(cx+Math.cos(a)*len,cy+Math.sin(a)*len);
   c.stroke();
  }
 }
 c.restore();
}

function drawStarsLayer(c,w,h,count=65){
 c.save();
 for(let i=0;i<count;i++){
  const x=((i*197)%991)/991*w;
  const y=((i*113)%977)/977*(h*.78);
  const r=Math.max(1,Math.min(w,h)*(i%7===0?.0055:.0025));
  c.globalAlpha=i%7===0?.95:.55;
  c.fillStyle=i%5===0?'#fef08a':'#ffffff';
  c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill();
 }
 c.restore();
}

function drawGoldRibbonBottom(c,w,h){
 c.save();
 const yBase=h*.92;
 const g=c.createLinearGradient(0,h*.78,w,h);
 g.addColorStop(0,'rgba(255,214,102,0)');
 g.addColorStop(.25,'rgba(251,191,36,.55)');
 g.addColorStop(.5,'rgba(255,243,176,.9)');
 g.addColorStop(.78,'rgba(245,158,11,.55)');
 g.addColorStop(1,'rgba(255,214,102,0)');
 c.strokeStyle=g;
 c.lineWidth=Math.max(4,Math.min(w,h)*.024);
 c.beginPath();
 c.moveTo(-w*.05,h*1.02);
 c.bezierCurveTo(w*.22,h*.82,w*.42,h*1.04,w*.68,h*.87);
 c.bezierCurveTo(w*.86,h*.76,w*.95,h*.92,w*1.06,h*.81);
 c.stroke();
 c.globalAlpha=.4;
 c.lineWidth=Math.max(10,Math.min(w,h)*.055);
 c.stroke();
 c.restore();
}

const wallpapers=[
 ['none','Tanpa gambar',''],
 ['fireworks','Kembang api','fire'],['gold','Gold luxury','gold'],['confetti','Confetti meriah','confetti'],['bokeh','Bokeh cahaya','bokeh'],
 ['geometric','Geometris modern','geo'],['stars','Langit berbintang','stars'],['sparkle','Kilau elegan','sparkle'],['ribbon','Pita perayaan','ribbon'],['ornament','Ornamen klasik','ornament'],
 ['floral','Floral lembut','floral'],['rose','Mawar elegan','rose'],['leaves','Daun tropis','leaves'],['orchid','Anggrek','orchid'],['blossom','Bunga sakura','blossom'],
 ['mountain','Pegunungan','mountain'],['ocean','Laut tenang','ocean'],['forest','Hutan hijau','forest'],['sunrise','Cahaya fajar','sunrise'],['marble','Marmer','marble'],['minimal','Minimalis','minimal'],
 ['monas-night','Night city · Monas Jakarta','monas']
];

function paintWallpaper(c,w,h,id,accent,thumb=false){
 if(id==='none')return;
 const u=Math.min(w,h),alpha=thumb?.72:.28;
 c.save();c.globalAlpha=alpha;c.strokeStyle=accent;c.fillStyle=accent;c.lineWidth=Math.max(1,u*.0025);
 const dot=(x,y,r)=>{c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()};
 if(id==='fireworks'||id==='sparkle'||id==='stars'||id==='bokeh'||id==='confetti'){
  drawFireworksLayer(c,w,h,thumb?1:.55);
  if(id==='stars'||id==='sparkle')drawStarsLayer(c,w,h,thumb?25:70);
 }else if(id==='monas-night'){
  const baseY=thumb?h*.88:h*.79;
  const mx=w*(thumb?.5:.88),mw=Math.max(3,u*.022),mh=thumb?h*.52:h*.34;
  drawStarsLayer(c,w,baseY,thumb?18:45);
  const bld=thumb
   ?[[0,.18,.12],[.12,.11,.09],[.21,.15,.08],[.71,.14,.09],[.80,.19,.10],[.90,.12,.10]]
   :[[0,.14,.16],[.13,.10,.12],[.22,.13,.19],[.34,.11,.14],[.45,.14,.21],[.58,.11,.15],[.68,.12,.18],[.79,.10,.13]];
  bld.forEach(([bx,bw,bhRatio])=>{
   const bh=h*bhRatio;
   c.fillStyle='#08142b';
   c.fillRect(w*bx,baseY-bh,w*bw,bh);
   c.save();c.globalAlpha=thumb?.95:.65;c.fillStyle='#fde68a';
   const cols=Math.max(2,Math.floor(w*bw/(u*.032)));
   const rows=Math.max(2,Math.floor(bh/(u*.04)));
   for(let r=1;r<rows;r++)for(let col=1;col<cols;col++){
    if((r+col)%2===0)dot(w*bx+(w*bw/cols)*col,baseY-bh+(bh/rows)*r,Math.max(1,u*.0028));
   }
   c.restore();
  });
  c.fillStyle='#f8fafc';
  c.fillRect(mx-mw*3.2,baseY-mw*.55,mw*6.4,mw*.55);
  c.fillRect(mx-mw*2.0,baseY-mw*1.2,mw*4.0,mw*.7);
  c.fillRect(mx-mw*.45,baseY-mh,mw*.9,mh-mw*1.05);
  c.beginPath();
  c.moveTo(mx,baseY-mh-mw*1.5);
  c.quadraticCurveTo(mx+mw*.75,baseY-mh-mw*.4,mx,baseY-mh+.15*mw);
  c.quadraticCurveTo(mx-mw*.75,baseY-mh-mw*.4,mx,baseY-mh-mw*1.5);
  c.fill();
  // Pantulan air
  c.save();c.globalAlpha=.22;
  const refGrad=c.createLinearGradient(0,baseY,0,h);
  refGrad.addColorStop(0,'#38bdf8');refGrad.addColorStop(1,'#04091d');
  c.fillStyle=refGrad;c.fillRect(0,baseY,w,h-baseY);
  c.restore();
 }
 c.restore();
}

function addWallpaperPicker(){
 const fmt=$('format');
 if(!fmt||!fmt.parentElement||!fmt.parentElement.parentElement)return;
 const formatGrid=fmt.parentElement.parentElement;
 const wrap=document.createElement('div');wrap.className='wallpaper-control';
 wrap.innerHTML='<label>Background gambar (opsional)</label><details class="wallpaper-picker"><summary><canvas width="52" height="38" aria-hidden="true"></canvas><span class="wallpaper-current">Tanpa gambar</span><span class="wallpaper-chevron">▾</span></summary><div class="wallpaper-options" role="listbox" aria-label="Pilih background gambar"></div></details><p class="wallpaper-help">Pilih gambar dekorasi; warna dasar kartu tetap mengikuti tema di atas.</p>';
 const style=document.createElement('style');
 style.textContent='.wallpaper-control{margin-top:16px}.wallpaper-picker{position:relative}.wallpaper-picker summary{display:flex;align-items:center;gap:10px;list-style:none;cursor:pointer;border:1px solid #526176;border-radius:10px;padding:7px 10px;background:#f8fafc;color:#172033}.wallpaper-picker summary::-webkit-details-marker{display:none}.wallpaper-picker summary canvas,.wallpaper-options canvas{width:60px;height:44px;object-fit:cover;border-radius:6px;flex:none;border:1px solid #64748b}.wallpaper-current{flex:1}.wallpaper-chevron{opacity:.75}.wallpaper-options{position:absolute;z-index:20;top:calc(100% + 5px);left:0;right:0;max-height:270px;overflow:auto;padding:6px;background:#ffffff;color:#172033;border:1px solid #94a3b8;border-radius:10px;box-shadow:0 12px 30px #0008}.wallpaper-option{display:flex;align-items:center;gap:10px;width:100%;padding:6px;border:0;border-radius:7px;background:transparent;color:#172033;text-align:left;font:inherit;cursor:pointer}.wallpaper-option:hover,.wallpaper-option[aria-selected=true]{background:#e2e8f0;color:#172033}.wallpaper-help{font-size:.82rem;opacity:.75;margin:6px 0 0}';
 document.head.append(style);
 const details=wrap.querySelector('details'),summary=wrap.querySelector('summary'),thumb=summary.querySelector('canvas'),current=wrap.querySelector('.wallpaper-current'),list=wrap.querySelector('.wallpaper-options');
 function preview(cv,id){const c=cv.getContext('2d');const g=c.createLinearGradient(0,0,cv.width,cv.height);g.addColorStop(0,'#17365b');g.addColorStop(1,'#081629');c.fillStyle=g;c.fillRect(0,0,cv.width,cv.height);paintWallpaper(c,cv.width,cv.height,id,'#e7c77b',true)}
 wallpapers.forEach(([id,name])=>{
  const b=document.createElement('button');b.type='button';b.className='wallpaper-option';b.setAttribute('role','option');b.setAttribute('aria-selected',String(id===wallpaper));
  const cv=document.createElement('canvas');cv.width=104;cv.height=76;preview(cv,id);
  const span=document.createElement('span');span.textContent=name;
  b.append(cv,span);
  b.addEventListener('click',()=>{wallpaper=id;current.textContent=name;preview(thumb,id);list.querySelectorAll('button').forEach(x=>x.setAttribute('aria-selected',String(x===b)));details.open=false;render()});
  list.append(b);
 });
 preview(thumb,'none');
 formatGrid.insertAdjacentElement('afterend',wrap);
}

function drawSenderBadge(c,{cx,cy,avatarSize,labelText,theme,photoImg,isThumb=false}){
 const [,base,deep,accent]=theme;
 const outerR=avatarSize*.56,ringW=Math.max(2,outerR*.12),innerR=outerR-ringW;
 const labelPad=Math.max(12,avatarSize*.24),pillH=avatarSize*.78,overlap=outerR*.22;
 const maxPillW=isThumb?196:Math.max(avatarSize*2.3,avatarSize*4.2);
 let fontSize=isThumb?Math.max(11,avatarSize*.27):Math.max(16,avatarSize*.34);
 c.save();
 c.font=`700 ${fontSize}px ${FONT_SANS}`;
 while(c.measureText(labelText).width+labelPad*2+overlap>maxPillW&&fontSize>(isThumb?9:13)){
  fontSize--;
  c.font=`700 ${fontSize}px ${FONT_SANS}`;
 }
 const textW=Math.min(maxPillW-labelPad*2-overlap,c.measureText(labelText).width);
 const pillW=Math.max(avatarSize*1.3,textW+labelPad*2+overlap);
 const totalW=outerR+pillW;
 const ax=cx-totalW/2+outerR;
 const px=ax+outerR-overlap;
 const pillY=cy-pillH/2;

 roundRectPath(c,px,pillY,pillW,pillH,pillH/2);
 c.fillStyle=mixColor(base,'#06132b',.35);
 c.fill();
 c.strokeStyle='#f7ca57';
 c.lineWidth=Math.max(1.5,avatarSize*.03);
 c.stroke();

 c.fillStyle='#ffffff';
 c.textAlign='center';c.textBaseline='middle';
 c.font=`700 ${fontSize}px ${FONT_SANS}`;
 c.fillText(labelText,px+overlap+(pillW-overlap)/2,cy+1,pillW-overlap-labelPad);

 c.beginPath();c.arc(ax,cy,outerR+ringW*.5,0,Math.PI*2);
 c.fillStyle='#f7ca57';c.fill();
 c.beginPath();c.arc(ax,cy,innerR,0,Math.PI*2);
 c.fillStyle=deep;c.fill();
 c.save();
 c.beginPath();c.arc(ax,cy,innerR*.95,0,Math.PI*2);c.clip();
 if(photoImg){
  const k=Math.max((innerR*2)/photoImg.width,(innerR*2)/photoImg.height);
  const dw=photoImg.width*k,dh=photoImg.height*k;
  c.drawImage(photoImg,ax-dw/2,cy-dh/2,dw,dh);
 }else{
  c.fillStyle='#e8edf4';c.fillRect(ax-innerR,cy-innerR,innerR*2,innerR*2);
  c.fillStyle='#64748b';c.beginPath();c.arc(ax,cy-innerR*.2,innerR*.28,0,Math.PI*2);c.fill();
  c.beginPath();c.arc(ax,cy+innerR*.55,innerR*.48,Math.PI,0);c.fill();
 }
 c.restore();
 c.restore();
}

function drawLandscapeHeroLayout(c,w,h,t,{sender,rec,msg}){
 const [,a,b,accent,kind]=t;
 const g=c.createLinearGradient(0,0,0,h);
 g.addColorStop(0,a);g.addColorStop(.68,b);g.addColorStop(1,'#04091d');
 c.fillStyle=g;c.fillRect(0,0,w,h);

 if(kind==='festive-stars'||kind==='festive-aurora')drawStarsLayer(c,w,h,90);
 if(kind==='festive-firework'||kind==='festive-gold')drawFireworksLayer(c,w,h,1);
 paintWallpaper(c,w,h,wallpaper,accent);

 // Kota malam & Monas di bagian bawah
 const horizon=h*.76;
 const cityGrad=c.createLinearGradient(0,h*.48,0,horizon);
 cityGrad.addColorStop(0,'rgba(7,16,38,0)');
 cityGrad.addColorStop(1,'rgba(5,12,28,.92)');
 c.fillStyle=cityGrad;c.fillRect(0,h*.48,w,horizon-h*.48);

 // Kepada di kiri atas
 c.save();
 c.textAlign='left';c.textBaseline='top';
 c.fillStyle='#f8fafc';
 c.font=`500 ${Math.round(h*.048)}px ${FONT_SANS}`;
 c.fillText('Kepada:',w*.06,h*.06);
 drawGoldText(c,rec||'Bapak/Ibu Penerima',w*.06,h*.145,w*.48,Math.round(h*.062),accent,{
  italic:false,align:'left',font:FONT_SANS
 });
 c.restore();

 // 2027 miring emas di kiri-tengah
 drawGoldText(c,'2027',w*.25,h*.36,w*.38,Math.round(h*.165),accent,{
  italic:true,align:'center',tilt:-.18,font:FONT_SERIF
 });

 // Headline & ucapan di kanan-tengah
 drawGoldText(c,'Selamat Tahun Baru',w*.66,h*.34,w*.56,Math.round(h*.082),accent,{
  italic:true,align:'center',font:FONT_SERIF
 });
 const msgLines=wrap(c,msg||'Semoga tahun yang baru membawa kebahagiaan, kesehatan, dan keberhasilan.',w*.52);
 c.save();
 c.fillStyle='#f8fafc';
 c.textAlign='center';c.textBaseline='middle';
 const mSize=Math.round(h*.046);
 c.font=`italic 500 ${mSize}px ${FONT_SANS}`;
 msgLines.slice(0,3).forEach((ln,i)=>c.fillText(ln,w*.66,h*(.46+i*.062),w*.54));
 c.restore();

 drawGoldRibbonBottom(c,w,h);
 drawSenderBadge(c,{
  cx:w*.5,
  cy:h*.84,
  avatarSize:Math.min(w,h)*.22,
  labelText:(sender||'Nama Pengirim'),
  theme:t,
  photoImg:photo,
  isThumb:false
 });
}

function render(){
 const fmtEl=$('format');
 const f=formats.find(x=>x[0]===(fmtEl?fmtEl.value:formats[0][0]))||formats[0];
 const [,,w,h]=f;
 canvas.width=w;canvas.height=h;
 const c=canvas.getContext('2d'),t=themes[selected],u=Math.min(w,h),accent=t[3];
 const sender=($('sender')?$('sender').value:'').trim();
 const rec=($('recipient')?$('recipient').value:'').trim();
 const msg=($('message')?$('message').value:'').trim();

 if(w>h*1.15){
  drawLandscapeHeroLayout(c,w,h,t,{sender,rec,msg});
 }else{
  const g=c.createLinearGradient(0,0,w,h);
  g.addColorStop(0,t[1]);g.addColorStop(.55,t[2]);g.addColorStop(1,t[1]);
  c.fillStyle=g;c.fillRect(0,0,w,h);
  if(t[4].startsWith('festive-')){
   if(t[4]==='festive-stars'||t[4]==='festive-aurora')drawStarsLayer(c,w,h,70);
   if(t[4]==='festive-firework'||t[4]==='festive-gold')drawFireworksLayer(c,w,h,.85);
  }
  paintWallpaper(c,w,h,wallpaper,accent);

  c.fillStyle='#d5deea';c.textAlign='center';c.textBaseline='middle';
  c.font=`400 ${Math.min(u*.042,h*.03)}px ${FONT_SANS}`;
  c.fillText('Kepada:',w/2,h*.105,w*.82);
  if(rec){
   drawGoldText(c,rec.toUpperCase(),w/2,h*.158,w*.88,Math.min(u*.062,h*.048),accent,{font:FONT_SANS});
  }
  drawGoldText(c,'Selamat Tahun Baru',w/2,h*.305,w*.89,Math.min(u*.07,h*.055),accent,{italic:true,font:FONT_SERIF});
  drawGoldText(c,'2027',w/2,h*.405,w*.82,Math.min(u*.115,h*.09),accent,{italic:true,tilt:-.08,font:FONT_SERIF});

  const msgTop=h*.485,msgBottom=h*.715,maxW=w*.80;
  let msgSize=Math.min(u*.048,h*.038),lines=[];
  do{c.font=`italic 400 ${msgSize}px ${FONT_SANS}`;lines=wrap(c,msg,maxW);if(lines.length*msgSize*1.45<=msgBottom-msgTop)break;msgSize--;}while(msgSize>12);
  c.fillStyle='#e2e8f0';c.textAlign='center';c.textBaseline='middle';
  const lineH=msgSize*1.45,bodyY=msgTop+Math.max(0,(msgBottom-msgTop-lines.length*lineH)/2)+lineH/2;
  lines.forEach((ln,i)=>c.fillText(ln,w/2,bodyY+i*lineH,maxW));

  drawGoldRibbonBottom(c,w,h);
  drawSenderBadge(c,{
   cx:w/2,cy:h*.876,
   avatarSize:Math.min(u*.195,h*.142,w*.245),
   labelText:(sender||'Nama Pengirim'),
   theme:t,photoImg:photo,isThumb:false
  });
 }

 const sizeEl=$('size');if(sizeEl)sizeEl.textContent=`${f[1]} · ${w} × ${h} px`;
 const shareEl=$('share');if(shareEl)shareEl.textContent='Bagikan ke '+f[1];
}

const templatesEl=$('templates');
if(templatesEl){
 themes.forEach((t,i)=>{
  const b=document.createElement('button');b.type='button';b.className='template';b.setAttribute('aria-pressed',String(i===0));
  const cv=document.createElement('canvas');cv.width=360;cv.height=220;const ctx=cv.getContext('2d');
  drawLandscapeHeroLayout(ctx,360,220,t,{sender:'Pengirim',rec:'Penerima',msg:'Semoga tahun baru penuh berkah.'});
  b.append(cv,document.createTextNode(t[0]));
  b.onclick=()=>{selected=i;document.querySelectorAll('.template').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));render()};
  templatesEl.append(b);
 });
}

const formatEl=$('format');
if(formatEl){
 formats.forEach(f=>{const o=document.createElement('option');o.value=f[0];o.textContent=`${f[1]} (${f[2]} × ${f[3]})`;formatEl.append(o)});
}

bindClearOnFocus($('sender'),($('sender')?.value||'').trim()||'Keluarga Besar');
bindClearOnFocus($('recipient'),($('recipient')?.value||'').trim());

['sender','recipient','message','format'].forEach(id=>{const el=$(id);if(el)el.addEventListener('input',render)});
addWallpaperPicker();

function clear(){version++;photo=null;const p=$('photo');if(p)p.value='';render()}
const clearBtn=$('clear');if(clearBtn)clearBtn.onclick=clear;
const photoInput=$('photo');
if(photoInput)photoInput.onchange=()=>{const f=photoInput.files[0];if(!f)return;const v=++version;const url=URL.createObjectURL(f),img=new Image();img.onload=()=>{if(v===version){photo=img;render()}URL.revokeObjectURL(url)};img.onerror=()=>{URL.revokeObjectURL(url);setStatus('Foto tidak dapat dibaca.')};img.src=url};
const resetBtn=$('reset');
if(resetBtn)resetBtn.onclick=()=>{if($('sender')){$('sender').value='Keluarga Besar';$('sender').dataset.cleared='false';}if($('recipient')){$('recipient').value='';$('recipient').dataset.cleared='false';}if($('message'))$('message').value='Semoga tahun 2027 membawa kesehatan, kebahagiaan, dan kesuksesan untuk kita semua.';if(formatEl)formatEl.selectedIndex=0;clear();const firstTpl=document.querySelector('.template');if(firstTpl)firstTpl.click();setStatus('Form direset.')};
const dlBtn=$('download');
if(dlBtn)dlBtn.onclick=()=>{const a=document.createElement('a');const curFmt=formats.find(f=>f[0]===(formatEl?formatEl.value:formats[0][0]))||formats[0];a.download=`fixweb-2027-${curFmt[0]}.png`;a.href=canvas.toDataURL('image/png');a.click();setStatus('Unduhan diproses.')};
const shareBtn=$('share');
if(shareBtn)shareBtn.onclick=async()=>{try{const blob=await new Promise(r=>canvas.toBlob(r,'image/png'));if(!blob)throw Error();const file=new File([blob],'kartu-2027.png',{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:'Kartu Tahun Baru 2027'})}else setStatus('Unduh PNG lalu bagikan melalui aplikasi tujuan.')}catch(e){if(e.name!=='AbortError')setStatus('Berbagi tidak tersedia. Unduh PNG lalu bagikan.')}};

render();
})();
