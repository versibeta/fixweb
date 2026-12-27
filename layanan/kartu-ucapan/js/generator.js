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
 ['mountain','Pegunungan','mountain'],['ocean','Laut tenang','ocean'],['forest','Hutan hijau','forest'],['sunrise','Cahaya fajar','sunrise'],['marble','Marmer','marble'],['minimal','Minimalis','minimal']
];
function paintWallpaper(c,w,h,id,accent,thumb=false){
 if(id==='none')return;const u=Math.min(w,h),alpha=thumb?.72:.24;
 c.save();c.globalAlpha=alpha;c.strokeStyle=accent;c.fillStyle=accent;c.lineWidth=Math.max(1,u*.0025);
 const dot=(x,y,r)=>{c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()};
 if(id==='fireworks'||id==='sparkle'||id==='stars'||id==='bokeh'||id==='confetti'){
  const sets=id==='fireworks'?[[.13,.17,.10],[.86,.20,.12],[.78,.77,.07]]:[[.12,.13,.07],[.88,.18,.09],[.84,.83,.07],[.14,.79,.06]];
  sets.forEach(([x,y,r],n)=>{if(id==='bokeh'){for(let i=0;i<12;i++)dot(w*x+Math.cos(i*Math.PI/6)*u*r,h*y+Math.sin(i*Math.PI/6)*u*r,u*.012)}else if(id==='confetti'){for(let i=0;i<18;i++){const xx=w*x+Math.cos(i*Math.PI/9)*u*r,yy=h*y+Math.sin(i*Math.PI/9)*u*r;c.save();c.translate(xx,yy);c.rotate(i*.4);c.fillRect(-u*.008,-u*.018,u*.016,u*.036);c.restore()}}else{for(let i=0;i<20;i++){const a=i*Math.PI/10;c.beginPath();c.moveTo(w*x+Math.cos(a)*u*r*.2,h*y+Math.sin(a)*u*r*.2);c.lineTo(w*x+Math.cos(a)*u*r,h*y+Math.sin(a)*u*r);c.stroke()}dot(w*x,h*y,u*.009)}});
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
 }
 c.restore();
}
function addWallpaperPicker(){
 const formatGrid=$('format').parentElement.parentElement;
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
 // Aksen lengkung halus dengan warna yang mengikuti pilihan tema.
 c.save();c.lineCap='round';
 let rg=c.createLinearGradient(0,0,w*.42,h*.22);rg.addColorStop(0,deep);rg.addColorStop(.55,accent);rg.addColorStop(1,'#e7edf5');
 c.strokeStyle=rg;c.lineWidth=Math.min(w,h)*.022;c.beginPath();c.moveTo(-w*.08,h*.22);c.bezierCurveTo(w*.04,h*.02,w*.17,-h*.06,w*.43,-h*.08);c.stroke();
 c.strokeStyle=accent;c.globalAlpha=.42;c.lineWidth=Math.min(w,h)*.055;c.beginPath();c.moveTo(-w*.12,h*.29);c.bezierCurveTo(w*.02,h*.05,w*.20,-h*.05,w*.47,-h*.09);c.stroke();
 const y=h*1.03;c.globalAlpha=1;c.lineWidth=Math.min(w,h)*.035;rg=c.createLinearGradient(0,h*.82,w,h);rg.addColorStop(0,deep);rg.addColorStop(.45,'#e7edf5');rg.addColorStop(.72,accent);rg.addColorStop(1,deep);
 c.strokeStyle=rg;c.beginPath();c.moveTo(-w*.08,h*.99);c.bezierCurveTo(w*.24,h*.84,w*.63,h*.91,w*1.08,h*.69);c.stroke();
 c.strokeStyle=accent;c.globalAlpha=.52;c.lineWidth=Math.min(w,h)*.075;c.beginPath();c.moveTo(-w*.08,h*1.04);c.bezierCurveTo(w*.25,h*.88,w*.69,h*.97,w*1.08,h*.73);c.stroke();
 c.restore();
}
function mixColor(a,b,k){const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));const x=rgb(a),y=rgb(b);return '#'+x.map((v,i)=>Math.round(v+(y[i]-v)*k).toString(16).padStart(2,'0')).join('')}
function render(){const f=formats.find(x=>x[0]===$('format').value)||formats[0];const [,,w,h]=f;canvas.width=w;canvas.height=h;const c=canvas.getContext('2d'),t=themes[selected],u=Math.min(w,h),accent=t[3];art(c,w,h,t);
if(t[4]==='formal'){
 // One consistent formal layout for all 12 color palettes.
 const white='#f7f9fc',soft='#d5deea',line='#8190a6';
 formalBackground(c,w,h,t);
 paintWallpaper(c,w,h,wallpaper,accent);
 const sender=$('sender').value.trim(),rec=$('recipient').value.trim(),msg=$('message').value.trim();
 const padX=w*.055;
 // Recipient is the opening element, with generous safe margins.
 c.fillStyle=soft;c.textAlign='center';c.textBaseline='middle';
 c.font=`400 ${Math.min(u*.043,h*.030)}px Arial`;
 c.fillText('Kepada:',w/2,h*.105,w*.82);
 let recSize=Math.min(u*.064,h*.050);c.font=`700 ${recSize}px Arial`;
 while(rec&&c.measureText(rec.toUpperCase()).width>w*.86&&recSize>12){recSize--;c.font=`700 ${recSize}px Arial`}
 c.fillStyle=white;if(rec)c.fillText(rec.toUpperCase(),w/2,h*.158,w*.88);
 // Separator beneath the recipient.
 c.strokeStyle=line;c.lineWidth=Math.max(2,u*.0025);c.beginPath();c.moveTo(padX,h*.215);c.lineTo(w-padX,h*.215);c.stroke();
 // Main greeting. Keep the year clearly separated from the title.
 let titleSize=Math.min(u*.070,h*.055);c.fillStyle=white;c.font=`600 ${titleSize}px Arial`;
 while(c.measureText('Selamat Tahun Baru').width>w*.88&&titleSize>12){titleSize--;c.font=`600 ${titleSize}px Arial`}
 c.fillText('Selamat Tahun Baru',w/2,h*.305,w*.89);
 const yearSize=Math.min(u*.112,h*.088);c.font=`700 ${yearSize}px Arial`;c.fillText('2027',w/2,h*.405,w*.82);
 // Message block centered in its own area with readable line spacing.
 const msgTop=h*.485,msgBottom=h*.715,maxW=w*.80;let msgSize=Math.min(u*.050,h*.040),lines=[];
 do{c.font=`400 ${msgSize}px Arial`;lines=wrap(c,msg,maxW);if(lines.length*msgSize*1.48<=msgBottom-msgTop)break;msgSize-=1}while(msgSize>12);
 c.font=`400 ${msgSize}px Arial`;c.fillStyle=soft;c.textAlign='center';c.textBaseline='middle';
 const lineH=msgSize*1.48,totalH=lines.length*lineH,bodyY=msgTop+Math.max(0,(msgBottom-msgTop-totalH)/2)+lineH/2;
 lines.forEach((ln,i)=>c.fillText(ln,w/2,bodyY+i*lineH,maxW));
 // Sender identity: circular social-profile avatar + high-contrast name capsule.
 c.strokeStyle=line;c.lineWidth=Math.max(2,u*.0025);c.beginPath();c.moveTo(padX,h*.785);c.lineTo(w-padX,h*.785);c.stroke();
 const avatar=Math.min(u*.174,h*.126,w*.228),ay=h*.875;
 const senderLabel=sender.toUpperCase() || 'NAMA PENGIRIM';
 let senderSize=Math.min(u*.052,h*.043);c.font=`700 ${senderSize}px Arial`;
 const labelPad=avatar*.20, gap=avatar*.10, maxLabelW=w*.72;
 while(c.measureText(senderLabel).width+2*labelPad>maxLabelW&&senderSize>11){senderSize--;c.font=`700 ${senderSize}px Arial`}
 const pillW=Math.min(maxLabelW,c.measureText(senderLabel).width+2*labelPad);
 const outerR=avatar*.53,innerR=avatar*.485;
 const groupW=2*outerR+gap+pillW,ax=(w-groupW)/2+outerR;
 // Soft shadow behind the avatar ring.
 c.save();c.shadowColor='rgba(0,0,0,.38)';c.shadowBlur=u*.012;c.shadowOffsetY=u*.004;
 c.beginPath();c.arc(ax,ay,outerR,0,Math.PI*2);c.fillStyle='#f8fafc';c.fill();c.restore();
 // Ring/cincin tipis mengikuti warna aksen tema; foto tidak diberi filter.
 c.save();c.beginPath();c.arc(ax,ay,outerR,0,Math.PI*2);c.fillStyle=accent;c.fill();
 c.beginPath();c.arc(ax,ay,innerR,0,Math.PI*2);c.fillStyle=t[2];c.fill();
 c.beginPath();c.arc(ax,ay,outerR,0,Math.PI*2);c.strokeStyle=t[2];c.lineWidth=Math.max(2,u*.002);c.stroke();
 c.beginPath();c.arc(ax,ay,innerR*.94,0,Math.PI*2);c.clip();
 if(photo){const s=innerR*1.76,k=Math.max(s/photo.width,s/photo.height),dw=photo.width*k,dh=photo.height*k;c.drawImage(photo,ax-dw/2,ay-dh/2,dw,dh)}
 else{
   c.fillStyle='#e8edf4';c.fillRect(ax-innerR,ay-innerR,innerR*2,innerR*2);
   c.fillStyle='#7d8999';c.beginPath();c.arc(ax,ay-innerR*.20,innerR*.27,0,Math.PI*2);c.fill();
   c.beginPath();c.arc(ax,ay+innerR*.55,innerR*.48,Math.PI,0);c.fill();
 }
 c.restore();
 // Label mengikuti warna dasar, dengan latar lebih terang dan garis aksen.
 const pillH=avatar*.76,pillX=ax+outerR+gap,pillY=ay-pillH/2;
 const labelColor=mixColor(t[1],'#ffffff',.15), borderColor=mixColor(t[1],accent,.58);
 c.save();c.shadowColor='rgba(0,0,0,.28)';c.shadowBlur=u*.009;c.shadowOffsetY=u*.003;
 const radius=pillH*.24;c.beginPath();c.moveTo(pillX+radius,pillY);c.lineTo(pillX+pillW-radius,pillY);c.quadraticCurveTo(pillX+pillW,pillY,pillX+pillW,pillY+radius);c.lineTo(pillX+pillW,pillY+pillH-radius);c.quadraticCurveTo(pillX+pillW,pillY+pillH,pillX+pillW-radius,pillY+pillH);c.lineTo(pillX+radius,pillY+pillH);c.quadraticCurveTo(pillX,pillY+pillH,pillX,pillY+pillH-radius);c.lineTo(pillX,pillY+radius);c.quadraticCurveTo(pillX,pillY,pillX+radius,pillY);c.closePath();
 c.fillStyle=labelColor;c.fill();c.shadowColor='transparent';c.strokeStyle=borderColor;c.lineWidth=Math.max(2,u*.0025);c.stroke();
 c.font=`700 ${senderSize}px Arial`;c.fillStyle='#ffffff';c.textAlign='center';c.textBaseline='middle';c.fillText(senderLabel,pillX+pillW/2,ay,pillW-2*labelPad);c.restore();
} else {
 text(c,'HAPPY NEW YEAR',w/2,h*.28,w*.83,u*.065,accent,'Georgia');text(c,'2027',w/2,h*.40,w*.8,u*.15,accent,'Georgia');let top=h*.49;
 if(photo){const s=Math.min(u*.17,h*.15);c.save();c.beginPath();c.arc(w/2,top+s/2,s/2,0,Math.PI*2);c.clip();const k=Math.max(s/photo.width,s/photo.height);c.drawImage(photo,w/2-photo.width*k/2,top+s/2-photo.height*k/2,photo.width*k,photo.height*k);c.restore();top+=s+h*.015}
 const rec=$('recipient').value.trim();if(rec){text(c,'Untuk: '+rec,w/2,top+h*.025,w*.8,u*.035,accent);top+=h*.065}
 const msg=$('message').value.trim(),bottom=h*.79;let size=u*.035,lines=[];do{c.font=`${size}px Arial`;lines=wrap(c,msg,w*.78);if(lines.length*size*1.3<=bottom-top)break;size-=1}while(size>10);c.font=`${size}px Arial`;c.fillStyle=accent;c.textAlign='center';c.textBaseline='middle';const y=top+Math.max(0,(bottom-top-lines.length*size*1.3)/2);lines.forEach((l,i)=>c.fillText(l,w/2,y+(i+.5)*size*1.3,w*.8));text(c,$('sender').value.trim(),w/2,h*.87,w*.8,u*.038,accent);text(c,'fixweb.id',w/2,h*.95,w*.5,u*.018,accent);
}
$('size').textContent=`${f[1]} · ${w} × ${h} px`;$('share').textContent='Bagikan ke '+f[1];}
themes.forEach((t,i)=>{const b=document.createElement('button');b.type='button';b.className='template';b.setAttribute('aria-pressed',String(i===0));const c=document.createElement('canvas');c.width=360;c.height=360;const ctx=c.getContext('2d');art(ctx,360,360,t);if(t[4]==='formal'){formalBackground(ctx,360,360,t);ctx.fillStyle='#d5deea';ctx.textAlign='center';ctx.font='12px Arial';ctx.fillText('Kepada:',180,43);ctx.fillStyle='#f7f9fc';ctx.font='bold 17px Arial';ctx.fillText('NAMA PENERIMA',180,67);ctx.strokeStyle='#8190a6';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(18,91);ctx.lineTo(342,91);ctx.stroke();ctx.font='600 22px Arial';ctx.fillText('Selamat Tahun Baru',180,130);ctx.font='bold 34px Arial';ctx.fillText('2027',180,170);ctx.fillStyle='#d5deea';ctx.font='13px Arial';ctx.fillText('Isi ucapan yang mudah dibaca',180,220);ctx.beginPath();ctx.moveTo(18,275);ctx.lineTo(342,275);ctx.stroke();ctx.save();ctx.beginPath();ctx.arc(112,316,25,0,Math.PI*2);ctx.fillStyle=t[3];ctx.fill();ctx.beginPath();ctx.arc(112,316,23,0,Math.PI*2);ctx.fillStyle=t[2];ctx.fill();ctx.beginPath();ctx.arc(112,316,21,0,Math.PI*2);ctx.clip();ctx.fillStyle='#e8edf4';ctx.fillRect(94,298,36,36);ctx.fillStyle='#7d8999';ctx.beginPath();ctx.arc(112,309,6,0,Math.PI*2);ctx.fill();ctx.beginPath();ctx.arc(112,326,11,Math.PI,0);ctx.fill();ctx.restore();ctx.fillStyle=t[2];ctx.beginPath();ctx.roundRect(132,299,158,34,9);ctx.fill();ctx.strokeStyle=t[3];ctx.lineWidth=1.5;ctx.stroke();ctx.textAlign='center';ctx.fillStyle='#ffffff';ctx.font='bold 13px Arial';ctx.fillText('NAMA PENGIRIM',211,316)}else{text(ctx,'HAPPY NEW YEAR',180,130,300,22,t[3],'Georgia');text(ctx,'2027',180,200,300,64,t[3],'Georgia')}b.append(c,document.createTextNode(t[0]));b.onclick=()=>{selected=i;document.querySelectorAll('.template').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));render()};$('templates').append(b)});
formats.forEach(f=>{const o=document.createElement('option');o.value=f[0];o.textContent=`${f[1]} (${f[2]} × ${f[3]})`;$('format').append(o)});
['sender','recipient','message','format'].forEach(id=>$(id).addEventListener('input',render));
addWallpaperPicker();
function clear(){version++;photo=null;$('photo').value='';render()}
$('clear').onclick=clear;
$('photo').onchange=()=>{const f=$('photo').files[0];if(!f)return;const v=++version;const url=URL.createObjectURL(f),img=new Image();img.onload=()=>{if(v===version){photo=img;render()}URL.revokeObjectURL(url)};img.onerror=()=>{URL.revokeObjectURL(url);$('status').textContent='Foto tidak dapat dibaca.'};img.src=url};
$('reset').onclick=()=>{$('sender').value='Keluarga Besar';$('recipient').value='';$('message').value='Semoga tahun 2027 membawa kesehatan, kebahagiaan, dan kesuksesan untuk kita semua.';$('format').selectedIndex=0;clear();document.querySelector('.template').click();$('status').textContent='Form direset.'};
$('download').onclick=()=>{const a=document.createElement('a');a.download=`fixweb-2027-${formats.find(f=>f[0]===$('format').value)[0]}.png`;a.href=canvas.toDataURL('image/png');a.click();$('status').textContent='Unduhan diproses.'};
$('share').onclick=async()=>{try{const blob=await new Promise(r=>canvas.toBlob(r,'image/png'));if(!blob)throw Error();const file=new File([blob],'kartu-2027.png',{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:'Kartu Tahun Baru 2027'})}else $('status').textContent='Unduh PNG lalu bagikan melalui aplikasi tujuan.'}catch(e){if(e.name!=='AbortError')$('status').textContent='Berbagi tidak tersedia. Unduh PNG lalu bagikan.'}};render();
})();
