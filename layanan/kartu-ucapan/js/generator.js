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
['Cocoa Brown','#65432e','#24170f','#e5c3a1','formal'],
['Jakarta Fireworks','#072357','#020b24','#ffd166','festive'],
['Crimson Gala','#5c1128','#1e0512','#ffcf70','festive'],
['Emerald Celebration','#074d3d','#021d1a','#a7f3d0','festive'],
['Royal Festivity','#3b1963','#140726','#f0abfc','festive'],
['Obsidian Fireworks','#111827','#030712','#fbbf24','festive'],
['Midnight Velvet Gala','#2a0d1c','#090206','#f3c677','festive'],
['Deep Pine Festivity','#0b2923','#020c0a','#86efac','festive'],
['Aurora Gold','#132a4a','#060e1f','#ffd479','festive']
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

const SOCIAL_META={
 ig:{
  label:'Instagram',
  url:'https://www.instagram.com/',
  svg:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>'
 },
 tt:{
  label:'TikTok',
  url:'https://www.tiktok.com/upload',
  svg:'<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>'
 },
 fb:{
  label:'Facebook',
  url:'https://www.facebook.com/',
  svg:'<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M13.5 22v-8.2h2.7l.4-3.2h-3.1V8.5c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.4H8v3.2h2.8V22h2.7z"/></svg>'
 },
 wa:{
  label:'WhatsApp',
  url:'https://api.whatsapp.com/send',
  svg:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20.5 11.9a8.5 8.5 0 0 1-12.6 7.4L3 20.7l1.5-4.7a8.5 8.5 0 1 1 16-4.1Z"/><path d="M8.7 8.8c.2-.4.4-.4.7-.4h.6c.2 0 .4.1.5.4l.7 1.7c.1.2.1.5 0 .7l-.4.5c-.1.2-.2.4 0 .6.3.5.9 1.2 1.6 1.7.7.5 1.3.7 1.6.8.2.1.4 0 .5-.2l.4-.5c.2-.2.4-.2.7-.1l1.6.8c.2.1.4.3.4.5 0 .4-.2 1-.6 1.3-.4.3-1 .5-1.7.3-.9-.2-2.1-.8-3.4-1.9-1.1-1-1.9-2.1-2.3-3.1-.3-.8-.1-1.5.2-1.9Z"/></svg>'
 },
 share:{
  label:'Bagikan',
  url:'',
  svg:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>'
 }
};

// Ganti dengan URL/path gambar QRIS dukungan developer Anda bila tersedia
const QRIS_FALLBACK_SRC='data:image/svg+xml;utf8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="280" height="320" viewBox="0 0 280 320"><rect width="280" height="320" rx="18" fill="#ffffff"/><rect x="18" y="18" width="244" height="44" rx="10" fill="#0f172a"/><text x="140" y="46" text-anchor="middle" fill="#fde68a" font-family="Arial,sans-serif" font-size="18" font-weight="700">QRIS DUKUNGAN</text><rect x="52" y="84" width="176" height="176" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/><path fill="#0f172a" d="M68 100h48v48H68zm8 8v32h32v-32zm96-8h48v48h-48zm8 8v32h32v-32zM68 196h48v48H68zm8 8v32h32v-32zm56-104h16v16h-16zm24 0h16v32h-16zm-24 32h32v16h-32zm-8 32h24v16h-24zm40 0h48v16h-48zm-16 24h16v40h-16zm32 16h32v24h-32z"/><text x="140" y="286" text-anchor="middle" fill="#334155" font-family="Arial,sans-serif" font-size="13" font-weight="600">Pasang gambar QRIS asli di halaman</text><text x="140" y="304" text-anchor="middle" fill="#64748b" font-family="Arial,sans-serif" font-size="11">atau QRIS_FALLBACK_SRC</text></svg>');

let selected=0,photo=null,version=0,wallpaper="none";
const canvas=$('canvas');
if(!canvas)return;

function setStatus(msg){
 const el=$('status');
 if(el)el.textContent=msg;
}

function safeDraw(cv,fn,fallback='#0f172a'){
 if(!cv)return;
 const ctx=cv.getContext('2d');
 if(!ctx)return;
 try{
  fn(ctx,cv.width,cv.height);
 }catch(_err){
  try{
   ctx.save();
   ctx.fillStyle=fallback;
   ctx.fillRect(0,0,cv.width,cv.height);
   ctx.restore();
  }catch(_e){}
 }
}

function text(c,s,x,y,max,size,color,font='Arial'){
 c.fillStyle=color;
 c.textAlign='center';
 c.textBaseline='middle';
 do{
  c.font=`bold ${size}px ${font}`;
  if(c.measureText(s).width<=max)break;
  size--;
 }while(size>10);
 c.fillText(s,x,y,max);
}

function art(c,w,h,t){
 const [,a,b,accent,kind]=Array.isArray(t)?t:themes[0];
 const g=c.createLinearGradient(0,0,w,h);
 g.addColorStop(0,a||'#062b61');
 g.addColorStop(1,b||'#00132f');
 c.fillStyle=g;
 c.fillRect(0,0,w,h);

 const u=Math.min(w,h);
 c.save();
 c.strokeStyle=accent||'#8fb9e8';
 c.fillStyle=accent||'#8fb9e8';
 c.globalAlpha=.65;
 c.lineWidth=u*.003;

 if(kind==='fire'){
  for(const [x,y,r] of [[.16,.14,.12],[.84,.13,.10],[.91,.31,.05]]){
   for(let i=0;i<32;i++){
    const ang=i*Math.PI/16;
    c.beginPath();
    c.moveTo(w*x+Math.cos(ang)*u*r*.25,h*y+Math.sin(ang)*u*r*.25);
    c.lineTo(w*x+Math.cos(ang)*u*r,h*y+Math.sin(ang)*u*r);
    c.stroke();
   }
  }
 }

 if(kind==='frame'){
  c.strokeRect(u*.035,u*.035,w-u*.07,h-u*.07);
  c.strokeRect(u*.05,u*.05,w-u*.1,h-u*.1);
 }

 if(kind==='geo'){
  for(let i=0;i<5;i++){
   c.beginPath();
   c.moveTo(0,h*(.08+i*.035));
   c.lineTo(w*(.28+i*.035),0);
   c.lineTo(0,0);
   c.closePath();
   c.fill();

   c.beginPath();
   c.moveTo(w,h*(.92-i*.035));
   c.lineTo(w*(.72-i*.035),h);
   c.lineTo(w,h);
   c.closePath();
   c.fill();
  }
 }

 if(kind==='sun'){
  c.beginPath();
  c.arc(w*.5,h*.12,u*.09,0,Math.PI*2);
  c.fill();

  for(let j=0;j<3;j++){
   c.beginPath();
   c.moveTo(0,h*(.24+j*.035));
   c.lineTo(w*.35,h*(.13+j*.04));
   c.lineTo(w*.65,h*(.23+j*.03));
   c.lineTo(w,h*(.14+j*.05));
   c.stroke();
  }
 }

 if(kind==='confetti'){
  for(let i=0;i<70;i++){
   const x=((i*137)%997)/997*w;
   const y=((i*79)%983)/983*h;
   if(y<h*.23||y>h*.82)c.fillRect(x,y,u*.012,u*.025);
  }
 }
 c.restore();
}

