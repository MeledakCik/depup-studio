// Local UI for recording real model decisions. The runner does not navigate to an external page.
const { chromium }=require("playwright");
const fs=require("node:fs"), path=require("node:path"), {spawn}=require("node:child_process");
const {createInterface}=require("node:readline");
const root=process.env.DEPUP_LAB;
const cards = JSON.parse(fs.readFileSync(path.join(root,"inputs.json"),"utf8"));
const html=`<!doctype html><html><meta charset="utf-8"><style>
*{box-sizing:border-box}body{margin:0;padding:38px 52px;background:#f6f8fc;font:21px/1.42 "Segoe UI",sans-serif;color:#0a1428}
header,small,button{font-weight:600}header{display:flex;justify-content:space-between;border-bottom:1px solid #ccd8ed;padding-bottom:17px}
small, header{font-size:18px;color:#0057c3}h1{font-size:32px;line-height:1.1;margin:26px 0}
main{display:grid;grid-template-columns:1fr 1fr;gap:24px}section{background:white;padding:24px;border-radius:24px;border:1px solid #dbe6fb}
section+section{background:#eaf2ff}p{font-weight:500;font-size:23px;min-height:136px;margin:10px 0}
button{background:#0057c3;color:white;border:none;padding:14px 25px;font-size:18px;border-radius:40px}button:hover{background:#092b69}
ol{padding:0;list-style:none}li{font-size:19px;background:white;border-radius:12px;margin-bottom:8px;padding:10px 14px}
li:first-child{color:#0057c3;font-weight:bold}footer{margin-top:17px;font-size:18px;color:#465871}
</style><header><span>Depup Studio &nbsp; / &nbsp; AI Skills</span><span>ONNX Runtime · all-MiniLM-L6-v2</span></header>
<h1></h1><main><section><small id="task"></small><p></p><button></button></section>
<section><small id="rank"></small><ol></ol><b></b></section></main><footer></footer>
<script>
const el=s=>document.querySelector(s);
window.prepare=({key,lang,title,query,index})=>{
 const id=lang==="id";
 el("h1").textContent=(id?"Target latihan · ":"Expected skill · ")+title;
 el("#task").textContent=(id?"Tugas":"Task")+" 0"+index;
 el("p").textContent=query;
 el("button").textContent=id?"Jalankan model →":"Run model →";
 el("#rank").textContent=id?"Urutan kecocokan":"Closest matches";
 el("ol").replaceChildren();el("b").textContent="—";
 el("footer").textContent=id?"37 deskripsi skill · Pencocokan lokal · Data contoh":"37 skill descriptions · Local matching · Sample data";
 el("button").onclick=async()=>{
   const r=await runModel({skill:key,lang,case:index});
   r.top.forEach((name,i)=>{const li=document.createElement("li");li.textContent=(i+1)+"   "+name;el("ol").append(li)});
   el("b").textContent=r.correct?(id?"Pilihan pertama sesuai":"First match correct"):(id?"Pilihan pertama berbeda":"First match differs");
   el("footer").textContent+= " · "+r.tokens+" token"+(id?"":"s");
 }
}
</script>`;
async function main(){
 const proc=spawn("python",["-B","-X","utf8",path.join(__dirname,"evaluate.py"),"--live"],{windowsHide:true,stdio:["pipe","pipe","inherit"]});
 const reader=createInterface({input:proc.stdout})[Symbol.asyncIterator]();
 const browser=await chromium.launch({headless:true});
 try {
  while(true){const {value,done}=await reader.next();if(done) throw Error("No local model");if(value==="LIVE")break;}
  const page=await browser.newPage({viewport:{width:1024,height:576}});
  await page.exposeFunction("runModel",async request=>{
    proc.stdin.write(JSON.stringify(request)+"\n");
    return JSON.parse((await reader.next()).value);
  });
  await page.setContent(html);
  for(const key of Object.keys(cards)){
    const evidence=JSON.parse(fs.readFileSync(path.resolve(__dirname,"../../public/skill-examples/evidence",key+".json")));
    for(const lang of ["id","en"]){
      const folder=path.join(root,"recordings",lang,key);
      fs.mkdirSync(folder,{recursive:true});
      const snap=async n=>page.screenshot({path:path.join(folder,n+".png")});
      const outcomes=[];
      for(let i=0;i<2;i++){
        const row=evidence.rows.find(r=>r.lang===lang&&r.case===i+1);
        await page.mouse.move(10,10);
        await page.evaluate(args=>prepare(args),{lang,title:cards[key].name,key,query:row.query,index:i+1});
        await snap(i*3);
        await page.locator("button").hover();await snap(i*3+1);
        await page.locator("button").click();
        await page.locator("li:nth-child(3)").waitFor();
        const labels=await page.locator("li").allTextContents();
        if(!labels[0].includes(cards[row.scope[0]].name)) throw Error(key+" inconsistent ranking");
        if(await page.evaluate(()=>document.body.scrollHeight>innerHeight))throw Error(key+" overflow");
        outcomes.push(row.scope[0]===key);
        await snap(i*3+2);
      }
      const hits=outcomes.filter(Boolean).length;
      const lines=lang==="id"?["Model lokal mencocokkan tugas dengan deskripsi tiga puluh tujuh skill.","Periksa pilihan pertama dan bandingkan dengan target latihan.",
        ["Kedua pilihan pertama meleset. Periksa konteks secara manual.","Satu dari dua pilihan pertama sesuai target.","Kedua pilihan pertama sesuai untuk dua contoh ini."][hits]]:
        ["The local model matches the task against thirty seven skill descriptions.","Compare the first match with the expected skill.",
        ["Both first choices missed. Check the context manually.","One out of two first choices matched the target.","Both first choices matched for these two examples."][hits]];
      fs.writeFileSync(path.join(folder,"lines.json"),JSON.stringify(lines));
    }
    console.log(key);
  }
 }finally{proc.stdin.end(); await browser.close()}
}
main().catch(err=>{console.error(err);process.exitCode=1});
