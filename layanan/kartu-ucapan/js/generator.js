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
 c.strokeStyle=accent;
 c.fillStyle=accent;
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
     const a=i*Math.PI/10;
     c.beginPath();
     c.moveTo(w*x+Math.cos(a)*u*r*.2,h*y+Math.sin(a)*u*r*.2);
     c.lineTo(w*x+Math.cos(a)*u*r,h*y+Math.sin(a)*u*r);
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
