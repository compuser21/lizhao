
const $=id=>document.getElementById(id);
/* theme */
const load_=k=>{try{return localStorage.getItem(k)}catch(_){return null}},save_=(k,v)=>{try{localStorage.setItem(k,v)}catch(_){}};
if(load_('theme'))document.documentElement.dataset.theme=load_('theme');

$('theme').onclick=e=>{e.preventDefault();const r=document.documentElement;const dark=getComputedStyle(r).getPropertyValue('--bg1').trim()==='#06304a';r.dataset.theme=dark?'light':'dark';save_('theme',r.dataset.theme)};
/* status + mood */
if($('st')){
const prog={0:40,1:40,2:40,3:40};
function upd(){const s=$('st'),m=$('md');const p=[40,40,64,41][s.selectedIndex];$('pb').style.width=p+'%';$('pv').textContent=p+'%';$('show').innerHTML='<b>Now:</b> '+s.value+'<br><b>Mood:</b> '+m.value}
$('st').onchange=$('md').onchange=upd;setTimeout(upd,100);
}
/* clock */
if($('clk')){
function tick(){const d=new Date();$('clk').textContent=d.toLocaleTimeString([], {hour12:false});$('dt').textContent=d.toLocaleDateString('zh-CN',{weekday:'long',year:'numeric',month:'long',day:'numeric'})}
tick();setInterval(tick,1000);
}
/* odometer */
if($('odo')){
let cnt=+load_('visits')||24816;function drawOdo(){const s=String(cnt).padStart(6,'0');$('odo').innerHTML=[...s].map(c=>'<b>'+c+'</b>').join('');$('vn').textContent=cnt.toLocaleString();save_('visits',cnt)}
drawOdo();setInterval(()=>{cnt+=Math.ceil(Math.random()*2);drawOdo()},5000);
}
/* web ring */
document.querySelectorAll('.ring').forEach(a=>a.onclick=e=>{e.preventDefault();const sites=['神经小窝','Pandas 凉亭','梯度花园','张量小镇','绘图宫殿'];$('rg').textContent='正在前往：'+sites[Math.floor(Math.random()*sites.length)]+'（演示链接）'});
/* music player */
if($('pl')){
const tracks=[
{t:'BEYOND - 海阔天空',src:'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/32/43/15/32431500-f5f1-5296-3004-a197879a17fd/mzaf_16655016896821334266.plus.aac.p.m4a'},
{t:'黑豹 - 无地自容',src:'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/7d/b0/9a/7db09ae6-8d37-f739-bc3d-188ea09986bc/mzaf_1930761172612878939.plus.aac.p.m4a'},
{t:'C418 - Aria Math',src:'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/22/59/71/2259717a-2598-466f-e5bb-2dd5aa4aab2b/mzaf_13083803331843097601.plus.aac.p.m4a'},
{t:'mor ve ötesi - Oyunbozan',src:'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/b7/81/89/b781893d-029d-9291-beff-35e3693a3fc8/mzaf_2811037943473242575.plus.aac.p.m4a'}
];
const au=$('au');let cur=0,playing=false,synth=null,ac=null,gain=null,pos=0,tm=null;
const scales=[[392,440,494,587,494,440],[330,392,440,523,440,392],[262,330,392,523,392,330]];
function render(){$('list').innerHTML='';tracks.forEach((x,i)=>{const li=document.createElement('li');li.textContent=(i+1)+'. '+x.t.split(' (')[0];if(i===cur)li.className='on';li.onclick=()=>{cur=i;load(true)};$('list').appendChild(li)});$('mqt').textContent='正在播放：'+tracks[cur].t+' ···'}
function stopSynth(){clearInterval(tm);tm=null}
function load(go){stopSynth();au.pause();render();pos=0;$('seek').value=0;if(tracks[cur].src){au.src=tracks[cur].src}else au.removeAttribute('src');setPlay(false);if(go)play()}
function setPlay(v){playing=v;$('pp').textContent=v?'⏸':'▶';$('pl').classList.toggle('playing',v)}
function play(){if(tracks[cur].src){au.play().then(()=>setPlay(true)).catch(()=>setPlay(false))}else{if(!ac){ac=new (window.AudioContext||window.webkitAudioContext)();gain=ac.createGain();gain.connect(ac.destination)}ac.resume();gain.gain.value=$('vol').value*.3;let n=0;const sc=scales[cur%3];tm=setInterval(()=>{const o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.value=sc[n++%sc.length];g.gain.setValueAtTime(.8,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+.4);o.connect(g);g.connect(gain);o.start();o.stop(ac.currentTime+.4);pos=Math.min(100,pos+.25);$('seek').value=pos;if(pos>=100)step(1)},300);setPlay(true)}}
function pause(){au.pause();stopSynth();setPlay(false)}
function step(d){cur=(cur+d+tracks.length)%tracks.length;load(true)}
$('pp').onclick=()=>playing?pause():play();
$('nx').onclick=()=>step(1);$('pv_').onclick=()=>step(-1);
$('vol').oninput=e=>{au.volume=+e.target.value;if(gain)gain.gain.value=e.target.value*.3};
au.volume=.6;au.ontimeupdate=()=>{if(au.duration)$('seek').value=au.currentTime/au.duration*100};au.onended=()=>step(1);
$('seek').oninput=e=>{if(tracks[cur].src&&au.duration)au.currentTime=e.target.value/100*au.duration;else pos=+e.target.value};
$('up').onchange=e=>{const f=e.target.files[0];if(!f)return;tracks.push({t:f.name.replace(/\.[^.]+$/,''),src:URL.createObjectURL(f)});cur=tracks.length-1;load(true)};
render();

}
/* ===== PROJECTS: edit this list. README text lives in the <script type="text/markdown" id="md-ID"> blocks above. =====
   screenshots: ['data:image/png;base64,…', {src:'…', cap:'Caption'}]. Image URLs work if the page is on your own host;
   in the hosted preview use data: URIs. Leave [] to show placeholders. */
