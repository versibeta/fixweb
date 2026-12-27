(()=>{'use strict';
const $=id=>document.getElementById(id);
const themes=[
['Night City · Jakarta','#071b3b','#020817','#f6c96b','formal','city'],
['Festival Night','#101b48','#03091e','#ffd36b','formal','festival'],
['Golden Fireworks','#14264a','#050b20','#f5c96a','formal','gold'],
['Neon Celebration','#21154b','#070b25','#e7a6ff','formal','neon'],
['Orchid Night','#251642','#080d24','#d9a5ef','formal','orchid'],
['Moonlight Lily','#182b4b','#071323','#dce8ff','formal','lily'],
['Starry Night','#101d3b','#020817','#c8d9ff','formal','stars'],
['Aurora Glow','#123b4c','#061326','#9cebd8','formal','aurora'],
['Moonlight Lake','#1b3150','#071321','#c5d8ef','formal','lake'],
['Twilight Sky','#3a315b','#10172d','#e9b8d5','formal','twilight'],
['Ocean Serenity','#12384a','#061523','#9edbe5','formal','ocean'],
['Soft Dawn','#64506a','#27334a','#ffe0b5','formal','dawn']
];
const formats=[['ig-feed','Instagram Feed',1080,1080],['ig-portrait','Instagram Portrait',1080,1350],['ig-story','Instagram Story',1080,1920],['tiktok','TikTok',1080,1920],['fb-feed','Facebook Feed',1200,630],['fb-square','Facebook Square',1080,1080],['fb-story','Facebook Story',1080,1920],['wa-status','WhatsApp Status',1080,1920],['wa-chat','WhatsApp Chat',1080,1080],['landscape','Landscape',1200,900]];
let selected=0,photo=null,version=0;
const canvas=$('canvas');
function text(c,s,x,y,max,size,color,font='Arial'){c.fillStyle=color;c.textAlign='center';c.textBaseline='middle';do{c.font=`bold ${size}px ${font}`;if(c.measureText(s).width<=max)break;size--}while(size>10);c.fillText(s,x,y,max)}
function art(c,w,h,t){const [,a,b,accent,kind]=t;const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(0,0,w,h);const u=Math.min(w,h);c.save();c.strokeStyle=accent;c.fillStyle=accent;c.globalAlpha=.65;c.lineWidth=u*.003;
if(kind==='fire'){for(const [x,y,r] of [[.16,.14,.12],[.84,.13,.10],[.91,.31,.05]]){for(let i=0;i<32;i++){const a=i*Math.PI/16;c.beginPath();c.moveTo(w*x+Math.cos(a)*u*r*.25,h*y+Math.sin(a)*u*r*.25);c.lineTo(w*x+Math.cos(a)*u*r,h*y+Math.sin(a)*u*r);c.stroke()}}}
if(kind==='frame'){c.strokeRect(u*.035,u*.035,w-u*.07,h-u*.07);c.strokeRect(u*.05,u*.05,w-u*.1,h-u*.1)}
if(kind==='geo'){for(let i=0;i<5;i++){c.beginPath();c.moveTo(0,h*(.08+i*.035));c.lineTo(w*(.28+i*.035),0);c.lineTo(0,0);c.closePath();c.fill();c.beginPath();c.moveTo(w,h*(.92-i*.035));c.lineTo(w*(.72-i*.035),h);c.lineTo(w,h);c.closePath();c.fill()}}
if(kind==='sun'){c.beginPath();c.arc(w*.5,h*.12,u*.09,0,Math.PI*2);c.fill();for(let j=0;j<3;j++){c.beginPath();c.moveTo(0,h*(.24+j*.035));c.lineTo(w*.35,h*(.13+j*.04));c.lineTo(w*.65,h*(.23+j*.03));c.lineTo(w,h*(.14+j*.05));c.stroke()}}
if(kind==='confetti'){for(let i=0;i<70;i++){const x=((i*137)%997)/997*w,y=((i*79)%983)/983*h;if(y<h*.23||y>h*.82)c.fillRect(x,y,u*.012,u*.025)}}c.restore()}
function wrap(c,s,max){let lines=[],line='';for(const word of s.split(/\s+/)){const n=line?line+' '+word:word;if(line&&c.measureText(n).width>max){lines.push(line);line=word}else line=n}if(line)lines.push(line);return lines}
function formalBackground(c,w,h,t){
 const [,base,deep,accent,,scene]=t,u=Math.min(w,h);
 const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,base);g.addColorStop(.52,deep);g.addColorStop(1,base);c.fillStyle=g;c.fillRect(0,0,w,h);
 // Atmosfer langit malam, bintang dan cahaya kota.
 const rand=(n)=>{let x=Math.sin(n*127.1+scene.length*31.7)*43758.5453;return x-Math.floor(x)};
 c.save();
 if(['city','festival','gold','neon'].includes(scene)){
   // Glow horizon dan skyline kota.
   let glow=c.createRadialGradient(w*.5,h*.72,0,w*.5,h*.72,w*.65);glow.addColorStop(0,scene==='neon'?'rgba(91,76,190,.55)':'rgba(244,174,91,.30)');glow.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=glow;c.fillRect(0,h*.35,w,h*.65);
   const ground=h*.79;c.fillStyle='#081326';let x=0,i=0;while(x<w){let bw=u*(.035+rand(i+1)*.055),bh=h*(.12+rand(i+3)*.25);c.fillRect(x,ground-bh,bw,bh);c.fillStyle='rgba(255,211,130,.72)';for(let yy=ground-bh+u*.018;yy<ground-u*.015;yy+=u*.035)for(let xx=x+u*.012;xx<x+bw-u*.008;xx+=u*.022){if(rand(i+xx+yy)>.38)c.fillRect(xx,yy,u*.006,u*.012)}c.fillStyle='#081326';x+=bw+u*.006;i++}
   // Monas: siluet ikonik di tengah skyline khusus Night City.
   if(scene==='city'){const mx=w*.51,my=ground; c.fillStyle='#101d31';c.fillRect(mx-u*.012,my-h*.25,u*.024,h*.25);c.beginPath();c.moveTo(mx-u*.035,my-h*.25);c.lineTo(mx,my-h*.34);c.lineTo(mx+u*.035,my-h*.25);c.closePath();c.fill();c.fillRect(mx-u*.008,my-h*.37,u*.016,h*.04);c.fillStyle='#ffd36b';c.beginPath();c.arc(mx,my-h*.385,u*.012,0,Math.PI*2);c.fill();c.shadowColor='#ffc85b';c.shadowBlur=u*.035;c.fill();c.shadowBlur=0;}
   if(scene==='city'||scene==='festival'||scene==='gold')fireworks(c,w,h,accent,scene==='gold');
 } else if(scene==='aurora'){
   for(let j=0;j<4;j++){c.beginPath();c.moveTo(-w*.1,h*(.35+j*.04));c.bezierCurveTo(w*.25,h*(.05+j*.06),w*.6,h*(.5+j*.02),w*1.1,h*(.12+j*.07));c.strokeStyle=j%2?'rgba(100,220,190,.16)':'rgba(130,170,255,.22)';c.lineWidth=u*.07;c.stroke()}
 } else if(['orchid','lily'].includes(scene)){
   // Siluet bunga dekoratif di sudut, area teks tengah tetap bersih.
   for(let side of [0,1]){let bx=side?w*.92:w*.08,by=h*.23;for(let k=0;k<5;k++){c.save();c.translate(bx,by+k*u*.035);c.rotate((side?1:-1)*(.35+k*.12));c.fillStyle=scene==='orchid'?'rgba(205,145,235,.52)':'rgba(235,242,255,.58)';c.beginPath();c.ellipse(0,0,u*.055,u*.022,k*.2,0,Math.PI*2);c.fill();c.restore()}}
 }
 // Bintang / partikel dekoratif
 for(let i=0;i<100;i++){let x=rand(i+20)*w,y=rand(i+150)*h*.78,r=u*(.0008+rand(i+300)*.0018);c.globalAlpha=.25+rand(i+500)*.55;c.fillStyle=accent;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()}c.globalAlpha=1;
 // Aksen pita lengkung bawah mengikuti palet tema.
 c.lineCap='round';let rg=c.createLinearGradient(0,h*.82,w,h);rg.addColorStop(0,deep);rg.addColorStop(.5,accent);rg.addColorStop(1,deep);c.strokeStyle=rg;c.globalAlpha=.72;c.lineWidth=u*.018;c.beginPath();c.moveTo(-w*.08,h*.98);c.bezierCurveTo(w*.24,h*.84,w*.63,h*.91,w*1.08,h*.72);c.stroke();c.globalAlpha=1;c.restore();
}
function fireworks(c,w,h,accent,goldOnly){const u=Math.min(w,h);for(const [x,y,r] of [[.15,.19,.105],[.83,.16,.09],[.91,.39,.055]]){for(let i=0;i<30;i++){let a=i*Math.PI/15;c.beginPath();c.moveTo(w*x+Math.cos(a)*u*r*.2,h*y+Math.sin(a)*u*r*.2);c.lineTo(w*x+Math.cos(a)*u*r,h*y+Math.sin(a)*u*r);c.strokeStyle=goldOnly?'rgba(255,211,112,.8)':(i%3===0?'rgba(255,120,170,.8)':i%3===1?'rgba(112,190,255,.8)':accent);c.lineWidth=u*.002;c.stroke()}}}

function render(){const f=formats.find(x=>x[0]===$('format').value)||formats[0];const [,,w,h]=f;canvas.width=w;canvas.height=h;const c=canvas.getContext('2d'),t=themes[selected],u=Math.min(w,h),accent=t[3];art(c,w,h,t);
if(t[4]==='formal'){
 // One consistent formal layout for all 12 color palettes.
 const white='#f7f9fc',soft='#d5deea',line='#8190a6';
 formalBackground(c,w,h,t);
 const sender=$('sender').value.trim(),rec=$('recipient').value.trim(),msg=$('message').value.trim();
 const padX=w*.055;
 // Recipient is the opening element, with generous safe margins.
 c.fillStyle=soft;c.textAlign='center';c.textBaseline='middle';
 c.font=`400 ${Math.min(u*.043,h*.030)}px Arial`;
 c.textAlign='left';c.fillText('Kepada:',padX,h*.105,w*.82);
 let recSize=Math.min(u*.064,h*.050);c.font=`700 ${recSize}px Arial`;
 while(rec&&c.measureText(rec.toUpperCase()).width>w*.86&&recSize>12){recSize--;c.font=`700 ${recSize}px Arial`}
 c.fillStyle=white;if(rec)c.fillText(rec.toUpperCase(),padX,h*.158,w*.88);
 // Separator beneath the recipient.
 c.strokeStyle=line;c.lineWidth=Math.max(2,u*.0025);c.beginPath();c.moveTo(padX,h*.215);c.lineTo(w-padX,h*.215);c.stroke();
 // Main greeting. Keep the year clearly separated from the title.
 let titleSize=Math.min(u*.070,h*.055);c.fillStyle=white;c.font=`600 ${titleSize}px Arial`;
 while(c.measureText('Selamat Tahun Baru').width>w*.88&&titleSize>12){titleSize--;c.font=`600 ${titleSize}px Arial`}
 c.fillText('Selamat Tahun Baru',w/2,h*.305,w*.89);
 const yearSize=Math.min(u*.145,h*.105);c.save();c.translate(w/2,h*.405);c.rotate(-.075);c.textAlign='center';c.font=`italic 800 ${yearSize}px Georgia`;c.shadowColor='rgba(0,0,0,.38)';c.shadowBlur=u*.012;c.fillStyle='#f6cf78';c.fillText('2027',0,0,w*.82);c.restore();
 // Message block centered in its own area with readable line spacing.
 const msgTop=h*.485,msgBottom=h*.715,maxW=w*.80;let msgSize=Math.min(u*.050,h*.040),lines=[];
 do{c.font=`400 ${msgSize}px Arial`;lines=wrap(c,msg,maxW);if(lines.length*msgSize*1.48<=msgBottom-msgTop)break;msgSize-=1}while(msgSize>12);
 c.font=`400 ${msgSize}px Arial`;c.fillStyle=soft;c.textAlign='center';c.textBaseline='middle';
 const lineH=msgSize*1.48,totalH=lines.length*lineH,bodyY=msgTop+Math.max(0,(msgBottom-msgTop-totalH)/2)+lineH/2;
 lines.forEach((ln,i)=>c.fillText(ln,w/2,bodyY+i*lineH,maxW));
 // Sender identity: circular social-profile avatar + high-contrast name capsule.
 c.strokeStyle=line;c.lineWidth=Math.max(2,u*.0025);c.beginPath();c.moveTo(padX,h*.785);c.lineTo(w-padX,h*.785);c.stroke();
 const avatar=Math.min(u*.145,h*.105,w*.19),ax=w*.5-avatar*.95,ay=h*.875;
 const outerR=avatar*.53,innerR=avatar*.445;
 // Soft shadow behind the avatar ring.
 c.save();c.shadowColor='rgba(0,0,0,.38)';c.shadowBlur=u*.012;c.shadowOffsetY=u*.004;
 c.beginPath();c.arc(ax,ay,outerR,0,Math.PI*2);c.fillStyle='#f8fafc';c.fill();c.restore();
 // White outer ring and theme-colored inner ring, like a social profile photo.
 c.save();c.beginPath();c.arc(ax,ay,outerR,0,Math.PI*2);c.fillStyle='#f8fafc';c.fill();
 c.beginPath();c.arc(ax,ay,innerR,0,Math.PI*2);c.fillStyle=accent;c.fill();
 c.beginPath();c.arc(ax,ay,innerR*.88,0,Math.PI*2);c.clip();
 if(photo){const s=innerR*1.76,k=Math.max(s/photo.width,s/photo.height),dw=photo.width*k,dh=photo.height*k;c.drawImage(photo,ax-dw/2,ay-dh/2,dw,dh)}
 else{
   c.fillStyle='#e8edf4';c.fillRect(ax-innerR,ay-innerR,innerR*2,innerR*2);
   c.fillStyle='#7d8999';c.beginPath();c.arc(ax,ay-innerR*.20,innerR*.27,0,Math.PI*2);c.fill();
   c.beginPath();c.arc(ax,ay+innerR*.55,innerR*.48,Math.PI,0);c.fill();
 }
 c.restore();
 // Dark capsule guarantees readable white lettering on every one of the 12 backgrounds.
 const nameX=ax+avatar*.63,nameW=Math.min(w*.47,w-nameX-padX),pillH=avatar*.76,pillX=nameX-avatar*.10,pillW=nameW+avatar*.12,pillY=ay-pillH/2;
 c.save();c.shadowColor='rgba(0,0,0,.32)';c.shadowBlur=u*.012;c.shadowOffsetY=u*.004;
 const radius=pillH/2;c.beginPath();c.moveTo(pillX+radius,pillY);c.lineTo(pillX+pillW-radius,pillY);c.quadraticCurveTo(pillX+pillW,pillY,pillX+pillW,pillY+radius);c.lineTo(pillX+pillW,pillY+pillH-radius);c.quadraticCurveTo(pillX+pillW,pillY+pillH,pillX+pillW-radius,pillY+pillH);c.lineTo(pillX+radius,pillY+pillH);c.quadraticCurveTo(pillX,pillY+pillH,pillX,pillY+pillH-radius);c.lineTo(pillX,pillY+radius);c.quadraticCurveTo(pillX,pillY,pillX+radius,pillY);c.closePath();
 const pg=c.createLinearGradient(pillX,pillY,pillX+pillW,pillY+pillH);pg.addColorStop(0,'rgba(12,20,38,.96)');pg.addColorStop(1,'rgba(35,24,48,.94)');c.fillStyle=pg;c.fill();c.shadowColor='transparent';c.strokeStyle='rgba(255,255,255,.42)';c.lineWidth=Math.max(2,u*.002);c.stroke();
 let senderSize=Math.min(u*.052,h*.043);c.font=`700 ${senderSize}px Arial`;const label=$('sender').value.trim().toUpperCase();
 while(label&&c.measureText(label).width>pillW-avatar*.32&&senderSize>11){senderSize--;c.font=`700 ${senderSize}px Arial`}
 c.fillStyle='#ffffff';c.textAlign='center';c.textBaseline='middle';c.fillText(label,pillX+pillW/2,pillY+pillH/2,pillW-avatar*.30);
 c.restore();
} else {
 text(c,'HAPPY NEW YEAR',w/2,h*.28,w*.83,u*.065,accent,'Georgia');text(c,'2027',w/2,h*.40,w*.8,u*.15,accent,'Georgia');let top=h*.49;
 if(photo){const s=Math.min(u*.17,h*.15);c.save();c.beginPath();c.arc(w/2,top+s/2,s/2,0,Math.PI*2);c.clip();const k=Math.max(s/photo.width,s/photo.height);c.drawImage(photo,w/2-photo.width*k/2,top+s/2-photo.height*k/2,photo.width*k,photo.height*k);c.restore();top+=s+h*.015}
 const rec=$('recipient').value.trim();if(rec){text(c,'Untuk: '+rec,w/2,top+h*.025,w*.8,u*.035,accent);top+=h*.065}
 const msg=$('message').value.trim(),bottom=h*.79;let size=u*.035,lines=[];do{c.font=`${size}px Arial`;lines=wrap(c,msg,w*.78);if(lines.length*size*1.3<=bottom-top)break;size-=1}while(size>10);c.font=`${size}px Arial`;c.fillStyle=accent;c.textAlign='center';c.textBaseline='middle';const y=top+Math.max(0,(bottom-top-lines.length*size*1.3)/2);lines.forEach((l,i)=>c.fillText(l,w/2,y+(i+.5)*size*1.3,w*.8));text(c,$('sender').value.trim(),w/2,h*.87,w*.8,u*.038,accent);text(c,'fixweb.id',w/2,h*.95,w*.5,u*.018,accent);
}
$('size').textContent=`${f[1]} · ${w} × ${h} px`;$('share').textContent='Bagikan ke '+f[1];}
// Dropdown galeri background: tertutup secara default, terbuka dua kolom.
(function buildBackgroundPicker(){
 const host=$('templates');if(!host)return;host.innerHTML='';
 const wrap=document.createElement('div');wrap.className='background-picker';wrap.style.cssText='width:100%;position:relative';
 const toggle=document.createElement('button');toggle.type='button';toggle.className='btn';toggle.style.cssText='width:100%;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 14px';
 const label=document.createElement('span');label.textContent='Pilih Background';const arrow=document.createElement('span');arrow.textContent='▾';toggle.append(label,arrow);
 const panel=document.createElement('div');panel.hidden=true;panel.style.cssText='display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:12px;max-height:520px;overflow:auto;padding:4px';
 themes.forEach((t,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-pressed',String(i===selected));b.style.cssText='border:2px solid '+(i===selected?t[3]:'transparent')+';border-radius:12px;background:#111827;color:#fff;padding:6px;text-align:left;min-width:0';const thumb=document.createElement('canvas');thumb.width=320;thumb.height=190;formalBackground(thumb.getContext('2d'),320,190,t);thumb.style.cssText='width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:8px;display:block';const name=document.createElement('span');name.textContent=t[0];name.style.cssText='display:block;font-size:13px;padding:7px 3px 3px';b.append(thumb,name);b.onclick=()=>{selected=i;label.textContent=t[0];panel.hidden=true;arrow.textContent='▾';panel.querySelectorAll('button').forEach((x,j)=>{x.setAttribute('aria-pressed',String(j===i));x.style.borderColor=j===i?themes[j][3]:'transparent'});render()};panel.append(b)});
 toggle.onclick=()=>{panel.hidden=!panel.hidden;arrow.textContent=panel.hidden?'▾':'▴'};wrap.append(toggle,panel);host.append(wrap);label.textContent=themes[selected][0];
})();
formats.forEach(f=>{const o=document.createElement('option');o.value=f[0];o.textContent=`${f[1]} (${f[2]} × ${f[3]})`;$('format').append(o)});
['sender','recipient','message','format'].forEach(id=>$(id).addEventListener('input',render));
function clear(){version++;photo=null;$('photo').value='';render()}
$('clear').onclick=clear;
$('photo').onchange=()=>{const f=$('photo').files[0];if(!f)return;const v=++version;const url=URL.createObjectURL(f),img=new Image();img.onload=()=>{if(v===version){photo=img;render()}URL.revokeObjectURL(url)};img.onerror=()=>{URL.revokeObjectURL(url);$('status').textContent='Foto tidak dapat dibaca.'};img.src=url};
$('reset').onclick=()=>{$('sender').value='Keluarga Besar';$('recipient').value='';$('message').value='Semoga tahun 2027 membawa kesehatan, kebahagiaan, dan kesuksesan untuk kita semua.';$('format').selectedIndex=0;clear();document.querySelector('.template').click();$('status').textContent='Form direset.'};
$('download').onclick=()=>{const a=document.createElement('a');a.download=`fixweb-2027-${formats.find(f=>f[0]===$('format').value)[0]}.png`;a.href=canvas.toDataURL('image/png');a.click();$('status').textContent='Unduhan diproses.'};
$('share').onclick=async()=>{try{const blob=await new Promise(r=>canvas.toBlob(r,'image/png'));if(!blob)throw Error();const file=new File([blob],'kartu-2027.png',{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:'Kartu Tahun Baru 2027'})}else $('status').textContent='Unduh PNG lalu bagikan melalui aplikasi tujuan.'}catch(e){if(e.name!=='AbortError')$('status').textContent='Berbagi tidak tersedia. Unduh PNG lalu bagikan.'}};render();
})();
