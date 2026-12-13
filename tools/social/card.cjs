// Render at double resolution for antialiasing, then export an exact 1200 x 630 JPEG.
module.exports = async function card({design,seed,logo,paths,route}) {
  const [series,title,icon,hue,subtitle] = design;
  const canvas = document.createElement('canvas');
  canvas.width=2400; canvas.height=1260;
  const ctx=canvas.getContext('2d');
  ctx.scale(2,2);
  const tau=Math.PI*2;
  const color=(light,alpha=1,shift=0)=>'hsla('+(hue+shift)+',90%,'+light+'%,'+alpha+')';
  function glow(x,y,r,fill) {
    const g=ctx.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,fill);g.addColorStop(1,'transparent');
    ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r);
  }
  ctx.fillStyle='#080d18';ctx.fillRect(0,0,1200,630);
  glow(977,283,600,color(42,.49));glow(400,700,630,color(37,.21,33));
  for(let x=640;x<1200;x+=24)for(let y=0;y<630;y+=24){
    ctx.fillStyle=color(89,.15);ctx.fillRect(x,y,1.7,1.7);
  }
  const image=async src=>{
    const im=new Image();im.src=src;await im.decode();return im;
  };
  const cube=await image(logo);
  ctx.drawImage(cube,65,52,64,64);
  ctx.fillStyle='#fff';ctx.font='800 29px Arial';ctx.fillText('ROBBIE CALVIN',146,95);
  ctx.fillStyle=color(77);ctx.fillText('.',146+ctx.measureText('ROBBIE CALVIN').width,95);
  // A continuous parametric ribbon gives each route its own silhouette.
  ctx.save();ctx.translate(935,308);ctx.rotate((seed%180)*Math.PI/180);
  const petals=3+seed%5,phase=(seed%123)*.05;
  for(let j=0;j<55;j++){
    const u=j/54;
    ctx.beginPath();
    for(let k=0;k<=350;k++){
      const a=k/350*tau;
      const r=195+u*76+(24+u*14)*Math.sin(petals*a+phase+u*2.5)+13*Math.cos(3*a-u*3);
      ctx.lineTo(r*Math.cos(a),r*Math.sin(a));
    }
    ctx.closePath();ctx.strokeStyle=color(68+19*Math.sin(u*4),.19+.38*u,40*u-20);
    ctx.lineWidth=.85;ctx.stroke();
  }
  ctx.restore();
  glow(935,308,214,color(49,.8));
  if(!route) ctx.drawImage(cube,784,157,302,302);
  else {
    ctx.save();ctx.translate(935,308);
    if(route.startsWith('blog/podcast/')){
      for(let i=-26;i<=26;i++){
        const h=12+Math.abs(Math.sin(i*seed))*99;
        ctx.fillStyle=color(79,.7);ctx.fillRect(i*9,-h/2,4,h);
      }
    }
    // Layered glass tile, with a recessed edge and a page-specific glyph.
    for(let k=2;k>=0;k--){
      ctx.save();ctx.rotate(k*(seed%2?-.115:.115));ctx.translate(k*11,k*8);
      const glass=ctx.createLinearGradient(-150,-155,136,160);
      glass.addColorStop(0,color(k?57:43,k?.43:.98));
      glass.addColorStop(.56,color(17,.98,10));
      glass.addColorStop(1,color(k?37:25,.95,32));
      ctx.beginPath();ctx.roundRect(-144,-144,288,288,65);
      ctx.fillStyle=glass;ctx.fill();
      ctx.lineWidth=k?2:3;ctx.strokeStyle=color(87,k?.44:.92);ctx.stroke();
      ctx.restore();
    }
    const svg='<svg xmlns="http://www.w3.org/2000/svg" width="480" height="480" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">'+paths+'</svg>';
    const glyph=await image('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg));
    ctx.shadowColor=color(63);ctx.shadowBlur=42;ctx.drawImage(glyph,-91,-91,182,182);
    ctx.restore();
  }
  function set(size,weight=700,spacing=-.025) {
    ctx.font=weight+' '+size+'px "Avenir Next", Arial, sans-serif';
    ctx.letterSpacing=spacing*size+'px';
  }
  function fit(text,max,lines,limit=593,weight=700){
    for(let size=max;size>=24;size-=1){
      set(size,weight);
      const rows=[''];
      for(const word of text.split(/\s+/)){
        const test=(rows.at(-1)+' '+word).trim();
        if(ctx.measureText(test).width<=limit)rows[rows.length-1]=test;
        else rows.push(word);
      }
      if(rows.length*size*1.05<=292&&rows.length<=lines&&rows.every(r=>r&&ctx.measureText(r).width<=limit))return {rows,size};
    }
    throw Error('Title overflow: '+text);
  }
  const head=fit(title,82,subtitle?2:4);
  const sub=subtitle?fit(subtitle,34,3,570,600):null;
  const height=head.rows.length*head.size*1.05+(sub?sub.size*1.19*sub.rows.length+19:0);
  let y=332-height/2+8;
  if(y<181)throw Error('Block overflow: '+title);
  let sz=23;set(sz,700,.085);
  while(ctx.measureText(series.toUpperCase()).width>608)set(--sz,700,.085);
  ctx.fillStyle=color(77);ctx.fillText(series.toUpperCase(),67,y);
  y+=25;
  set(head.size);
  for(const [n,row] of head.rows.entries()){
    ctx.fillStyle=n===head.rows.length-1&&n>0?color(80):'#f8faff';
    ctx.fillText(row,64,y+head.size*.79);y+=head.size*1.05;
  }
  if(sub){
    set(sub.size,600);ctx.fillStyle='#d9e3f3';y+=14;
    for(const row of sub.rows){ctx.fillText(row,67,y+sub.size*.78);y+=sub.size*1.19}
  }
  if(y>537)throw Error('Footer collision: '+title);
  ctx.fillStyle=color(70);ctx.fillRect(68,562,42,4);
  ctx.fillStyle='#c1d1e4';set(25,600,.01);ctx.fillText('robbiecalvin.com',126,572);
  const output=document.createElement('canvas'); output.width=1200;output.height=630;
  const dest=output.getContext('2d');dest.imageSmoothingQuality='high';dest.drawImage(canvas,0,0,1200,630);
  return output.toDataURL('image/jpeg',.93).split(',')[1];
};