const wallpapers=[
 ['none','Tanpa gambar',''],
 ['fireworks','Kembang api','fire'],
 ['stars','Bintang-bintang di langit','stars'],
 ['clouds','Awan malam & senja','clouds'],
 ['moon','Bulan purnama','moon'],
 ['space','Angkasa & nebula','space'],
 ['city-life','Kehidupan kota malam','city'],
 ['gold','Gold luxury','gold'],
 ['confetti','Confetti meriah','confetti'],
 ['bokeh','Bokeh cahaya','bokeh'],
 ['geometric','Geometris modern','geo'],
 ['sparkle','Kilau elegan','sparkle'],
 ['ribbon','Pita perayaan','ribbon'],
 ['ornament','Ornamen klasik','ornament'],
 ['floral','Floral lembut','floral'],
 ['rose','Mawar elegan','rose'],
 ['leaves','Daun tropis','leaves'],
 ['orchid','Anggrek','orchid'],
 ['blossom','Bunga sakura','blossom'],
 ['mountain','Pegunungan','mountain'],
 ['ocean','Laut tenang','ocean'],
 ['forest','Hutan hijau','forest'],
 ['sunrise','Cahaya fajar','sunrise'],
 ['marble','Marmer','marble'],
 ['minimal','Minimalis','minimal'],
 ['monas-night','Night city · Monas Jakarta','monas']
];

function paintSceneOverlay(c,w,h,id){
 if(!['fireworks','stars','clouds','moon','space','city-life','bokeh','confetti','sparkle','monas-night'].includes(id))return;

 const g=c.createLinearGradient(0,0,0,h);

 if(id==='city-life'||id==='monas-night'){
  g.addColorStop(0,'rgba(4,11,36,.08)');
  g.addColorStop(.75,'rgba(4,11,36,.16)');
  g.addColorStop(1,'rgba(5,17,38,.34)');
 }else{
  g.addColorStop(0,'rgba(6,13,41,.13)');
  g.addColorStop(1,'rgba(5,8,22,.20)');
 }

 c.save();
 c.fillStyle=g;
 c.fillRect(0,0,w,h);
 c.restore();
}

