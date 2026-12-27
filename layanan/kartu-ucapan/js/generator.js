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
let selected=0,photo=null,version=0,background=0;
const backgrounds=['Festival Night','Night City','Golden Fireworks','Neon Celebration','Orchid Celebration','Elegant Orchid','White Lily','Starry Night','Moonlight Lake','Twilight Sky','Aurora Glow','Soft Dawn'];
// Deterministic canvas illustrations: no remote assets or image downloads.
function scenery(c,w,h,t,id){
 const u=Math.min(w,h), deep=t[2],base=t[1],accent=t[3];
 let seed=12345+id*789;const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
 c.save();const sky=c.createLinearGradient(0,0,0,h);sky.addColorStop(0,deep);sky.addColorStop(.55,base);sky.addColorStop(1,deep);c.fillStyle=sky;c.fillRect(0,0,w,h);
 const city=[0,1,3].includes(id),fire=[0,2,3,4].includes(id),floral=[4,5,6].includes(id),water=[1,8].includes(id);
 for(let i=0;i<190;i++){let x=rand()*w,y=rand()*h*.82,r=(.0007+rand()*.0022)*u;c.globalAlpha=.3+rand()*.6;c.fillStyle=i%5===0?'#ffe1a0':'#ffffff';c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()}c.globalAlpha=1;
 if(id===10){for(let j=0;j<5;j++){let g=c.createLinearGradient(0,h*.1,0,h*.7);g.addColorStop(0,'transparent');g.addColorStop(.5,['#39e9c1','#63a7ff','#c48cff'][j%3]);g.addColorStop(1,'transparent');c.globalAlpha=.25;c.fillStyle=g;c.beginPath();c.moveTo(0,h*(.14+j*.04));c.bezierCurveTo(w*.3,h*.5,w*.65,-h*.05,w,h*.15);c.lineTo(w,h*.4);c.bezierCurveTo(w*.6,h*.2,w*.3,h*.7,0,h*.35);c.fill()}c.globalAlpha=1}
 if([8,9,11].includes(id)){c.fillStyle=id===11?'#ffd2a0':'#e9efff';c.beginPath();c.arc(w*.82,h*.14,u*.045,0,Math.PI*2);c.fill();for(let j=0;j<4;j++){c.fillStyle=j%2?base:deep;c.beginPath();c.moveTo(0,h*(.72+j*.04));for(let k=0;k<=12;k++)c.lineTo(w*k/12,h*(.64+j*.04+rand()*.07));c.lineTo(w,h);c.lineTo(0,h);c.fill()}}
 if(city){let ground=h*.76;for(let i=0;i<30;i++){let x=i*w/30,bw=w/30*(.65+rand()*.35),bh=h*(.035+rand()*.16);c.fillStyle=deep;c.fillRect(x,ground-bh,bw,bh);c.fillStyle=accent;c.globalAlpha=.8;for(let k=0;k<4;k++)for(let m=0;m<3;m++)if(rand()>.35)c.fillRect(x+bw*(.12+m*.26),ground-bh+bh*(.15+k*.19),bw*.12,bh*.06);c.globalAlpha=1}c.fillStyle=deep;c.fillRect(0,ground,w,h-ground);for(let i=0;i<120;i++){c.globalAlpha=.35;c.fillStyle=i%3?'#e8c47c':accent;c.fillRect(rand()*w,ground+rand()*h*.15,w*(.005+rand()*.035),Math.max(1,u*.0015))}c.globalAlpha=1}
 if(water){for(let i=0;i<95;i++){c.globalAlpha=.25;c.fillStyle=accent;c.fillRect(rand()*w,h*(.82+rand()*.16),w*.035,Math.max(1,u*.0015))}c.globalAlpha=1}
 if(fire){for(const [x,y,r] of [[.14,.13,.105],[.84,.14,.12],[.96,.33,.065]]){for(let i=0;i<60;i++){let a=i*Math.PI/30,rr=u*r*(.65+rand()*.35);c.strokeStyle=id===2?'#ffd578':['#ffd477','#f98bd9','#81cfff'][i%3];c.globalAlpha=.85;c.lineWidth=u*.002;c.beginPath();c.moveTo(w*x+Math.cos(a)*rr*.18,h*y+Math.sin(a)*rr*.18);c.quadraticCurveTo(w*x+Math.cos(a)*rr*.65,h*y+Math.sin(a)*rr*.65,w*x+Math.cos(a)*rr,h*y+Math.sin(a)*rr+u*.008);c.stroke()}}c.globalAlpha=1}
 if(floral){for(let j=0;j<5;j++){let x=(j%2?.97:.025)*w,y=h*(.12+j*.17),r=u*(.045+rand()*.025);for(let k=0;k<5;k++){let a=k*Math.PI*2/5;c.fillStyle=id===6?'#f3e9d8':(k%2?'#c977ce':'#e9a1e0');c.beginPath();c.ellipse(x+Math.cos(a)*r*.55,y+Math.sin(a)*r*.55,r*.55,r*.38,a,0,Math.PI*2);c.fill()}c.fillStyle='#f6c36a';c.beginPath();c.arc(x,y,r*.18,0,Math.PI*2);c.fill()}}
 // Gentle central veil keeps dynamic text readable.
 let veil=c.createLinearGradient(0,0,w,0);veil.addColorStop(0,'transparent');veil.addColorStop(.2,'rgba(0,0,0,.24)');veil.addColorStop(.8,'rgba(0,0,0,.24)');veil.addColorStop(1,'transparent');c.fillStyle=veil;c.fillRect(0,0,w,h);c.restore();
}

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
function render(){const f=formats.find(x=>x[0]===$('format').value)||formats[0];const [,,w,h]=f;canvas.width=w;canvas.height=h;const c=canvas.getContext('2d'),t=themes[selected],u=Math.min(w,h),accent=t[3];art(c,w,h,t);
if(t[4]==='formal'){
 // One consistent formal layout for all 12 color palettes.
 const white='#f7f9fc',soft='#d5deea',line='#8190a6';
 scenery(c,w,h,t,background);
 const sender=$('sender').value.trim(),rec=$('recipient').value.trim(),msg=$('message').value.trim();
 const padX=w*.055;
 // Recipient is the opening element, with generous safe margins.
 c.fillStyle=soft;c.textAlign='center';c.textBaseline='middle';
 c.font=`400 ${Math.min(u*.043,h*.030)}px Arial`;
 c.textAlign='left';c.fillText('Kepada:',padX,h*.105,w*.82);
 let recSize=Math.min(u*.064,h*.050);c.font=`700 ${recSize}px Arial`;
 while(rec&&c.measureText(rec.toUpperCase()).width>w*.86&&recSize>12){recSize--;c.font=`700 ${recSize}px Arial`}
 c.fillStyle=white;if(rec)c.fillText(rec.toUpperCase(),padX,h*.158,w*.88);c.textAlign='center';
 // Separator beneath the recipient.
 c.strokeStyle=line;c.lineWidth=Math.max(2,u*.0025);c.beginPath();c.moveTo(padX,h*.215);c.lineTo(w-padX,h*.215);c.stroke();
 // Main greeting. Keep the year clearly separated from the title.
 let titleSize=Math.min(u*.070,h*.055);c.fillStyle=white;c.font=`600 ${titleSize}px Arial`;
 while(c.measureText('Selamat Tahun Baru').width>w*.88&&titleSize>12){titleSize--;c.font=`600 ${titleSize}px Arial`}
 c.fillText('Selamat Tahun Baru',w/2,h*.305,w*.89);
 const yearSize=Math.min(u*.112,h*.088);c.font=`italic 700 ${yearSize}px Arial`;c.fillText('2027',w/2,h*.405,w*.82);
 // Message block centered in its own area with readable line spacing.
 const msgTop=h*.485,msgBottom=h*.715,maxW=w*.80;let msgSize=Math.min(u*.050,h*.040),lines=[];
 do{c.font=`400 ${msgSize}px Arial`;lines=wrap(c,msg,maxW);if(lines.length*msgSize*1.48<=msgBottom-msgTop)break;msgSize-=1}while(msgSize>12);
 c.font=`400 ${msgSize}px Arial`;c.fillStyle=soft;c.textAlign='center';c.textBaseline='middle';
 const lineH=msgSize*1.48,totalH=lines.length*lineH,bodyY=msgTop+Math.max(0,(msgBottom-msgTop-totalH)/2)+lineH/2;
 lines.forEach((ln,i)=>c.fillText(ln,w/2,bodyY+i*lineH,maxW));
 // Sender identity: circular social-profile avatar + high-contrast name capsule.
 c.strokeStyle=line;c.lineWidth=Math.max(2,u*.0025);c.beginPath();c.moveTo(padX,h*.785);c.lineTo(w-padX,h*.785);c.stroke();
 const avatar=Math.min(u*.145,h*.105,w*.19),ay=h*.875;
 let senderSize=Math.min(u*.052,h*.043);c.font=`700 ${senderSize}px Arial`;
 const label=sender.toUpperCase();const maxText=w*.56;
 while(label&&c.measureText(label).width>maxText&&senderSize>11){senderSize--;c.font=`700 ${senderSize}px Arial`}
 const labelW=Math.min(maxText,c.measureText(label||' ').width)+avatar*.30;
 const gap=avatar*.035,outerR=avatar*.50,innerR=avatar*.475;
 const groupW=outerR*2+gap+labelW,ax=(w-groupW)/2+outerR;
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
 // Label memakai warna gelap dari tema, dengan teks kontras dan sudut membulat moderat.
 const pillX=ax+outerR+gap,pillW=labelW,pillH=avatar*.70,pillY=ay-pillH/2;
 c.save();c.shadowColor='rgba(0,0,0,.32)';c.shadowBlur=u*.012;c.shadowOffsetY=u*.004;
 const radius=pillH*.18;c.beginPath();c.moveTo(pillX+radius,pillY);c.lineTo(pillX+pillW-radius,pillY);c.quadraticCurveTo(pillX+pillW,pillY,pillX+pillW,pillY+radius);c.lineTo(pillX+pillW,pillY+pillH-radius);c.quadraticCurveTo(pillX+pillW,pillY+pillH,pillX+pillW-radius,pillY+pillH);c.lineTo(pillX+radius,pillY+pillH);c.quadraticCurveTo(pillX,pillY+pillH,pillX,pillY+pillH-radius);c.lineTo(pillX,pillY+radius);c.quadraticCurveTo(pillX,pillY,pillX+radius,pillY);c.closePath();
 // Latar label memakai warna gelap tema; garis tepi memakai aksen tema, bukan putih.
 c.fillStyle=t[2];c.fill();c.shadowColor='transparent';c.strokeStyle=accent;c.lineWidth=Math.max(2,u*.0025);c.stroke();
 c.font=`700 ${senderSize}px Arial`;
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
const picker=document.createElement('details');picker.className='background-picker';
const summary=document.createElement('summary');summary.textContent='Pilih Background — '+backgrounds[0];summary.style.cssText='cursor:pointer;padding:12px;border:1px solid #8795aa;border-radius:8px';picker.append(summary);
const gallery=document.createElement('div');gallery.style.cssText='display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;max-height:65vh;overflow:auto;padding:8px 0';picker.append(gallery);
$('templates').parentNode.insertBefore(picker,$('templates'));
function refreshGallery(){gallery.querySelectorAll('button').forEach((b,i)=>{const cv=b.querySelector('canvas');scenery(cv.getContext('2d'),cv.width,cv.height,themes[selected],i);b.setAttribute('aria-pressed',String(i===background));b.style.border=i===background?'2px solid #60a5fa':'1px solid #8795aa'})}
backgrounds.forEach((name,i)=>{const b=document.createElement('button');b.type='button';b.style.cssText='min-width:0;padding:5px;border-radius:8px;cursor:pointer;color:inherit;background:transparent';const cv=document.createElement('canvas');cv.width=360;cv.height=240;cv.style.cssText='width:100%;height:auto;display:block;border-radius:5px';const caption=document.createElement('span');caption.textContent=name;b.append(cv,caption);b.onclick=()=>{background=i;summary.textContent='Pilih Background — '+name;picker.open=false;refreshGallery();render()};gallery.append(b)});refreshGallery();
themes.forEach((t,i)=>{const b=document.createElement('button');b.type='button';b.className='template';b.setAttribute('aria-pressed',String(i===0));const c=document.createElement('canvas');c.width=360;c.height=360;const ctx=c.getContext('2d');art(ctx,360,360,t);if(t[4]==='formal'){formalBackground(ctx,360,360,t);ctx.fillStyle='#d5deea';ctx.textAlign='center';ctx.font='12px Arial';ctx.fillText('Kepada:',180,43);ctx.fillStyle='#f7f9fc';ctx.font='bold 17px Arial';ctx.fillText('NAMA PENERIMA',180,67);ctx.strokeStyle='#8190a6';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(18,91);ctx.lineTo(342,91);ctx.stroke();ctx.font='600 22px Arial';ctx.fillText('Selamat Tahun Baru',180,130);ctx.font='bold 34px Arial';ctx.fillText('2027',180,170);ctx.fillStyle='#d5deea';ctx.font='13px Arial';ctx.fillText('Isi ucapan yang mudah dibaca',180,220);ctx.beginPath();ctx.moveTo(18,275);ctx.lineTo(342,275);ctx.stroke();ctx.save();ctx.beginPath();ctx.arc(112,316,25,0,Math.PI*2);ctx.fillStyle=t[3];ctx.fill();ctx.beginPath();ctx.arc(112,316,23,0,Math.PI*2);ctx.fillStyle=t[2];ctx.fill();ctx.beginPath();ctx.arc(112,316,21,0,Math.PI*2);ctx.clip();ctx.fillStyle='#e8edf4';ctx.fillRect(94,298,36,36);ctx.fillStyle='#7d8999';ctx.beginPath();ctx.arc(112,309,6,0,Math.PI*2);ctx.fill();ctx.beginPath();ctx.arc(112,326,11,Math.PI,0);ctx.fill();ctx.restore();ctx.fillStyle=t[2];ctx.beginPath();ctx.roundRect(132,299,158,34,9);ctx.fill();ctx.strokeStyle=t[3];ctx.lineWidth=1.5;ctx.stroke();ctx.textAlign='center';ctx.fillStyle='#ffffff';ctx.font='bold 13px Arial';ctx.fillText('NAMA PENGIRIM',211,316)}else{text(ctx,'HAPPY NEW YEAR',180,130,300,22,t[3],'Georgia');text(ctx,'2027',180,200,300,64,t[3],'Georgia')}b.append(c,document.createTextNode(t[0]));b.onclick=()=>{selected=i;refreshGallery();document.querySelectorAll('.template').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));render()};$('templates').append(b)});
formats.forEach(f=>{const o=document.createElement('option');o.value=f[0];o.textContent=`${f[1]} (${f[2]} × ${f[3]})`;$('format').append(o)});
['sender','recipient','message','format'].forEach(id=>$(id).addEventListener('input',render));
function clear(){version++;photo=null;$('photo').value='';render()}
$('clear').onclick=clear;
$('photo').onchange=()=>{const f=$('photo').files[0];if(!f)return;const v=++version;const url=URL.createObjectURL(f),img=new Image();img.onload=()=>{if(v===version){photo=img;render()}URL.revokeObjectURL(url)};img.onerror=()=>{URL.revokeObjectURL(url);$('status').textContent='Foto tidak dapat dibaca.'};img.src=url};
$('reset').onclick=()=>{background=0;summary.textContent='Pilih Background — '+backgrounds[0];picker.open=false;refreshGallery();$('sender').value='Keluarga Besar';$('recipient').value='';$('message').value='Semoga tahun 2027 membawa kesehatan, kebahagiaan, dan kesuksesan untuk kita semua.';$('format').selectedIndex=0;clear();document.querySelector('.template').click();$('status').textContent='Form direset.'};
$('download').onclick=()=>{const a=document.createElement('a');a.download=`fixweb-2027-${formats.find(f=>f[0]===$('format').value)[0]}.png`;a.href=canvas.toDataURL('image/png');a.click();$('status').textContent='Unduhan diproses.'};
$('share').onclick=async()=>{try{const blob=await new Promise(r=>canvas.toBlob(r,'image/png'));if(!blob)throw Error();const file=new File([blob],'kartu-2027.png',{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:'Kartu Tahun Baru 2027'})}else $('status').textContent='Unduh PNG lalu bagikan melalui aplikasi tujuan.'}catch(e){if(e.name!=='AbortError')$('status').textContent='Berbagi tidak tersedia. Unduh PNG lalu bagikan.'}};render();
})();
