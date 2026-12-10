// Optical edition: original editorial drawings, not reproductions or measured data.
export const essays = [
{breaks:["创作者也","在被创造"],en:"THE MAKER IS MADE",theme:"工具、习惯与判断",label:"工具与判断的反馈",description:"从想法到作品，再从作品的评价回到下一次选择。",paper:"#d7f746",ink:"#20221a"},
{breaks:["屏幕、云与","被安排的观看"],en:"CONDITIONS OF SEEING",theme:"画面与画外",label:"同一走廊，两条路径",description:"镜头的视锥与身体能够经过的路径并不相同。",paper:"#d7f746",ink:"#22221e"},
{breaks:["无法切除","的替身"],en:"THE SECOND BODY",theme:"身体与记录的时间",label:"同一经历的不同时间",description:"身体继续变化，记录却在不同地点持续产生作用。",paper:"#282824",ink:"#eeede6"},
{breaks:["投影与位置"],en:"PROJECTION / POSITION",theme:"坐标与关系",label:"更换组织方式",description:"同一组示意事件在顺序与关系排列中显现不同的信息。",paper:"#eeede6",ink:"#21211d"},
{breaks:["建筑、绘图","与造世界"],en:"DRAWING A WORLD",theme:"图纸、空间与叙事",label:"四层世界的路径",description:"材料不只占据位置，也通过路径进入时间。",paper:"#dfdcd0",ink:"#252521"},
{breaks:["时间与","未完成"],en:"TIME / UNFINISHED",theme:"版本与选择",label:"没有进入成品的路径",description:"停止不是消除其他可能；废案仍能记录判断的条件。",paper:"#ff4e27",ink:"#20201c"},
{breaks:["困惑、玩心与","发表自己的世界"],en:"STRANGENESS / PLAY",theme:"熟悉与陌生",label:"一个发声的模型",description:"一个尚未制作的模型设想，令熟悉的建筑表达遇见日常声音。",paper:"#d7f746",ink:"#20211e"},
{breaks:["还没有说尽","的句子"],en:"WHAT IS LEFT UNSAID",theme:"细节与缺失",label:"图像之外的时间",description:"清晰的局部与缺失的语境并不互相替代。",paper:"#282824",ink:"#eeede6"}
];
const F=(d,a="")=>'<path d="'+d+'" '+a+'/>';
const T=(x,y,s,n=16,a="")=>'<text x="'+x+'" y="'+y+'" font-size="'+n+'" '+a+'>'+s+'</text>';
const C=(x,y,r,a="")=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" '+a+'/>';
const R=(x,y,w,h,a="")=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" '+a+'/>';
const G=(s,a="")=>'<g '+a+'>'+s+'</g>';
const L=(x,y,x2,y2,a="")=>F("M"+x+" "+y+"L"+x2+" "+y2,a);
const red="#b52e13",orange="#ff4e27",acid="#d7f746";
const stroke=(color)=>'stroke="'+color+'" fill="none"';
const dots=(points,a="")=>points.map(([x,y])=>C(x,y,4,a)).join("");
const arrow=(x,y,dx,dy,a="")=>F("M"+x+" "+y+"l"+dx+" "+dy+"m"+(-dx*.13+dy*.13)+" "+(-dy*.13-dx*.13)+"l"+(dx*.13-dy*.13)+" "+(dy*.13+dx*.13)+"l"+(-dx*.13-dy*.13)+" "+(-dy*.13+dx*.13),a);
function grid(x,y,w,h,step){let s="";for(let i=x;i<=x+w;i+=step)s+=L(i,y,i,y+h);for(let i=y;i<=y+h;i+=step)s+=L(x,i,x+w,i);return G(s,'opacity=".14" stroke-width=".65"');}
export function essayDrawing(i){
 let s="",k=essays[i].ink,acc=i===2||i===7?acid:i===5?"#f5f1df":red;
 const A='stroke="'+acc+'" fill="none" stroke-width="2.4"';
 const D='stroke-dasharray="5 6" opacity=".65"';
 switch(i){
 case 0:{
  s+=grid(45,65,710,325,25);
  const xs=[110,300,490,675],labels=["想做的事","表达工具","形成的作品","外部评价"];
  xs.forEach((x,j)=>{s+=R(x-65,143,130,98,j===1?'fill="#20221a" stroke="none"':'fill="none"');s+=T(x,179,"0"+(j+1),13,'text-anchor="middle" fill="'+(j===1?acid:k)+'" stroke="none"');s+=T(x,210,labels[j],19,'text-anchor="middle" fill="'+(j===1?acid:k)+'" stroke="none"');if(j<3)s+=arrow(x+65,191,59,0,A)});
  s+=F("M675 241V324H300V241",A)+T(430,349,"熟练 · 习惯 · 再使用",18,'fill="'+acc+'" stroke="none"')+F("M675 143V85H110V143",D)+T(282,72,"重新判断：作品仍回应原问题吗？",16,'stroke="none"');
  s+=T(50,405,"反馈结构 / 不是经过测量的因果模型",12,'stroke="none"');break;
 }
 case 1:{
  s+=grid(42,55,716,343,23);
  s+=F("M70 65H730V380H70ZM70 160H280M70 290H280M520 150H730M520 280H730M280 65V160M280 290V380M520 65V150M520 280V380",'stroke-width="3" fill="none"');
  s+=F("M400 362L286 75H514Z",'fill="#ff4e27" fill-opacity=".22" stroke="'+red+'" stroke-width="1.5"')+L(400,362,400,75,A+' stroke-dasharray="5 4"')+C(400,362,8,'fill="'+red+'" stroke="none"');
  s+=F("M400 362Q215 310 192 245T191 106", 'stroke-width="3" fill="none"')+C(191,106,6,'fill="'+k+'"')+T(91,210,"侧门",20)+T(93,260,"身体的路径",15)+T(416,346,"镜头",15)+T(348,127,"画面内",18)+T(552,210,"画面之外",18)+T(557,320,"未被记录",15);
  break;
 }
 case 2:{
  s+=grid(40,65,720,325,30);
  s+=F("M80 122H740M80 326H740",D);
  const px=[120,280,440,600];px.forEach((x,j)=>{s+=G(C(x,112,23,'fill="none"')+F("M"+(x-34)+" 230V190Q"+x+" 139 "+(x+34)+" 190V230Z",'fill="none"')+T(x,250,"T"+j,16,'text-anchor="middle" stroke="none"'),'opacity="'+(1-j*.12)+'"');s+=L(x,250,x,300,D)+R(x-42,300,84,54,'fill="none"')+F("M"+(x-30)+" 315h60m-60 12h45m-45 12h53",'opacity=".6"')});
  s+=F("M120 354Q305 416 600 354",A)+F("M280 354Q380 390 700 286",A+' stroke-dasharray="3 6"')+T(56,65,"身体 / 继续变化",20)+T(53,286,"记录 / 在不同时间被调用",19)+T(496,405,"过去仍在参与现在",16,'fill="'+acc+'" stroke="none"');break;
 }
 case 3:{
  s+=T(48,72,"01 / 顺序",20)+T(450,72,"02 / 关系",20)+L(35,201,380,201)+L(398,55,398,393,D);
  const labs=["家","航班","毕业","公共事件"],pts=[[500,125],[690,120],[655,345],[485,322]];
  labs.forEach((t,j)=>{let x=72+j*92;s+=C(x,201,5,'fill="'+acc+'" stroke="none"')+T(x,228,t,14,'text-anchor="middle" stroke="none"')+L(590,220,pts[j][0],pts[j][1],A)+C(pts[j][0],pts[j][1],5,'fill="'+acc+'" stroke="none"')+T(pts[j][0],pts[j][1]-15,t,15,'text-anchor="middle" stroke="none"')});
  [45,90,135].forEach(r=>s+=C(590,220,r,'fill="none" stroke-dasharray="2 4" opacity=".55"'));
  s+=L(445,220,735,220,D)+L(590,75,590,365,D)+C(590,220,9,'fill="'+acc+'" stroke="none"')+T(605,240,"此刻",17)+T(45,387,"位置为示意，不代表原图数据",13);
  break;
 }
 case 4:{
  const floors=[0,1,2,3],pts=[[184,333],[570,257],[272,178],[540,90]];
  floors.forEach((j)=>{const y=70+j*75;s+=F("M130 "+y+"L400 "+(y-38)+" 670 "+y+" 400 "+(y+63)+"Z",'fill="none" stroke-width="1.2"');s+=F("M210 "+(y+19)+"l190 -39 190 39M400 "+(y-38)+"v101",D);s+=T(684,y+5,["关系","图像","文字","入口"][j],16);s+=R(310+j*10,y+10,66,18,'fill="'+(j%2?acc:k)+'" fill-opacity=".24" stroke="none"')});
  [130,400,670].forEach(x=>s+=L(x,70,x,295,D));
  s+=F("M184 333Q450 365 570 257T272 178T540 90",A)+dots(pts,'fill="'+acc+'" stroke="none"')+T(43,390,"Mind Cube / 四层构想的原创空间示意",14);
  break;
 }
 case 5:{
  s+=grid(45,55,710,335,25);
  const paths=["M58 226H172L255 96H416L486 58H650","M172 226L255 158H500L560 111H696","M172 226H335L426 275H586L690 223","M335 226L426 191H610L717 146","M335 226L426 340H550L640 365","M172 226L255 312H380"];
  paths.forEach((p,j)=>s+=F(p,'fill="none" stroke-width="'+(j===2?4:1.35)+'" '+(j===2?'stroke="'+acc+'"':j%2?'stroke-dasharray="4 6"':"")));
  s+=dots([[58,226],[172,226],[335,226],[426,275],[586,275],[690,223]],'fill="'+acc+'" stroke="none"')+C(690,223,13,'stroke="'+acc+'" fill="none"')+T(52,200,"起点",19)+T(256,81,"废案 A",17)+T(517,95,"搁置",17)+T(460,320,"未完成的支路",16)+T(609,205,"发表",20)+T(52,395,"保留选择发生的条件，而不只是最终的形状。",15);
  break;
 }
 case 6:{
  s+=grid(45,55,710,335,27);
  s+=F("M170 290L385 200 645 290 430 390ZM170 290V309L430 408 645 309V290M430 390V408M250 257V113L385 55 540 112V254M250 113L395 179 540 112M395 179V350",'stroke-width="2" fill="none"');
  s+=C(480,219,27,'fill="none" stroke-width="2"')+C(480,219,16,'fill="none"')+C(480,219,6,'fill="'+acc+'" stroke="none"');
  [42,66,90].forEach(r=>s+=F("M"+(480+r*.8)+" "+(219-r*.6)+"Q"+(480+r*1.25)+" 219 "+(480+r*.8)+" "+(219+r*.6),A));
  s+=T(600,106,"♫",44,'fill="'+acc+'" stroke="none"')+T(85,86,"假设物件 / 尚未制作",17)+F("M212 93L250 113",D)+T(83,177,"空间模型",17)+F("M160 181L254 181",D)+T(583,269,"声音",18,'fill="'+acc+'" stroke="none"');break;
 }
 case 7:{
  s+=grid(42,55,716,345,27);
  s+=R(180,89,410,264,'fill="none" stroke-width="2.2"')+R(205,112,360,219,'fill="none"');
  s+=F("M205 315L293 220 345 264 410 160 565 315Z",'fill="none" stroke-width="1.5"')+C(453,170,27,'fill="none"');
  s+=R(318,178,91,91,'fill="none" stroke="'+acc+'" stroke-width="2"');
  for(let j=0;j<7;j++)s+=L(325+j*12,182,325+j*12,266,'opacity=".45"');
  s+=F("M363 178V51H705M180 200H64M590 240H725M385 353V402",D)+T(508,42,"画外发生了什么？",16,'fill="'+acc+'" stroke="none"')+T(42,184,"快门之前",15)+T(622,225,"快门之后",15)+T(238,395,"语境不能由像素补回",17,'fill="'+acc+'" stroke="none"');
  break;
 }
 }
 return R(0,0,800,440,'fill="'+essays[i].paper+'" stroke="none"')+G(s,'stroke="'+k+'" fill="'+k+'" font-family="system-ui, sans-serif" stroke-linejoin="round"')+T(38,26,"FIG. 0"+(i+1)+" / "+essays[i].en,12,'fill="'+k+'" stroke="none" letter-spacing="1.4"');
}
export const studies=[
{id:"woods",number:"01",name:"Lebbeus Woods",title:"在房间尺度上画一张图",kind:"幅面 / 材料",lead:"把一张小图放大到三米，与在三米宽的画布上开始绘图，是两回事。",paragraphs:[
"2011 年，Woods 在自己的博客谈到 Conflict Space 系列的绘制过程。除一幅外，这批图的尺寸约为 188 × 305 厘米。他选择接近房间的幅面，想知道观者能否在身体上参与图中的空间，也想知道这种尺度会不会让他画出以前没有想到的东西。",
"他为自己限定了非常少的工具：黑色底的亚麻画布、可以削尖的白色蜡笔，以及用于在竖直画布上画直线的特制直尺。大幅面让线条的轻重、粗细和变化进入他的工作；他认为，把原先的小图直接放大并不能产生相同的触感和空间经验。",
"这让幅面成为创作条件，而不仅是展示条件。想象在数字绘图工具中，缩放只改变观看比例；如果它同时改变手的运动范围、线条的构成和可用的工具，画出来的空间会不会也不同？"
],experiment:"选定同一个空间命题，只使用直线，分别在 A5 和一张接近身体尺度的纸上绘制。不要把前一张复制到后一张；记录手臂运动、笔触变化以及两张图产生的空间差异。",source:"Woods, Lebbeus. “The Dreams That Stuff Is Made Of.” January 4, 2011.",url:"https://lebbeuswoods.wordpress.com/2011/01/04/the-dreams-that-stuff-is-made-of/",chapter:1},
{id:"kulper",number:"02",name:"Perry Kulper",title:"不先画建筑",kind:"符号 / 关系",lead:"图纸可以先是一种寻找关系的手段，而不是对一个已经确定的对象的描述。",paragraphs:[
"Kulper 在 2012 年的 Strategic Plotting 中把绘图视为具有时间性的推演：索引性的记号、描述性记录、标注和语言可以同时出现。它们组织已知、发现和失落的关系，却不一定汇成一个完备的整体。",
"这与常见的建筑绘图次序不同。平面图往往要求先知道哪些是墙、哪些是房间；而在关系尚未确定时，过早使用这种语法，会迫使很多想法变成空间功能或几何对象。",
"可以暂时不画建筑。把一个场所的声音、动作、旧的记忆和难以解释的冲突，分别记录为不同的线条和符号。下一步不是将这些符号画得漂亮，而是追踪它们在哪里重叠、断开或产生新的邻接。某些建筑关系可能正是在这个过程中出现。"
],experiment:"选一个熟悉的场所，建立四套不同的记录语言。画三轮，每轮只允许新增、移动或删除一种关系。最后再考虑哪些关系需要成为空间。",source:"Kulper, Perry. “Strategic Plotting.” process.arts, May 18, 2012.",url:"https://openpractice.org/content/strategic-plotting/index.html",chapter:5},
{id:"tschumi",number:"03",name:"Bernard Tschumi",title:"把事件画进建筑",kind:"空间 / 动作 / 事件",lead:"一张图可以同时记录身体的运动、发生的事件和空间的形状，而不必把它们合并成平面图。",paragraphs:[
"《The Manhattan Transcripts》（1976—1981）通过图纸提出建筑的理论问题。MoMA 的作品说明将它的组织理解为三个相互区别的领域：空间、身体运动和事件。",
"在日常建筑图纸中，一间房常常先被命名为某种功能，人的活动则被简化为一条流线。但同一个房间里发生一场争论、一次等待或一段追逐时，身体所占据的空间与原先的功能描述可能相去甚远。",
"如果不急于让事件服从空间，可以分别保留三套记录。将它们放在同一个时间序列中比较，便有可能看到何处建筑支持了某种行为、何处发生了抵抗。这里的研究不是复刻 Tschumi 的图纸，而是借用三种记录并列的做法。"
],experiment:"在同一个走廊记录三次不同的经过：匆忙赶路、寻找一个人、无目的地停留。分别画平面、动作轨迹与事件序列，再叠合三套记录。",source:"Museum of Modern Art. “Bernard Tschumi. The Manhattan Transcripts Project, New York, New York, Episode 1: The Park. 1976–77.” Accessed December 9, 2026.",url:"https://www.moma.org/collection/works/20",chapter:2},
{id:"mehretu",number:"04",name:"Julie Mehretu",title:"让图层拥有不同的时间",kind:"叠层 / 擦除",lead:"一幅图可以容纳彼此不相容的城市、痕迹和尺度，而不需要把它们解释成同一个地点。",paragraphs:[
"MoMA 在介绍 Mehretu 的实践时，描述了她将照片、蓝图及计算机图形等材料投射至画布、描摹、擦除，再以薄层丙烯分隔并继续叠加的过程。",
"在这里，图层不是一个方便随时关闭的技术选项。前一层的线可能被下一层遮盖，但仍然影响后面能够看见的结构。画面的形成因此具有时间性：有些事情发生在前面，有些事情只能通过残余被辨认。",
"在数字绘图中，默认的图层常常是完全可逆的。可以尝试一套不同的规则：每完成一层，都将一部分信息永久合并、淡化或遮蔽，让下一层在已经改变的材料上继续工作。图像是否会因此具有不同的时间感？"
],experiment:"用三组不同尺度的自制图形作为输入：街道、房间、手势。每一轮只能保留上一层的一部分，禁止一键恢复全部旧图。记录哪些关系会在连续覆盖中重新出现。",source:"Museum of Modern Art. “Julie Mehretu.” Accessed December 9, 2026.",url:"https://www.moma.org/artists/25414-julie-mehretu",chapter:8},
{id:"munari",number:"05",name:"Bruno Munari",title:"一本没有文字的书",kind:"材料 / 顺序",lead:"如果一本书没有文字，翻页本身能不能成为一种叙事？",paragraphs:[
"Munari 的无字书实验并不要求纸页提供文字叙述。1967 年的《Libro Illeggibile N.Y. 1》以纸与线为材料，Walker Art Center 的馆藏记录提供了两个观看角度。",
"孔洞使读者提前看见后一页的一部分，翻页又改变已出现形状之间的关系。一个对象不需要被画在纸上，也可以由两页纸的位置关系产生。",
"这对数字出版很有启发：导航通常只负责把读者送到内容那里，而翻页、揭示、遮挡也可以参与内容本身。Spark 的透镜就是一个可以继续探索的方向。它不必只揭示预先藏好的答案，也可以建立两个视觉层之间的关系。"
],experiment:"制作六张只有颜色、开孔与不同边界的纸，不写一句文字。改变装订顺序，比较不同的阅读节奏。随后用同样的规则制作一个数字版。",source:"Toledo Museum of Art. “‘Libro illeggible’ n. 20.” Accessed December 9, 2026.",url:"https://emuseum.toledomuseum.org/objects/44574/libro-illeggible-n-20",chapter:7},
{id:"perec",number:"06",name:"Georges Perec",title:"什么都没发生的时候",kind:"观察 / 时间",lead:"不寻找地标，也不寻找故事，只试着记下平时不会被认为值得记录的东西。",paragraphs:[
"1974 年十月，Perec 在巴黎圣叙尔皮斯广场观察日常活动。这些记录构成了《An Attempt at Exhausting a Place in Paris》。他的关注点是常常被忽略的普通事件，而不是广场的建筑简介。",
"通常记录一个场所时，我们已经对哪些事情重要有了判断。地标、建筑类型和人流量会被写下来，重复经过的公交、几次短暂停留或某个动作的间隔则很容易消失。",
"可以在一段时间里改变这个判断：暂时取消对重要性的筛选，先记录反复出现的事物，再从记录中寻找节奏与变化。这样的观察或许能让一个已经十分熟悉的地方重新变得陌生。"
],experiment:"选一个可以安全停留的公共场所，观察三次，每次二十分钟。用时间戳记录经过、停留、声音与重复；避免采集可识别的私人信息。结束后只画事件的节奏，不画地标。",source:"Perec, Georges. An Attempt at Exhausting a Place in Paris. Translated by Marc Lowenthal. Wakefield Press, 2010.",url:"https://wakefieldpress.com/products/an-attempt-at-exhausting-a-place-in-paris",chapter:2}
];
// Illustrative method studies: entirely original geometry, no copied artwork.
export function studyDrawing(id,mode=0){
 let s="",bg="#eeede6",fg="#20211e";
 if(id==="woods"){
  bg="#242421";fg="#eeede6";s+=R(54,73,145,215,'stroke="#aaa" fill="none"')+R(268,32,475,305,'stroke="#aaa" fill="none"');
  const points=[[0.12,.2],[.8,.1],[.65,.83],[.2,.69],[.9,.43],[.39,.31]];
  for(const [x,y,w,h] of [[54,73,145,215],[268,32,475,305]]){points.forEach(([a,b],i)=>{const [c,d]=points[(i+3)%points.length];s+=L(x+a*w,y+b*h,x+c*w,y+d*h,'stroke-width="'+(w>200?(i%3+1)*.8:1.2)+'"')})}
  s+=T(54,314,"A5 / 小幅面",17)+T(268,365,"房间尺度 / 不只是放大",18)+T(54,395,"同一组线段的示意比较，不是 Woods 的作品",13);
 }else if(id==="kulper"){
  bg="#d7f746";s+=grid(35,45,730,335,30);
  const marks=[[120,95],[225,165],[372,102],[610,165],[510,310],[255,310],[710,290]];
  s+=F("M120 95Q225 44 372 102T610 165L510 310 255 310Z",'fill="none" stroke-dasharray="3 5"')+F("M225 165Q420 280 710 290", 'stroke="#b52e13" stroke-width="3" fill="none"');
  marks.forEach(([x,y],i)=>{s+=i%2?R(x-11,y-11,22,22,'fill="none"'):C(x,y,13,'fill="none"');s+=T(x+18,y-12,["声音","动作","过去","冲突","方向","未知","停留"][i],17)});
  s+=T(38,396,"语法先于建筑轮廓 / 本站方法示意",14);
 }else if(id==="tschumi"){
  const frames=[55,300,545],labels=["空间","身体运动","事件"];
  frames.forEach((x,i)=>{s+=R(x,64,200,265,'fill="none"')+T(x,45,labels[i],23)+T(x+8,352,"0"+(i+1),17)});
  s+=F("M75 85H235V308H75ZM155 85V160M155 208V308M75 205H120M195 205H235",'fill="none" stroke-width="4"');
  s+=F("M330 294Q470 260 380 200T450 104",'fill="none" stroke="#b52e13" stroke-width="3"')+dots([[330,294],[390,247],[380,200],[450,104]],'fill="#b52e13" stroke="none"');
  ["进入","停留","折返"].forEach((t,i)=>{s+=R(565,90+i*74,160,53,'fill="'+(i===1?acid:"none")+'"')+T(584,123+i*74,t,20)});
  s+=T(55,395,"三种记录，并列而不互相替代",15);
 }else if(id==="mehretu"){
  bg="#e6e3d8";const layers=[0,1,2];layers.forEach((n)=>{if(n>mode)return;const col=["#393932","#b52e13","#778d30"][n];for(let i=0;i<11;i++){let x=64+(i*57)%640,y=72+(i*73)%250;s+=F(n===0?"M"+x+" 45V345h"+(40+i*3):n===1?"M"+x+" "+y+"q70 -60 110 5t35 80":"M"+x+" "+y+"l"+(i%2?85:-40)+" -26m-40 18l90 35",'fill="none" stroke="'+col+'" stroke-width="'+(n+1)+'" opacity="'+(.38+n*.18)+'"')};if(n<mode)s+=R(35,48,730,302,'fill="#eeede6" fill-opacity=".22" stroke="none"')});
  s+=T(40,395,["01 / 基底","02 / 覆盖一层","03 / 留下残余"][mode]||"03 / 留下残余",18);
 }else if(id==="munari"){
  const col=["#ff4e27","#242421","#d7f746"];bg="#e6e3d8";const n=mode%3;
  s+=R(92,62,610,278,'fill="#f6f3ea" stroke="none"')+R(130,78,540,250,'fill="'+col[(n+1)%3]+'" stroke="none"');
  s+=F("M92 62H"+(535-n*40)+"V340H92ZM235 130H365V245H235Z",'fill="'+col[n]+'" stroke="none" fill-rule="evenodd"')+F("M92 62V340",'stroke-width="2" stroke="#111"');
  s+=T(92,386,"第 "+(n+1)+" 页 / 下一页从孔洞中提前出现",17);
 }else{
  bg="#242421";fg="#eeede6";let yy=[115,180,245,310],names=["经过","停留","声音","重复"];yy.forEach((y,j)=>{s+=T(42,y-8,names[j],16)+L(150,y,750,y,'opacity=".5"');for(let k=0;k<9;k++){let x=158+(k*79+j*43)%570;s+=j===1?R(x,y-9,12+(k*11)%36,18,'fill="'+acid+'" fill-opacity=".5" stroke="none"'):L(x,y-9-(k%3)*6,x,y+9+(k%3)*6,'stroke="'+(j===2?orange:acid)+'" stroke-width="2"')}});
  s+=T(150,365,"00:00",14)+T(695,365,"20:00",14)+T(42,395,"虚构事件记录，仅示范时间组织方式",13);
 }
 return R(0,0,800,440,'fill="'+bg+'" stroke="none"')+G(s,'stroke="'+fg+'" fill="'+fg+'" font-family="system-ui, sans-serif" stroke-linejoin="round"');
}

