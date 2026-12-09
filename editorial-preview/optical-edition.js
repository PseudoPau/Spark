import {essays, essayDrawing, studies, studyDrawing} from "./optical-content.js";
const root=document.querySelector("#main");
const params=new URLSearchParams(location.search);
const E=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const pad=n=>String(n).padStart(2,"0");
const article=c=>"./reader.html#"+encodeURIComponent(c.id);
const studyLink=s=>"?study="+encodeURIComponent(s.id);
const studyById=new Map(studies.map(s=>[s.id,s]));
const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
let chapters=[];
function setTitle(s){document.title=s+" — Spark"}
function essayIndex(preview=false){return '<ol class="essay-index" aria-label="八篇文章">'+chapters.map((c,i)=>'<li data-essay="'+i+'"><span class="k no">'+pad(i+1)+'</span><a href="'+article(c)+'">'+E(c.title)+' ↗</a>'+(preview?'<button type="button" data-preview="'+i+'" aria-label="用透镜浏览'+E(c.title)+'" aria-pressed="false">透镜</button>':"")+'</li>').join("")+'</ol>'}
function illustration(s,mode=0,cls="illustration"){return '<svg class="'+cls+'" viewBox="0 0 800 440" role="img" aria-label="'+E(s.title+'：本站原创方法示意，并非作品原图')+'">'+studyDrawing(s.id,mode)+'</svg>'}
function studyGrid(){return '<div class="study-grid">'+studies.map((s,i)=>'<a class="study-teaser '+(i<2?'large':'')+'" href="'+studyLink(s)+'">'+illustration(s,s.id==="mehretu"?2:0)+'<div class="meta k"><span>'+s.number+' / '+E(s.name)+'</span><span>↗</span></div><h3>'+E(s.title)+'</h3><p>'+E(s.lead)+'</p></a>').join("")+'</div>'}
function studyHead(){return '<div class="section-head"><div><span class="k">FIELD NOTES / CREATIVE METHODS</span><h2>Sparks<span style="color:#ff4e27">✳</span></h2></div><p>从别人的作品里发现新的观察与制作方式。六则创作方法研究，每则附原始出处和可以尝试的实验。</p></div>'}
function home(){
 setTitle("Notes, essays & other accidents");
 root.innerHTML='<section class="issue" id="essays" aria-labelledby="issue-title"><div class="issue-line"><div><span class="k">ISSUE 001 / GRAYBOX</span><h1 id="issue-title">观看、表征与造世界</h1></div><span class="k">01—08 / ESSAYS<br>OPTICAL EDITION</span></div><div class="spread"><div class="optical"><svg id="plate" class="plate" viewBox="0 0 800 440" xmlns="http://www.w3.org/2000/svg" aria-label="双层文章封面"><defs><clipPath id="lens-clip" clipPathUnits="userSpaceOnUse"><circle id="lens-mask" cx="500" cy="218" r="122"/></clipPath></defs><g id="surface"></g><g clip-path="url(#lens-clip)" id="under" class="diagram"></g><g id="lens-handle" class="lens-handle" role="button" tabindex="0" aria-label="拖动透镜。方向键移动，回车复位。"><circle class="rim" r="122" fill="none" stroke="#171814" stroke-width="2.5"/><circle r="128" fill="none" stroke="#171814" stroke-width="1" stroke-dasharray="1 6"/><path d="M-137 0h9M128 0h9M0 -137v9M0 128v9" stroke="#171814" fill="none" stroke-width="1.5"/><circle class="touch" r="132"/></g></svg><div class="optical-controls"><div><span class="k">DRAG THE LENS / 拖动透镜</span><div class="k" id="coords">X 500 / Y 218</div></div><div class="tools"><button type="button" id="prev" aria-label="上一篇封面">←</button><button type="button" id="next" aria-label="下一篇封面">→</button><button type="button" id="reset">复位</button></div><a class="read-link" id="read" href="'+article(chapters[0])+'">阅读文章 ↗</a></div><div class="cover-info"><div><strong id="diagram-title"></strong><p id="diagram-desc"></p><p class="question" id="question"></p></div><span class="k">原创编辑图解<br>非原稿插图</span></div></div><aside aria-label="本期文章">'+essayIndex(true)+'<div class="index-foot"><a href="./reader.html#preface">序言 ↗</a><a href="?view=index">完整索引 ↗</a></div></aside></div></section><section id="research" aria-label="创作研究">'+studyHead()+studyGrid()+'</section>';
 const $=id=>document.getElementById(id);
 const plate=$("plate"),handle=$("lens-handle"),mask=$("lens-mask");
 let current=clamp((Number(params.get("essay"))||1)-1,0,7),x=500,y=218,drag=null;
 if(!Number.isInteger(current))current=0;
 function position(nx,ny){x=clamp(nx,122,678);y=clamp(ny,122,318);mask.setAttribute("cx",String(x));mask.setAttribute("cy",String(y));handle.setAttribute("transform","translate("+x+" "+y+")");$("coords").textContent="X "+Math.round(x)+" / Y "+Math.round(y)}
 function surface(i){
  const e=essays[i],c=chapters[i];let lines=e.breaks;
  if(lines.join("")!==c.title)lines=[...c.title].length>8?[c.title.slice(0,6),c.title.slice(6)]:[c.title];
  const max=Math.max(...lines.map(t=>[...t].length));
  const size=Math.min(125,Math.floor(720/max));
  const top=lines.length===1?255:174;
  return '<rect width="800" height="440" fill="#eeede6"/><g fill="none" stroke="#9c9b90" stroke-width=".7"><path d="M25 22H775V418H25ZM25 70H775M25 372H775M400 22V418" stroke-dasharray="2 5"/><path d="M25 22h20m-20 0v20m750-20h-20m20 0v20M25 418h20m-20 0v-20m750 20h-20m20 0v-20" stroke="#20211e" stroke-width="1.5"/></g><text x="42" y="51" font-size="13" font-family="monospace" fill="#20211e">FIG. '+pad(i+1)+' / 08</text><text x="758" y="51" text-anchor="end" font-size="12" font-family="monospace" fill="#20211e">SURFACE / '+E(e.en)+'</text><g fill="#1c1c1a" font-family="system-ui, PingFang SC, sans-serif" font-size="'+size+'" font-weight="900" letter-spacing="-5">'+lines.map((t,j)=>'<text x="44" y="'+(top+j*(size+5))+'">'+E(t)+'</text>').join("")+'</g><text x="43" y="400" font-size="19" font-weight="600" fill="#20211e">'+E(e.theme)+'</text><text x="758" y="400" text-anchor="end" font-size="11" font-family="monospace" fill="#20211e">GRAYBOX / '+pad(i+1)+'</text>';
 }
 function select(i,remember=true){current=(i+8)%8;const c=chapters[current],e=essays[current];$("surface").innerHTML=surface(current);$("under").innerHTML=essayDrawing(current);$("diagram-title").textContent=e.label;$("diagram-desc").textContent=e.description;$("question").textContent=c.question;$("read").href=article(c);document.querySelectorAll("[data-essay]").forEach(li=>li.classList.toggle("active",Number(li.dataset.essay)===current));document.querySelectorAll("[data-preview]").forEach(b=>b.setAttribute("aria-pressed",String(Number(b.dataset.preview)===current)));if(remember){const u=new URL(location.href);u.searchParams.set("essay",pad(current+1));history.replaceState(null,"",u)}}
 function local(e){const m=plate.getScreenCTM();if(m&&typeof DOMPoint!=="undefined"){const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse());return [p.x,p.y]}const r=plate.getBoundingClientRect();return [(e.clientX-r.left)*800/r.width,(e.clientY-r.top)*440/r.height]}
 handle.addEventListener("pointerdown",e=>{if(drag||e.button!==0)return;e.preventDefault();const [px,py]=local(e);drag={id:e.pointerId,dx:px-x,dy:py-y};handle.setPointerCapture(e.pointerId);handle.focus({preventScroll:true})});
 handle.addEventListener("pointermove",e=>{if(!drag||e.pointerId!==drag.id)return;const [px,py]=local(e);position(px-drag.dx,py-drag.dy)});
 for(const type of ["pointerup","pointercancel","lostpointercapture"])handle.addEventListener(type,e=>{if(drag?.id===e.pointerId)drag=null});
 handle.addEventListener("keydown",e=>{const delta={ArrowLeft:[-20,0],ArrowRight:[20,0],ArrowUp:[0,-20],ArrowDown:[0,20]}[e.key];if(delta){e.preventDefault();position(x+delta[0],y+delta[1])}else if(e.key==="Enter"||e.key===" "){e.preventDefault();position(500,218)}});
 $("reset").onclick=()=>position(500,218);$("prev").onclick=()=>select(current-1);$("next").onclick=()=>select(current+1);
 document.querySelectorAll("[data-preview]").forEach(b=>b.onclick=()=>{select(Number(b.dataset.preview));if(matchMedia("(max-width:900px)").matches)plate.scrollIntoView({block:"start",behavior:"instant"})});
 position(x,y);select(current,false);
}
function research(){setTitle("Sparks / 创作研究");root.innerHTML='<section aria-label="创作研究" class="research-page">'+studyHead()+studyGrid()+'</section>'}
function index(){setTitle("索引");root.innerHTML='<section class="index-page"><span class="k">INDEX / 001</span><h1>文章与研究。</h1><h2>八篇文章</h2>'+essayIndex()+'<p><a class="crumb" href="./reader.html#preface">序言 ↗</a></p><h2>六则创作研究</h2><ol class="study-list">'+studies.map(s=>'<li><a href="'+studyLink(s)+'"><span class="k">'+s.number+'</span><strong>'+E(s.title)+'</strong><span class="k">'+E(s.name)+' ↗</span></a></li>').join("")+'</ol></section>'}
function readStudy(s){
 setTitle(s.title);const variant=["woods","mehretu"].includes(s.id)?"vertical":["kulper","munari"].includes(s.id)?"reverse":"";
 const interactive=["mehretu","munari"].includes(s.id);
 const controls=interactive?'<div class="figure-controls" role="group" aria-label="图解状态">'+(s.id==="mehretu"?["基底","覆盖","残余"]:["第一页","第二页","第三页"]).map((t,i)=>'<button data-mode="'+i+'" aria-pressed="'+(i===0)+'">'+t+'</button>').join("")+'</div>':"";
 root.innerHTML='<article class="study-page"><a class="crumb" href="?view=sparks">← 创作研究</a><p class="k">SPARK '+s.number+' / '+E(s.name)+' / '+E(s.kind)+'</p><h1 class="study-title">'+E(s.title)+'</h1><p class="study-lead">'+E(s.lead)+'</p><div class="study-layout '+variant+'"><figure class="study-figure" id="study-figure">'+illustration(s,0)+controls+'<figcaption>本站原创方法示意 · 不是原作者作品或实验结果。<a href="'+E(s.url)+'">查看原始资料 ↗</a></figcaption></figure><div class="study-copy">'+s.paragraphs.map(p=>"<p>"+E(p)+"</p>").join("")+'</div></div><section class="experiment"><span class="k">TRY / 待执行的实验</span><h2>可以这样试一次。</h2><p>'+E(s.experiment)+'</p></section><section class="source"><span class="k">SOURCE / 资料与出处</span><p>'+E(s.source)+'</p><p><a href="'+E(s.url)+'">原始资料 / 作品记录 ↗</a></p><p>正文为 Spark 编辑研究稿。图形是独立制作的示意，不是原作复绘；实验尚未执行。</p><div class="related"><a href="'+article(chapters[s.chapter-1])+'">相关长文：'+E(chapters[s.chapter-1].title)+' ↗</a><a href="?view=sparks">其他研究 ↗</a></div></section></article>';
 if(interactive)document.querySelectorAll("[data-mode]").forEach(b=>b.onclick=()=>{const m=Number(b.dataset.mode);document.querySelector("#study-figure svg").innerHTML=studyDrawing(s.id,m);document.querySelectorAll("[data-mode]").forEach(el=>el.setAttribute("aria-pressed",String(el===b)))});
}
function oldRoute(){
 const h=location.hash;
 if(/^#(?:chapter-|preface(?:$|\/)|contents$|issue$|spark-\d)/.test(h)){location.replace("./reader.html"+h);return true}
 if(["#sparks","#spark-machine","#featured","#artifact","#archive","#method","#colophon"].includes(h)){location.replace("?view=sparks");return true}
 if(params.has("item")){const id=params.get("item");if(id==="graybox"){location.replace("./#essays");return true}if(id==="map"){location.replace("./reader.html#chapter-04");return true}if(studyById.has(id)){location.replace(studyLink(studyById.get(id)));return true}root.innerHTML='<article class="archive"><a class="crumb" href="./">← 返回文章</a><h1>这条早期材料已归档。</h1><p>新版不再推荐零散素材。原材料与历史版本保存在仓库中。</p><a href="?view=sparks">浏览创作研究 ↗</a></article>';return true}
 if(params.get("view")==="play"||params.get("view")==="notes"){location.replace("?view=sparks");return true}
 return false
}
if(!oldRoute()){
 try{const r=await fetch("../exports/graybox/content.json");if(!r.ok)throw Error("HTTP "+r.status);const d=await r.json();chapters=d.chapters;if(!Array.isArray(chapters)||chapters.length!==8)throw Error("Expected eight essays");if(params.has("study")&&studyById.has(params.get("study")))readStudy(studyById.get(params.get("study")));else if(params.get("view")==="sparks")research();else if(params.get("view")==="index")index();else home()}catch(e){console.error(e);root.innerHTML='<p role="alert">暂时无法读取出版物。</p><a class="crumb" href="./reader.html#contents">阅读原文集 ↗</a>'}
}
