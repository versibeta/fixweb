(()=>{'use strict';
const $=id=>document.getElementById(id);
const themes=[
['Golden Luxury','#101018','#594019','#f8d78c','fire'],['Midnight Blue','#071a40','#2563a0','#dbeafe','fire'],['Royal Red','#400b15','#9f1239','#ffd6a0','frame'],['Pure Elegance','#fffdf7','#e8dfcc','#74572b','frame'],['Emerald Prestige','#062b24','#087f5b','#f8d78c','geo'],['Corporate Modern','#102342','#346b9b','#e0f2fe','geo'],['Family Memories','#4b2925','#bc8061','#fff1d6','frame'],['Neon Future','#180c39','#6b21a8','#67e8f9','geo'],['Monochrome','#111111','#525252','#ffffff','frame'],['New Horizon','#39284b','#df8547','#fff0c4','sun'],['Business Branding','#172b3a','#356a77','#f5e4b8','geo'],['Festive Celebration','#4b125c','#b91c64','#ffdf85','confetti'],['Formal Elegance','#071a32','#24496b','#e5edf5','formal']];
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
function formalBackground(c,w,h){
 const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,'#062b61');g.addColorStop(.48,'#031b40');g.addColorStop(1,'#00132f');c.fillStyle=g;c.fillRect(0,0,w,h);
 // Pita lengkung biru-perak di sudut kiri atas.
 c.save();c.lineCap='round';
 let rg=c.createLinearGradient(0,0,w*.42,h*.22);rg.addColorStop(0,'#0b5eb4');rg.addColorStop(.55,'#8fb9e8');rg.addColorStop(1,'#dcecff');
 c.strokeStyle=rg;c.lineWidth=Math.min(w,h)*.022;c.beginPath();c.moveTo(-w*.08,h*.22);c.bezierCurveTo(w*.04,h*.02,w*.17,-h*.06,w*.43,-h*.08);c.stroke();
 c.strokeStyle='rgba(83,153,226,.55)';c.lineWidth=Math.min(w,h)*.055;c.beginPath();c.moveTo(-w*.12,h*.29);c.bezierCurveTo(w*.02,h*.05,w*.20,-h*.05,w*.47,-h*.09);c.stroke();
 // Pita lengkung berlapis di bagian bawah, menyisakan ruang aman untuk teks penerima.
 const y=h*1.03;c.lineWidth=Math.min(w,h)*.035;rg=c.createLinearGradient(0,h*.82,w,h);rg.addColorStop(0,'#06458b');rg.addColorStop(.45,'#d9e8fa');rg.addColorStop(.72,'#6da4dc');rg.addColorStop(1,'#073c7b');
 c.strokeStyle=rg;c.beginPath();c.moveTo(-w*.08,h*.99);c.bezierCurveTo(w*.24,h*.84,w*.63,h*.91,w*1.08,h*.69);c.stroke();
 c.strokeStyle='rgba(7,83,157,.9)';c.lineWidth=Math.min(w,h)*.075;c.beginPath();c.moveTo(-w*.08,h*1.04);c.bezierCurveTo(w*.25,h*.88,w*.69,h*.97,w*1.08,h*.73);c.stroke();
 c.restore();
}
function render(){const f=formats.find(x=>x[0]===$('format').value)||formats[0];const [,,w,h]=f;canvas.width=w;canvas.height=h;const c=canvas.getContext('2d'),t=themes[selected],u=Math.min(w,h),accent=t[3];art(c,w,h,t);
if(t[4]==='formal'){
 // Formal card closely follows the supplied reference: solid navy, clean typography,
 // generous top/bottom breathing room, sender identity above and recipient below.
 const navy='#192840',white='#f7f9fc',soft='#d5deea',line='#8190a6';
 formalBackground(c,w,h);
 const u=Math.min(w,h),sender=$('sender').value.trim(),rec=$('recipient').value.trim(),msg=$('message').value.trim();
 const padX=w*.05, logoSize=Math.min(u*.205,h*.145,w*.24), logoTop=h*.045;
 // Logo frame; uploaded image is fitted inside without cropping.
 c.save();c.strokeStyle=line;c.lineWidth=Math.max(2,u*.003);c.beginPath();c.roundRect(w/2-logoSize/2,logoTop,logoSize,logoSize,u*.027);c.stroke();
 if(photo){const inner=logoSize*.78,k=Math.min(inner/photo.width,inner/photo.height),dw=photo.width*k,dh=photo.height*k;c.drawImage(photo,w/2-dw/2,logoTop+logoSize/2-dh/2,dw,dh)}
 else{c.strokeStyle=soft;c.lineWidth=Math.max(2,u*.006);c.lineJoin='round';const x=w/2,y=logoTop+logoSize/2,iw=logoSize*.34,ih=logoSize*.30;c.beginPath();c.roundRect(x-iw/2,y-ih/2,iw,ih,u*.012);c.stroke();c.beginPath();c.arc(x+iw*.20,y-ih*.18,iw*.055,0,Math.PI*2);c.stroke();c.beginPath();c.moveTo(x-iw*.4,y+ih*.28);c.lineTo(x-iw*.12,y+ih*.02);c.lineTo(x+iw*.04,y+ih*.15);c.lineTo(x+iw*.18,y+ih*.02);c.lineTo(x+iw*.4,y+ih*.28);c.stroke()}
 c.restore();
 const senderY=logoTop+logoSize+h*.045; c.fillStyle=white;c.textAlign='center';c.textBaseline='middle';let senderSize=Math.min(u*.050,h*.050);c.font=`700 ${senderSize}px Arial`;while(sender&&c.measureText(sender.toUpperCase()).width>w*.86&&senderSize>12){senderSize--;c.font=`700 ${senderSize}px Arial`}c.fillText(sender.toUpperCase(),w/2,senderY,w*.88);
 const dividerY=h*.285;c.strokeStyle=line;c.lineWidth=Math.max(2,u*.0025);c.beginPath();c.moveTo(padX,dividerY);c.lineTo(w-padX,dividerY);c.stroke();
 const titleY=h*.375;let titleSize=Math.min(u*.070,h*.060);c.fillStyle=white;c.font=`600 ${titleSize}px Arial`;while(c.measureText('Selamat Tahun Baru').width>w*.88&&titleSize>12){titleSize--;c.font=`600 ${titleSize}px Arial`}c.fillText('Selamat Tahun Baru',w/2,titleY,w*.89);
 const yearY=h*.465;let yearSize=Math.min(u*.105,h*.095);c.font=`700 ${yearSize}px Arial`;c.fillText('2027',w/2,yearY,w*.8);
 // Body font follows the reference: clear, medium-large and comfortably spaced.
 const msgTop=h*.555,msgBottom=h*.755,maxW=w*.80;let msgSize=Math.min(u*.050,h*.046),lines=[];
 do{c.font=`400 ${msgSize}px Arial`;lines=wrap(c,msg,maxW);if(lines.length*msgSize*1.48<=msgBottom-msgTop)break;msgSize-=1}while(msgSize>12);
 c.font=`400 ${msgSize}px Arial`;c.fillStyle=soft;c.textAlign='center';c.textBaseline='middle';const lineH=msgSize*1.48,totalH=lines.length*lineH;let bodyY=msgTop+Math.max(0,(msgBottom-msgTop-totalH)/2)+lineH/2;lines.forEach((ln,i)=>c.fillText(ln,w/2,bodyY+i*lineH,maxW));
 // Recipient remains the final element, with breathing room above and below.
 const recipientLineY=h*.825;c.strokeStyle=line;c.lineWidth=Math.max(2,u*.0025);c.beginPath();c.moveTo(padX,recipientLineY);c.lineTo(w-padX,recipientLineY);c.stroke();
 if(rec){c.fillStyle=soft;c.font=`400 ${Math.min(u*.043,h*.038)}px Arial`;c.fillText('Kepada:',w/2,h*.885,w*.8);let rs=Math.min(u*.060,h*.055);c.font=`700 ${rs}px Arial`;while(c.measureText(rec.toUpperCase()).width>w*.88&&rs>12){rs--;c.font=`700 ${rs}px Arial`}c.fillStyle=white;c.fillText(rec.toUpperCase(),w/2,h*.945,w*.90)}
} else {
 text(c,'HAPPY NEW YEAR',w/2,h*.28,w*.83,u*.065,accent,'Georgia');text(c,'2027',w/2,h*.40,w*.8,u*.15,accent,'Georgia');let top=h*.49;
 if(photo){const s=Math.min(u*.17,h*.15);c.save();c.beginPath();c.arc(w/2,top+s/2,s/2,0,Math.PI*2);c.clip();const k=Math.max(s/photo.width,s/photo.height);c.drawImage(photo,w/2-photo.width*k/2,top+s/2-photo.height*k/2,photo.width*k,photo.height*k);c.restore();top+=s+h*.015}
 const rec=$('recipient').value.trim();if(rec){text(c,'Untuk: '+rec,w/2,top+h*.025,w*.8,u*.035,accent);top+=h*.065}
 const msg=$('message').value.trim(),bottom=h*.79;let size=u*.035,lines=[];do{c.font=`${size}px Arial`;lines=wrap(c,msg,w*.78);if(lines.length*size*1.3<=bottom-top)break;size-=1}while(size>10);c.font=`${size}px Arial`;c.fillStyle=accent;c.textAlign='center';c.textBaseline='middle';const y=top+Math.max(0,(bottom-top-lines.length*size*1.3)/2);lines.forEach((l,i)=>c.fillText(l,w/2,y+(i+.5)*size*1.3,w*.8));text(c,$('sender').value.trim(),w/2,h*.87,w*.8,u*.038,accent);text(c,'fixweb.id',w/2,h*.95,w*.5,u*.018,accent);
}
$('size').textContent=`${f[1]} · ${w} × ${h} px`;$('share').textContent='Bagikan ke '+f[1];}
themes.forEach((t,i)=>{const b=document.createElement('button');b.type='button';b.className='template';b.setAttribute('aria-pressed',String(i===0));const c=document.createElement('canvas');c.width=360;c.height=360;const ctx=c.getContext('2d');art(ctx,360,360,t);if(t[4]==='formal'){formalBackground(ctx,360,360);ctx.strokeStyle='#dce8f7';ctx.lineWidth=1.5;ctx.strokeRect(145,14,70,70);ctx.fillStyle='#f7f9fc';ctx.textAlign='center';ctx.font='bold 15px Arial';ctx.fillText('NAMA PENGIRIM',180,105);ctx.beginPath();ctx.moveTo(18,128);ctx.lineTo(342,128);ctx.stroke();ctx.font='600 22px Arial';ctx.fillText('Selamat Tahun Baru',180,165);ctx.font='bold 34px Arial';ctx.fillText('2027',180,207);ctx.fillStyle='#d5deea';ctx.font='14px Arial';ctx.fillText('Isi ucapan yang mudah dibaca',180,252);ctx.beginPath();ctx.moveTo(18,285);ctx.lineTo(342,285);ctx.stroke();ctx.font='13px Arial';ctx.fillText('Kepada:',180,310);ctx.fillStyle='#f7f9fc';ctx.font='bold 17px Arial';ctx.fillText('NAMA PENERIMA',180,338)}else{text(ctx,'HAPPY NEW YEAR',180,130,300,22,t[3],'Georgia');text(ctx,'2027',180,200,300,64,t[3],'Georgia')}b.append(c,document.createTextNode(t[0]));b.onclick=()=>{selected=i;document.querySelectorAll('.template').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));render()};$('templates').append(b)});
formats.forEach(f=>{const o=document.createElement('option');o.value=f[0];o.textContent=`${f[1]} (${f[2]} × ${f[3]})`;$('format').append(o)});
['sender','recipient','message','format'].forEach(id=>$(id).addEventListener('input',render));
function clear(){version++;photo=null;$('photo').value='';render()}
$('clear').onclick=clear;
$('photo').onchange=()=>{const f=$('photo').files[0];if(!f)return;const v=++version;const url=URL.createObjectURL(f),img=new Image();img.onload=()=>{if(v===version){photo=img;render()}URL.revokeObjectURL(url)};img.onerror=()=>{URL.revokeObjectURL(url);$('status').textContent='Foto tidak dapat dibaca.'};img.src=url};
$('reset').onclick=()=>{$('sender').value='Keluarga Besar';$('recipient').value='';$('message').value='Semoga tahun 2027 membawa kesehatan, kebahagiaan, dan kesuksesan untuk kita semua.';$('format').selectedIndex=0;clear();document.querySelector('.template').click();$('status').textContent='Form direset.'};
$('download').onclick=()=>{const a=document.createElement('a');a.download=`fixweb-2027-${formats.find(f=>f[0]===$('format').value)[0]}.png`;a.href=canvas.toDataURL('image/png');a.click();$('status').textContent='Unduhan diproses.'};
$('share').onclick=async()=>{try{const blob=await new Promise(r=>canvas.toBlob(r,'image/png'));if(!blob)throw Error();const file=new File([blob],'kartu-2027.png',{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:'Kartu Tahun Baru 2027'})}else $('status').textContent='Unduh PNG lalu bagikan melalui aplikasi tujuan.'}catch(e){if(e.name!=='AbortError')$('status').textContent='Berbagi tidak tersedia. Unduh PNG lalu bagikan.'}};render();
})();
