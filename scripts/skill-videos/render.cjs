// Offline animation source. See README.md in this directory.
const { createCanvas, loadImage } = require("@napi-rs/canvas");
const { createElement } = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const icons = require("lucide-react");
const fs = require("node:fs");
const path = require("node:path");
const { spawn } = require("node:child_process");
const { once } = require("node:events");
const scenes = require("../../components/skills/video-scenes.json");
const root = path.resolve(__dirname, "../..");
const out = path.join(root, "public/skill-videos");
const catalog = fs.readFileSync(path.join(root, "components/skills/catalog.ts"), "utf8");
const names = Object.fromEntries(Array.from(catalog.matchAll(/\{ id: "([\w-]+)", name: "([^"]+)"/g), m => [m[1], m[2]]));
const W = 1152, H = 648, FPS = 20, beat = 6;
const ink = "#0a1936", blue = "#075ed0", mist = "#e8f2ff", snow = "#f6f9ff", muted = "#465d81", line = "#d8e4f6", white = "#fff";
const surface = createCanvas(W,H), background = createCanvas(W,H);
let ctx = surface.getContext("2d");
const clamp = x => Math.max(0, Math.min(1,x));
const ease = x => 1 - (1-clamp(x))**4;
const smooth = x => clamp(x)**2 * (3-2*clamp(x));
const tiles = new Map();

function rect(x,y,w,h,r,fill,border,stroke=2) {
  ctx.beginPath(); ctx.roundRect(x,y,w,h,r);
  if(fill){ctx.fillStyle=fill;ctx.fill()}
  if(border){ctx.strokeStyle=border;ctx.lineWidth=stroke;ctx.stroke()}
}
function circle(x,y,r,color) {
  ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=color;ctx.fill();
}
function gradient(x,y,w,h,from,to) {
  const g=ctx.createLinearGradient(x,y,x+w,y+h);g.addColorStop(0,from);g.addColorStop(1,to);return g;
}
function text(str,x,y,size,color=ink,weight=600,align="left",width=1060) {
  ctx.save();ctx.textAlign=align;ctx.textBaseline="middle";ctx.fillStyle=color;
  ctx.font=weight+" "+size+"px 'Segoe UI', sans-serif";
  const len=ctx.measureText(str).width;
  if(len>width)ctx.font=weight+" "+Math.floor(size*width/len)+"px 'Segoe UI', sans-serif";
  ctx.fillText(str,x,y-2);ctx.restore();
}
function alpha(a,fn) {
  if(a<=0)return;ctx.save();ctx.globalAlpha*=clamp(a);fn();ctx.restore();
}
async function loadSymbols(items) {
  for(const name of items)for(const color of [blue,white]){
    const key=name+color;
    if(tiles.has(key))continue;
    const svg=renderToStaticMarkup(createElement(icons[name],{size:150,color,strokeWidth:1.8}));
    tiles.set(key,await loadImage(Buffer.from(svg)));
  }
}
function icon(name,x,y,size,color=blue) {
  ctx.drawImage(tiles.get(name+color),x-size/2,y-size/2,size,size);
}
function card(x,y,w,h,r=25,fill=white) {
  rect(x,y+8,w,h,r,"#adc5ec4a");
  rect(x,y,w,h,r,fill,"#ffffffbd");
}
function base(name,lang) {
  ctx=background.getContext("2d");
  rect(0,0,W,H,0,gradient(0,0,W,H,"#f8fbff","#deebff"));
  for(const [x,y,r,c] of [[40,470,410,"#bdefff"],[1050,320,460,"#bcd4ff"],[670,580,340,"#d7dcff"]]){
    const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,c);g.addColorStop(1,c+"00");circle(x,y,r,g);
  }
  for(const [x,y] of [[65,217],[1086,460],[34,405],[1102,238]])icon("Sparkle",x,y,18);
  rect(52,33,44,44,14,blue);text("D",74,56,26,white,700,"center");
  text("Depup Studio",110,56,27,ink,650);
  text("/",305,56,25,muted,400);
  text(name,336,56,26,blue,600,"left",568);
  rect(930,34,170,42,21,"#ffffffbb");
  text(lang==="id"?"SIMULASI":"SIMULATION",1015,56,18,blue,700,"center");
  ctx=surface.getContext("2d");
}
function meter(x,y,w,p) {
  rect(x,y,w,8,4,"#c5d9f4");
  if(p>.005)rect(x,y,w*clamp(p),8,4,gradient(x,y,w,0,"#0759c9","#2699ff"));
}
function pointer(x,y,t) {
  const pulse=clamp((t-1.2)/.78);
  if(pulse>0&&pulse<1)alpha(1-pulse,()=>circle(x,y,pulse*55,blue));
  alpha(Math.min(1,t*3,4-t),()=>{
    ctx.save();ctx.translate(x+90*(1-ease(t/1.25)),y+60*(1-ease(t/1.25)));
    const scale=1-0.18*Math.sin(pulse*Math.PI);ctx.scale(scale,scale);
    ctx.beginPath();ctx.moveTo(0,0);
    for(const [a,b] of [[37,20],[22,24],[33,43],[22,49],[12,29],[1,40]])ctx.lineTo(a,b);
    ctx.closePath();ctx.fillStyle=ink;ctx.fill();ctx.lineWidth=3;ctx.strokeStyle=white;ctx.stroke();ctx.restore();
  });
}
function frameData(key,lang) {
  const scene=scenes[key], [labels,titles]=scene[lang];
  const values=scene.values.map(s=>s.split("~")[lang==="id"?0:1]||s);
  if(!names[key]||[values,labels,titles,scene.icons].some(a=>a.length!==3))throw Error(key);
  return {key,lang,values,labels,titles,icons:scene.icons,type:scene.type};
}

function timeline(d,n,u) {
  const x=682, y=249;
  rect(x-2,y,4,222,2,"#bed3f1");
  if(n)rect(x-2,y,4,111*(n-1+ease(u/1.1)),2,blue);
  for(let i=0;i<3;i++){
    const yy=y+111*i, active=i===n, prior=i<n;
    const f=active?ease(u/.82):0;
    const a=prior?1:active ? .64+.36*f : .78;
    alpha(a,()=>{
      if(active)rect(x-40,yy-45,450,90,23,white);
      circle(x,yy,25,i<=n?blue:white);
      icon(prior?"Check":d.icons[i],x,yy,28,i<=n?white:blue);
      text(d.labels[i],x+49-f*4,yy+1,29,active?ink:muted,active?700:550,"left",336);
      if(active)meter(x+45,yy+26,317,u/beat);
    });
  }
}
function links(d,n,u) {
  const centers=[234,576,918];
  for(let i=0;i<2;i++){
    const x=centers[i]+126;
    rect(x,348,90,6,3,"#b0c9ef");
    const f=i<n?1:i===n?smooth((u-1)/3.9):0;
    if(f>0){rect(x,348,90*f,6,3,blue);circle(x+90*f,351,8,blue)}
  }
  for(let i=0;i<3;i++){
    const x=centers[i], active=i===n;
    const y=344+(active?9*(1-ease(u/1.3)):13);
    alpha(i<=n?1:.76,()=>{
      card(x-134,y-137,268,274,32,active?gradient(x-95,y-137,190,274,"#237df0","#0747ae"):white);
      const scale=active?ease(u/.92):1;
      circle(x,y-54,48,active?"#ffffff26":mist);
      icon(d.icons[i],x,y-54,54*(.7+scale*.3),active?white:blue);
      text(d.values[i],x,y+39,40,active?white:ink,700,"center",225);
      text(d.labels[i],x,y+95,24,active?white:muted,550,"center",235);
      if(i<n){circle(x+100,y-102,17,mist);icon("Check",x+100,y-102,22)}
      if(active)alpha(.7*(1-(u%2)/2),()=>rect(x-135-(u%2)*6,y-138-(u%2)*6,270+(u%2)*12,276+(u%2)*12,33,null,"#4f9dff",3));
    });
  }
}
function phone(d,n,u) {
  const turn=d.key==="android-compose" ? Math.PI/2*(n===1?smooth(u/1.2):n===2?1:0):0;
  ctx.save();ctx.translate(338,366);ctx.rotate(turn);
  rect(-122,-193,244,386,38,ink);rect(-112,-182,224,364,31,white);rect(-36,-170,72,10,6,ink);
  ctx.rotate(-turn);
  const k=Math.abs(Math.cos(turn));
  const y=-28-17*k;
  circle(0,y,55,mist);
  icon(d.icons[n],0,y,62*ease(u/.66));
  text(d.values[n],0,y+93,36,ink,700,"center",195);
  alpha(k,()=>{rect(-78,105,156,40,18,blue);icon(n===2?"Check":"ArrowRight",0,125,26,white)});
  ctx.restore();
  alpha(k,()=>pointer(378,490,u));
  if(d.key==="ios-development"&&n>0){
    const x=129+ease(u/1.5)*26;
    rect(x-55,304,110,66,18,white);text("A",x,337,35,muted,700,"center");
    rect(x-32,336,64,4,2,blue);
  }
}
function paper(d,n,u) {
  const x=139,y=197;
  ctx.save();ctx.translate(338,369);ctx.rotate(-.1);card(-181,-163,363,317,21,"#edf5ff");ctx.restore();
  card(x,y,398,335,22);
  icon(d.icons[n],x+54,y+54,47);
  text(d.key==="document-intelligence"?"PDF":d.key==="technical-docs-and-adr"?"ADR":d.key==="ai-video-production"?"VIDEO":"DOC",x+340,y+54,23,blue,700,"right");
  for(const [i,w] of [316,237,300,178].entries())rect(x+39,y+[103,128,258,281][i],w,10,5,"#dfebfa");
  const f=ease((u-.18)/1.1);
  if(f>0)rect(x+28,y+156,341*f,77,14,mist);
  const v=d.values[n];
  text(v.slice(0,Math.ceil(v.length*ease(u/1.45))),x+49,y+194,41,blue,700,"left",292);
  if(d.key==="document-intelligence"&&n===2){
    const dx=x+220+68*smooth((u-1)/3);
    circle(dx,y+198,56,blue);circle(dx,y+198,50,white);text("1?0",dx,y+198,38,blue,700,"center");
    ctx.save();ctx.translate(dx+32,y+235);ctx.rotate(-.65);rect(0,0,11,58,6,blue);ctx.restore();
  }else pointer(x+308,y+204,u);
}
function page(d,n,u) {
  const web=d.key==="web-ui-design", focus=d.key==="accessibility-engineering", panel=d.key==="ui-component-motion";
  const w=web?(n===0?290:n===1?290+204*ease(u/1.8):494-204*smooth((u-1)/2.8)):488;
  const x=338-w/2,y=202;
  card(x,y,w,328,22);
  for(let j=0;j<3;j++)circle(x+30+20*j,y+28,5,j?line:blue);
  rect(x+16,y+52,w-32,2,1,line);
  if(web){
    const dense=n===0;
    const pad=dense?18:30;
    const top=y+78;
    text(d.values[n],x+pad,top+17,dense?24:n===2?29:34,ink,700);
    const gap=dense?15:24;
    for(let i=0;i<(dense?10:4);i++)rect(x+pad,top+48+i*gap,(w-2*pad)*(i%3===2 ? .65 : 1),dense?10:12,5,i%3===2?mist:line);
    rect(x+pad,y+257,dense?w-2*pad:130,dense?24:45,12,blue);icon("ArrowRight",x+pad+56,y+(dense?269:280),23,white);
    if(n===2)icon("MonitorSmartphone",x+w-66,y+96,38);
  }else{
    const headerY=y+78;
    rect(x+26,headerY,w-52,58,13,mist);
    text(d.values[n],x+45,headerY+29,28,ink,650);
    icon(d.icons[n],x+w-67,headerY+29,31);
    if(n>0)rect(x+22,headerY-5,w-44,68,16,null,blue,3);
    const drop=panel?(n===0?1:n===1?1-smooth(u/1.2):0):1;
    if(drop>0)alpha(drop,()=>{for(let i=0;i<3;i++)rect(x+44,y+164+drop*i*33,315-i*35,11,6,line)});
    if(focus&&n===0)alpha(1-smooth((u-2)/1.1),()=>{
      rect(x,y,w,328,22,"#10244866");card(x+92,y+92,300,148,19);
      icon("X",x+351,y+122,27);text("Dialog",x+125,y+170,30);pointer(x+350,y+124,u);
    });
    else {
      rect(x+36,y+264,174,43,18,n===2?blue:mist);
      icon(n===2?"Check":"ArrowRight",x+123,y+285,30,n===2?white:blue);
      pointer(x+w-72,headerY+38,u);
    }
  }
}
function ledger(d,n,u){
  card(98,206,485,323);
  icon("Table2",145,250,35);text(d.lang==="id"?"Riwayat":"Activity",178,249,29,ink,650);
  for(let i=0;i<3;i++){
    const y=285+75*i, selected=i===n, val=d.values[i];
    rect(120,y,440,62,14,selected?mist:snow);
    text("0"+(i+1),139,y+32,22,muted);
    if(i<=n){
      icon(d.icons[i],211,y+32,30);
      const p=i<n?1:ease(u/.95);
      alpha(p,()=>text(val,529+(1-p)*12,y+32,31,selected?blue:ink,650,"right",272));
      if(selected)rect(122,y+7,6,48,3,blue);
    }else rect(398,y+25,125,11,6,line);
  }
  pointer(336,323+75*(n? n-1+smooth(u/1.25):0),u);
}
const graphs={
  "business-intelligence":[50,9.18,10],
  "research-data-analysis":[100,60,40],
  "debugging-and-observability":[120,360,120],
  "performance-and-cost-engineering":[1,2],
};
function chart(d,n,u){
  const v=graphs[d.key], percent=d.key==="business-intelligence";
  card(100,205,480,326);text(d.values[n],135,255,40,ink,700);icon(d.icons[n],520,253,42);
  for(let j=0;j<4;j++)rect(137,314+j*48,397,2,1,line);
  const w=400/v.length;
  v.forEach((value,i)=>{
    const x=135+w*(i+.5),f=i<n?1:i===n?ease(u/1.95):0;
    const h=value/Math.max(...v)*127*f;
    if(h>0)rect(x-36,457-h,72,h,Math.min(9,h/2),i===n?blue:"#87baff");
    text(i<=n?String(value).replace(".",d.lang==="id"?",":".")+(percent?"%":d.key==="performance-and-cost-engineering"?"×":""):"–",x,491,24,i===n?blue:muted,650,"center",116);
  });
}
const draw={links,page,phone,ledger,paper,chart};
function frame(d,t){
  const n=Math.min(2,Math.floor(t/beat)), u=t-beat*n;
  ctx.drawImage(background,0,0);
  const f=ease((u+.13)/.68);
  alpha(f,()=>text(d.titles[n],W/2,133+12*(1-f),46,ink,700,"center",1050));
  if(d.type!=="links")timeline(d,n,u);
  draw[d.type](d,n,u);
  const legend=d.lang==="id"?["Kasus","Tindakan","Pemeriksaan"]:["Scenario","Action","Verification"];
  legend.forEach((str,i)=>{
    const x=60+350*i;
    text("0"+(i+1)+"   "+str,x,582,22,i===n?blue:muted,i===n?700:500);
    meter(x,607,328,(t-i*beat)/beat);
  });
}

async function render(key,lang,preview) {
  const d=frameData(key,lang);
  await loadSymbols([...d.icons,"Check","ArrowRight","X","Table2","MonitorSmartphone","Sparkle"]);
  base(names[key],lang);
  const folder=path.join(out,lang);
  fs.mkdirSync(folder,{recursive:true});
  const file=path.join(folder,key);
  if(preview){
    for(let i=0;i<3;i++){
      frame(d,i*beat+1.9);
      fs.writeFileSync(path.join(require("node:os").tmpdir(),key+i+".png"),surface.toBuffer("image/png"));
    }
    return;
  }
  frame(d,8.05);
  fs.writeFileSync(file+".webp",surface.toBuffer("image/webp",86));
  const temp = file+".rendering.mp4";
  const encoder=spawn("ffmpeg",["-nostdin","-loglevel","error","-y","-f","rawvideo","-pix_fmt","rgba","-s",W+"x"+H,"-r",String(FPS),"-i","pipe:0",
    "-an","-vcodec","libx264","-pix_fmt","yuv420p","-preset","fast","-tune","animation","-threads","3","-crf","22","-g",String(FPS*beat),"-force_key_frames","0,6,12",
    "-movflags","+faststart","-metadata","title="+names[key]+" | Depup Studio",temp],{stdio:["pipe","ignore","inherit"],windowsHide:true});
  const exit=once(encoder,"close");
  for(let i=0;i<FPS*beat*3;i++){
    frame(d,i/FPS);
    if(!encoder.stdin.write(surface.data()))await once(encoder.stdin,"drain");
  }
  encoder.stdin.end();
  if((await exit)[0]!==0)throw Error("Encoding failed: "+file);
  fs.renameSync(temp,file+".mp4");
  console.log(key,lang,fs.statSync(file+".mp4").size);
}

(async()=>{
  const [, , choice="all", language="both", mode="render"]=process.argv;
  if(Object.keys(scenes).length!==Object.keys(names).length)throw Error("Scene coverage mismatch");
  if (!["id","en","both"].includes(language)) throw Error("Expected id, en or both");
  const keys=choice==="all"?Object.keys(scenes):choice.split(",");
  for(const key of keys)for(const lang of language==="both"?["id","en"]:[language]){
    if (!Object.hasOwn(scenes,key)) throw Error("Unknown skill "+key);
    if(mode==="resume"&&fs.existsSync(path.join(out,lang,key+".mp4")))continue;
    await render(key,lang,mode==="preview");
  }
})().catch(error=>{console.error(error);process.exitCode=1});
