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
['Happy New Year 2027','#061b40','#00102b','#c6ff00','newyear']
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
function newYearCard(c,w,h,t){
 const navy='#061b40',deep='#00102b',lime='#c6ff00',white='#f7f9fc';
 const u=Math.min(w,h),landscape=w/h>=1.35;
 // Latar navy dan kembang api di sisi kiri.
 const bg=c.createLinearGradient(0,0,w,h);bg.addColorStop(0,navy);bg.addColorStop(1,deep);c.fillStyle=bg;c.fillRect(0,0,w,h);
 const fx=landscape?w*.265:w*.5,fy=landscape?h*.31:h*.23,fr=u*(landscape?.245:.19);
 c.save();c.lineCap='round';
 for(let i=0;i<30;i++){
  const a=i*Math.PI*2/30,outer=fr*(.72+((i%4)*.055)),inner=fr*.12;
  c.beginPath();c.moveTo(fx+Math.cos(a)*inner,fy+Math.sin(a)*inner);
  c.quadraticCurveTo(fx+Math.cos(a)*outer*.55,fy+Math.sin(a)*outer*.55,fx+Math.cos(a)*outer,fy+Math.sin(a)*outer);
  c.strokeStyle=i%3===0?lime:white;c.globalAlpha=.95;c.lineWidth=Math.max(1.2,u*.003);c.stroke();
 }
 c.globalAlpha=1;c.fillStyle='#fffbd0';c.shadowColor='#fffbd0';c.shadowBlur=u*.025;c.beginPath();c.arc(fx,fy,u*.012,0,Math.PI*2);c.fill();c.restore();
 // Bintang kecil.
 for(const [x,y,r] of [[.085,.18,.012],[.45,.34,.008],[.12,.51,.011],[.39,.57,.007]]){c.save();c.fillStyle=white;c.shadowColor=white;c.shadowBlur=u*.018;c.beginPath();c.arc(w*x,h*y,u*r,0,Math.PI*2);c.fill();c.restore()}
 // Gelombang dekoratif bagian bawah.
 c.save();c.beginPath();c.moveTo(0,h*.82);c.bezierCurveTo(w*.20,h*.88,w*.30,h*.94,w*.52,h*.93);c.bezierCurveTo(w*.72,h*.92,w*.85,h*.88,w,h*.80);c.lineTo(w,h);c.lineTo(0,h);c.closePath();
 const wave=c.createLinearGradient(0,h*.82,0,h);wave.addColorStop(0,'#f9fbff');wave.addColorStop(1,'#dceaff');c.fillStyle=wave;c.fill();c.restore();
 c.save();c.beginPath();c.moveTo(0,h*.59);c.bezierCurveTo(w*.16,h*.62,w*.30,h*.76,w*.48,h*.84);c.bezierCurveTo(w*.70,h*.94,w*.85,h*.88,w,h*.80);c.lineTo(w,h*.86);c.bezierCurveTo(w*.82,h*.96,w*.62,h*.99,w*.43,h*.88);c.bezierCurveTo(w*.24,h*.77,w*.13,h*.69,0,h*.68);c.closePath();c.fillStyle=lime;c.fill();c.restore();
 // Identitas pengirim di kanan atas: foto + nama + subtitle default.
 const rightX=landscape?w*.60:w*.12,topY=h*(landscape?.13:.08),avatar=Math.min(u*(landscape?.105:.105),w*.12);
 const photoX=rightX+avatar/2,photoY=topY+avatar/2;
 c.save();c.beginPath();c.arc(photoX,photoY,avatar*.53,0,Math.PI*2);c.fillStyle=lime;c.fill();c.beginPath();c.arc(photoX,photoY,avatar*.46,0,Math.PI*2);c.fillStyle=white;c.fill();c.beginPath();c.arc(photoX,photoY,avatar*.43,0,Math.PI*2);c.clip();
 if(photo){const d=avatar*.86,k=Math.max(d/photo.width,d/photo.height);c.drawImage(photo,photoX-photo.width*k/2,photoY-photo.height*k/2,photo.width*k,photo.height*k)}
 else{c.fillStyle='#e8edf4';c.fillRect(photoX-avatar*.45,photoY-avatar*.45,avatar*.9,avatar*.9);c.fillStyle='#718096';c.beginPath();c.arc(photoX,photoY-avatar*.12,avatar*.16,0,Math.PI*2);c.fill();c.beginPath();c.arc(photoX,photoY+avatar*.36,avatar*.29,Math.PI,0);c.fill()}
 c.restore();
 const enteredName=$('sender').value.trim();const name=(!enteredName||enteredName.toLowerCase()==='keluarga besar')?'Nama Pengirim':enteredName,tx=rightX+avatar*1.12,available=w-tx-w*.045;
 let ns=Math.min(u*(landscape?.050:.055),h*.052);c.font=`700 ${ns}px Arial`;while(c.measureText(name).width>available&&ns>10){ns--;c.font=`700 ${ns}px Arial`}
 c.fillStyle=white;c.textAlign='left';c.textBaseline='middle';c.fillText(name,tx,topY+avatar*.34,available);
 c.font=`400 ${Math.max(10,ns*.48)}px Arial`;c.fillStyle='#dce6f4';c.fillText('& Keluarga Besar',tx,topY+avatar*.70,available);
 // Headline dan pesan pada sisi kanan untuk format landscape; susunan vertikal untuk format lain.
 const cx=landscape?w*.745:w*.5,areaW=landscape?w*.47:w*.86;
 const headY=landscape?h*.36:h*.40;
 c.textAlign='center';c.textBaseline='middle';c.fillStyle=white;c.font=`italic ${Math.min(u*.075,h*.105)}px Arial`;c.fillText('Happy',cx,headY,areaW);
 c.font=`700 ${Math.min(u*.125,h*.16)}px Arial`;
 const newSize=Math.min(u*.125,h*.16);c.fillStyle=white;c.fillText('New',cx-(landscape?areaW*.17:0),headY+newSize*.88,areaW*.55);
 c.fillStyle=lime;c.fillText('Year',cx+(landscape?areaW*.20:0),headY+newSize*.88,areaW*.55);
 const yearY=headY+newSize*1.75;c.fillStyle=white;c.font=`300 ${Math.min(u*.068,h*.085)}px Arial`;c.fillText('2 0 2 7',cx,yearY,areaW*.85);
 const msg=$('message').value.trim()||'Semoga tahun baru membawa harapan baru, kesehatan, dan pencapaian gemilang.';
 const msgTop=yearY+u*.085,msgBottom=landscape?h*.77:h*.76,maxW=areaW*.94;let size=Math.min(u*.040,h*.047),lines=[];
 do{c.font=`italic ${size}px Arial`;lines=wrap(c,msg,maxW);if(lines.length*size*1.35<=msgBottom-msgTop)break;size-=1}while(size>10);
 c.font=`italic ${size}px Arial`;c.fillStyle=white;c.textAlign='center';c.textBaseline='middle';
 const lh=size*1.35,total=lines.length*lh,start=msgTop+Math.max(0,(msgBottom-msgTop-total)/2)+lh/2;
 lines.forEach((line,i)=>c.fillText(line,cx,start+i*lh,maxW));
 // Footer penerima pada bidang putih bawah.
 const recipient=$('recipient').value.trim();if(recipient){c.fillStyle='#10213b';c.textAlign='left';c.textBaseline='middle';c.font=`500 ${Math.max(11,u*.033)}px Arial`;c.fillText('Kepada: '+recipient,w*.045,h*.945,w*.90)}
}
function render(){const f=formats.find(x=>x[0]===$('format').value)||formats[0];const [,,w,h]=f;canvas.width=w;canvas.height=h;const c=canvas.getContext('2d'),t=themes[selected],u=Math.min(w,h),accent=t[3];art(c,w,h,t);
if(t[4]==='newyear'){newYearCard(c,w,h,t)}
else if(t[4]==='formal'){
 // One consistent formal layout for all 12 color palettes.
 const white='#f7f9fc',soft='#d5deea',line='#8190a6';
 formalBackground(c,w,h,t);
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
 const avatar=Math.min(u*.145,h*.105,w*.19),ax=w*.5-avatar*.95,ay=h*.875;
 const outerR=avatar*.53,innerR=avatar*.485;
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
 const nameX=ax+avatar*.63,nameW=Math.min(w*.47,w-nameX-padX),pillH=avatar*.76,pillX=nameX-avatar*.10,pillW=nameW+avatar*.12,pillY=ay-pillH/2;
 c.save();c.shadowColor='rgba(0,0,0,.32)';c.shadowBlur=u*.012;c.shadowOffsetY=u*.004;
 const radius=pillH*.24;c.beginPath();c.moveTo(pillX+radius,pillY);c.lineTo(pillX+pillW-radius,pillY);c.quadraticCurveTo(pillX+pillW,pillY,pillX+pillW,pillY+radius);c.lineTo(pillX+pillW,pillY+pillH-radius);c.quadraticCurveTo(pillX+pillW,pillY+pillH,pillX+pillW-radius,pillY+pillH);c.lineTo(pillX+radius,pillY+pillH);c.quadraticCurveTo(pillX,pillY+pillH,pillX,pillY+pillH-radius);c.lineTo(pillX,pillY+radius);c.quadraticCurveTo(pillX,pillY,pillX+radius,pillY);c.closePath();
 // Latar label memakai warna gelap tema; garis tepi memakai aksen tema, bukan putih.
 c.fillStyle=t[2];c.fill();c.shadowColor='transparent';c.strokeStyle=accent;c.lineWidth=Math.max(2,u*.0025);c.stroke();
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
themes.forEach((t,i)=>{const b=document.createElement('button');b.type='button';b.className='template';b.setAttribute('aria-pressed',String(i===0));const c=document.createElement('canvas');c.width=360;c.height=360;const ctx=c.getContext('2d');art(ctx,360,360,t);if(t[4]==='newyear'){newYearCard(ctx,360,360,t)}else if(t[4]==='formal'){formalBackground(ctx,360,360,t);ctx.fillStyle='#d5deea';ctx.textAlign='center';ctx.font='12px Arial';ctx.fillText('Kepada:',180,43);ctx.fillStyle='#f7f9fc';ctx.font='bold 17px Arial';ctx.fillText('NAMA PENERIMA',180,67);ctx.strokeStyle='#8190a6';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(18,91);ctx.lineTo(342,91);ctx.stroke();ctx.font='600 22px Arial';ctx.fillText('Selamat Tahun Baru',180,130);ctx.font='bold 34px Arial';ctx.fillText('2027',180,170);ctx.fillStyle='#d5deea';ctx.font='13px Arial';ctx.fillText('Isi ucapan yang mudah dibaca',180,220);ctx.beginPath();ctx.moveTo(18,275);ctx.lineTo(342,275);ctx.stroke();ctx.save();ctx.beginPath();ctx.arc(112,316,25,0,Math.PI*2);ctx.fillStyle=t[3];ctx.fill();ctx.beginPath();ctx.arc(112,316,23,0,Math.PI*2);ctx.fillStyle=t[2];ctx.fill();ctx.beginPath();ctx.arc(112,316,21,0,Math.PI*2);ctx.clip();ctx.fillStyle='#e8edf4';ctx.fillRect(94,298,36,36);ctx.fillStyle='#7d8999';ctx.beginPath();ctx.arc(112,309,6,0,Math.PI*2);ctx.fill();ctx.beginPath();ctx.arc(112,326,11,Math.PI,0);ctx.fill();ctx.restore();ctx.fillStyle=t[2];ctx.beginPath();ctx.roundRect(132,299,158,34,9);ctx.fill();ctx.strokeStyle=t[3];ctx.lineWidth=1.5;ctx.stroke();ctx.textAlign='center';ctx.fillStyle='#ffffff';ctx.font='bold 13px Arial';ctx.fillText('NAMA PENGIRIM',211,316)}else{text(ctx,'HAPPY NEW YEAR',180,130,300,22,t[3],'Georgia');text(ctx,'2027',180,200,300,64,t[3],'Georgia')}b.append(c,document.createTextNode(t[0]));b.onclick=()=>{selected=i;document.querySelectorAll('.template').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));render()};$('templates').append(b)});
formats.forEach(f=>{const o=document.createElement('option');o.value=f[0];o.textContent=`${f[1]} (${f[2]} × ${f[3]})`;$('format').append(o)});
['sender','recipient','message','format'].forEach(id=>$(id).addEventListener('input',render));
function clear(){version++;photo=null;$('photo').value='';render()}
$('clear').onclick=clear;
$('photo').onchange=()=>{const f=$('photo').files[0];if(!f)return;const v=++version;const url=URL.createObjectURL(f),img=new Image();img.onload=()=>{if(v===version){photo=img;render()}URL.revokeObjectURL(url)};img.onerror=()=>{URL.revokeObjectURL(url);$('status').textContent='Foto tidak dapat dibaca.'};img.src=url};
$('reset').onclick=()=>{$('sender').value='Keluarga Besar';$('recipient').value='';$('message').value='Semoga tahun 2027 membawa kesehatan, kebahagiaan, dan kesuksesan untuk kita semua.';$('format').selectedIndex=0;clear();document.querySelector('.template').click();$('status').textContent='Form direset.'};
$('download').onclick=()=>{const a=document.createElement('a');a.download=`fixweb-2027-${formats.find(f=>f[0]===$('format').value)[0]}.png`;a.href=canvas.toDataURL('image/png');a.click();$('status').textContent='Unduhan diproses.'};
$('share').onclick=async()=>{try{const blob=await new Promise(r=>canvas.toBlob(r,'image/png'));if(!blob)throw Error();const file=new File([blob],'kartu-2027.png',{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:'Kartu Tahun Baru 2027'})}else $('status').textContent='Unduh PNG lalu bagikan melalui aplikasi tujuan.'}catch(e){if(e.name!=='AbortError')$('status').textContent='Berbagi tidak tersedia. Unduh PNG lalu bagikan.'}};render();
})();
