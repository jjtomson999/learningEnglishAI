// Each entry follows the order of the scoring criteria in data.js.
const guides=[
[null,
['勤務時間を予測しにくい人だと特定した','以前は罰金を恐れて借りるのを控えていたと書いた'],
['It hardly follows を「そうとは言えない」と訳した','制度が利用者の態度を変えたという因果を訳した','less を「以前より」と比較して訳した'],
['改善は既存の利用者についてだと限定した','期限に間に合えば誰が本を使えたかに触れた','他の利用者の機会損失を判断できないと結んだ']],
[['二つの what 節を「役立てるものこそが、確認を不可能にするもの」と結んだ','予測に基づいて行動した後という条件を入れた','行動しなければ予測が実現していたかという仮定を示した'],
['So accustomed ... that を「慣れすぎて〜」と結んだ','seldom を「めったに〜ない」とした','何が起きれば記録が作られるかという問いを訳した'],null,
['分水した実際の水位と、しなかった場合の水位から分水の効果を測った','安い規則と有料予測の判断を比べ、追加費用に見合う効果を問うた']],
[['この手続きが何を覆い隠すのかを主語と補語で結んだ','一致がどれほど判断に依存するかを訳した','誰のためらいをどう扱うか既に決めていると示した','語についての問題と現実についての問題を対比した'],
['二つの判断は同じくらい早計だとした','船乗りは誤り得ないという一方の推論を示した','区別が違えば常に船乗りの側が誤っているという他方の推論を示した'],
['当時の船乗りが何を基準に分類したかを復元した','当時の基準に照らして本人の誤りを見分けた','慣行を説明する途中で実際の誤りを消してはいけないと述べた']],
[null,['記録総数が増えたことを示した','観察場所を自分で選べるようになったと説明した','海岸への集中と内陸の手薄さを対比した'],
['実際と違う過去の仮定として訳した','見落としを一例確認しただけで満足することを示した','別の場所では減少が本当だったと訳した','本物の減少まで調査上の見かけと片付ける危険を示した'],
['全種調査では生息していれば記録される可能性があるとした','特定種だけが目的なら他の鳥はいても記録されないとした','全種調査でも一度だけでは見落としうると示した']],
[['初心者の問いが専門家には些細に聞こえることを主語にした','答えを迫られて初めて気づくことを強調した','知識の多くを言葉にする機会がなかったと訳した'],
['ある意味で、役立つ場合があるという限定を残した','旅人に無用な地図と更新された地図を歴史家の視点で比較した','更新の結果、当初の旅の痕跡が消えたとした'],null,
['旧制度の一貫性という評価に説明が欠けていたとした','避難施設にも広いホールを設けるなど、用途より得点を優先する例を示した','二案を比べて得るものと失うものを説明するとした','審査員が比較のどこに異論があるかを示すとした']],
[['記述の欠如より、それに対する私たちの姿勢の方に驚くとした','readiness を「いとも簡単に受け入れる」と訳した','記述を見つけられなかったのが私たちだと示した','記述が不要だった事情と不可能だった事情を区別した'],
['To insist から its own までを一つの主語として読んだ','its own を文書自体の成立と明示した','文書と慣行の起源を独立に調べる要求だと示した','優れた文書にはその独立性を不要にする長所があると訳した'],
['娘が見て覚えられなくなり説明が必要になったとした','記述時点では技術が新しいとも古いとも決められないとした','不可欠な材料の仕入れ量と生産量が以前から連動していた場合を述べた','新しいのは書く機会だけだった可能性が高まるにとどめた']]
]
const advice=[
['Even this は、改善という強い仮定を加えても結論が出ないことを示します。','the very people を直前の those whom に戻して読みましょう。勤務事情だけでは、なぜ以前利用しなかったかが抜けます。','否定されるのは返却率の低下から導く推論です。「利用者は不真面目にならなかった」と断定すると意味が変わります。','誰も待たない本と試験用の唯一の本を比べると、同じ一週間の遅れでも失われる機会が違うと分かります。'],
['二つの what を同じものとしてつなぐと、予測が役立つほど当否を確かめにくいという逆説が見えます。','記録が何を示すかと、何が記録を生むかは別の問いです。後半の what を「記録内容」と訳さないようにしましょう。','観測されたのは分水後の水位です。警報がなかった場合の水位は直接観測されていません。','水門の効果と予測を買う価値を分けましょう。水門が有効でも安価な規則で同じ判断ができれば、予測の追加価値は小さくなります。'],
['it records は agreement を修飾します。まず the agreement depends on ... を抜き出し、次に the extent を戻します。','as ... as が結ぶ二つの極論を並べると、筆者はどちらも早計だとしていると分かります。','クジラを現代の分類で評価する前に、当時の区別を復元します。ただし当時の人も自分の基準を誤用しえます。'],
['訪問済みでも、あらゆる鳥を探したとは限りません。直前の解決案の弱点を導く逆接です。','記録の総数と地理的な偏りは別の尺度です。although を使えば、両方を短い一文に収められます。','Had ... を If ... had に戻し、somewhere と elsewhere を対比します。片方の見落としは他方の減少を否定しません。','ワシだけを撮りに来た人と全種を記録する人では、同じ空欄でも意味が違います。再訪で見つかった例も根拠になります。'],
['二文目の only when は「いつ気づくのか」を限定します。専門家が知識を持っていないという意味にはなりません。','比較の基準は歴史家にとっての価値です。旅人への有用性と混同しないようにしましょう。','最終段落で採点の安定性は未確定とされます。明確になったのは、評価の根拠を問い返せることです。','玄関ホールが交流施設と避難施設で異なる働きをすることが、採点項目だけで判断する限界を示しています。'],
['less A than B の重点は B。説明する理由がなかったことと、説明する能力がなかったことを分けて読みます。','which を render の目的語に戻すと、不要になるのは二つの調査の独立性だと分かります。','初めて書いた時期と初めて実施した時期は一致するとは限りません。仕入れ記録は手がかりですが、確証ではありません。']
]
function items(n){
 const q=d.q[n]
 return q[5]?[]:guides[i][n].map((label,k)=>({label,max:Number(q[4].match(/\d+(?=点)/g)[k])}))
}
function manual(n){return !d.q[n][5]&&!!s.a[n]?.trim()}
function parts(n){return items(n).map((_,k)=>s.parts?.[n]?.[k]??null)}
function mark(n,k,value){
 if(!manual(n)||!s.edit)return
 s.parts??={};const scores=parts(n);scores[k]=value;s.parts[n]=scores
 s.pts[n]=scores.includes(null)?null:scores.reduce((a,b)=>a+b,0)
 save();review()
 $('b'+n+'-'+k+'-'+value)?.focus({preventScroll:true})
}
function points(n){return s.pts[n]??parts(n).reduce((a,b)=>a+(b||0),0)}
function criterion(n,c,k){
 const val=parts(n)[k]
 return '<div class="criterion"><div>'+c.label+'</div><div class="scale" role="group" aria-label="'+c.label+'">'+[c.max,Math.floor(c.max/2),0].map((v,r)=>'<button id="b'+n+'-'+k+'-'+v+'" aria-pressed="'+(val===v)+'" class="'+(val===v?'active':'')+'" onclick="mark('+n+','+k+','+v+')">'+['できた','一部','不足'][r]+' '+v+'点</button>').join('')+'</div></div>'
}
function review(){
 const final=s.saved&&!s.edit,total=d.q.reduce((a,q,n)=>a+points(n),0)
 const missing=d.q.flatMap((q,n)=>s.pts[n]==null?parts(n).flatMap((v,k)=>v==null?[[n,k]]:[]):[])
 const weak=d.q.map((q,n)=>[n,q[2]-points(n)]).sort((a,b)=>b[1]-a[1])[0]
 const intro=final?(weak[1]?'まず問'+(weak[0]+1)+'を復習しましょう。'+advice[i][weak[0]]:'全問満点です。次は解答例を隠して、根拠を自分の言葉で説明してみましょう。'):'解答例と比べて、記述の各項目を選んでください。「一部」は配点の半分（端数切り捨て）です。選択問題は自動採点、未回答は0点です。'
 const original=final?'':'<details><summary>採点しながら英文を確認する</summary>'+d.p.map((p,n)=>'<p class="en"><span>'+(n+1)+'</span>'+p.replace(/\*(.*?)\*/g,'<u>$1</u>')+'</p>').join('')+'</details>'
 const controls=final?'<button onclick="s.edit=true;save();review();topReview()">採点を見直す</button><button class="primary" onclick="retry();scrollTo(0,0)">再挑戦</button>':'<button class="primary" onclick="finish()">'+(missing.length?'未採点の項目へ（残り'+missing.length+'）':'得点を確定して全文和訳・講評を見る')+'</button>'
 $('review').innerHTML='<div class="sheet"><small>'+d.uni+'　'+d.title+'　｜　'+time(s.ms)+'</small><div class="row"><h2>'+(final?'採点結果':'部分点の自己採点')+'</h2><b class="total" aria-live="polite">'+total+' / 100 点</b></div><p>'+intro+'</p><div class="row">'+controls+(final?'<a href="#translation">全文和訳・文法解説へ</a>':'')+'</div>'+original+'</div>'+
 d.q.map(([kind,prompt,max,model,rule,opts],n)=>{
 const p=points(n),blank=!s.a[n]?.trim()
 const breakdown=manual(n)&&s.parts?.[n]?items(n).map((c,k)=>'<li>'+parts(n)[k]+' / '+c.max+'点　'+c.label+'</li>').join(''):''
 return '<div class="sheet"><div class="row"><h2>問'+(n+1)+'　'+kind+'</h2><strong>'+(s.pts[n]==null?'採点中　':'')+p+' / '+max+' 点</strong></div><p>'+prompt+'</p><small>あなたの解答</small><div class="mine">'+esc(blank?'未回答':s.a[n])+'</div><div class="box"><strong>'+(opts?'正解　'+opts[rule]:'解答例')+'</strong><p>'+model+'</p></div>'+
 (final?'<h3>講評</h3><p>'+(blank?'未回答です。':p===max?'満点です。':opts?'選択肢と本文を照らし合わせましょう。':'あと'+(max-p)+'点です。')+advice[i][n]+'</p>'+(breakdown?'<ul>'+breakdown+'</ul>':opts?'':'<p>'+rule+'</p>'):manual(n)?(s.pts[n]!=null&&!s.parts?.[n]?'<p>以前の手入力点を保持しています。項目を選ぶと再採点できます。</p>':'')+items(n).map((c,k)=>criterion(n,c,k)).join(''):'')+'</div>'
 }).join('')+
 (final?'<div class="sheet" id="translation"><h2>全文和訳</h2>'+grammarSwitch()+d.ja.map((ja,n)=>'<p class="en"><span>'+(n+1)+'</span>'+d.p[n].replace(/\*(.*?)\*/g,'<u>$1</u>')+'</p><p>'+ja+'</p>'+grammarNote('uni'+i,n)+'<hr>').join('')+'<h2>構文・語彙のポイント</h2><p>'+d.note+'</p></div>':'')+'<div class="row">'+controls+'<button onclick="topReview()">先頭へ戻る</button></div>'
}
function topReview(){$('review').scrollIntoView()}
function finish(){
 for(let n=0;n<d.q.length;n++)if(s.pts[n]==null){
 const k=parts(n).indexOf(null),b=$('b'+n+'-'+k+'-0')
 b.scrollIntoView({block:'center'});b.focus({preventScroll:true});return
 }
 const result={score:s.pts.reduce((a,b)=>a+b,0),ms:s.ms,a:[...s.a],pts:[...s.pts],parts:JSON.parse(JSON.stringify(s.parts||{}))}
 if(s.saved&&s.h.length)s.h[s.h.length-1]=result;else s.h.push(result)
 s.saved=true;s.edit=false;save();review();topReview()
}