const PROJECTS=[
{id:'amazon-product-data-analysis',emoji:'🛒',title:'亚马逊商品数据分析',summary:'抓取了 500 件亚马逊商品的数据，挖掘价格甜点区、评分趋势和评论效应。',tags:['Python','网页抓取','Pandas','Matplotlib'],github:'https://github.com/compuser21/amazon_analysis',status:'已完成',year:'2026',screenshots:[
{src:'https://raw.githubusercontent.com/compuser21/amazon_analysis/main/charts/price_distribution.png',cap:'价格分布'},
{src:'https://raw.githubusercontent.com/compuser21/amazon_analysis/main/charts/price_vs_rating.png',cap:'价格与评分相关性'},
{src:'https://raw.githubusercontent.com/compuser21/amazon_analysis/main/charts/top_products.png',cap:'热门商品'}
]},
{id:'github-ml-repositories-analysis',emoji:'🐙',title:'GitHub 机器学习仓库分析',summary:'使用 REST API 分析 GitHub 上星标最多的 100 个机器学习仓库——编程语言、主题、归属与社区参与度。',tags:['GitHub API','Pandas','探索性数据分析','Matplotlib'],github:'https://github.com/compuser21/github_analysis',status:'已完成',year:'2026',screenshots:[
{src:'https://raw.githubusercontent.com/compuser21/github_analysis/main/graphics/top_languages.png',cap:'主要编程语言'},
{src:'https://raw.githubusercontent.com/compuser21/github_analysis/main/graphics/owner_distribution.png',cap:'仓库归属分布'},
{src:'https://raw.githubusercontent.com/compuser21/github_analysis/main/graphics/stars_distribution.png',cap:'星标数分布'},
{src:'https://raw.githubusercontent.com/compuser21/github_analysis/main/graphics/stars_vs_forks.png',cap:'星标数与复刻数'},
{src:'https://raw.githubusercontent.com/compuser21/github_analysis/main/graphics/stars_vs_issues.png',cap:'星标数与 Issue 数'},
{src:'https://raw.githubusercontent.com/compuser21/github_analysis/main/graphics/top_topics.png',cap:'热门主题'}
]},
{id:'messy-crime-dataset-cleaning',emoji:'🧹',title:'脏数据清洗项目：犯罪记录数据集',summary:'用 Pandas 清洗一个刻意设计得杂乱无章的犯罪事件数据集——处理缺失值、重复记录、格式不一致和混合数据类型。',tags:['Python','Pandas','数据清洗'],github:'https://github.com/compuser21/data_cleaning_example',status:'已完成',year:'2026',screenshots:[
{src:'https://raw.githubusercontent.com/compuser21/data_cleaning_example/main/graphics/top10crimes.png',cap:'主要犯罪类型'},
{src:'https://raw.githubusercontent.com/compuser21/data_cleaning_example/main/graphics/crimeseverity.png',cap:'犯罪严重程度分布'}
]},
{id:'used-car-price-prediction',emoji:'🚗',title:'二手车价格预测模型',summary:'对比多种回归模型并调优梯度提升模型来预测二手车价格，测试集 R² 达到 0.897。',tags:['Scikit-Learn','机器学习','回归'],github:'https://github.com/compuser21/used_cars_ml',status:'已完成',year:'2026',screenshots:[
{src:'https://raw.githubusercontent.com/compuser21/used_cars_ml/main/graphics/predicted_vs_true.png',cap:'预测价格与真实价格'},
{src:'https://raw.githubusercontent.com/compuser21/used_cars_ml/main/graphics/residual_plot.png',cap:'残差图'},
{src:'https://raw.githubusercontent.com/compuser21/used_cars_ml/main/graphics/feature_importance.png',cap:'特征重要性'}
]},
{id:'used-car-price-predictor',emoji:'🚘',title:'二手车价格预测应用',summary:'一个 Streamlit Web 应用，部署训练好的二手车价格模型，支持四种货币的即时估价。',tags:['Streamlit','Scikit-Learn','Web 应用'],github:'https://github.com/compuser21/used_cars_predictor',status:'已完成',year:'2026',screenshots:[]}
];
const esc=t=>String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const ph=(n,c)=>'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 250"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c}"/><stop offset="1" stop-color="#0b6fb8"/></linearGradient></defs><rect width="400" height="250" fill="url(#g)"/><rect width="400" height="26" fill="rgba(255,255,255,.35)"/><text x="200" y="135" text-anchor="middle" font-family="Tahoma,Arial" font-size="20" fill="#fff">截图 ${n}</text><text x="200" y="160" text-anchor="middle" font-family="Tahoma,Arial" font-size="12" fill="#e6f7ff">在 PROJECTS[].screenshots 中添加你的图片</text></svg>`);
function md(src){
const img=(alt,u)=>`<img src="${u}" alt="${alt}" loading="lazy"${/img\.shields\.io/.test(u)?' class="badge"':''}>`;
const inl=t=>esc(t).replace(/`([^`]+)`/g,'<code>$1</code>').replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g,(_,a,u)=>img(a,u)).replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>').replace(/(^|\W)\*([^*]+)\*/g,'$1<i>$2</i>').replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g,'<a href="$2" target="_blank" rel="noopener">$1</a>');
let o='',p=[],l=null,c=null;const L=src.replace(/\r/g,'').split('\n');
const fp=()=>{if(!p.length)return;const t=p.join(' ').trim(),im=t.match(/^!\[([^\]]*)\]\(([^)\s]+)\)$/);if(im&&!/img\.shields\.io/.test(im[2]))o+='<figure>'+img(esc(im[1]),esc(im[2]))+(im[1]?'<figcaption>'+esc(im[1])+'</figcaption>':'')+'</figure>';else o+='<p>'+inl(t)+'</p>';p=[]};
const fl=()=>{if(l){o+='</'+l+'>';l=null}};
const cells=r=>r.trim().replace(/^\|/,'').replace(/\|$/,'').split('|').map(x=>x.trim());
for(let i=0;i<L.length;i++){
 const ln=L[i];
 if(/^```/.test(ln)){if(c){o+='<pre><code>'+esc(c.join('\n'))+'</code></pre>';c=null}else{fp();fl();c=[]}continue}
 if(c){c.push(ln);continue}
 let m;
 if(ln.includes('|')&&i+1<L.length&&/^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)+\|?\s*$/.test(L[i+1])){
  fp();fl();const h=cells(ln);i++;const rows=[];while(i+1<L.length&&L[i+1].includes('|')&&L[i+1].trim())rows.push(cells(L[++i]));
  o+='<div class="tbl"><table><thead><tr>'+h.map(x=>'<th>'+inl(x)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(x=>'<td>'+inl(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
 }
 else if(m=ln.match(/^(#{1,4})\s+(.*)/)){fp();fl();const n=m[1].length+1;o+='<h'+n+'>'+inl(m[2])+'</h'+n+'>'}
 else if(/^\s*(?:---+|___+|\*\*\*+)\s*$/.test(ln)){fp();fl();o+='<hr>'}
 else if(m=ln.match(/^\s*([-*]|\d+\.)\s+(.*)/)){fp();const t=/\d/.test(m[1])?'ol':'ul';if(l!==t){fl();o+='<'+t+'>';l=t}o+='<li>'+inl(m[2])+'</li>'}
 else if(m=ln.match(/^>\s?(.*)/)){fp();fl();o+='<blockquote>'+inl(m[1])+'</blockquote>'}
 else if(!ln.trim()){fp();fl()}
 else{fl();p.push(ln.trim())}
}
fp();fl();if(c)o+='<pre><code>'+esc(c.join('\n'))+'</code></pre>';return o}
const tagH=ts=>ts.map(t=>'<span class="tag">'+esc(t)+'</span>').join('');
function pcard(p){return `<a class="pc" href="project-${p.id}.html"><div class="ic">${p.emoji}</div><h4>${esc(p.title)}</h4><p>${esc(p.summary)}</p>${tagH(p.tags)}</a>`}
function listV(q){q=(q||'').toLowerCase();const f=PROJECTS.filter(p=>(p.title+p.summary+p.tags.join(' ')).toLowerCase().includes(q));$('pgrid').innerHTML=f.map(pcard).join('')||'<p>没有匹配的项目。</p>'}
if($('q'))$('q').oninput=e=>listV(e.target.value);
const extra={};let curP=null;
function projV(p){curP=p;const i=PROJECTS.indexOf(p),pr=PROJECTS[(i+PROJECTS.length-1)%PROJECTS.length],nx=PROJECTS[(i+1)%PROJECTS.length];
const base=p.screenshots.length?p.screenshots:[{src:ph(1,'#2aa6e0'),cap:'占位图'},{src:ph(2,'#4fb81c'),cap:'占位图'}];
const shots=base.concat(extra[p.id]||[]).map(x=>typeof x==='string'?{src:x,cap:''}:x);
const s=document.getElementById('md-'+p.id);
$('vproj').innerHTML=`<section class="glass"><h3>${p.emoji} ${esc(p.title)}</h3><div class="in"><div class="crumb"><a href="index.html">首页</a> › <a href="projects.html">项目</a> › ${esc(p.title)}</div>
<div class="meta">${tagH(p.tags)}<span class="tag g">${esc(p.status)}</span><span class="tag g">${esc(p.year)}</span><a class="btn" href="${esc(p.github)}" target="_blank" rel="noopener">⌥ 在 GitHub 上查看</a></div>
<div class="pcols"><div class="md">${md(s?s.textContent:'*暂无 README。*')}</div>
<div><h2>截图</h2><div class="shots">${shots.map(x=>`<figure><img src="${esc(x.src)}" alt="${esc(x.cap||p.title)}" loading="lazy"><figcaption>${esc(x.cap)}</figcaption></figure>`).join('')}</div>
<label style="font-size:11px;color:var(--mute)">试一试（仅供预览，不会保存）：<input type="file" id="shotup" accept="image/*" multiple></label></div></div>
<div style="display:flex;justify-content:space-between;margin-top:10px"><a class="btn" href="project-${pr.id}.html">← ${esc(pr.title.split(':')[0])}</a><a class="btn" href="projects.html">全部项目</a><a class="btn" href="project-${nx.id}.html">${esc(nx.title.split(':')[0])} →</a></div></div></section>`}
document.addEventListener('change',ev=>{if(ev.target.id!=='shotup'||!curP)return;const id=curP.id;[...ev.target.files].forEach(f=>{const r=new FileReader();r.onload=()=>{(extra[id]=extra[id]||[]).push({src:r.result,cap:'预览：'+f.name});if(curP&&curP.id===id)projV(curP)};r.readAsDataURL(f)})});
document.addEventListener('click',ev=>{const t=ev.target;if(t.matches&&t.matches('.shots img')){$('lb').firstElementChild.src=t.src;$('lb').style.display='grid'}else if($('lb').contains(t))$('lb').style.display='none'});
/* ===== CONTACTS: edit this list (i = icon, l = label, v = text shown, h = link; leave h empty for plain text like a WeChat ID) ===== */
const CONTACTS=[
{i:'✉️',l:'邮箱',v:'compuser2121@gmail.com',h:'mailto:compuser2121@gmail.com'},
{i:'🐙',l:'GitHub',v:'github.com/compuser21',h:'https://github.com/compuser21'},
{i:'✈️',l:'Telegram',v:'t.me/lizhao_21',h:'https://t.me/lizhao_21'},
{i:'💬',l:'微信',v:'lizhao_2121',h:''}
];
function contactV(){$('clist').innerHTML=CONTACTS.map((c,k)=>`<div class="pc ct"><div class="ic">${c.i}</div><div style="min-width:0"><h4>${esc(c.l)}</h4><div class="v">${c.h?`<a href="${esc(c.h)}" target="_blank" rel="noopener">${esc(c.v)}</a>`:esc(c.v)}</div><button class="btn cp" data-k="${k}" style="margin-top:4px">复制</button></div></div>`).join('')}
document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('.cp');if(!b)return;const v=CONTACTS[+b.dataset.k].v;const ok=()=>{b.textContent='已复制 ✓';setTimeout(()=>b.textContent='复制',1500)};(navigator.clipboard?navigator.clipboard.writeText(v):Promise.reject()).then(ok,()=>{const t=document.createElement('textarea');t.value=v;document.body.appendChild(t);t.select();try{document.execCommand('copy');ok()}catch(_){b.textContent='请选中文本并复制'}t.remove()})});
/* page setup */
if($('pgrid'))listV('');
if($('fgrid'))$('fgrid').innerHTML=PROJECTS.map(pcard).join('');
if($('abt'))$('abt').innerHTML=md($('md-about').textContent);
if($('clist'))contactV();
if($('vproj'))projV(PROJECTS.find(p=>p.id===$('vproj').dataset.id));