function paintWallpaper(c,w,h,id,accent,thumb=false){
 if(id==='none')return;

 const u=Math.min(w,h),alpha=thumb?.72:.34;
 c.save();
 c.globalAlpha=alpha;
 c.strokeStyle=accent||'#e7c77b';
 c.fillStyle=accent||'#e7c77b';
 c.lineWidth=Math.max(1,u*.0025);

 const dot=(x,y,r)=>{
  c.beginPath();
  c.arc(x,y,r,0,Math.PI*2);
  c.fill();
 };

 if(id==='fireworks'||id==='sparkle'||id==='bokeh'||id==='confetti'){
  const sets=id==='fireworks'
   ?[[.13,.17,.10],[.86,.20,.12],[.78,.77,.07]]
   :[[.12,.13,.07],[.88,.18,.09],[.84,.83,.07],[.14,.79,.06]];

  sets.forEach(([x,y,r])=>{
   if(id==='bokeh'){
    for(let i=0;i<12;i++)
     dot(w*x+Math.cos(i*Math.PI/6)*u*r,h*y+Math.sin(i*Math.PI/6)*u*r,u*.012);
   }else if(id==='confetti'){
    for(let i=0;i<18;i++){
     const xx=w*x+Math.cos(i*Math.PI/9)*u*r;
     const yy=h*y+Math.sin(i*Math.PI/9)*u*r;
     c.save();
     c.translate(xx,yy);
     c.rotate(i*.4);
     c.fillRect(-u*.008,-u*.018,u*.016,u*.036);
     c.restore();
    }
   }else{
    for(let i=0;i<20;i++){
     const ang=i*Math.PI/10;
     c.beginPath();
     c.moveTo(w*x+Math.cos(ang)*u*r*.2,h*y+Math.sin(ang)*u*r*.2);
     c.lineTo(w*x+Math.cos(ang)*u*r,h*y+Math.sin(ang)*u*r);
     c.stroke();
    }
    dot(w*x,h*y,u*.009);
   }
  });

 }else if(id==='stars'||id==='space'){
  if(id==='space'){
   const neb=c.createRadialGradient(w*.78,h*.22,u*.02,w*.78,h*.22,u*.42);
   neb.addColorStop(0,'rgba(192,132,252,.42)');
   neb.addColorStop(1,'rgba(0,0,0,0)');
   c.fillStyle=neb;
   c.fillRect(0,0,w,h);
  }

  c.fillStyle='#ffffff';
  for(let i=0;i<80;i++){
   const sx=((i*197)%991)/991*w;
   const sy=((i*113)%977)/977*h;
   c.globalAlpha=thumb?.9:(i%5===0?.9:.52);
   dot(sx,sy,Math.max(1,u*(i%9===0?.007:i%3===0?.004:.0022)));
  }

 }else if(id==='clouds'){
  c.fillStyle='#dbeafe';
  [[w*.18,h*.20,u*.08],[w*.26,h*.18,u*.10],[w*.34,h*.21,u*.07],[w*.78,h*.26,u*.09],[w*.86,h*.24,u*.07],[w*.22,h*.84,u*.10],[w*.80,h*.86,u*.11]]
  .forEach(([x,y,r])=>{
   c.globalAlpha=thumb?.55:.30;
   dot(x,y,r);
  });

 }else if(id==='moon'){
  const mx=w*.82,my=h*.20,mr=u*.085;
  const glow=c.createRadialGradient(mx,my,mr*.3,mx,my,mr*2.4);
  glow.addColorStop(0,'rgba(254,240,138,.5)');
  glow.addColorStop(1,'rgba(254,240,138,0)');
  c.fillStyle=glow;
  c.beginPath();
  c.arc(mx,my,mr*2.4,0,Math.PI*2);
  c.fill();
  c.globalAlpha=thumb?.95:.78;
  c.fillStyle='#fef3c7';
  dot(mx,my,mr);

 }else if(id==='city-life'){
  const baseY=thumb?h*.88:h*.82;
  [[0,.14,.16],[.13,.10,.12],[.22,.13,.21],[.34,.11,.15],[.46,.12,.19],[.59,.10,.13],[.69,.13,.22],[.81,.12,.16],[.91,.10,.12]]
  .forEach(([bx,bw,bhRatio])=>{
   const bh=h*bhRatio;
   c.globalAlpha=thumb?.85:.55;
   c.fillStyle='#0b132b';
   c.fillRect(w*bx,baseY-bh,w*bw,bh);
   c.globalAlpha=thumb?.95:.72;
   c.fillStyle='#fde68a';
   const cols=Math.max(2,Math.floor(w*bw/(u*.032)));
   const rows=Math.max(2,Math.floor(bh/(u*.04)));
   for(let r=1;r<rows;r++)
    for(let col=1;col<cols;col++)
     if((r+col*2)%3===0)
      dot(w*bx+(w*bw/cols)*col,baseY-bh+(bh/rows)*r,Math.max(1,u*.0026));
  });

 }else if(id==='gold'||id==='ornament'||id==='ribbon'){
  c.lineWidth=u*.012;
  c.beginPath();
  c.moveTo(-w*.05,h*.20);
  c.bezierCurveTo(w*.25,-h*.02,w*.38,h*.32,w*.62,h*.12);
  c.stroke();

  c.beginPath();
  c.moveTo(w*.35,h*1.05);
  c.bezierCurveTo(w*.65,h*.72,w*.82,h*.98,w*1.05,h*.72);
  c.stroke();

  if(id!=='ribbon'){
   for(let i=0;i<7;i++){
    const x=w*(.08+i*.14);
    c.beginPath();
    c.arc(x,h*(i%2?.09:.9),u*.025,0,Math.PI*2);
    c.stroke();
   }
  }

 }else if(id==='geo'||id==='geometric'||id==='marble'||id==='minimal'){
  c.lineWidth=u*.004;
  for(let i=0;i<5;i++){
   c.beginPath();
   c.moveTo(0,h*(.08+i*.035));
   c.lineTo(w*(.18+i*.04),0);
   c.stroke();

   c.beginPath();
   c.moveTo(w,h*(.92-i*.035));
   c.lineTo(w*(.82-i*.04),h);
   c.stroke();
  }

  if(id==='marble'){
   c.lineWidth=u*.009;
   c.beginPath();
   c.moveTo(0,h*.28);
   c.bezierCurveTo(w*.35,h*.05,w*.52,h*.48,w,h*.22);
   c.stroke();
  }

 }else if(['floral','rose','orchid','blossom','leaves','forest'].includes(id)){
  for(const [x,y] of [[.08,.16],[.91,.18],[.09,.83],[.91,.82]]){
   c.save();
   c.translate(w*x,h*y);
   for(let i=0;i<5;i++){
    c.rotate(Math.PI*2/5);
    c.beginPath();
    c.ellipse(0,-u*.035,u*.018,u*.045,0,0,Math.PI*2);
    c.fill();
   }
   dot(0,0,u*.012);
   c.restore();
  }

  if(id==='leaves'||id==='forest'){
   c.lineWidth=u*.008;
   c.beginPath();
   c.moveTo(0,h*.12);
   c.quadraticCurveTo(w*.18,h*.2,w*.28,h*.02);
   c.moveTo(w,h*.9);
   c.quadraticCurveTo(w*.82,h*.8,w*.72,h*.98);
   c.stroke();
  }

 }else if(['mountain','ocean','sunrise'].includes(id)){
  c.lineWidth=u*.008;
  c.beginPath();

  if(id==='mountain'){
   c.moveTo(0,h*.24);
   c.lineTo(w*.2,h*.08);
   c.lineTo(w*.37,h*.25);
   c.lineTo(w*.56,h*.07);
   c.lineTo(w*.78,h*.24);
   c.lineTo(w,h*.12);
  }else{
   for(let i=0;i<5;i++){
    c.moveTo(0,h*(.12+i*.035));
    c.quadraticCurveTo(w*.5,h*(.08+i*.035),w,h*(.13+i*.035));
   }
  }

  c.stroke();
  if(id==='sunrise')dot(w*.5,h*.13,u*.055);

 }else if(id==='monas-night'){
  const baseY=thumb?h*.88:h*.79;
  const mx=w*.50,mw=Math.max(3,u*.022),mh=thumb?h*.52:h*.34;

  for(let i=0;i<18;i++){
   const lx=((i*73)%97)/97*w;
   const ly=((i*41)%53)/53*(baseY-mh*.65);
   dot(lx,ly,Math.max(1,u*(i%3===0?.007:.004)));
  }

  const bld=[[0,.18,.12],[.12,.11,.09],[.21,.15,.08],[.71,.14,.09],[.80,.19,.10],[.90,.12,.10]];

  bld.forEach(([bx,bw,bhRatio])=>{
   const bh=h*bhRatio;
   c.fillRect(w*bx,baseY-bh,w*bw,bh);
   c.save();
   c.globalAlpha=thumb?.95:.68;
   const cols=Math.max(2,Math.floor(w*bw/(u*.035)));
   const rows=Math.max(2,Math.floor(bh/(u*.045)));

   for(let r=1;r<rows;r++)
    for(let col=1;col<cols;col++)
     if((r+col)%2===0)
      dot(w*bx+(w*bw/cols)*col,baseY-bh+(bh/rows)*r,Math.max(1,u*.0032));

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

  c.beginPath();
  c.moveTo(0,baseY);
  c.lineTo(w,baseY);
  c.stroke();
 }

 c.restore();
}

function addWallpaperPicker(){
 const fmt=$('format');
 if(!fmt||!fmt.parentElement||!fmt.parentElement.parentElement)return;

 const formatGrid=fmt.parentElement.parentElement;
 const wrap=document.createElement('div');
 wrap.className='wallpaper-control';

 wrap.innerHTML='<label>Background gambar (opsional)</label><details class="wallpaper-picker"><summary><canvas width="52" height="38" aria-hidden="true"></canvas><span class="wallpaper-current">Tanpa gambar</span><span class="wallpaper-chevron">▾</span></summary><div class="wallpaper-options" role="listbox" aria-label="Pilih background gambar"></div></details><p class="wallpaper-help">Pilih gambar dekorasi; warna dasar kartu tetap mengikuti tema di atas.</p>';

 const style=document.createElement('style');
 style.textContent='.wallpaper-control{margin-top:16px}.wallpaper-picker{position:relative}.wallpaper-picker summary{display:flex;align-items:center;gap:10px;list-style:none;cursor:pointer;border:1px solid #526176;border-radius:10px;padding:7px 10px;background:#f8fafc;color:#172033}.wallpaper-picker summary::-webkit-details-marker{display:none}.wallpaper-picker summary canvas,.wallpaper-options canvas{width:60px;height:44px;object-fit:cover;border-radius:6px;flex:none;border:1px solid #64748b}.wallpaper-current{flex:1}.wallpaper-chevron{opacity:.75}.wallpaper-options{position:absolute;z-index:20;top:calc(100% + 5px);left:0;right:0;max-height:270px;overflow:auto;padding:6px;background:#ffffff;color:#172033;border:1px solid #94a3b8;border-radius:10px;box-shadow:0 12px 30px #0008}.wallpaper-option{display:flex;align-items:center;gap:10px;width:100%;padding:6px;border:0;border-radius:7px;background:transparent;color:#172033;text-align:left;font:inherit;cursor:pointer}.wallpaper-option:hover,.wallpaper-option[aria-selected=true]{background:#e2e8f0;color:#172033}.wallpaper-help{font-size:.82rem;opacity:.75;margin:6px 0 0}';
 document.head.append(style);

 const details=wrap.querySelector('details');
 const summary=wrap.querySelector('summary');
 const thumb=summary.querySelector('canvas');
 const current=wrap.querySelector('.wallpaper-current');
 const list=wrap.querySelector('.wallpaper-options');

 function preview(cv,id){
  safeDraw(cv,(c,w,h)=>{
   const grad=c.createLinearGradient(0,0,w,h);
   grad.addColorStop(0,'#17365b');
   grad.addColorStop(1,'#081629');
   c.fillStyle=grad;
   c.fillRect(0,0,w,h);
   paintWallpaper(c,w,h,id,'#e7c77b',true);
  },'#17365b');
 }

 wallpapers.forEach(([id,name])=>{
  const b=document.createElement('button');
  b.type='button';
  b.className='wallpaper-option';
  b.setAttribute('role','option');
  b.setAttribute('aria-selected',String(id===wallpaper));

  const cv=document.createElement('canvas');
  cv.width=104;
  cv.height=76;
  preview(cv,id);

  const span=document.createElement('span');
  span.textContent=name;
  b.append(cv,span);

  b.addEventListener('click',()=>{
   wallpaper=id;
   current.textContent=name;
   preview(thumb,id);
   list.querySelectorAll('button').forEach(x=>x.setAttribute('aria-selected',String(x===b)));
   details.open=false;
   render();
  });

  list.append(b);
 });

 preview(thumb,wallpaper);
 formatGrid.insertAdjacentElement('afterend',wrap);
}

function wrap(c,s,max){
 let lines=[],line='';
 for(const word of s.split(/\s+/)){
  const n=line?line+' '+word:word;
  if(line&&c.measureText(n).width>max){
   lines.push(line);
   line=word;
  }else line=n;
 }
 if(line)lines.push(line);
 return lines;
}

function formalBackground(c,w,h,t){
 const [,base,deep,accent]=Array.isArray(t)?t:themes[0];
 const g=c.createLinearGradient(0,0,w,h);
 g.addColorStop(0,base);
 g.addColorStop(.48,deep);
 g.addColorStop(1,base);
 c.fillStyle=g;
 c.fillRect(0,0,w,h);

 c.save();
 c.lineCap='round';

 let rg=c.createLinearGradient(0,0,w*.42,h*.22);
 rg.addColorStop(0,deep);
 rg.addColorStop(.55,accent);
 rg.addColorStop(1,'#e7edf5');

 c.strokeStyle=rg;
 c.lineWidth=Math.min(w,h)*.022;
 c.beginPath();
 c.moveTo(-w*.08,h*.22);
 c.bezierCurveTo(w*.04,h*.02,w*.17,-h*.06,w*.43,-h*.08);
 c.stroke();

 c.strokeStyle=accent;
 c.globalAlpha=.48;
 c.lineWidth=Math.min(w,h)*.055;
 c.beginPath();
 c.moveTo(-w*.12,h*.29);
 c.bezierCurveTo(w*.02,h*.05,w*.20,-h*.05,w*.47,-h*.09);
 c.stroke();

 c.globalAlpha=1;
 c.lineWidth=Math.min(w,h)*.035;
 rg=c.createLinearGradient(0,h*.82,w,h);
 rg.addColorStop(0,deep);
 rg.addColorStop(.45,'#e7edf5');
 rg.addColorStop(.72,accent);
 rg.addColorStop(1,deep);

 c.strokeStyle=rg;
 c.beginPath();
 c.moveTo(-w*.08,h*.99);
 c.bezierCurveTo(w*.24,h*.84,w*.63,h*.91,w*1.08,h*.69);
 c.stroke();

 c.strokeStyle=accent;
 c.globalAlpha=.58;
 c.lineWidth=Math.min(w,h)*.075;
 c.beginPath();
 c.moveTo(-w*.08,h*1.04);
 c.bezierCurveTo(w*.25,h*.88,w*.69,h*.97,w*1.08,h*.73);
 c.stroke();

 c.restore();
}

function festiveBackground(c,w,h,t){
 const [,base,deep,accent]=Array.isArray(t)?t:themes[0];
 const g=c.createLinearGradient(0,0,0,h);
 g.addColorStop(0,deep);
 g.addColorStop(.54,base);
 g.addColorStop(1,deep);
 c.fillStyle=g;
 c.fillRect(0,0,w,h);

 const u=Math.min(w,h);
 const bursts=[
  [.14,.16,.15,'#ff6b9d'],
  [.54,.12,.17,'#38bdf8'],
  [.74,.14,.15,'#e879f9'],
  [.90,.18,.16,'#fbbf24'],
  [.82,.58,.09,'#fde68a']
 ];

 c.save();
 bursts.forEach(([x,y,r,col],idx)=>{
  const cx=w*x,cy=h*y,rad=u*r;
  const glow=c.createRadialGradient(cx,cy,rad*.05,cx,cy,rad);
  glow.addColorStop(0,col);
  glow.addColorStop(1,'rgba(0,0,0,0)');
  c.globalAlpha=.30;
  c.fillStyle=glow;
  c.beginPath();
  c.arc(cx,cy,rad,0,Math.PI*2);
  c.fill();

  c.globalAlpha=.68;
  c.strokeStyle=col;
  c.lineWidth=Math.max(1.2,u*.0024);
  for(let i=0;i<36;i++){
   const ang=(i*Math.PI*2)/36+(idx*.2);
   const inner=rad*(.12+(i%3)*.06);
   const outer=rad*(.62+((i*7)%5)*.08);
   c.beginPath();
   c.moveTo(cx+Math.cos(ang)*inner,cy+Math.sin(ang)*inner);
   c.lineTo(cx+Math.cos(ang)*outer,cy+Math.sin(ang)*outer);
   c.stroke();
  }
 });

 const baseY=h*.80;
 const bld=[[0,.15,.11],[.11,.10,.08],[.20,.14,.14],[.33,.11,.09],[.44,.13,.12],[.57,.10,.08],[.67,.13,.13],[.79,.11,.09]];
 c.globalAlpha=.56;
 c.fillStyle='#050914';
 bld.forEach(([bx,bw,bhRatio])=>{
  const bh=h*bhRatio;
  c.fillRect(w*bx,baseY-bh,w*bw,bh);
 });

 const mx=w*.90,mw=Math.max(3,u*.018),mh=h*.23;
 c.fillRect(mx-mw*3,baseY-mw*.5,mw*6,mw*.5);
 c.fillRect(mx-mw*.45,baseY-mh,mw*.9,mh-mw*.5);
 c.fillStyle='#fef3c7';
 c.beginPath();
 c.arc(mx,baseY-mh-mw*.5,mw*.65,0,Math.PI*2);
 c.fill();

 const ribbon=c.createLinearGradient(0,h*.78,w,h);
 ribbon.addColorStop(0,'rgba(251,191,36,.08)');
 ribbon.addColorStop(.35,'rgba(254,240,138,.62)');
 ribbon.addColorStop(.68,mixColor('#f59e0b',accent,.35));
 ribbon.addColorStop(1,'rgba(254,240,138,.55)');

 c.globalAlpha=.82;
 c.strokeStyle=ribbon;
 c.lineWidth=Math.max(4,u*.028);
 c.beginPath();
 c.moveTo(-w*.06,h*.84);
 c.bezierCurveTo(w*.24,h*.99,w*.54,h*.86,w*1.06,h*.95);
 c.stroke();

 c.globalAlpha=.45;
 c.lineWidth=Math.max(2,u*.012);
 c.beginPath();
 c.moveTo(-w*.05,h*.92);
 c.bezierCurveTo(w*.32,h*.80,w*.68,h*1.03,w*1.06,h*.85);
 c.stroke();
 c.restore();
}

function parseHex(h){
 if(typeof h!=='string')return [0,0,0];
 const clean=h.trim().replace(/^#/,'');
 if(clean.length===3)return clean.split('').map(ch=>parseInt(ch+ch,16));
 if(clean.length===6)return [0,2,4].map(i=>parseInt(clean.slice(i,i+2),16));
 return [0,0,0];
}

function mixColor(a,b,k){
 const x=parseHex(a),y=parseHex(b);
 return '#'+x.map((v,i)=>Math.round(v+(y[i]-v)*k).toString(16).padStart(2,'0')).join('');
}

function drawGoldHeadline(c,label,x,y,maxW,fontSize,accent,italic=false,align='center'){
 c.save();
 c.textAlign=align;
 c.textBaseline='middle';

 const stylePrefix=italic?'italic ':'';
 c.font=`${stylePrefix}700 ${fontSize}px Arial`;

 const grad=c.createLinearGradient(0,y-fontSize*.58,0,y+fontSize*.58);
 grad.addColorStop(0,'#fff3b0');
 grad.addColorStop(.32,'#f6c959');
 grad.addColorStop(.68,mixColor('#d99b26',accent,.28));
 grad.addColorStop(1,'#fff0a8');

 c.shadowColor='rgba(0,0,0,.55)';
 c.shadowBlur=Math.max(4,fontSize*.16);
 c.shadowOffsetY=Math.max(2,fontSize*.06);
 c.strokeStyle='rgba(28,16,6,.68)';
 c.lineWidth=Math.max(1.5,fontSize*.042);
 c.strokeText(label,x,y,maxW);
 c.fillStyle=grad;
 c.fillText(label,x,y,maxW);
 c.restore();
}

function roundRectPath(c,x,y,w,h,r){
 const rad=Math.max(0,Math.min(r,w/2,h/2));
 c.beginPath();
 c.moveTo(x+rad,y);
 c.lineTo(x+w-rad,y);
 c.quadraticCurveTo(x+w,y,x+w,y+rad);
 c.lineTo(x+w,y+h-rad);
 c.quadraticCurveTo(x+w,y+h,x+w-rad,y+h);
 c.lineTo(x+rad,y+h);
 c.quadraticCurveTo(x,y+h,x,y+h-rad);
 c.lineTo(x,y+rad);
 c.quadraticCurveTo(x,y,x+rad,y);
 c.closePath();
}

function drawSenderBadge(c,{cx,cy,avatarSize,labelText,theme,photoImg,isThumb=false}){
 const [,base,deep,accent]=Array.isArray(theme)?theme:themes[0];
 const outerR=avatarSize*.58;
 const ringW=Math.max(2,outerR*.12);
 const innerR=outerR-ringW;
 const overlap=outerR*.46;

 const labelPad=Math.max(12,avatarSize*.24);
 const pillH=avatarSize*.78;
 const maxPillW=isThumb?196:Math.max(avatarSize*2.15,avatarSize*3.85);

 let fontSize=isThumb?Math.max(11,avatarSize*.27):Math.max(14,avatarSize*.34);

 c.save();
 c.font=`700 ${fontSize}px Arial`;

 while(c.measureText(labelText).width+labelPad*2+overlap>maxPillW&&fontSize>(isThumb?9:12)){
  fontSize--;
  c.font=`700 ${fontSize}px Arial`;
 }

 const textW=Math.min(maxPillW-labelPad*2-overlap,c.measureText(labelText).width);
 const pillW=Math.max(avatarSize*1.25,textW+labelPad*2+overlap);
 const totalW=outerR*2+pillW-overlap;
 const badgeLeft=cx-totalW/2;
 const ax=badgeLeft+outerR;
 const px=badgeLeft+outerR*2-overlap;
 const pillY=cy-pillH/2;

 const pillFill=mixColor(base,'#ffffff',.16);
 const pillBorder=mixColor(base,accent,.55);

 c.save();
 c.shadowColor='rgba(0,0,0,.38)';
 c.shadowBlur=Math.max(4,avatarSize*.16);
 c.shadowOffsetY=Math.max(2,avatarSize*.05);
 roundRectPath(c,px,pillY,pillW,pillH,pillH/2);
 c.fillStyle=pillFill;
 c.fill();
 c.shadowColor='transparent';
 c.strokeStyle=pillBorder;
 c.lineWidth=Math.max(1.5,avatarSize*.025);
 c.stroke();

 c.fillStyle='#ffffff';
 c.textAlign='left';
 c.textBaseline='middle';
 c.font=`700 ${fontSize}px Arial`;
 c.fillText(labelText,px+overlap+labelPad*.45,cy+Math.max(0.5,fontSize*.04),pillW-overlap-labelPad*.9);
 c.restore();

 c.save();
 c.shadowColor='rgba(0,0,0,.48)';
 c.shadowBlur=Math.max(6,avatarSize*.18);
 c.shadowOffsetY=Math.max(2,avatarSize*.06);
 c.beginPath();
 c.arc(ax,cy,outerR+ringW*.5,0,Math.PI*2);
 c.fillStyle='#f8fafc';
 c.fill();
 c.restore();

 c.save();
 c.beginPath();
 c.arc(ax,cy,outerR,0,Math.PI*2);
 c.fillStyle=accent;
 c.fill();

 c.beginPath();
 c.arc(ax,cy,innerR,0,Math.PI*2);
 c.fillStyle=deep;
 c.fill();

 c.beginPath();
 c.arc(ax,cy,innerR*.95,0,Math.PI*2);
 c.clip();

 if(photoImg){
  const k=Math.max((innerR*2)/photoImg.width,(innerR*2)/photoImg.height);
  const dw=photoImg.width*k;
  const dh=photoImg.height*k;
  c.drawImage(photoImg,ax-dw/2,cy-dh/2,dw,dh);
 }else{
  c.fillStyle='#e8edf4';
  c.fillRect(ax-innerR,cy-innerR,innerR*2,innerR*2);
  c.fillStyle='#7d8999';
  c.beginPath();
  c.arc(ax,cy-innerR*.20,innerR*.27,0,Math.PI*2);
  c.fill();
  c.beginPath();
  c.arc(ax,cy+innerR*.55,innerR*.48,Math.PI,0);
  c.fill();
 }

 c.restore();
 c.restore();
}

function getNetForFormat(fmtId){
 if(fmtId.startsWith('ig-'))return 'ig';
 if(fmtId==='tiktok')return 'tt';
 if(fmtId.startsWith('fb-'))return 'fb';
 if(fmtId.startsWith('wa-'))return 'wa';
 return 'share';
}

function syncFormatShareIcon(fmtId){
 const btn=document.querySelector('.fw-format-share-btn');
 if(!btn)return;
 const net=getNetForFormat(fmtId);
 const meta=SOCIAL_META[net]||SOCIAL_META.share;
 btn.dataset.net=net;
 btn.setAttribute('aria-label','Bagikan ke '+meta.label);
 btn.setAttribute('title','Bagikan ke '+meta.label);
 btn.innerHTML=meta.svg;
}

function render(){
 const fmtEl=$('format');
 const f=formats.find(x=>x[0]===(fmtEl?fmtEl.value:'ig-feed'))
  ||formats.find(x=>x[0]==='ig-feed')
  ||formats[0];

 const [,,w,h]=f;
 canvas.width=w;
 canvas.height=h;

 const c=canvas.getContext('2d');
 if(!c)return;

 const t=themes[selected]||themes[0];
 const u=Math.min(w,h);
 const accent=t[3]||'#8fb9e8';

 safeDraw(canvas,(ctx,cw,ch)=>{
  art(ctx,cw,ch,t);

  if(t[4]==='formal'){
   const white='#f7f9fc';
   const soft='#d5deea';
   const line='#8190a6';

   formalBackground(ctx,cw,ch,t);
   paintSceneOverlay(ctx,cw,ch,wallpaper);
   paintWallpaper(ctx,cw,ch,wallpaper,accent);

   const sender=($('sender')?$('sender').value:'').trim();
   const rec=($('recipient')?$('recipient').value:'').trim();
   const msg=($('message')?$('message').value:'').trim();
   const padX=cw*.055;

   ctx.fillStyle=soft;
   ctx.textAlign='center';
   ctx.textBaseline='middle';
   ctx.font=`400 ${Math.min(u*.043,ch*.030)}px Arial`;
   ctx.fillText('Kepada:',cw/2,ch*.105,cw*.82);

   let recSize=Math.min(u*.064,ch*.050);
   ctx.font=`700 ${recSize}px Arial`;
   while(rec&&ctx.measureText(rec.toUpperCase()).width>cw*.86&&recSize>12){
    recSize--;
    ctx.font=`700 ${recSize}px Arial`;
   }

   ctx.fillStyle=white;
   if(rec)ctx.fillText(rec.toUpperCase(),cw/2,ch*.158,cw*.88);

   ctx.strokeStyle=line;
   ctx.lineWidth=Math.max(2,u*.0025);
   ctx.beginPath();
   ctx.moveTo(padX,ch*.215);
   ctx.lineTo(cw-padX,ch*.215);
   ctx.stroke();

   let titleSize=Math.min(u*.070,ch*.055);
   ctx.font=`600 ${titleSize}px Arial`;
   while(ctx.measureText('Selamat Tahun Baru').width>cw*.88&&titleSize>12){
    titleSize--;
    ctx.font=`600 ${titleSize}px Arial`;
   }

   drawGoldHeadline(ctx,'Selamat Tahun Baru',cw/2,ch*.298,cw*.89,titleSize,accent,true);

   const yearSize=Math.min(u*.112,ch*.088);
   drawGoldHeadline(ctx,'2027',cw/2,ch*.368,cw*.82,yearSize,accent,true);

   ctx.save();
   const streakGrad=ctx.createLinearGradient(cw*.22,ch*.412,cw*.78,ch*.412);
   streakGrad.addColorStop(0,'rgba(255,243,176,0)');
   streakGrad.addColorStop(.5,'rgba(255,243,176,.85)');
   streakGrad.addColorStop(1,'rgba(255,243,176,0)');
   ctx.strokeStyle=streakGrad;
   ctx.lineWidth=Math.max(1.5,u*.0032);
   ctx.beginPath();
   ctx.moveTo(cw*.22,ch*.412);
   ctx.quadraticCurveTo(cw/2,ch*.402,cw*.78,ch*.412);
   ctx.stroke();
   ctx.restore();

   const msgTop=ch*.445;
   const msgBottom=ch*.715;
   const maxW=cw*.80;
   let msgSize=Math.min(u*.050,ch*.040);
   let lines=[];

   do{
    ctx.font=`400 ${msgSize}px Arial`;
    lines=wrap(ctx,msg,maxW);
    if(lines.length*msgSize*1.48<=msgBottom-msgTop)break;
    msgSize-=1;
   }while(msgSize>12);

   ctx.font=`400 ${msgSize}px Arial`;
   ctx.fillStyle=soft;
   ctx.textAlign='center';
   ctx.textBaseline='middle';

   const lineH=msgSize*1.48;
   const totalH=lines.length*lineH;
   const bodyY=msgTop+Math.max(0,(msgBottom-msgTop-totalH)/2)+lineH/2;
   lines.forEach((ln,i)=>ctx.fillText(ln,cw/2,bodyY+i*lineH,maxW));

   ctx.strokeStyle=line;
   ctx.lineWidth=Math.max(2,u*.0025);
   ctx.beginPath();
   ctx.moveTo(padX,ch*.750);
   ctx.lineTo(cw-padX,ch*.750);
   ctx.stroke();

   const avatar=Math.min(u*.195,ch*.142,cw*.245);
   const ay=ch*.858;
   const senderLabel=(sender||'NAMA PENGIRIM').toUpperCase();

   drawSenderBadge(ctx,{
    cx:cw/2,
    cy:ay,
    avatarSize:avatar,
    labelText:senderLabel,
    theme:t,
    photoImg:photo,
    isThumb:false
   });

  }else if(t[4]==='festive'){
   festiveBackground(ctx,cw,ch,t);
   paintWallpaper(ctx,cw,ch,wallpaper,accent);
   paintSceneOverlay(ctx,cw,ch,wallpaper);

   const sender=($('sender')?$('sender').value:'').trim();
   const rec=($('recipient')?$('recipient').value:'').trim();
   const msg=($('message')?$('message').value:'').trim();
   const portrait=ch>cw;

   ctx.fillStyle='#f8fafc';
   ctx.textBaseline='top';

   if(portrait){
    const blockX=cw*.09;
    const blockW=cw*.82;

    ctx.textAlign='center';
    ctx.font=`600 ${Math.min(u*.044,ch*.028)}px Arial`;
    ctx.fillText('Kepada:',cw/2,ch*.075,blockW);
    if(rec){
     ctx.font=`700 ${Math.min(u*.058,ch*.038)}px Arial`;
     ctx.fillText(rec.toUpperCase(),cw/2,ch*.112,blockW);
    }

    drawGoldHeadline(ctx,'2027',cw/2,ch*.215,blockW,Math.min(u*.165,ch*.108),accent,true,'center');

    const titleSize=Math.min(u*.080,ch*.053);
    drawGoldHeadline(ctx,'Selamat Tahun Baru',blockX,ch*.305,blockW,titleSize,accent,true,'left');

    const msgSize=Math.min(u*.047,ch*.033);
    ctx.font=`italic 500 ${msgSize}px Arial`;
    const lines=wrap(ctx,msg,blockW);
    ctx.fillStyle='#f1f5f9';
    ctx.textAlign='left';
    ctx.textBaseline='top';
    lines.slice(0,4).forEach((ln,i)=>ctx.fillText(ln,blockX,ch*.362+i*msgSize*1.38,blockW));
   }else{
    const blockX=cw*.43;
    const blockW=cw*.52;

    ctx.textAlign='left';
    ctx.font=`600 ${Math.min(u*.042,ch*.034)}px Arial`;
    ctx.fillText('Kepada:',cw*.06,ch*.072,cw*.44);
    if(rec){
     ctx.font=`700 ${Math.min(u*.055,ch*.045)}px Arial`;
     ctx.fillText(rec,cw*.06,ch*.116,cw*.48);
    }

    drawGoldHeadline(ctx,'2027',cw*.20,ch*.30,cw*.33,Math.min(u*.125,ch*.115),accent,true,'center');

    const titleSize=Math.min(u*.072,ch*.062);
    drawGoldHeadline(ctx,'Selamat Tahun Baru',blockX,ch*.255,blockW,titleSize,accent,true,'left');

    const msgSize=Math.min(u*.044,ch*.037);
    ctx.font=`italic 500 ${msgSize}px Arial`;
    const lines=wrap(ctx,msg,blockW);
    ctx.fillStyle='#f1f5f9';
    ctx.textAlign='left';
    ctx.textBaseline='top';
    lines.slice(0,3).forEach((ln,i)=>ctx.fillText(ln,blockX,ch*.325+i*msgSize*1.36,blockW));
   }

   const avatar=Math.min(u*.175,ch*.145,cw*.22);
   drawSenderBadge(ctx,{
    cx:cw*.5,
    cy:ch*.865,
    avatarSize:avatar,
    labelText:(sender||'NAMA PENGIRIM').toUpperCase(),
    theme:t,
    photoImg:photo,
    isThumb:false
   });

  }else{
   paintSceneOverlay(ctx,cw,ch,wallpaper);
   paintWallpaper(ctx,cw,ch,wallpaper,accent);

   text(ctx,'HAPPY NEW YEAR',cw/2,ch*.28,cw*.83,u*.065,accent,'Georgia');
   text(ctx,'2027',cw/2,ch*.37,cw*.8,u*.15,accent,'Georgia');

   let top=ch*.47;

   if(photo){
    const s=Math.min(u*.17,ch*.15);
    ctx.save();
    ctx.beginPath();
    ctx.arc(cw/2,top+s/2,s/2,0,Math.PI*2);
    ctx.clip();
    const k=Math.max(s/photo.width,s/photo.height);
    ctx.drawImage(photo,cw/2-photo.width*k/2,top+s/2-photo.height*k/2,photo.width*k,photo.height*k);
    ctx.restore();
    top+=s+ch*.015;
   }

   const rec=($('recipient')?$('recipient').value:'').trim();
   if(rec){
    text(ctx,'Untuk: '+rec,cw/2,top+ch*.025,cw*.8,u*.035,accent);
    top+=ch*.065;
   }

   const msg=($('message')?$('message').value:'').trim();
   const bottom=ch*.79;
   let size=u*.035;
   let lines=[];

   do{
    ctx.font=`${size}px Arial`;
    lines=wrap(ctx,msg,cw*.78);
    if(lines.length*size*1.3<=bottom-top)break;
    size-=1;
   }while(size>10);

   ctx.font=`${size}px Arial`;
   ctx.fillStyle=accent;
   ctx.textAlign='center';
   ctx.textBaseline='middle';

   const y=top+Math.max(0,(bottom-top-lines.length*size*1.3)/2);
   lines.forEach((l,i)=>ctx.fillText(l,cw/2,y+(i+.5)*size*1.3,cw*.8));

   text(ctx,($('sender')?$('sender').value:'').trim(),cw/2,ch*.87,cw*.8,u*.038,accent);
   text(ctx,'fixweb.id',cw/2,ch*.95,cw*.5,u*.018,accent);
  }
 },t[1]||'#062b61');

 const sizeEl=$('size');
 if(sizeEl)sizeEl.textContent=`${f[1]} · ${w} × ${h} px`;

 const shareEl=$('share');
 if(shareEl)shareEl.textContent='Bagikan ke '+f[1];
 syncFormatShareIcon(f[0]);
}

const templatesEl=$('templates');

if(templatesEl){
 themes.forEach((t,i)=>{
  const b=document.createElement('button');
  b.type='button';
  b.className='template';
  b.setAttribute('aria-pressed',String(i===selected));

  const c=document.createElement('canvas');
  c.width=360;
  c.height=360;

  safeDraw(c,(ctx,w,h)=>{
   const theme=Array.isArray(t)?t:themes[0];
   const accent=theme[3]||'#e5c3a1';
   art(ctx,w,h,theme);

   if(theme[4]==='formal'){
    formalBackground(ctx,w,h,theme);

    ctx.fillStyle='#d5deea';
    ctx.textAlign='center';
    ctx.font='12px Arial';
    ctx.fillText('Kepada:',w*.5,h*.119);

    ctx.fillStyle='#f7f9fc';
    ctx.font='bold 17px Arial';
    ctx.fillText('NAMA PENERIMA',w*.5,h*.186);

    ctx.strokeStyle='#8190a6';
    ctx.lineWidth=1.5;
    ctx.beginPath();
    ctx.moveTo(18,91);
    ctx.lineTo(w-18,91);
    ctx.stroke();

    drawGoldHeadline(ctx,'Selamat Tahun Baru',w*.5,126,w-40,22,accent,true,'center');
    drawGoldHeadline(ctx,'2027',w*.5,160,w-60,34,accent,true,'center');

    ctx.fillStyle='#d5deea';
    ctx.font='13px Arial';
    ctx.fillText('Isi ucapan yang mudah dibaca',w*.5,218);

    ctx.beginPath();
    ctx.moveTo(18,275);
    ctx.lineTo(w-18,275);
    ctx.stroke();

    drawSenderBadge(ctx,{
     cx:w*.5,
     cy:314,
     avatarSize:52,
     labelText:'NAMA PENGIRIM',
     theme,
     photoImg:null,
     isThumb:true
    });
   }else if(theme[4]==='festive'){
    festiveBackground(ctx,w,h,theme);
    drawGoldHeadline(ctx,'2027',w*.22,h*.34,w*.34,34,accent,true,'center');
    drawGoldHeadline(ctx,'Selamat Tahun Baru',w*.43,h*.38,w*.52,21,accent,true,'left');
    ctx.fillStyle='#f1f5f9';
    ctx.textAlign='left';
    ctx.textBaseline='top';
    ctx.font='italic 13px Arial';
    ctx.fillText('Semoga tahun baru membawa...',w*.43,h*.45,w*.52);
    drawSenderBadge(ctx,{
     cx:w*.5,
     cy:h*.84,
     avatarSize:48,
     labelText:'NAMA PENGIRIM',
     theme,
     photoImg:null,
     isThumb:true
    });
   }else{
    text(ctx,'HAPPY NEW YEAR',w*.5,130,300,22,accent,'Georgia');
    text(ctx,'2027',w*.5,192,300,64,accent,'Georgia');
   }
  },Array.isArray(t)&&t[1]?t[1]:'#062b61');

  b.append(c,document.createTextNode((t&&t[0])||`Tema ${i+1}`));

  b.onclick=()=>{
   selected=i;
   document.querySelectorAll('.template').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
   render();
  };

  templatesEl.append(b);
 });
}

function bindSenderDefault(el,defaultVal){
 if(!el)return;

 el.dataset.defaultVal=defaultVal;

 const syncColor=()=>{
  const isDefault=!el.value.trim()||el.value===el.dataset.defaultVal;
  el.style.color=isDefault?'#94a3b8':'';
 };

 if(!el.value.trim())el.value=defaultVal;
 syncColor();

 el.addEventListener('focus',()=>{
  if(el.value===el.dataset.defaultVal){
   el.value='';
   syncColor();
   render();
  }
 });

 el.addEventListener('input',()=>{
  syncColor();
  render();
 });

 el.addEventListener('blur',()=>{
  if(!el.value.trim())el.value=defaultVal;
  syncColor();
  render();
 });
}

const formatEl=$('format');

if(formatEl){
 formats.forEach(f=>{
  const o=document.createElement('option');
  o.value=f[0];
  o.textContent=`${f[1]} (${f[2]} × ${f[3]})`;
  formatEl.append(o);
 });
 formatEl.value='ig-feed';
}

const senderEl=$('sender');
bindSenderDefault(senderEl,(senderEl&&senderEl.value.trim())||'Keluarga Besar');

['recipient','message','format'].forEach(id=>{
 const el=$(id);
 if(el)el.addEventListener('input',render);
});

addWallpaperPicker();

function clear(){
 version++;
 photo=null;
 const p=$('photo');
 if(p)p.value='';
 render();
}

const clearBtn=$('clear');
if(clearBtn)clearBtn.onclick=clear;

const photoInput=$('photo');

if(photoInput)photoInput.onchange=()=>{
 const f=photoInput.files[0];
 if(!f)return;

 const v=++version;
 const url=URL.createObjectURL(f);
 const img=new Image();

 img.onload=()=>{
  if(v===version){
   photo=img;
   render();
  }
  URL.revokeObjectURL(url);
 };

 img.onerror=()=>{
  URL.revokeObjectURL(url);
  setStatus('Foto tidak dapat dibaca.');
 };

 img.src=url;
};

const resetBtn=$('reset');

if(resetBtn)resetBtn.onclick=()=>{
 if($('sender')){
  $('sender').value='Keluarga Besar';
  $('sender').style.color='#94a3b8';
 }

 if($('recipient'))$('recipient').value='';

 if($('message')){
  $('message').value='Semoga tahun 2027 membawa kesehatan, kebahagiaan, dan kesuksesan untuk kita semua.';
 }

 if(formatEl)formatEl.value='ig-feed';

 clear();

 const firstTpl=document.querySelector('.template');
 if(firstTpl)firstTpl.click();

 setStatus('Form direset.');
};

const dlBtn=$('download');

if(dlBtn)dlBtn.onclick=()=>{
 const a=document.createElement('a');
 const curFmt=formats.find(f=>f[0]===(formatEl?formatEl.value:'ig-feed'))||formats[0];

 a.download=`fixweb-2027-${curFmt[0]}.png`;
 a.href=canvas.toDataURL('image/png');
 a.click();

 setStatus('Unduhan diproses.');
};

async function shareCurrentFormat(){
 const curFmt=formats.find(f=>f[0]===(formatEl?formatEl.value:'ig-feed'))||formats[0];
 const net=getNetForFormat(curFmt[0]);
 const meta=SOCIAL_META[net]||SOCIAL_META.share;
 const fileName=`fixweb-2027-${curFmt[0]}.png`;

 try{
  const blob=await new Promise(r=>canvas.toBlob(r,'image/png'));
  if(!blob)throw Error();
  const file=new File([blob],fileName,{type:'image/png'});
  if(navigator.canShare&&navigator.canShare({files:[file]})){
   await navigator.share({
    files:[file],
    title:`Kartu Tahun Baru 2027 · ${curFmt[1]}`
   });
   return;
  }
 }catch(e){
  if(e&&e.name==='AbortError')return;
 }

 const a=document.createElement('a');
 a.download=fileName;
 a.href=canvas.toDataURL('image/png');
 a.click();
 if(meta.url)window.open(meta.url,'_blank','noopener,noreferrer');
 setStatus(`PNG diunduh. Bagikan ke ${meta.label}.`);
}

function addFormatShareIcon(){
 if(!dlBtn||document.querySelector('.fw-format-share-btn'))return;

 const style=document.createElement('style');
 style.textContent=`
  .fw-format-share-btn{display:inline-flex;align-items:center;justify-content:center;width:38px;height:38px;margin-left:8px;padding:0;border:1px solid rgba(148,163,184,.38);border-radius:10px;background:rgba(15,23,42,.88);color:#fde68a;cursor:pointer;vertical-align:middle;transition:.16s ease}
  .fw-format-share-btn:hover{border-color:#f59e0b;background:rgba(30,41,59,.96);transform:translateY(-1px)}
 `;
 document.head.append(style);

 const btn=document.createElement('button');
 btn.type='button';
 btn.className='fw-format-share-btn';
 btn.addEventListener('click',shareCurrentFormat);
 dlBtn.insertAdjacentElement('afterend',btn);
}

const shareBtn=$('share');
if(shareBtn)shareBtn.onclick=shareCurrentFormat;

function findQrisSrc(){
 const direct=document.querySelector('#qris-img,[data-qris]');
 if(direct){
  if(direct.tagName==='IMG'&&direct.currentSrc)return direct.currentSrc;
  const ds=direct.getAttribute('data-qris');
  if(ds)return ds;
 }
 const host=document.querySelector('#donate,#support,[data-support]');
 if(host){
  const img=host.querySelector('img[src*="qris" i],img[alt*="qris" i],img');
  if(img&&(img.currentSrc||img.src))return img.currentSrc||img.src;
 }
 return QRIS_FALLBACK_SRC;
}

function openQrisModal(){
 let modal=document.querySelector('.fw-qris-modal');
 if(!modal){
  const style=document.createElement('style');
  style.textContent=`
   .fw-qris-modal{position:fixed;inset:0;z-index:80;display:none;align-items:center;justify-content:center;padding:16px;background:rgba(2,6,23,.72);backdrop-filter:blur(6px)}
   .fw-qris-modal[data-open="true"]{display:flex}
   .fw-qris-card{position:relative;width:min(340px,100%);padding:18px;border-radius:16px;background:#0f172a;border:1px solid rgba(148,163,184,.32);color:#f8fafc;text-align:center;box-shadow:0 20px 45px rgba(0,0,0,.45)}
   .fw-qris-title{margin:0 0 12px;font:700 16px/1.3 Arial,sans-serif;color:#fde68a}
   .fw-qris-img{display:block;width:100%;max-width:260px;height:auto;margin:0 auto;border-radius:12px;background:#fff}
   .fw-qris-close{position:absolute;top:10px;right:10px;width:30px;height:30px;border:0;border-radius:999px;background:rgba(255,255,255,.12);color:#f8fafc;font:700 16px/1 Arial,sans-serif;cursor:pointer}
   .fw-qris-close:hover{background:rgba(255,255,255,.22)}
  `;
  document.head.append(style);

  modal=document.createElement('div');
  modal.className='fw-qris-modal';
  modal.setAttribute('role','dialog');
  modal.setAttribute('aria-modal','true');
  modal.setAttribute('aria-label','QRIS Dukungan Pengembang');
  modal.innerHTML='<div class="fw-qris-card"><button type="button" class="fw-qris-close" aria-label="Tutup QRIS">×</button><h3 class="fw-qris-title">Dukungan Pengembang (QRIS)</h3><img class="fw-qris-img" alt="QRIS Dukungan Pengembang"></div>';
  modal.addEventListener('click',e=>{
   if(e.target===modal||e.target.closest('.fw-qris-close'))modal.dataset.open='false';
  });
  document.addEventListener('keydown',e=>{
   if(e.key==='Escape')modal.dataset.open='false';
  });
  document.body.append(modal);
 }

 const img=modal.querySelector('.fw-qris-img');
 if(img)img.src=findQrisSrc();
 modal.dataset.open='true';
}

function addTimelineNav(){
 if(document.querySelector('.fw-timeline-nav'))return;

 const tplTarget=document.querySelector('#step-template,#templates,[data-step="template"]')
  ||($('templates')?$('templates').closest('section,article,.card,.panel,.box')||$('templates'):null);

 const persInput=$('sender')||$('recipient')||$('message')||$('format');
 const persTarget=document.querySelector('#step-personalize,[data-step="personalize"]')
  ||(persInput?persInput.closest('section,article,.card,.panel,.box')||persInput.parentElement:null);

 const prevTarget=document.querySelector('#step-preview,[data-step="preview"]')
  ||(canvas?canvas.closest('section,article,.card,.panel,.box')||canvas:null);

 const icons={
  template:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
  personalize:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
  preview:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',
  support:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 12h.01M18 12h.01"/></svg>'
 };

 const steps=[
  {key:'template',label:'1. Pilih template',el:tplTarget,icon:icons.template},
  {key:'personalize',label:'2. Personalisasi',el:persTarget,icon:icons.personalize},
  {key:'preview',label:'3. Pratinjau',el:prevTarget,icon:icons.preview}
 ].filter(s=>s.el);

 if(!steps.length)return;

 const style=document.createElement('style');
 style.textContent=`
  .fw-timeline-nav{position:fixed;right:12px;top:50%;transform:translateY(-50%);z-index:50;display:inline-flex;flex-direction:column;gap:4px;align-items:center;padding:4px;background:rgba(15,23,42,.82);backdrop-filter:blur(10px);border:1px solid rgba(148,163,184,.28);border-radius:999px;box-shadow:0 8px 22px rgba(0,0,0,.28);white-space:nowrap}
  .fw-timeline-btn{display:inline-flex;align-items:center;justify-content:center;width:32px;height:32px;padding:0;border:0;border-radius:999px;background:transparent;color:#e2e8f0;cursor:pointer;transition:.16s ease;flex:none;text-decoration:none}
  .fw-timeline-btn:hover{background:rgba(255,255,255,.12);color:#fde68a}
  .fw-timeline-btn[aria-current="step"]{background:linear-gradient(135deg,#f59e0b,#d97706);color:#0f172a}
  .fw-timeline-divider{width:18px;height:1px;margin:2px 0;background:rgba(148,163,184,.3)}
  .fw-timeline-support{color:#fde68a}
 `;
 document.head.append(style);

 const nav=document.createElement('nav');
 nav.className='fw-timeline-nav';
 nav.setAttribute('aria-label','Alur pembuatan kartu');

 const buttons=steps.map((s,idx)=>{
  s.el.style.scrollMarginTop='24px';

  const btn=document.createElement('button');
  btn.type='button';
  btn.className='fw-timeline-btn';
  btn.setAttribute('aria-label',s.label);
  btn.setAttribute('title',s.label);
  btn.innerHTML=s.icon;
  if(idx===0)btn.setAttribute('aria-current','step');

  btn.addEventListener('click',()=>{
   s.el.scrollIntoView({behavior:'smooth',block:'start'});
   buttons.forEach(b=>b.setAttribute('aria-current','false'));
   btn.setAttribute('aria-current','step');
  });

  nav.append(btn);
  return btn;
 });

 const div=document.createElement('span');
 div.className='fw-timeline-divider';
 div.setAttribute('aria-hidden','true');
 nav.append(div);

 const supportBtn=document.createElement('button');
 supportBtn.type='button';
 supportBtn.className='fw-timeline-btn fw-timeline-support';
 supportBtn.setAttribute('aria-label','QRIS Dukungan Pengembang');
 supportBtn.setAttribute('title','QRIS Dukungan Pengembang');
 supportBtn.innerHTML=icons.support;
 supportBtn.addEventListener('click',openQrisModal);
 nav.append(supportBtn);

 document.body.append(nav);

 const updateActive=()=>{
  const offset=140;
  let activeIdx=0;
  steps.forEach((s,idx)=>{
   const top=s.el.getBoundingClientRect().top;
   if(top<=offset)activeIdx=idx;
  });
  buttons.forEach((b,idx)=>b.setAttribute('aria-current',idx===activeIdx?'step':'false'));
 };

 if('IntersectionObserver' in window){
  const io=new IntersectionObserver(updateActive,{rootMargin:'-15% 0px -65% 0px',threshold:0});
  steps.forEach(s=>io.observe(s.el));
 }
 window.addEventListener('scroll',updateActive,{passive:true});
}

addFormatShareIcon();
addTimelineNav();
render();

})();
