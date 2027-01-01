'use strict';
// Independent of the original roster and its commercial licensing flow.
const families=[
 ['gemini','Gemini','元素猫娘','8157dc','gemini-neon'],
 ['claude','Claude','雏菊与典籍','dd7047','claude-opus-5.5'],
 ['chatgpt','GPT','日月星辰','348d89','gpt-sol'],
 ['qwen','Qwen','千问娘','7663e4','qwen-max'],
 ['glm','GLM','智谱娘','5075ce','glm-5-4'],
 ['kimi','Kimi','月之暗面乐手','414784','kimi-k3-1-pro'],
 ['mistral','Mistral','火枪手猫娘','ef8c27','mistral-5-flash'],
 ['grok','Grok','黑洞与日蚀','9e2a3b','grok-5'],
 ['deepseek','DeepSeek','鲸鱼女仆','4d6bfe','deepseek-v4-pro','上善无形 & ZipZipPipe']
].map(([id,name,theme,color,cover,author='ZipZipPipe'])=>({id,name,theme,color:'#'+color,cover,
 author,...COMMUNITY[id]}));

function community(id,selectedKey){
 const f=families.find(a=>a.id===id);
 const rootURL=repo+'/tree/main/衍生差分区';
 document.title=(f?f.name+' · ':'')+'社区差分 · FUZHU STUDIO';
 document.documentElement.style.setProperty('--accent',f?f.color:'#6760c9');
 if(!f){
  if(id)history.replaceState(null,'','#community');
  const total=k=>families.reduce((n,a)=>n+a[k].length,0);
  view.innerHTML=`<section class="page communityIndex">
   <div class="sectionHead"><div>${intro('COMMUNITY / '+num(families.length),'社区差分')}</div>
    <p>基于社区已有形象，绘制不同型号的角色差分。<br><strong>${total('figures')}</strong> 张立绘　<strong>${total('boards')}</strong> 张家族对比图</p></div>
   <div class="creditLine"><span>原角色设计：ZipZipPipe（DeepSeek 含上善无形）</span>
   <span>衍生绘制：甶丶 · AI 辅助制作</span><a href="${rootURL}" target="_blank" rel="noopener">须双署名 · 严禁商用 ↗</a></div>
   <div class="families">${families.map(a=>{
    const cover=a.figures.find(x=>x.key===a.cover);
    return `<a href="#community/${a.id}" class="family" style="--hue:${a.color}" data-family="${a.id}">
     <div class="window"><img src="${cover.thumb}" alt="${a.name} ${cover.label}"><span>${num(a.figures.length)} 款</span></div>
     <div class="familyTitle"><strong>${a.name}</strong>${icon('go')}</div><small>${a.theme} · ${cover.label}</small></a>`;
   }).join('')}</div>
   <p class="notice">衍生绘图采用 CC BY-NC-SA 4.0，使用时请保留原角色设计者与甶丶署名。社区差分不适用原创主库的商业授权及创作激励豁免。<a href="${repo}/issues" target="_blank" rel="noopener">权利反馈 ↗</a></p>
  </section>`;
  return;
 }
 const pos=families.indexOf(f),adjacent=d=>families[(pos+d+families.length)%families.length];
 const prev=adjacent(-1),next=adjacent(1);
 const credit=`原角色设计：${f.author}　衍生绘制：甶丶　严禁商用`;
 const extra=f.id==='gemini'?'合图中的 Gemma 与 Nano Banana 由甶丶原创设计。':'';
 const group=(title,items)=>items.length?`<div class="setLabel">${title} <span>/ ${num(items.length)}</span></div>
  <div class="choices">${items.map(x=>`<button data-key="${x.key}"><img src="${x.thumb}" alt=""><span>${x.label}</span></button>`).join('')}</div>`:'';
 view.innerHTML=`<section class="page archive derivative">
  <div class="fileNav"><a class="back" href="#community">${icon('left')} 返回社区差分</a>
   <a href="#community/${prev.id}" data-step="-1" aria-label="上一家族：${prev.name}">${icon('left')}</a><strong>${num(pos+1)} <i>/</i> ${num(families.length)}</strong>
   <a href="#community/${next.id}" data-step="1" aria-label="下一家族：${next.name}">${icon('right')}</a></div>
  <div class="split"><button id="artview"><i aria-hidden="true"></i><img alt=""><span>${icon('expand')}</span></button>
   <div class="details"><div class="eyebrow"><em></em> COMMUNITY / ${f.theme}</div>
   <h1 class="heading">${f.name}${icon('star')}</h1><h2 id="variantTitle" aria-live="polite"></h2>
   <div class="byline">原角色设计：<b>${f.author}</b><br>衍生绘制：<b>甶丶</b> · AI 辅助制作</div>
   ${group('差分立绘',f.figures)}${group('家族对比',f.boards)}
   <div class="links"><a class="link" id="source" target="_blank" rel="noopener">GitHub 版本 ↗</a><a class="link" href="${rootURL}/${f.id}" target="_blank" rel="noopener">家族资料与署名 ↗</a></div>
   <small>${extra}衍生图 CC BY-NC-SA 4.0 · 须保留双方署名 · <b>严禁商用</b></small></div>
  </div></section>`;
 const all=[...f.figures,...f.boards];
 function choose(key){
  const item=all.find(x=>x.key===key)||f.figures.find(x=>x.key===f.cover);
  const board=f.boards.includes(item),items=board?f.boards:f.figures;
  const frame=$('#artview'),img=$('#artview img');
  frame.classList.toggle('portal',!board);
  $('#variantTitle').textContent=item.label;
  img.src=item.image;img.alt=`${f.name} · ${item.label}`;
  frame.setAttribute('aria-label','放大'+img.alt);
  $('#source').href=repo+'/blob/main/'+encodeURI(item.source);
  document.querySelectorAll('[data-key]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.key===item.key));
  frame.onclick=()=>show(items.map(x=>[x.image,x.source,`${f.name} · ${x.label}`]),items.indexOf(item),credit);
  const hash=`#community/${f.id}/${item.key}`;
  if(location.hash!==hash)history.replaceState(null,'',hash);
 }
 document.querySelectorAll('[data-key]').forEach(b=>b.onclick=()=>choose(b.dataset.key));
 choose(selectedKey);
}