// External reference images for branch review. Not bundled or asserted licensed.
export const workExamples={
  "woods": {
    "title": "Conflict Space 4",
    "date": "2006",
    "credit": "Lebbeus Woods；The Drawing Center 展览图录（Meer）",
    "url": "https://www.meer.com/the-drawing-center/artworks/39465",
    "image": "https://media.meer.com/attachments/76c4590ba3d8519a663980d6b2b8b5af9a0762bb/store/fill/860/645/2d45c7e9be50e62fb1be39144810648bbb3c9b856de00ef1899316e4cf6d/Lebbeus-Woods-Conflict-Space-4-2006.jpg",
    "observation": "观察白线的粗细、疏密以及几组相互穿插的边界。图中的空间并不依赖熟悉的建筑轮廓；线条之间的相对位置与力度本身已经形成空间。结合 Woods 的制作自述，可以理解为什么真实幅面与手工痕迹是研究的重要条件。",
    "citation": "Woods, Lebbeus. Conflict Space 4. 2006. The Drawing Center, exhibition image via Meer."
  },
  "kulper": {
    "title": "David’s Island, Strategic Plot Drawing",
    "date": "1996–97",
    "credit": "© Perry Kulper；Archinect 作者访谈配图（网站预览可能裁切）",
    "url": "https://archinect.com/news/article/54767042/drawing-architecture-conversation-with-perry-kulper",
    "image": "https://archinect.gumlet.io/uploads/7n/7npdqcs87wv01w0d.jpg?auto=compress%2Cformat&crop=faces&enlarge=true&fit=crop&h=707&w=1200",
    "observation": "图纸同时使用地图底图、异质图像、细线、颜色区域及文字标记。访谈记录其幅面为 24 × 36 英寸，材料包括 Mylar、石墨、墨水、照片、X 光片与剪纸等。这些记号没有被统一成单一透视空间。可以观察某个记号怎样同时指向位置与尚待发展的关系。",
    "citation": "Kulper, Perry. David’s Island Strategic Plot Drawing. 1996–97. Illustrated in “Drawing Architecture – Conversation with Perry Kulper.” Archinect."
  },
  "tschumi": {
    "title": "The Manhattan Transcripts — Episode 1: The Park",
    "date": "1976–77",
    "credit": "© Bernard Tschumi；The Museum of Modern Art",
    "url": "https://www.moma.org/collection/works/20",
    "image": "https://www.moma.org/media/W1siZiIsIjUyNzUzMiJdLFsicCIsImNvbnZlcnQiLCItcXVhbGl0eSA5MCAtcmVzaXplIDIwMDB4MjAwMFx1MDAzZSJdXQ.jpg?sha=df5131bba29b570e",
    "observation": "这一页把摄影图像、场地图及轨迹式图示放在并列框格中。三者不是同一对象的三种渲染风格：它们各自记录不同的信息。试着从左到右逐栏观看，再将它们当作同一事件的不同证据对照。",
    "citation": "Tschumi, Bernard. The Manhattan Transcripts Project, New York, New York, Episode 1: The Park. 1976–77. The Museum of Modern Art, collection record."
  },
  "mehretu": {
    "title": "Stadia II",
    "date": "2004",
    "credit": "© Julie Mehretu；Carnegie Museum of Art；摄影 Richard Stoner，Marian Goodman Gallery 提供，Art21",
    "url": "https://art21.org/gallery/julie-mehretu-artwork-survey-2000s/",
    "image": "https://art21.org/wp-content/uploads/2011/12/mehretu-photo-021.jpg",
    "secondImage": "https://art21.org/wp-content/uploads/2011/12/mehretu-photo-022.jpg",
    "secondCaption": "Stadia II，局部；同一作品的细节图。",
    "observation": "这幅墨水及丙烯作品有约 108 × 144 英寸的幅面。在大范围中可以辨认体育场般的弧线和几何色块；靠近细节，又会看到细小的标记穿过底层的建筑关系。比较整体与局部，可以发现画面并非按照一种统一尺度构成。",
    "citation": "Mehretu, Julie. Stadia II. 2004. Ink and acrylic on canvas. Carnegie Museum of Art. Photographed by Richard Stoner. Art21, “Artwork Survey: 2000s.”"
  },
  "munari": {
    "title": "Libro Illeggibile N.Y. 1",
    "date": "1967",
    "credit": "Bruno Munari；Rosemary Furtak Collection, Walker Art Center Library",
    "url": "https://www.walkerart.org/collections/artwork/libro-illeggibile-n-y-1/",
    "image": "https://imgix-proxy.walkerart.org/wac_26576.tif?fm=jpg&w=1800&h=1800&fit=fit",
    "secondImage": "https://imgix-proxy.walkerart.org/wac_26578.tif?fm=jpg&w=1800&h=1800&fit=fit",
    "secondCaption": "同一件艺术家书籍的另一张馆藏照片。",
    "observation": "这本书由纸、平版印刷与线构成。孔洞、纸页的边缘和穿过纸页的线使前后页发生实际联系。阅读时，翻动一页就会改变能看见的形状与颜色；这些关系不需要依靠文字指令建立。",
    "citation": "Munari, Bruno. Libro Illeggibile N.Y. 1. 1967. Offset lithograph on paper, string. Rosemary Furtak Collection, Walker Art Center Library, LIB2000.252."
  },
  "perec": {
    "title": "An Attempt at Exhausting a Place in Paris",
    "date": "1974 年观察；英译本 2010",
    "credit": "Georges Perec；译者 Marc Lowenthal；Wakefield Press 出版物封面",
    "url": "https://wakefieldpress.com/products/an-attempt-at-exhausting-a-place-in-paris",
    "image": "https://wakefieldpress.com/cdn/shop/files/Georges-Perec-Attempt-at-Exhausting3.jpg?v=1682536379&width=1946",
    "observation": "据出版社介绍，Perec 连续三天从不同咖啡馆的窗口观察广场，记录过路者、公交车、驾校车辆、鸽群、教堂的婚礼和葬礼。这些不同尺度的事件在记录中并列；值得注意的是重复和时间间隔，而不只是具有情节的事件。这里展示的是英译本封面，不是原始手稿。",
    "citation": "Perec, Georges. An Attempt at Exhausting a Place in Paris. Translated by Marc Lowenthal. Wakefield Press, 2010."
  }
};
