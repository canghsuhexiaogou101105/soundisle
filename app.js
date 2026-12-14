'use strict';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const player=new Studio(),page=$('#page'),modal=$('#detail'),pop=$('#popover');
const ids=Object.keys(songs),categories=['全部','古典与传统','流行与摇滚','爵士与律动','电子音乐','网络流派'];
const genreOf=id=>id.split('-')[0];
const album=id=>[genreOf(id),genreOf(id)+'-2',genreOf(id)+'-3'];
const playable=ids.flatMap(album);
const forQueue=group=>group.flatMap(album);
for(const [id,track] of Object.entries(moreTracks))songs[id]={...songs[genreOf(id)],...track,id};
const features=[
 ['jazz','从新奥尔良街头到深夜俱乐部，跟着低音轻轻打拍。听萨克斯与钢琴对话，感受爵士乐独有的摇摆。'],
 ['classical','两把小提琴一问一答，中提琴和大提琴跟着加入。听一场由四根琴弓展开的对话。'],
 ['lofi','放慢脚步，听电钢琴和鼓点轻轻错开。唱片的细碎噼啪声，把你带回黄昏的窗边。'],
 ['electronic','从每拍一次的底鼓开始，听低音和合成器一层层加入。闭上眼，跟随舞池里的蓝色脉冲。']
];
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem('sy-'+k))??d}catch{return d}};
const set=(k,v)=>{try{localStorage.setItem('sy-'+k,JSON.stringify(v))}catch{}};
const icon=(key,size=21)=>'<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="'+(['play','pause','skip-forward','skip-back'].includes(key)?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">'+icons[key]+'</svg>';
const label=(el,t)=>{el.title=t;el.setAttribute('aria-label',t)};
const art=(id,wide=false)=>window.covers?.[genreOf(id)+(wide?'-wide':'')]||'art/'+genreOf(id)+(wide?'-wide':'')+'.webp';
const dur=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
const pick=a=>a[Math.floor(Math.random()*a.length)];
function mix(a){const list=a.slice();for(let i=list.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[list[i],list[j]]=[list[j],list[i]]}return list}
let theme=get('theme','dark'),favorites=get('favorites',[]).filter(x=>playable.includes(x)),layout=get('layout','grid');
let section='',filter=0,query='',slide=0,popup='',quiz=null,queue=forQueue(['jazz',...ids.filter(k=>k!=='jazz')]),random=false,repeat=0,historyList=[],silent=0,drag=false;
player.volume(get('volume',.72));
function notice(msg){const t=$('#toast');clearTimeout(t.timer);t.textContent=msg;t.classList.add('show');t.timer=setTimeout(()=>t.classList.remove('show'),2200)}
function paintTheme(){document.documentElement.dataset.theme=theme;$('#theme').innerHTML=icon(theme==='dark'?'sun':'moon',22);label($('#theme'),theme==='dark'?'切换浅色主题':'切换深色主题')}
function hiddenQuiz(){return section==='quiz'&&quiz&&quiz.index<5&&!quiz.answer}
function active(id){return player.id===id&&player.playing}
function playbackTarget(el){
 const id=el.dataset.play;
 const byGenre=el.closest('.hero')||(!query&&section==='explore'&&el.closest('.card'));
 return byGenre&&id===genreOf(player.id)?player.id:id
}
function change(){
 hidePop();modal.close();
 const next=location.hash.slice(1);
 section=['lab','quiz','favorites'].includes(next)?next:'explore';
 if(quiz&&section!=='quiz'){player.stop();quiz=null;queue=playable.slice();historyList=[]}
 if(section==='quiz'){player.stop();quiz=null;queue=playable.slice();historyList=[]}
 filter=0;query='';$('#search').value='';
 $$('nav a').forEach(a=>a.hash==='#'+section?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 window.scrollTo(0,0);render();sync();
}
function go(hash){
 if(location.hash==='#'+hash)change();else location.hash=hash;
}
function render(){
 if(section==='lab')renderLab();
 else if(section==='quiz')renderQuiz();
 else {
  page.innerHTML=section==='explore'?'<section class="hero" aria-label="精选流派" id="hero"></section><section id="catalog"></section>':'<div class="heading"><h1>我的收藏</h1><p>你在这台设备上收藏的原创曲目。</p></div><section id="catalog"></section>';
  if(section==='explore')renderHero();catalog()
 }
}
function renderHero(){
 const [id,line]=features[slide],s=songs[id];
 const hero=$('#hero');hero.style.setProperty('--tint',s.color);hero.style.setProperty('--beat',60/s.bpm+'s');
 hero.innerHTML=`<img class="backdrop" src="${art(id,true)}" alt="" fetchpriority="high"><div class="heroInfo">
 <div class="spotlight">${icon('audio-lines',20)} 精选流派</div>
 <h1>${s.name}<em>${s.en}</em></h1>
 <p>${line}</p>
 <div class="cta"><button class="primary" data-play="${id}" data-full="立即试听"></button><button class="secondary" data-detail="${id}">${icon('book-open',18)} 流派歌单</button></div>
 </div><div class="dots">${features.map(([k],i)=>`<button aria-label="查看${songs[k].name}" data-slide="${i}" aria-pressed="${slide===i}"></button>`).join('')}</div>
 <div class="slideBtns"><button aria-label="上一张" data-move="-1">${icon('chevron-left')}</button><button aria-label="下一张" data-move="1">${icon('chevron-right')}</button></div>`;
 syncButtons();
}
const normalize=t=>String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[\s\p{P}]/gu,'');
const hasQuery=values=>values.some(t=>normalize(t).includes(normalize(query)));
function findSong(id){
 if(!normalize(query))return null;
 const g=genreOf(id);
 const row=records[g].findIndex(r=>hasQuery([r.title,r.artist,r.artist+' '+r.title,r.title+' '+r.artist,r.alias||'']));
 if(row>=0)return {row,id:g,title:records[g][row].title};
 const key=album(g).find(k=>hasQuery([songs[k].title]));
 return key?{id:key,title:songs[key].title}:null;
}
function matches(){
 const q=normalize(query);
 return (section==='favorites'?favorites:ids).filter(id=>{
 const s=songs[id],alias={guqin:'民乐国风古风中国',jiangnan:'民乐国风笛二胡中国',lofi:'学习低保真放松',electronic:'houseedm电音',jazz:'swing爵士',hiphop:'说唱rap',chiptune:'8bit游戏',phonk:'漂移',dnb:'drumandbass',ambient:'环境放松',classical:'古典音乐古典主义'};
 return (!filter||s.cat===filter)&&(!q||hasQuery([id,s.name,s.en,s.title,s.style,s.tags.join(''),s.intro,...album(id).map(k=>songs[k].note),alias[id]||''])||!!findSong(id))
 })
}
function catalog(){
 const items=matches(),saved=section==='favorites';
 if($('#hero'))$('#hero').hidden=!!query;
 const title=query?'搜索结果':saved?'已收藏':'流派图鉴';
 $('#catalog').innerHTML=`<div class="sectionHead">
 <h2>${title}${query||saved?'<small>'+items.length+'</small>':''}</h2>
 <div class="filters">${categories.map((n,i)=>`<button data-cat="${i}" aria-pressed="${filter===i}">${n}</button>`).join('')}</div>
 <div class="layouts"><button aria-label="网格视图" title="网格视图" data-view="grid" aria-pressed="${layout==='grid'}">${icon('layout-grid',20)}</button><button aria-label="列表视图" title="列表视图" data-view="list" aria-pressed="${layout==='list'}">${icon('list',22)}</button></div>
 </div>
 ${items.length?`<div class="${layout}">${items.map(k=>card(k,saved)).join('')}</div>`:`<div class="empty">${icon(saved?'heart':'search',40)}<h3>${saved&&!favorites.length?'还没有收藏':'没有匹配的音乐'}</h3><p>${saved&&!favorites.length?'点击播放器或流派介绍中的爱心，保存喜欢的片段。':'试试其他流派、乐器或曲名。'}</p><button class="primary" data-clear>探索全部音乐</button></div>`}
 `;
 syncButtons()
}
function card(id,saved){
 const match=saved?null:findSong(id),target=match?.id||id;
 const s=songs[target],g=genreOf(id),subtitle=saved?s.title:(match?.title||s.en);
 const count=album(id).length+records[g].length;
 return `<article class="card" style="--accent:${s.color};--beat:${60/s.bpm}s">
 <button class="tile" data-detail="${target}" ${match?.row!=null?'data-record="'+match.row+'"':''} aria-label="${s.name} · ${safe(subtitle)}，查看流派歌单和介绍"><img src="${art(id)}" alt=""><span class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span><span class="caption"><strong>${saved?s.title:s.name}</strong><span>${saved?s.name:safe(subtitle)}</span></span>
 ${saved?'':'<span class="countPill">'+icon('list-music',15)+count+' 首</span>'}
 ${layout==='list'?`<span class="rowTitle">${saved?s.en:count+" 首作品"}</span><span class="rowTags">${s.tags.slice(0,2).join(' · ')}</span><span class="rowTime">${s.bpm} BPM　 ${dur(s.seconds)}</span>`:''}</button>
 ${(saved||layout==='list')?`<button class="save" data-fav="${id}"></button>`:''}
 ${match?.row!=null?`<button class="cardPlay" data-detail="${g}" data-record="${match.row}" aria-label="查看代表作">${icon('headphones',16)}</button>`:`<button class="cardPlay" data-play="${target}"></button>`}</article>`
}
function syncButtons(){
 if(modal.open&&modal.dataset.genre&&$('#localRows'))refreshTracks();

 $$('[data-play]').forEach(el=>{
  const id=playbackTarget(el),on=active(id);
  const action=on?'暂停':'播放';
  el.innerHTML=icon(on?'pause':'play',el.dataset.full?18:16)+(el.dataset.full?(on?'暂停播放':el.dataset.full):'');
  label(el,action+' · '+songs[id].title);el.classList.toggle('isPlaying',on)
 });
 $$('[data-fav]').forEach(el=>{let f=favorites.includes(el.dataset.fav);el.innerHTML=icon('heart',el.classList.contains('save')?19:22);el.setAttribute('aria-pressed',f);label(el,f?'取消收藏':'收藏')});
}
const tags=s=>s.tags.map(t=>'<span>'+t+'</span>').join('');
function show(content,cls=''){
 hidePop();modal.className=cls;delete modal.dataset.genre;
 modal.innerHTML='<button aria-label="关闭" class="close" data-close>'+icon('x')+'</button>'+content;
 if(!modal.open)modal.showModal();
 modal.scrollTop=0;syncButtons();
}
let detailSong='';
function safe(text){
 return String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
}
function detail(id,row){
 const g=genreOf(id),s=songs[g];
 detailSong=id===g&&genreOf(player.id)===g&&player.playing?player.id:id;
 show(`<div class="albumTop" style="--accent:${s.color}">
 <img src="${art(g)}" alt="">
 <div><h2>${s.name} <em>${s.en}</em></h2><div class="tags">${tags(s)}</div></div></div>
 <div class="infoMain">
 <p class="lead">${s.intro}</p>
 <div class="recordTabs"><button data-tab="local">站内原创 <b>${album(g).length}</b></button><button data-tab="artists">代表作品 <b>${records[g].length}</b></button></div>
 <div id="albumBody"></div>
 <h3>接着探索</h3><div class="related">${s.related.map(k=>small(k)).join('')}</div>
 <div class="references">延伸阅读　<a target="_blank" rel="noopener noreferrer" href="${s.url}">${s.source} ${icon('external-link',14)}</a></div>
 </div>`,'info album');
 modal.dataset.genre=g;
 choosePanel(row==null?'local':'artists',row);
}
function choosePanel(tab,index){
 const g=modal.dataset.genre;
 if(index==null&&$('#albumBody').dataset.panel===tab)return;
 $('#albumBody').dataset.panel=tab;
 for(const b of $$('[data-tab]'))b.setAttribute('aria-pressed',b.dataset.tab===tab);
 if(tab==='artists'){
  $('#albumBody').innerHTML=`<div id="artistPanel">
   <small class="artistNote">点选作品，使用 Apple Music 播放器试听。可播内容因地区与账号而异。</small>
   <div class="recordList">${records[g].map((r,i)=>`<div class="recordBox">
    <button data-listen-record="${i}" aria-expanded="false">
     <span class="rowIcon">${icon('headphones',18)}</span>
     <span class="rtext"><strong>${safe(r.title)}${r.explicit?'<sup title="含成人内容">E</sup>':''}</strong><small>${safe(r.artist)}</small></span>
     ${icon('chevron-down',17)}
    </button></div>`).join('')}</div>
  </div>`;
  if(index!=null)openRecord(Number(index));
 }else{
  $('#albumBody').innerHTML=`<div class="localBar"><small>原创器乐 · 支持声场切换</small><button data-playlist-start>${icon('list-music',18)} 从头连播</button></div>
  <div id="localRows">${album(g).map(id=>{
   const s=songs[id];
   return `<div class="songRow" data-song="${id}">
    <button class="songToggle" data-play="${id}"></button>
    <button class="rtext" data-start="${id}"><strong>${safe(s.title)}</strong><small>${s.bpm} BPM · ${s.meter} 拍</small></button>
    <time>${dur(s.seconds)}</time><button data-fav="${id}" class="rowFav"></button>
   </div>`;
  }).join('')}</div>
  <div class="listen" id="listening"></div>`;
  syncButtons()
 }
}
function refreshTracks(){
 if(active(player.id)&&genreOf(player.id)===modal.dataset.genre)detailSong=player.id;
 const s=songs[detailSong],panel=$('#listening');
 for(const row of $$('.songRow'))row.classList.toggle('selected',row.dataset.song===detailSong);
 if(!panel||panel.dataset.current===detailSong)return;
 panel.dataset.current=detailSong;
 panel.innerHTML=`<h3>${icon('headphones',19)} 听听看 · ${safe(s.title)}</h3><p>${s.listen}</p>
 <canvas class="meter" data-meter="${detailSong}" aria-label="频谱"></canvas>
 <details class="trackNotes"><summary>听例拆解</summary><p>${s.note}</p></details>`;
}
function openRecord(i){
 const list=$('#artistPanel'),el=list.querySelector('[data-listen-record="'+i+'"]');
 const r=records[modal.dataset.genre][i];
 const wasOpen=el.getAttribute('aria-expanded')==='true';
 list.querySelector('.embedded')?.remove();
 list.querySelectorAll('[data-listen-record]').forEach(b=>b.setAttribute('aria-expanded','false'));
 if(wasOpen)return;
 if(player.playing)player.pause();
 el.setAttribute('aria-expanded','true');
 const query=encodeURIComponent(r.title+' '+r.artist).replaceAll("'","%27");
 const embed=r.url.replace('https://music.apple.com/','https://embed.music.apple.com/');
 el.insertAdjacentHTML('afterend',`<div class="embedded">
  <iframe src="${safe(embed)}" title="${safe(r.title)} · Apple Music" height="175" allow="autoplay *; encrypted-media *; fullscreen *" referrerpolicy="strict-origin-when-cross-origin"></iframe>
  <div class="streamLinks">
   <a href="${safe(r.url)}" target="_blank" rel="noopener noreferrer">Apple Music ${icon('external-link',14)}</a>
   <a href="https://music.163.com/#/search/m/?s=${query}&type=1" target="_blank" rel="noopener noreferrer">网易云搜索 ${icon('external-link',14)}</a></div>
 </div>`);
 requestAnimationFrame(()=>{
  if(!el.isConnected)return;
  const rect=el.parentElement.getBoundingClientRect(),box=modal.getBoundingClientRect();
  if(rect.top<box.top||rect.bottom>box.bottom-12)modal.scrollTop+=rect.top-box.top-28;
 })
}
modal.addEventListener('click',e=>{
 const start=e.target.closest('[data-start]');if(start)start.closest('.songRow').querySelector('[data-play]').click();
});

function small(k,action='detail'){return `<button class="small" data-${action}="${k}"><img src="${art(k)}" alt=""><span>${songs[k].name}<small>${songs[k].en}</small></span>${icon('chevron-right',17)}</button>`}
function about(){
 show(`<div class="about"><h2>关于声屿</h2><p>这里收录了 24 种音乐风格、72 首站内原创器乐曲，以及 144 首代表作品。流派、时期、器乐形式和网络标签会互相交叠，分类只为方便探索。每张卡片展示其中一种可能的声音，速度与拍号仅指当前片段。</p>
 <h3>音乐与插图</h3><p>站内原创均为器乐短曲，以程序编曲、数字合成与采样音色制作。古琴和江南丝竹为音色模拟。部分音色使用 S. Christian Collins 的 <a href="https://schristiancollins.com/generaluser.php" target="_blank" rel="noopener">GeneralUser GS</a>。封面为 AI 创作的风格插图，图标来自 <a href="https://lucide.dev" target="_blank" rel="noopener">Lucide</a>。</p>
 <p>代表作品使用 Apple Music 官方播放器，试听长度与完整播放权限受地区、账号和平台曲库影响。本站不存储这些录音，声场实验及站内收藏仅用于原创曲目。带 E 标识的作品包含平台标注的成人内容。</p><h3>多声道与杜比全景声有什么区别？</h3><p>5.1 包含五个主声道和一个低频效果声道。杜比全景声（Dolby Atmos）还可以把一件乐器作为独立的声音对象，记录它在三维空间中的位置和移动，让播放系统适配不同的音箱布局或耳机。</p><p>本站用浏览器 Web Audio 处理双声道原曲。5.1 是实时上混，空间环绕是双耳方位模拟。本站没有采用杜比全景声编码或解码。</p><p><a href="https://www.w3.org/TR/webaudio-1.0/#ChannelOrdering" target="_blank" rel="noopener">声道排列规范</a>　<a href="https://developer.mozilla.org/en-US/docs/Web/API/PannerNode/panningModel" target="_blank" rel="noopener">HRTF 原理</a>　<a href="https://professionalsupport.dolby.com/s/article/What-are-Beds-and-Objects-in-Dolby-Atmos" target="_blank" rel="noopener">了解 Dolby Atmos</a></p>
 <h3>键盘操作</h3><p>按空格播放或暂停，按 / 搜索，按 Esc 关闭浮层。收藏和偏好只保存在本机浏览器。</p></div>`)
}
function renderLab(){
 page.dataset.last=player.id+player.mode;
 const s=songs[player.id],m=modes[player.mode];
 page.innerHTML=`<div class="heading"><h1>听觉实验室</h1><p>戴上耳机，播放一段音乐。切换模式时，留意乐器的位置与声音的远近。</p></div>
 <div class="lab"><section class="stage" style="--accent:${s.color}">
 <div class="now"><button data-detail="${s.id}" class="mini"><img src="${art(s.id)}" alt=""><span>${s.title}<small>${s.name} · ${s.bpm} BPM</small></span></button><button class="swap" data-pick>切换曲目 ${icon('chevron-down',17)}</button></div>
 <div class="visual"><canvas class="meter" data-meter="${s.id}" aria-label="声场演示与实时频谱"></canvas><div class="positionMap ${player.mode}">
 <span class="listener">${icon('headphones',36)}</span>
 ${player.mode==='surround'?speakers.map(([name,code],i)=>`<button data-ping="${i}" title="测试${name}声道">${code}<small>${name}</small></button>`).join(''):player.mode==='orbit'?'<span class="orb"></span>':player.mode==='mono'?'<b class="center">L + R</b>':'<b class="left">L</b><b class="right">R</b>'}
 </div></div>
 <div class="labControl"><button data-step="-1" aria-label="上一首">${icon('skip-back')}</button><button class="master" data-play="${s.id}"></button><button data-step="1" aria-label="下一首">${icon('skip-forward')}</button></div></section>
 <section class="modes"><h2>听觉模式</h2><div class="choices">${Object.entries(modes).map(([k,v])=>`<button data-mode="${k}" aria-pressed="${k===player.mode}">${icon(v[1],21)} ${v[0]}</button>`).join('')}</div>
 <div class="modeText"><h3>${m[2]}</h3><p>${m[3]}</p>
 ${player.mode==='surround'?`<p class="hint">${player.six?'已请求六声道输出。请用 5.1 音响确认实际声道。':'当前通过双声道耳机模拟六个声道。浏览器支持六路输出时会自动切换。'}</p>`:''}
 <button class="textBtn" data-about>关于多声道与杜比全景声 ${icon('info',16)}</button></div></section></div>
 <div class="lesson"><h2>听辨练习</h2><div>${[['jazz','听声辨位','切回立体声，乐器在哪边？','mono'],['ambient','追踪回声','钟声绕到身后了吗？','orbit'],['guqin','感受空间','拨弦的尾音持续了多久？','hall']].map(([k,t,sub,mode])=>`<button class="small" data-exercise="${k}" data-target="${mode}"><img src="${art(k)}" alt=""><span>${t}<small>${sub}</small></span>${icon('play',17)}</button>`).join('')}</div></div>`;
 syncButtons();
}
function renderQuiz(){
 const best=get('best',0);
 let block;
 if(!quiz)block=`<div class="disc">${icon('headphones',60)}</div><h2>你能听出哪种流派？</h2><p>每轮从 72 首原创曲中抽取 5 首，听音乐辨流派。<br>可以反复试听，每题揭晓后都有听辨提示。</p><button class="primary" data-quiz="start">${icon('play',17)} 开始挑战</button>`;
 else if(quiz.index>=5)block=`${icon('trophy',55)}<h2>本轮答对 ${quiz.score} / 5</h2><p>点开任意流派，重听刚才的片段。</p><div class="recap">${quiz.rounds.map((r,i)=>`<button data-detail="${r.track}"><img src="${art(r.id)}" alt=""><span>${songs[r.id].name}</span><small>${r.answer===r.id?'答对了':'你选了'+songs[r.answer].name}</small></button>`).join('')}</div><button class="primary" data-quiz="start">再来一轮</button>`;
 else {
  const r=quiz.rounds[quiz.index],s=songs[r.track],right=quiz.answer===r.id;
  block=`<div class="qProgress">第 ${quiz.index+1} / 5 题 · 已答对 ${quiz.score} 题</div>
  <h2>这段音乐属于哪种流派？</h2><div class="blind"><button data-quiz="replay" aria-label="从头重听">${icon('rotate-ccw',19)}</button><button class="master" data-quiz="play" aria-label="播放或暂停">${icon(active(r.track)?'pause':'play',21)}</button><canvas class="meter" data-meter="${r.track}"></canvas></div>
  <div class="answers">${r.options.map((id,i)=>`<button data-answer="${id}" ${quiz.answer?'disabled':''} class="${!quiz.answer?'':id===r.id?'correct':quiz.answer===id?'wrong':''}"><span>${'ABCD'[i]}</span>${songs[id].name}${quiz.answer&&id===r.id?icon('check',19):''}</button>`).join('')}</div>
  ${quiz.answer?`<div class="feedback"><h3>${right?'答对了':'答案是'} · ${s.name} ${s.en}</h3><p>《${s.title}》 · ${s.listen}</p><button class="primary" data-quiz="next">${quiz.index===4?'查看成绩':'下一题'}</button></div>`:''}`
 }
 page.innerHTML=`<div class="heading"><h1>听音挑战</h1><p>个人最佳　${best} / 5</p></div><section class="challenge ${!quiz?'intro':''}">${block}</section>`
}
function question(action){
 if(action==='start'){
  quiz={score:0,index:0,rounds:mix(ids).slice(0,5).map(id=>({id,track:pick(album(id)),options:mix([id,...mix(ids.filter(k=>k!==id)).slice(0,3)])}))};
 }else if(action==='play')return player.toggle(quiz.rounds[quiz.index].track);
 else if(action==='next'){
  player.stop();quiz.index++;quiz.answer=null;
  if(quiz.index===5){set('best',Math.max(quiz.score,get('best',0)));renderQuiz();sync();return}
 }
 renderQuiz();player.play(quiz.rounds[quiz.index].track,0)
}
function choose(answer){
 if(!quiz||quiz.answer||quiz.index>=5)return;
 const r=quiz.rounds[quiz.index];quiz.answer=r.answer=answer;
 if(answer===r.id)quiz.score++;
 renderQuiz();sync();
}
function volume(){
 const v=player.vol;
 $('#mute').innerHTML=icon(!v?'volume-x':v<.5?'volume-1':'volume-2',20);
 label($('#mute'),!v?'取消静音':'静音');$('#vol').value=v;bar($('#vol'));
}
function bar(el){el.style.setProperty('--p',el.value*100/el.max+'%')}
function clock(){
 if(drag)return;
 $('#elapsed').textContent=dur(player.position);$('#total').textContent=dur(player.duration);
 const el=$('#seek');el.max=player.duration;el.value=player.position;bar(el)
}
function sync(){
 const id=player.id,s=songs[id],hide=hiddenQuiz(),on=player.playing;
 const locked=section==='quiz'&&quiz&&quiz.index<5;
 $('#playingInfo').innerHTML=hide?`<span class="anonymous">${icon('headphones')}</span><span>听音挑战<small>第 ${quiz.index+1} 题</small></span>`:`<img alt="" src="${art(id)}"><span>${s.title}<small>${s.name} <span>·</span> ${s.en}</small></span>`;
 $('#playingInfo').disabled=!!hide;
 $('#saveCurrent').hidden=!!hide;$('#saveCurrent').dataset.fav=id;
 $$('[data-step],[data-shuffle],[data-repeat],#queueBtn').forEach(b=>b.disabled=!!locked);
 $('#master').innerHTML=icon(on?'pause':'play',20);label($('#master'),on?'暂停':'播放');
 $('[data-repeat]').innerHTML=icon(repeat===2?'repeat-1':'repeat',19);
 $('[data-repeat]').setAttribute('aria-pressed',repeat>0);label($('[data-repeat]'),['顺序播放','列表循环','单曲循环'][repeat]);
 $('[data-shuffle]').setAttribute('aria-pressed',random);
 $('#modeBtn').innerHTML=icon('headphones',19)+'<span>'+modes[player.mode][0]+'</span>'+icon('chevron-down',15);
 $('#modeBtn').title='听觉模式 · '+modes[player.mode][0];
 if(section==='lab'&&page.dataset.last!==id+player.mode)renderLab()
 if($('[data-quiz="play"]'))$('[data-quiz="play"]').innerHTML=icon(on?'pause':'play',20);
 if(popup==='queue')showPop('queue');
 syncButtons();clock();volume();
}
function forward(dir,auto=false){
 if(section==='quiz'&&quiz&&quiz.index<5){sync();return}
 let id=player.id,next,idx=queue.indexOf(id);
 if(repeat===2&&auto)next=id;
 else if(random&&queue.length>1){
  if(dir<0&&historyList.length)next=historyList.pop();
  else {next=pick(queue.filter(k=>k!==id));historyList.push(id)}
 }else if(auto&&!repeat&&idx===queue.length-1){sync();return}
 else next=queue[(idx+dir+queue.length)%queue.length];
 player.play(next,0)
}
function updateQueue(id){
 if(section==='explore'&&!filter&&!query&&features[slide][0]===id){
  queue=forQueue([id,...ids.filter(k=>k!==id)]);historyList=[];return
 }
 const shown=section==='explore'||section==='favorites'?matches():ids;
 if(section==='favorites'&&shown.includes(id))queue=shown.slice();
 else if(section==='explore'&&query)queue=shown.flatMap(g=>{
   const match=findSong(g);return match&&match.row==null?[match.id]:album(g)
 });
 else queue=forQueue(shown.includes(genreOf(id))?shown:ids);
 if(!queue.includes(id))queue=album(id);
 historyList=[];
}
function hidePop(){pop.hidden=true;popup='';$('#queueBtn').setAttribute('aria-expanded',false);$('#modeBtn').setAttribute('aria-expanded',false)}
function showPop(type){
 const list=type==='queue';
 const old=popup===type?pop.scrollTop:null;
 popup=type;pop.hidden=false;pop.className=type;
 $(list?'#queueBtn':'#modeBtn').setAttribute('aria-expanded',true);
 pop.innerHTML=`<div class="popTitle"><h3>${list?'播放列表 · '+queue.length:'听觉模式'}</h3><button aria-label="关闭" data-dismiss>${icon('x',18)}</button></div>`+
 (list?queue.map(k=>{const s=songs[k];return `<button class="qSong" data-select="${k}" aria-pressed="${player.id===k}"><img src="${art(k)}" alt=""><span>${s.title}<small>${s.name}</small></span>${active(k)?icon('audio-lines',19):dur(s.seconds)}</button>`}).join('')+
 '<div class="moreKeys"><button data-shuffle>随机播放 '+(random?'开':'关')+'</button><button data-repeat>'+['顺序播放','列表循环','单曲循环'][repeat]+'</button></div>':
 Object.keys(modes).map(k=>`<button class="modeRow" data-mode="${k}" aria-pressed="${player.mode===k}">${icon(modes[k][1],19)} ${modes[k][0]}${k==='surround'?'<small>上混</small>':k==='orbit'?'<small>模拟</small>':''}${player.mode===k?icon('check',18):''}</button>`).join('')+
 '<div class="moreKeys"><button data-lab>进入听觉实验室</button></div>');
 pop.scrollTop=old??Math.max(0,(pop.querySelector('[aria-pressed="true"]')?.offsetTop||0)-90);
}
function favorite(id){
 const f=favorites.includes(id);favorites=f?favorites.filter(k=>k!==id):[id,...favorites];set('favorites',favorites);
 if(section==='favorites')catalog();syncButtons();notice(f?'已取消收藏':'已加入我的收藏')
}
function search(){
 const value=$('#search').value;
 if(section!=='explore'){
  window.history.replaceState(null,'','#explore');change();$('#search').value=value;
 }
 query=value.trim();filter=0;catalog();hidePop();window.scrollTo(0,0)
}
$('#search').addEventListener('input',search);
$('#theme').onclick=()=>{theme=theme==='dark'?'light':'dark';set('theme',theme);paintTheme()};
$('#vol').oninput=e=>{player.volume(Number(e.target.value));set('volume',player.vol);volume()};
$('#mute').onclick=()=>{if(player.vol){silent=player.vol;player.volume(0)}else player.volume(silent||.72);volume()};
$('#seek').oninput=e=>{drag=true;$('#elapsed').textContent=dur(e.target.value);bar(e.target)};
$('#seek').onchange=e=>{drag=false;player.seek(Number(e.target.value));clock()};
$('#seek').onpointercancel=()=>drag=false;
$('#modeBtn').onclick=()=>popup==='mode'?hidePop():showPop('mode');
$('#queueBtn').onclick=()=>popup==='queue'?hidePop():showPop('queue');
$('#master').onclick=()=>player.toggle();$('#playingInfo').onclick=()=>detail(player.id);
modal.addEventListener('close',()=>{if(!modal.open){modal.replaceChildren();delete modal.dataset.genre}});
document.addEventListener('click',e=>{
 const b=e.target.closest('button'),a=e.target.closest('a');
 if(!e.target.closest('#popover,#modeBtn,#queueBtn'))hidePop();
 if(a?.hash==='#'+section&&!a.target){e.preventDefault();change();return}
 if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}
 if(!b||b.disabled)return;const d=b.dataset;
 if(d.play){
  const target=playbackTarget(b);
  if(b.closest('#localRows')){
   queue=album(d.play);historyList=[];detailSong=d.play;
  }else if(!b.closest('.lab')&&(player.id!==target||!player.playing))updateQueue(target);
  player.toggle(target)
 }else if(d.detail)detail(d.detail,d.record);
 else if(d.tab)choosePanel(d.tab);
 else if(d.listenRecord!=null)openRecord(Number(d.listenRecord));
 else if('playlistStart'in d){
  const g=modal.dataset.genre;queue=album(g);historyList=[];detailSong=g;
  player.play(g,0)
 }
 else if(d.fav)favorite(d.fav);
 else if('about'in d)about();
 else if('close'in d)modal.close();
 else if('dismiss'in d)hidePop();
 else if('move'in d||'slide'in d){slide='slide'in d?Number(d.slide):(slide+Number(d.move)+4)%4;renderHero()}
 else if('cat'in d){
  filter=Number(d.cat);const x=$('.filters').scrollLeft;catalog();$('.filters').scrollLeft=x;
  const current=$('[data-cat="'+filter+'"]');current.focus({preventScroll:true});
  const box=current.getBoundingClientRect(),par=current.parentElement.getBoundingClientRect();if(box.right>par.right||box.left<par.left)current.parentElement.scrollLeft=current.offsetLeft-current.parentElement.offsetLeft-10;
 }
 else if(d.view){layout=d.view;set('layout',layout);catalog()}
 else if('clear'in d)go('explore');
 else if('shuffle'in d){random=!random;historyList=[];if(random&&repeat===2)repeat=0;sync();notice(random?'已开启随机播放':'已关闭随机播放')}
 else if('repeat'in d){repeat=(repeat+1)%3;if(repeat===2)random=false;sync();notice(['顺序播放','列表循环','单曲循环'][repeat])}
 else if(d.step)forward(Number(d.step));
 else if(d.mode){
  player.set(d.mode);hidePop();
  if(section!=='lab')notice(modes[player.mode][0]+(d.mode==='surround'?(player.six?' · 六路输出':' · 双耳模拟'):''))
 }
 else if('lab'in d)go('lab');
 else if('pick'in d){queue=playable.slice();historyList=[];showPop('queue')}
 else if(d.select){player.toggle(d.select);hidePop()}
 else if('ping'in d){
  player.ping(Number(d.ping));b.classList.add('ping');setTimeout(()=>b.classList.remove('ping'),660)
 }
 else if(d.exercise){queue=playable.slice();historyList=[];player.set(d.target);player.play(d.exercise,0);page.scrollIntoView({behavior:'smooth'})}
 else if(d.quiz)question(d.quiz);
 else if(d.answer)choose(d.answer)
});
document.addEventListener('keydown',e=>{
 if(e.metaKey||e.ctrlKey||e.altKey||e.isComposing)return;
 if(e.key==='Escape')hidePop();
 if(e.target=== $('#search'))return;
 if(e.key==='/'&&!modal.open){e.preventDefault();$('#search').focus();return}
 if(e.code==='Space'&&!e.repeat&&!e.target.closest('button,input,a')){
  e.preventDefault();if(modal.open&&$('#artistPanel'))return;
  const target=modal.open&&modal.querySelector('.songRow.selected [data-play]');target?target.click():player.toggle()
 }
});
let touch=null;
page.addEventListener('touchstart',e=>{touch=e.target.closest('.hero')?e.touches[0]:null},{passive:true});
page.addEventListener('touchend',e=>{
 if(!touch)return;const dx=e.changedTouches[0].pageX-touch.pageX,dy=e.changedTouches[0].pageY-touch.pageY;
 if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.8){slide=(slide+(dx>0?3:1))%4;renderHero()}touch=null
},{passive:true});
const bins=new Uint8Array(1024);
function draw(){
 const canvas=modal.open?modal.querySelector('canvas'):page.querySelector('canvas');
 if(!canvas||!canvas.offsetWidth||document.hidden)return;
 const lab=!!canvas.closest('.visual'),w=canvas.clientWidth,h=canvas.clientHeight,r=Math.min(window.devicePixelRatio,2);
 if(canvas.width!==Math.round(w*r)||canvas.height!==Math.round(h*r)){canvas.width=Math.round(w*r);canvas.height=Math.round(h*r)}
 const ctx=canvas.getContext('2d');ctx.setTransform(r,0,0,r,0,0);ctx.clearRect(0,0,w,h);
 const id=canvas.dataset.meter;
 if(active(id)&&player.meter)player.meter.getByteFrequencyData(bins);else bins.fill(0);
 const colors=ctx.createLinearGradient(0,0,w,0);colors.addColorStop(0,'#8962ff');colors.addColorStop(.5,hiddenQuiz()?'#d090ff':songs[id].color);colors.addColorStop(1,'#875efb');
 ctx.fillStyle=colors;
 const n=Math.floor(w/(lab?6:5));
 for(let i=0;i<n;i++){
  const t=lab?Math.abs(i/n-.5)*2:i/n;
  const val=bins[Math.floor(2*320**t)]/255,amp=2.2+val**1.8*h*.89;
  ctx.globalAlpha=lab?.7:.88;ctx.fillRect(i*w/n,lab?h-amp:(h-amp)/2,w/n*.61,amp)
 }
 const orb=$('.orb');
 if(orb){const a=player.position*Math.PI/6;orb.style.left=(50+50*Math.sin(a))+'%';orb.style.top=(50-50*Math.cos(a))+'%'}
}
player.onchange=sync;player.onend=()=>forward(1,true);player.onerror=notice;
window.addEventListener('hashchange',change);
$$('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon,el.dataset.icon==='search'?18:20));
paintTheme();change();setInterval(clock,200);setInterval(draw,matchMedia('(prefers-reduced-motion: reduce)').matches?350:34);
