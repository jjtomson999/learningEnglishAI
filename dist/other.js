const course={id:'ai',name:'AIと人間の知能',levels:[ai1,advanced.slice(0,10),advanced.slice(10),ai4]}
const units=course.levels.flatMap((group,k)=>group.map((u,index)=>({...u,level:k+1,index})))
const hook=u=>u.hook||sparks[u.key][0]
const $=id=>document.getElementById(id),num=n=>String(n+1).padStart(2,'0')
const key=u=>'seido:other:v1:'+course.id+':'+u.level+':'+u.key,cache={}
function warn(){$('warn').textContent='保存できないため、画面を閉じると今回の記録が失われます。'}
function read(u){
 if(!cache[u.key]){try{cache[u.key]=JSON.parse(localStorage.getItem(key(u)))}catch{warn()}
 cache[u.key]??={answers:{},history:[]}}
 return cache[u.key]
}
function save(u){try{localStorage.setItem(key(u),JSON.stringify(read(u)))}catch{warn()}}
function score(u,a){return u.qs.reduce((t,q,j)=>t+Number(a[j]===q.answer),0)}
function home(level){
 const complete=units.filter(u=>read(u).history.length).length
 $('app').innerHTML=`<div class="row"><div><div class="subject">AI</div><h1>${course.name}</h1></div><div class="progress"><small>学習済み　${complete} / ${units.length} 題</small><progress max="30" value="${complete}"></progress></div></div>
 <a class="filmLink" href="ai-course.html"><img src="ai01.jpg" alt=""><div><small>AI基礎講座　全11回・各約1分</small><h2>AIとは何か？　人間とどう違う？</h2>数当てゲームから、AIが数学の証明に挑む仕組みまで。<b>授業を見る →</b></div></a>
 <a href="ai-course.html#11">第11回　AIに「短くして」と頼んだら、オチが消えた →</a>
 <a class="filmLink" href="standard.html" style="background:#173449"><img src="math01.jpg?v=2" alt=""><div><small>AI標準講座　全10回・日本語動画</small><h2>数学で読み解くAI</h2>理系大学１年程度。連立方程式・階数から、数学の探索・証明・評価へ。<b>標準講座を見る →</b></div></a>
 <h2>英文読解</h2><div class="sub">1題につき英文1本と4択5問。採点後に要旨・全文和訳・文法解説を読めます。</div>
 <div class="levels">${course.levels.map((l,n)=>`<a class="${level===n+1?'level':'soon'}" href="#level${n+1}">Level ${n+1}　${l.length}題</a>`).join('')}</div>
 ${level===1?intro():''}
 <h2>${['身近なAIのふしぎ','対話・記憶・数学の発想','証明・計算・問いの設計','意識・責任・AIの未来'][level-1]}</h2>
 <div class="tiles">${units.filter(u=>u.level===level).map((u,n)=>{
 const a=read(u),count=Object.keys(a.answers).length
 return `<a class="tile" href="#${u.key}"><span class="number">${num(n)}</span><div><small>${u.tag}</small><b>${u.title}</b><em lang="en">${u.en}</em><small>${hook(u)}</small></div><div class="tag">${a.done?score(u,a.answers)+' / 5 正解':count?'途中 '+count+'/5':'未着手'}</div></a>`
 }).join('')}</div>`
 if(level===1)bindIntro()
}
function passageMarks(u){
 const paragraphs=u.paras.map(([en])=>en), marked=new Set()
 u.qs.forEach(({prompt},i)=>{
  const term=prompt.match(/“([^”]+)”/)?.[1]
  if(!term)return
  const hits=[]
  u.paras.forEach(([en],j)=>{
   if(prompt.includes('in paragraph two') && j!==1)return
   const start=en.toLowerCase().indexOf(term.toLowerCase())
   if(start<0)return
   if(en.toLowerCase().indexOf(term.toLowerCase(),start+1)>=0){hits.push(null);return}
   hits.push([j,en.slice(start,start+term.length)])
  })
  if(hits.length!==1||!hits[0])return
  const [j,word]=hits[0], n=i+1
  paragraphs[j]=paragraphs[j].replace(word,()=>`<button type="button" class="term" id="term${n}" data-jump="jump${n}" title="問${n}へ"><u>${word}</u><sup lang="ja">問${n}</sup></button>`)
  marked.add(n)
 })
 return {paragraphs,marked}
}
function lesson(u){
 const {paragraphs,marked}=passageMarks(u)
 const n=units.indexOf(u),a=read(u),done=a.done,correct=score(u,a.answers),next=units[n+1],amount=u.paras.map(x=>x[0]).join(' ').split(/\s+/).length
 const weak=[...new Set(u.qs.flatMap((q,j)=>q.answer===a.answers[j]?[]:[j+1]))]
 const title=`<strong>${u.title}</strong><h1 lang="en">${u.en}</h1>`
 const digest=done && u.summary ? `<details class="digest" open><summary>${title}<span class="toggle">英文の要旨<span class="closed">表示</span><span class="opened">閉じる</span></span></summary><p>${u.summary}</p></details>` : ''
 const vocab=`<h3>重要表現</h3>${u.words.map(v=>'<div>'+v+'</div>').join('')}`
 $('app').innerHTML=`<div class="row"><a href="#level${u.level}">AI編の一覧へ</a><small>Level ${u.level}　 /　 第${u.index+1}題　 /　 ${amount} words</small></div>
 ${done?`<div class="panel result"><div class="row"><strong>${correct*20} / 100 点　${correct}問正解</strong><button id="retry">もう一度解く</button></div>初回 ${a.history[0]*20}点　最高 ${Math.max(...a.history)*20}点　${a.history.length}回挑戦<div>${weak.length?'復習する設問　'+weak.map(j=>'<a style="color:white" href="#q'+j+'" onclick="event.preventDefault();document.getElementById(this.hash.slice(1)).scrollIntoView()">問'+j+'</a>').join('　'):'全問正解です。本文の要点を一文で言ってみましょう。'}</div></div>`:''}
 ${digest}
 <div class="layout"><article class="${done?'':'reading'}">${digest?'':title}
 ${done?spark(u):'<p class="translation">'+hook(u)+'</p>'}
 ${done?'<h3>英文と全文和訳</h3>'+grammarSwitch():''}
 ${u.paras.map(([en,ja],j)=>`<p class="eng" lang="en"><span>${num(j)}</span>${paragraphs[j]}</p>${done?'<p class="translation">'+ja+'</p>'+grammarNote(u.key,j):''}`).join('')}
 ${done?vocab+`<div class="refs"><h3>参考資料</h3>${u.refs.map(([name,url])=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${name}</a>`).join('')}</div><small>学習用のオリジナル英文です。登場人物や会話は説明用の例です。</small>`:'<details><summary>語彙のヒント</summary>'+vocab+'</details>'}
 </article><aside><h2>${done?'全問の解説':'英文を読んで選びましょう'}</h2>
 ${u.qs.map((q,j)=>`<fieldset id="q${j+1}"><legend>問${j+1}　 /　20点</legend><p class="prompt" lang="en">${q.prompt}</p>${marked.has(j+1)?`<button type="button" class="jump" id="jump${j+1}" data-jump="term${j+1}">本文の下線へ</button>`:''}
 ${done?`<div class="${a.answers[j]===q.answer?'good':'bad'}">${a.answers[j]===q.answer?'正解':'不正解'}　あなたの解答<br>${q.opts[a.answers[j]]}</div>${a.answers[j]!==q.answer?'<strong>正解　'+q.opts[q.answer]+'</strong>':''}<p>${q.why}</p>`:q.opts.map((x,k)=>`<label><input type="radio" name="${j}" value="${k}" ${a.answers[j]===k?'checked':''}><span lang="en">${x}</span></label>`).join('')}</fieldset>`).join('')}
 ${done?`<div class="row"><a href="#level${u.level}">一覧へ</a>${next?'<button class="primary" id="next">次の英文へ</button>':'<button id="top">結果に戻る</button>'}</div>`:'<div class="bar row"><strong id="status" aria-live="polite"></strong><button class="primary" id="grade">採点する</button></div>'}
 </aside></div>`
 document.querySelectorAll('[data-jump]').forEach(b=>b.onclick=()=>{
  const target=$(b.dataset.jump)
  target.focus({preventScroll:true})
  target.scrollIntoView({block:'center'})
 })
 if(done){
 bindSpark()
 $('retry').onclick=()=>{a.answers={};a.done=false;save(u);render()}
 if(next)$('next').onclick=()=>location.hash=next.key
 else $('top').onclick=()=>scrollTo(0,0)
 }else{
 const update=()=>$('status').textContent=Object.keys(a.answers).length+' / 5 問 解答済み'
 update()
 document.querySelectorAll('input[type=radio]').forEach(x=>x.onchange=()=>{a.answers[x.name]=Number(x.value);save(u);update()})
 $('grade').onclick=()=>{
 const missing=u.qs.findIndex((q,j)=>a.answers[j]==null)
 if(missing>=0){$('status').textContent='問'+(missing+1)+'が未回答です';$('q'+(missing+1)).scrollIntoView({block:'center'});$('q'+(missing+1)).querySelector('input').focus({preventScroll:true});return}
 if(a.done)return
 a.done=true;a.history.push(score(u,a.answers));save(u);render()
 }
 }
}
function render(){const u=units.find(x=>x.key===location.hash.slice(1));if(u)lesson(u);else home(({level2:2,level3:3,level4:4})[location.hash.slice(1)]||1);scrollTo(0,0)}
$('reset').onclick=()=>{if(!confirm('AI編の30題の解答と成績を消しますか？大学別読解と単語の記録は残ります。'))return;for(const u of units){delete cache[u.key];try{localStorage.removeItem(key(u))}catch{warn()}}render()}
addEventListener('hashchange',render);render()
