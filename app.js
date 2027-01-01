'use strict';
const $=s=>document.querySelector(s);
const view=$('#view'),repo='https://github.com/fuzhu-ai-chan/ai-chan-designs';
const paths={
 github:'<path fill="currentColor" stroke="none" d="M12 .7A11.6 11.6 0 0 0 8.3 23.3c.6.1.8-.3.8-.6v-2.1c-3.3.7-4-1.4-4-1.4-.5-1.4-1.3-1.7-1.3-1.7-1.1-.8.1-.8.1-.8 1.2.1 1.8 1.2 1.8 1.2 1 1.9 2.8 1.4 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.8 0-1.2.5-2.3 1.2-3.1-.1-.3-.5-1.6.1-3.2 0 0 1-.4 3.3 1.2a11 11 0 0 1 6 0c2.2-1.6 3.2-1.2 3.2-1.2.6 1.6.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.1 0 4.5-2.8 5.5-5.5 5.8.5.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6A11.6 11.6 0 0 0 12 .7"/>',
 mail:'<rect x="2" y="4.5" width="20" height="15" rx="2"/><path d="m3 6 9 7 9-7"/>',
 menu:'<path d="M3 6h18M3 12h18M3 18h13"/>',
 x:'<path d="m5 5 14 14M5 19 19 5"/>',
 left:'<path d="m15 5-7 7 7 7"/>',right:'<path d="m9 5 7 7-7 7"/>',
 go:'<path d="M2 12h19m-7-7 7 7-7 7"/>',
 zoom:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M7 10h6m-3-3v6"/>',
 search:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
 face:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="9" r="3"/><path d="M5 19q7-10 14 0"/>',
 expand:'<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>',
 chip:'<rect x="5" y="5" width="14" height="14" rx="2"/><path d="M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3"/><rect x="9" y="9" width="6" height="6"/>',
 magic:'<path d="M10 3Q9 12 2 13q7 1 8 9 1-8 8-9-7-1-8-10Zm9-2v7m-3-3.5h6"/>',
 copy:'<rect x="8" y="8" width="13" height="13" rx="1"/><path d="M16 5V3H3v13h2"/>',
 star:'<path fill="currentColor" stroke="none" d="M12 0Q13.5 10.5 24 12 13.5 13.5 12 24 10.5 13.5 0 12 10.5 10.5 12 0"/>',
 grid:'<path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"/>'
};
function icon(i){return `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[i]}</svg>`}
document.querySelectorAll('[data-icon]').forEach(b=>b.insertAdjacentHTML('afterbegin',icon(b.dataset.icon)));
const entries=[
 ['mimo','MiMo','小米','兔娘','ff7217','白色双马尾间竖起一对兔耳。仔细看，她的眼睛里还藏着两颗「米」字星。'],
 ['codex','Codex','OpenAI','机械龙娘','3865ec','合上古老的法典，蓝色龙翼在身后展开。魔法和代码，她两种语言都懂。'],
 ['minimax','MiniMax','稀宇科技','深海章鱼娘','ec476e','一只手打板，八条触手忙着调度片场。海螺里传来歌声，她的下一场戏要开拍了。'],
 ['kling','Kling','快手','可灵娘','08ad99','从一笔青绿到一只振翅的鸟，她把画里的山水搬进了自己的镜头。'],
 ['flux','FLUX','Black Forest Labs','黑森林鹿娘','318170','从随身暗箱到电影摄影机，她收集黑森林里的光。鹿角也跟着她一年年长大。'],
 ['wan','HappyWan','阿里巴巴','万相娘','8252cd','让走马灯转起来，金色的马就跑进了胶片里。下一帧的故事，交给她来导演。'],
 ['moss','MOSS','复旦大学','MOSS 娘','3464d8','蓝发间露出一枚红色镜头。顺着她肩头的长筒往上看，还能找到一个银色的无穷符号。'],
 ['longcat','LongCat','美团','龙猫娘','e2a526','在奇幻世界，她是乘风送信的龙猫。穿过街角，下一单就交给未来城的骑手。'],
 ['diandian','点点','小红书','点点','ec4542','圆眼镜、长麻花辫，辫梢还有一只红蝴蝶结。猜猜点点随身的小红箱里装着什么？'],
 ['ling','Ling','蚂蚁集团','百灵娘','5162c3','她的钥匙能打开影子里的门。门那头的影子和她心意相通，说起话来却比她坦率得多。'],
 ['unisound','Unisound','云知声','云知声娘','149493','她平时飘在空中，落地时双腿才凝实。换下音叉杖，双手隔空一挥，特雷门琴就响了。'],
 ['workbuddy','WorkBuddy','腾讯','WorkBuddy 娘','35ad91','桌面上的搭档探出一对白猫耳。薄荷绿的发梢，配上额前两枚绿色发夹，今天也来和你一起开工。'],
 ['mai','MAI','Microsoft','MAI 娘','b882b0','把微软四格窗里的颜色调成水彩，橙、绿、蓝、黄就这样从发梢晕到了衣摆。'],
 ['hunyuan','Hunyuan','腾讯','混元娘','418bd8','冰蓝的长发卷起一阵小小的旋风。跟着戴红围巾的企鹅，去看她掌心里的冰雪世界。'],
 ['step','StepFun','阶跃星辰','阶跃娘','3072de','把阶跃函数折成发卡，别在冰蓝色的马尾上。她每迈出一步，腰间的小鸭挂坠也跟着跳一下。'],
 ['muse','Muse','Meta','Muse 娘','414adb','灵感一闪，Spark 举起了小印章。牧师杖上的六瓣光环轻轻一转，银铃就响了。'],
 ['nemotron','Nemotron','NVIDIA','Nemotron 娘','749d1a','炼金工坊里的风轮，到了未来变成了模块化涡轮。缠在她左臂上的小曼巴蛇也一起跟来了。'],
 ['gemma','Gemma','Google DeepMind','Gemma 娘','b72640','她是 Gemini 的妹妹。循着蓝图上的线条，去看看她的透明工坊。'],
 ['mercury','Mercury','Inception Labs','Mercury 娘','179993','从液银赛马场到毫秒计时的赛车道，骑师换了座驾，还是要抢那一线的先机。'],
 ['ergo','Ergo','Amazon AWS','Ergo 娘','e78325','蒸汽散去，魔导列车驶进了磁浮车站。列车长 Ergo 换上新制服，开始调度下一班专列。'],
 ['minicpm','MiniCPM','面壁智能','面壁娘','354694','剑簪挽起高髻，雪白的围巾上织着砖纹。她把整片星空披在肩上，独自守着冬夜。'],
 ['qoder','Qoder','阿里巴巴','Qoder 娘','ec9948','小鸭鼓着脸，举起一支比自己还显眼的鹅毛笔。把笔杖折起来，正好是个 Q。'],
 ['nanbeige','Nanbeige','BOSS 直聘','南北阁娘','18877a','薄荷色的牛铃一响，南北阁的女老板就到了。墨玉般的弯角下，是一双琥珀色的眼睛。'],
 ['hermes','Hermes','Nous Research','赫尔墨斯娘','2448bd','奥林匹斯的信使掌心托着蓝色地球。到了另一个世界，羽翼从凉鞋飞到了耳机上。'],
 ['nanobanana','Nano Banana','Google DeepMind','香蕉猫娘','de9d16','这位猫耳画师剥开的香蕉皮，其实是一层层透明图层。翻开的裙摆里还藏着棋盘格。'],
 ['acemusic','ACE Music','时域科技','ACE Music 娘','bc771d','蓝与金，一左一右，像两个声道。把名字里的 A、C、E 一起按下，就是一个 A 小三和弦。'],
 ['seed','Seed','字节跳动','Seed 娘','575cca','顺着她指尖的提线往上看，大豆包正抱着双臂悬在身后。她的两位妹妹，一个画梦，一个跳舞。'],
 ['sensenova','SenseNova','商汤科技','商汤日日新娘','5b2ad8','毛茸茸的小浣熊捧起古铜汤铭盘，苟日新，日日新。转身换上 45 度紫青斜纹光栅，透明视窗里映出新的空间。'],
 ['lingguang','LingGuang','蚂蚁集团','灵光娘','099cec','百灵脚边的影子推开影门，折出三面棱镜彩光。扛起钥匙杖替你搞定闪应用与大小事，顺便陪你无滤镜整活。'],
 ['magi','MAGI','Sand.ai','MAGI 娘','b8732e','沙漠耳廓狐提着一盏流沙沙漏，金砂里泛出胶片与声波。换上白色长风衣，透明靴跟里依然藏着流动的时间。'],
 ['xinghuo','Spark','科大讯飞','讯飞星火娘','1652d8','朱雀羽耳少女轻展冰蓝声波折扇，深绯长发间跃动冷蓝与炽红双焰。换上机能风衣，戴起 AR 同传镜与声纹录音棒，令万语星火燎原。'],
 ['xingchen','XingChen','中国电信','星辰娘','1121b8','撑开绘着二十八宿的盖天星象伞，腰间铜算筹系着四色丝绳。换上瓷白风衣戴起 10000 号话务耳麦，抛物面伞下连起九州电波与天通星河。']
].map(([id,name,brand,cn,hex,desc])=>({id,name,brand,cn,color:'#'+hex,desc,art:ART[id]}));
const featured=['mimo','hunyuan','minimax','kling','flux','wan'].map(id=>entries.find(c=>c.id===id)),num=n=>String(n).padStart(2,'0');
const stage=(c,n)=>c.art['01'][n][0];
const current=()=>location.hash.slice(1).split('/')[0]||'home';
let selected=0,costume=0,query='',category='all',mode='cover',album=[],pic=0,back='#gallery';
// The six Eastern designs are identified by the design ledger, not by brand language.
const eastern=new Set(['hunyuan','wan','minicpm','nanbeige','kling','seed','sensenova','xinghuo','xingchen']);
const techFirst=new Set(['minimax','moss','flux']); // clapperboard, red lens, cinema camera
const world=c=>eastern.has(c.id)?'玄幻':'奇幻';
const defaultLook=c=>techFirst.has(c.id)?'tech':'fantasy';
const coverIndex=(c,look=defaultLook(c))=>(look==='tech'?c.art['01'].length/2:0)+(c.id==='muse'?2:0);
const lookFor=c=>mode==='cover'?defaultLook(c):mode==='eastern'?'fantasy':mode;
const heroChoices=new Map();
function thumbnail(c,look){
 const fresh=look==='icon'?defaultLook(c)==='fantasy':c.id==='muse';
 return `portraits-v${fresh?5:4}/${c.id}-${look}.webp?v=f691f95ce963`;
}
const indexOf=c=>num(entries.indexOf(c)+1);
const viewer=$('#viewer'),mail=$('#mail');
function setMenu(open){$('#menu').setAttribute('aria-expanded',String(open));$('#nav').classList.toggle('open',open)}
$('#menu').onclick=()=>setMenu(!$('#nav').classList.contains('open'));
$('#contact').onclick=()=>{setMenu(false);mail.showModal()};
$('.exit').onclick=()=>mail.close();
mail.onclick=e=>{if(e.target===mail && !mail.matches(':hover'))mail.close()};
$('#copy').onclick=async()=>{
 const a=$('.email'),b=$('#copy');
 try{await navigator.clipboard.writeText(a.textContent);b.textContent='已复制'}
 catch{const t=document.createRange();t.selectNodeContents(a);getSelection().removeAllRanges();getSelection().addRange(t);b.textContent=document.execCommand('copy')?'已复制':'请手动复制'}
 setTimeout(()=>b.innerHTML=icon('copy')+'复制邮箱',1900)
};
function show(list,i,credit=''){
 album=list;pic=i;$('#credit').hidden=!credit;$('#credit').textContent=credit;
 viewer.showModal();updatePic(0)
}
function updatePic(d){
 pic=(pic+d+album.length)%album.length;$('#sheet').classList.remove('magnify');
 $('#large').src=album[pic][0];$('#large').alt=album[pic][2];
 $('#caption').textContent=num(pic+1)+' / '+num(album.length)+'　'+album[pic][2];
 $('#previous').hidden=$('#next').hidden=album.length===1
}
$('#zoom').onclick=$('#large').onclick=()=>{
 const sheet=$('#sheet'),image=$('#large');
 const wide=image.naturalWidth>image.naturalHeight*1.6;
 sheet.style.setProperty('--wide',wide?Math.min(image.naturalWidth,Math.round(sheet.clientHeight*image.naturalWidth/image.naturalHeight))+'px':'0px');
 if(sheet.classList.toggle('magnify'))sheet.scrollLeft=wide?0:(sheet.scrollWidth-sheet.clientWidth)/2;
};
let swipe;
$('#sheet').ontouchstart=e=>{swipe=e.touches.length===1?e.touches[0]:null};
$('#sheet').ontouchend=e=>{
 if(!swipe||e.currentTarget.classList.contains('magnify')||album.length<2)return;
 const t=e.changedTouches[0],dx=swipe.clientX-t.clientX;
 if(Math.abs(dx)>55&&Math.abs(dx)>2*Math.abs(swipe.clientY-t.clientY))updatePic(Math.sign(dx));
 swipe=null;
};
$('#close').onclick=()=>viewer.close();$('#previous').onclick=()=>updatePic(-1);$('#next').onclick=()=>updatePic(1);
document.onkeydown=e=>{
 if(e.key==='Escape')setMenu(false);
 if(!['ArrowRight','ArrowLeft'].includes(e.key)||mail.open||e.target.tagName==='INPUT')return;
 const d=e.key==='ArrowRight'?1:-1;
 if(viewer.open)updatePic(d);else if(current()==='home')switchHero(selected+d)
};
function home(){
 view.innerHTML=`<section class="stage">
 <div class="scenery" aria-hidden="true">
 <div class="paper"></div><div class="echo"></div>
 <div class="sun"><div class="orbit"></div><div class="arc"></div><div class="dashes"></div></div>
 <div class="dust"></div>
 <div class="spark s1">${icon('star')}</div><div class="spark s2">${icon('star')}</div>
 <div class="spark s3">${icon('star')}</div>
 </div>
 <div id="heroArt" aria-hidden="true"></div>
 <div class="flair" aria-hidden="true">${icon('star')}${icon('star')}</div>
 <div class="feature" aria-live="polite"></div>
 <div class="costumes"><button data-look="0">${icon('magic')}<span></span></button><button data-look="3">${icon('chip')}科技</button></div>
 <div class="picker"><button class="prev" aria-label="上一位角色">${icon('left')}</button>
  ${featured.map((c,i)=>`<button class="portrait" style="--hue:${c.color}" data-index="${i}" aria-label="${c.name}"><span><img src="${thumbnail(c,defaultLook(c))}" alt=""></span></button>`).join('')}
 <button class="next" aria-label="下一位角色">${icon('right')}</button></div>
 <div class="count"><b></b><i></i>06</div>
 <div class="edge">FUZHU &nbsp; ✦ &nbsp; CHARACTER COLLECTION</div>
 <a class="signature" href="https://www.pixiv.net/users/72492206" target="_blank" rel="noopener">角色设计　甶丶　 /　 PIXIV 72492206　↗</a>
 </section>`;
 $('.prev').onclick=()=>switchHero(selected-1);$('.next').onclick=()=>switchHero(selected+1);
 document.querySelectorAll('.portrait').forEach(b=>b.onclick=()=>switchHero(+b.dataset.index));
 document.querySelectorAll('[data-look]').forEach(b=>b.onclick=()=>{costume=+b.dataset.look;heroChoices.set(featured[selected].id,costume);updateStage()});
 let x=0,y=0;
 $('.stage').ontouchstart=e=>{x=e.touches[0].clientX;y=e.touches[0].clientY};
 $('.stage').ontouchend=e=>{const a=x-e.changedTouches[0].clientX;if(Math.abs(a)>65&&Math.abs(y-e.changedTouches[0].clientY)<60)switchHero(selected+Math.sign(a))};
 switchHero(selected)
}
function switchHero(n){
 selected=(n+6)%6;const c=featured[selected];
 costume=heroChoices.get(c.id)??coverIndex(c);
 $('.costumes span').textContent=world(c);
 document.documentElement.style.setProperty('--accent',c.color);
 $('.stage').dataset.hero=c.id;
  $('.feature').innerHTML=`<div class="rise"><div class="eyebrow"><em></em> AI 娘角色图鉴 <span></span><b>CHARACTER ${num(selected+1)}</b></div>
 <h1 class="title" style="--letters:${Math.min(1,4.7/c.name.length)}">${c.name}${icon('star')}</h1>
 <h2>${c.cn} <i></i><span>${c.brand} ${c.name}</span></h2><p>${c.desc}</p>
  <div class="row"><a class="cta" href="#character/${c.id}">查看档案 ${icon('go')}</a>
  <button class="full" aria-label="查看完整立绘" title="查看完整立绘">${icon('expand')}</button></div>
  <a class="allFiles" href="#gallery">${icon('grid')} 浏览全部 ${entries.length} 位角色 ${icon('right')}</a></div>`;
  $('.full').onclick=()=>show(plates(c,'01'),costume);
 $('.count b').textContent=num(selected+1);
 $('.count i').style.setProperty('--progress',((selected+1)/6*100)+'%');
 $('.echo').textContent=c.name;
 document.querySelectorAll('.portrait').forEach((b,i)=>b.setAttribute('aria-pressed',i===selected));
 updateStage()
}
function updateStage(){
  const c=featured[selected];const img=new Image();img.alt='';img.fetchPriority='high';img.src=stage(c,costume);
  $('.feature .cta').href=`#character/${c.id}/01/${costume}`;
  $('.stage').dataset.costume=costume;
 $('#heroArt').replaceChildren(img);
 document.querySelectorAll('[data-look]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.look===costume))
}
const groups={'01':'角色立绘','02':'三视图','03':'补充设定','04':'Q 版','05':'头像','06':'表情包','07':'特别收录','08':'限定皮肤'};
function intro(en,zh){return `<div class="eyebrow"><em></em>${en}</div><h1 class="heading">${zh}${icon('star')}</h1>`}
const aliases={muse:'Muse Spark',wan:'通义万相',mai:'微软',nemotron:'英伟达',ergo:'亚马逊',nanobanana:'谷歌',gemma:'谷歌',step:'Step酱',seed:'Seedream Seedance',sensenova:'商汤 日日新 小浣熊 汤铭',lingguang:'灵光 蚂蚁 百灵 闪应用 帮我管 扎啤',magi:'Sand.ai 三呆科技 沙漠狐 耳廓狐 沙漏 MAGI-2 VidMuse'};
function matches(){
 const clean=s=>s.toLowerCase().replace(/\s/g,'');
 return entries.filter(c=>(mode!=='fantasy'||!eastern.has(c.id))&&(mode!=='eastern'||eastern.has(c.id))&&
  (category==='all'||(category==='main'?featured.includes(c):c.art['08']))&&
  [c.name,c.cn,c.id,c.brand,aliases[c.id]||''].some(s=>clean(s).includes(clean(query))));
}
function entryLink(c){
 if(mode==='icon')return `#character/${c.id}/05/${Number(defaultLook(c)==='tech')}`;
 return `#character/${c.id}/01/${coverIndex(c,lookFor(c))}`;
}
function gallery(){
 view.innerHTML=`<section class="page collection"><div class="sectionHead"><div>${intro('CHARACTER INDEX / '+entries.length,'角色图鉴')}</div>
 <label class="search">${icon('search')}<input type="search" placeholder="搜索角色或厂商" aria-label="搜索角色或厂商"></label></div>
 <div class="browse"><div class="filters"><button data-cat="all">全部角色</button><button data-cat="main">首页精选</button><button data-cat="xmas">圣诞限定</button></div>
 <div class="looks" role="group" aria-label="图鉴样式"><button data-mode="cover">代表形象</button><button data-mode="fantasy">奇幻</button><button data-mode="eastern">玄幻</button><button data-mode="tech">科技</button><button data-mode="icon">头像</button></div></div>
 <div id="grid"></div><p style="margin:32px 0 0;text-align:center"><a class="link" href="${repo}" target="_blank" rel="noopener">去 GitHub 查看原图、设定与使用说明 ↗</a></p></section>`;
 const input=$('.search input');input.value=query;
 function filter(){
 const results=matches();
 document.querySelectorAll('[data-cat]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.cat===category));
 document.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===mode));
  $('#grid').dataset.look=mode;
  $('.collection .eyebrow').lastChild.textContent='CHARACTER INDEX / '+num(results.length);
 $('#grid').innerHTML=results.map(c=>`<a href="${entryLink(c)}" class="card" style="--hue:${c.color}" data-id="${c.id}" data-side="${lookFor(c)}">
  <div><img loading="lazy" decoding="async" src="${thumbnail(c,lookFor(c))}" alt="${c.cn}"><i>${indexOf(c)}</i></div>
  <span>${c.brand} · ${lookFor(c)==='icon'?'头像':lookFor(c)==='tech'?'科技':world(c)}</span><b>${c.id==='muse'?'Muse Spark':c.name}</b>${icon('go')}</a>`).join('')||'<div class="empty" role="status">没有符合条件的角色。<button class="link" id="reset">查看全部角色</button></div>';
 if(!results.length)$('#reset').onclick=()=>{category='all';mode='cover';input.value=query='';filter();input.focus()};
 }
 input.oninput=()=>{query=input.value;filter()};
 document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{mode=b.dataset.mode;filter()});
 document.querySelectorAll('[data-cat]').forEach(b=>b.onclick=()=>{category=b.dataset.cat;filter()});filter()
}
function titleOf(k,f,i,c){
 if(k==='08')return f[2].split('_').pop();
 if(k==='01'){
  if(c.art['01'].length===2)return (i===0?world(c):'科技')+' · 单档主力';
  const rank=c.id==='muse'?['Ember','Glimmer','Spark','Wonder Full'][i%4]:f[2].slice(-1)+'档';
  return (f[2].includes(' a ')?world(c):'科技')+' · '+rank+(c.id==='ling'?' · 无影':'');
 }
 if(c.id==='ling'&&k==='04'&&i===0)return '奇幻 · 无影';
 if(['02','04','05'].includes(k))return i>1?'圆头像':(i===Number(k==='02'&&c.id==='unisound')?world(c):'科技');
 return k==='03'&&c.art[k].length===1?'设计设定':f[2].replaceAll('_',' ')
}
function plates(c,k){return c.art[k].map((f,i)=>[f[0],f[1],`${c.name} · ${groups[k]} · ${titleOf(k,f,i,c)}`])}
function archive(c){
 document.documentElement.style.setProperty('--accent',c.color);
 const pool=back==='#home'?featured:back==='#special'?entries.filter(a=>a.art['08']):matches();
 const list=pool.includes(c)?pool:entries,pos=list.indexOf(c);
 const neighbor=d=>list[(pos+d+list.length)%list.length];
 view.innerHTML=`<section class="page archive"><div class="fileNav"><a class="back" href="${back}">${icon('left')} 返回${back==='#home'?'首页':back==='#special'?'限定企划':'图鉴'}</a>
 ${list.length>1?`<a data-step="-1" aria-label="上一位：${neighbor(-1).name}">${icon('left')}</a><strong>${num(pos+1)} <i>/</i> ${num(list.length)}</strong><a data-step="1" aria-label="下一位：${neighbor(1).name}">${icon('right')}</a>`:''}</div>
 <div class="split"><button id="artview" aria-label="放大图片"><i aria-hidden="true"></i><img alt=""><span>${icon('expand')}</span></button>
 <div class="details"><div class="eyebrow"><em></em> ${c.brand} / CHARACTER FILE ${indexOf(c)}</div><h1 class="heading">${c.name}${icon('star')}</h1>
 <h2>${c.cn}</h2><p>${c.desc}</p>
 <div class="filters">${Object.keys(c.art).map(k=>`<button data-group="${k}">${groups[k]}</button>`).join('')}</div>
 <div id="variants"></div>
 <div class="links"><a class="link" id="source" target="_blank" rel="noopener">GitHub 版本 ↗</a><a class="link" href="${repo}/tree/main/角色/${c.id}" target="_blank" rel="noopener">完整资料 ↗</a></div>
 <small>角色设计　甶丶　/　AI 辅助制作　/　非官方同人设计　/　CC BY-NC-SA 4.0</small></div></div></section>`;
 // Keep the original #character/id/skin links working alongside group/variant links.
 const [,,group,n]=location.hash.split('/');
 const valid=Object.hasOwn(groups,group)&&Number.isInteger(+n)&&c.art[group]?.[+n];
 const skin=n===undefined&&Number.isInteger(+group)&&c.art['08']?.[+group];
 let key=valid?group:skin?'08':'01',index=valid?+n:skin?+group:coverIndex(c);
 function select(i){
 index=i;const f=c.art[key][i],img=$('#artview img');img.src=f[0];img.alt=plates(c,key)[i][2];
 if(c.id==='muse')$('.details h2').textContent=key==='01'?'Muse '+titleOf(key,f,i,c).split(' · ')[1]:c.cn;
 $('#artview').classList.toggle('portal',['01','04','08'].includes(key));
 $('#artview').setAttribute('aria-label',`放大${c.name} · ${groups[key]} · ${titleOf(key,f,i,c)}`);
 const link=`#character/${c.id}/${key}/${i}`;
 if(location.hash!==link)history.replaceState(null,'',link);
 document.querySelectorAll('[data-step]').forEach(a=>{
  const next=neighbor(+a.dataset.step),g=next.art[key]?key:'01';
  let j=g==='01'?coverIndex(next):0;
  if(g===key&&g==='01'){
   const half=c.art[g].length/2,other=next.art[g].length/2;
   const followCover=i===coverIndex(c)&&(back==='#home'||(mode==='cover'&&back==='#gallery'));
   if(!followCover)j=half===other?i:coverIndex(next,i>=half?'tech':'fantasy');
  }else if(g===key&&next.art[g][i])j=i;
  a.href=`#character/${next.id}/${g}/${j}`;
 });
 $('#source').href=repo+'/blob/main/'+encodeURI(f[1]);
 document.querySelectorAll('[data-variant]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.variant===i))
 }
 function tab(g,i=g==='01'?coverIndex(c):0){
 key=g;document.querySelectorAll('[data-group]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.group===key));
 $('#variants').innerHTML=c.art[key].map((f,n)=>`<button data-variant="${n}"><img src="${f[0]}" alt=""><span>${titleOf(key,f,n,c)}</span></button>`).join('');
 document.querySelectorAll('[data-variant]').forEach(b=>b.onclick=()=>select(+b.dataset.variant));select(i)
 }
 document.querySelectorAll('[data-group]').forEach(b=>b.onclick=()=>tab(b.dataset.group));
 $('#artview').onclick=()=>show(plates(c,key),index);tab(key,index)
}
function special(){
 const list=entries.flatMap(c=>(c.art['08']||[]).map(f=>[c,f]));
 view.innerHTML=`<section class="page winter">${intro('SPECIAL COLLECTION / WINTER 2026','圣诞限定')}<div class="season">${list.map(([c,f],i)=>`<article><button data-skin="${i}"><img src="${f[0]}" alt="${f[2]}"></button><a href="#character/${c.id}/${c.art['08'].indexOf(f)}"><span>${c.name}</span>${titleOf('08',f)} ↗</a></article>`).join('')}</div></section>`;
 document.querySelectorAll('[data-skin]').forEach(b=>b.onclick=()=>show(list.map(a=>a[1]),+b.dataset.skin))
}
function about(){
 view.innerHTML=`<section class="page about"><div>${intro('FUZHU STUDIO / ABOUT','你好，我是甶丶')}<p>我喜欢把 AI 产品想象成有自己性格的角色。一个标志、一种能力，甚至名字里的谐音，都可能变成她们的服装、道具和故事。</p><p>主图鉴里的 32 位角色由我独立设计，视觉素材使用 AI 辅助生成。每位都有一套奇幻或玄幻造型，以及一套科技造型。</p><p>我也为社区已有的角色画了不同型号的差分。<a class="link" href="#community">社区差分</a> 单独收录，原角色归各自设计者所有，严禁商用。</p>
 <div class="links"><a class="link" href="https://space.bilibili.com/1758596086" target="_blank" rel="noopener">B 站主页 ↗</a><a class="link" href="https://www.pixiv.net/users/72492206" target="_blank" rel="noopener">Pixiv ↗</a><a class="link" href="${repo}" target="_blank" rel="noopener">GitHub 原图与设定 ↗</a></div>
 <a class="email" href="mailto:fuzhu_studio@163.com">fuzhu_studio@163.com</a>
  <p class="license">本系列为个人同人创作，未获相关品牌官方背书。品牌及标识归原权利人所有。作者有权授权的内容采用 CC BY-NC-SA 4.0，原创主库商业使用请事先联系。<a href="${repo}/blob/main/版权与授权.md" target="_blank" rel="noopener">完整授权说明 ↗</a></p></div>
 <img src="${stage(featured[0],0)}" alt="MiMo 兔娘奇幻装"></section>`
}
let last='',galleryY=0;
function route(){
 setMenu(false);viewer.close();mail.close();
 let page=current(),key=location.hash.split('/')[1],c=entries.find(c=>c.id===key);
 if(last==='gallery')galleryY=window.scrollY;
 if(page==='character'&&!c)page='gallery';
 if(page==='character'&&['gallery','special','home'].includes(last))back='#'+last;
 if(page==='home'&&last!=='home')document.documentElement.style.setProperty('--accent',featured[selected].color);
 else document.documentElement.style.setProperty('--accent',page==='special'?'#be4434':'#ff7217');
 document.querySelectorAll('nav a').forEach(a=>{
  const active=a.hash==='#'+(page==='character'?'gallery':page);
  a.classList.toggle('active',active);
  if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
 });
 document.title=(page==='character'?c.name+' · ':page==='gallery'?'角色图鉴 · ':page==='special'?'圣诞限定 · ':page==='about'?'关于甶丶 · ':'AI 娘角色图鉴 · ')+'FUZHU STUDIO';
 document.body.dataset.page=page;
 if(page==='character')archive(c);else if(page==='community')community(key,location.hash.split('/')[2]);else ({gallery,special,about,home}[page]||home)();
 window.scrollTo(0,page==='gallery'&&last==='character'?galleryY:0);last=page
}
window.addEventListener('hashchange',route);
$('#nav').onclick=()=>setMenu(false);
if('scrollRestoration' in history)history.scrollRestoration='manual';
route();
