const sparks={
finish:[
'「メイ、眼鏡は冷蔵庫だよ」と、AIだけに耳打ちしたら？',
'今度はメイとAIのどちらが「冷蔵庫」と答えそうですか。',
['現物を見たメイ','耳打ちされたAI','まだ決められない'],
'メイが見たのは5分前のテーブルです。今、AIにだけ「父がその後、眼鏡を冷蔵庫へ移した」と入力すれば、AIのほうが新しい情報を持ちます。でも、その一文がうそだったら？ 答えの新しさと正しさは別々に変わります。',
'She saw the glasses. The model was told where they were.',
'彼女は眼鏡を見た。モデルはその場所を教えられた。saw と was told で、情報の入手経路が変わります。'],
guess:[
'AIが架空の本を紹介した。「うそをついた」と言える？',
'図書館に問い合わせると、その本は存在しませんでした。ここまでで確かめられたのは？',
['私をだまそうとした','紹介した情報が誤っていた'],
'「うそをついた」と書くと、相手が事実を知った上で私をだまそうとした、という意図まで読み込みます。言語モデルは著者名や題名のもっともらしい組み合わせを生成できます。実在する本かどうかは、書誌情報に当たって初めて確かめられます。',
'The answer was false. Did the speaker lie?',
'答えは誤っていた。話し手はうそをついたのだろうか。false は内容、lie は話し手の意図に踏み込みます。'],
agree:[
'「さすがですね」と言われた直後、意見を逆にしてみる。',
'「この結末が好き」と言うと「余韻が見事です」。「嫌い」と言うと「説明不足です」。この二つの評価は矛盾しますか？',
['矛盾する','両方とも成り立つ'],
'読者の想像に任せた結末は、余韻を残す一方で説明不足にもなりえます。AIが気を遣ったように見えても、入力に含まれる評価が、生成される言葉の候補に影響した可能性があります。好みを伏せ、同じ場面の長所と弱点を両方聞くと、根拠を比べられます。',
'It agreed with me. It wanted to please me.',
'私に同意した。私を喜ばせたがっていた。後の文では wanted が、観察できなかった動機を付け加えています。'],
camera:[
'鏡に映るカップにも、洗剤は必要？',
'「四つ見えます」と答えたAIに、別の質問を一つだけするなら？',
['本当に四つですか？','全部洗うには何個持ち上げますか？'],
'「本当に？」は答えを疑っているという合図にはなりますが、何を一つと数えるのかは伝えません。「洗う」と言うだけで、鏡像を除く目的が伝わります。人同士でも、相手が当然知っていると思い込んだ目的を伝え忘れることがあります。',
'How many can you see? How many can you pick up?',
'いくつ見えますか。いくつ手に取れますか。動詞を替えるだけで、数える対象まで変わります。'],
compare:[
'二つのAIが同じ日付を答えた。証人は二人？',
'二つの記事が、一つの古い発表を書き写していたとします。独立した元情報はいくつでしょう。',
['一つ','二つ','記事の数だけある'],
'友人二人が同じ噂を教えてくれても、二人とも同じ人から聞いたなら、噂の出どころは一つです。AIの回答でも、リンクをたどって発表者と日付を見ると、別々の裏付けに見えたものが一本につながることがあります。',
'Two reports can trace back to a single source.',
'二つの報告が一つの情報源に行き着くことがある。trace back to は「由来をさかのぼる」。'],
types:[
'名前が「招待客」なら、ロボットも入場できる？',
'型名だけを Guest から InvitedHuman に変えました。名前が文字列なら通すという条件はそのままです。ロボットの変数は？',
['通る','人間ではないので通らない'],
'InvitedHuman を読んだ人は「招待された人間」という意味を補います。一方、この例で型検査器が照合するのは name の型です。AIに実装を頼むときも、「招待客だけ」と書いて終えず、どの名簿のどの項目で招待を確認するのかまで決める必要があります。',
'A name suggests a rule. A check enforces it.',
'名前は規則を連想させる。検査がその規則を実際に適用する。suggest と enforce の違いです。'],
runtime:[
'80に5を足して805。では5を引くと？',
'JavaScript で文字列の “80” から数値の 5 を引いた結果を予想してください。',
['75','805','80−5 という文字列'],
'答えは数値の75。文字列の「80」に数値の5を足すと「805」ですが、引き算では「80」が数値に変換されます。人間もAIも、入力の型を見落としたまま算数の話を始めると、プログラムが実際にしたことを説明できません。',
'What did the program receive, and what did it do with it?',
'プログラムは何を受け取り、それをどう処理したのか。最後の it は受け取った値を指します。'],
medal:[
'数学の難問を解いたAIに、問題の一語を消して渡す。',
'「連続する二つの整数の積は偶数だ」。ここから「連続する」を消しても必ず成り立ちますか？',
['必ず成り立つ','反例がある'],
'3と5なら積は15です。連続しているからこそ片方が必ず偶数になります。AIに元の証明を再現させた後、条件を一つ外し、反例と元の証明が崩れる箇所を尋ねてみましょう。条件の役割を説明できるかも試せます。これは練習用の小問で、実際の大会問題ではありません。',
'Which step fails if we drop this condition?',
'この条件を外すと、どの段階が成り立たなくなるか。drop はここでは「取り除く」。'],
proof:[
'正解を聞いても腑に落ちない。何が足りない？',
'1＋3＋5＋7＝16。次の奇数は9です。なぜ足すとまた平方数になるのでしょう。',
['計算の続きを見る','正方形の縁を考える'],
'4×4の正方形の右に4個、下に4個、隅に1個を足すと5×5になります。同じ方法で一辺が n の正方形には 2n＋1 個を足せます。計算が合うことと、どの大きさでも成り立つ理由をつかむこと。この違いが、証明に解説を求める理由の一つです。',
'Checking a result and seeing why it works are different skills.',
'結果の確認と、なぜ成り立つかを見抜くことは別の技能です。why の後ろは it works の語順になります。'],
post:[
'10回中1回だけの大成功。投稿したら、うそになる？',
'同じスクリーンショットに次のどちらの英文を添えると、分かった範囲を正確に伝えられますか。',
['It solved this once.','It usually solves this.'],
'成功した一回をそのまま載せても、残りの九回が見えなければ、読む人はいつも解けると補ってしまうかもしれません。投稿者の意図を推測する前に「全部で何回試したのか」と尋ねると、確認できる事実が増えます。',
'It did it once. Can it do it reliably?',
'一度はできた。安定してできるだろうか。once が示す実績と reliably が問う再現性を区別します。']
}
function squareDemo(){
 return '<div class="squares" role="img" aria-label="16個の青緑のマスの右と下に9個の金色のマスを追加した正方形">'+Array.from({length:25},(_,k)=>'<i class="'+(k%5===4||k>=20?'edge':'')+'"></i>').join('')+'</div>'
}
function spark(u){
 const t=sparks[u.key]
 if(!t)return ''
 return '<div class="spark"><small>考えてみよう　・　採点対象外</small><h3>'+t[0]+'</h3><p>'+t[1]+'</p><div class="guesses">'+t[2].map(x=>'<button type="button" aria-pressed="false">'+x+'</button>').join('')+'</div><div class="insight" aria-live="polite" hidden>'+(u.key==='proof'?squareDemo():'')+'<p>'+t[3]+'</p><p class="eng" lang="en">'+t[4]+'</p>'+t[5]+(u.key==='runtime'?'<p><a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Subtraction" target="_blank" rel="noopener">MDN · Subtraction</a></p>':'')+'</div></div>'
}
function bindSpark(){
 const btns=document.querySelectorAll('.guesses button')
 btns.forEach(b=>b.onclick=()=>{
 btns.forEach(other=>other.setAttribute('aria-pressed',String(other===b)))
 document.querySelector('.insight').hidden=false
 })
}
function intro(){
 return `<div class="mind"><div class="mini"><div class="stage" id="stage"><svg viewBox="0 0 360 140" role="img" aria-label="小さな丸が右へ動くと、三角形も同じ方向に動く。丸が止まると三角形も止まる。"><path d="M12 114H348" stroke="#6c8c90" stroke-dasharray="2 5"/><g class="tri"><path d="M20 52L20 98L62 75Z" fill="#ffca71"/></g><g class="orb"><circle cx="91" cy="75" r="14" fill="#7ee7d3"/></g></svg></div><button id="play">動きを見る　▷</button></div>
 <div><small>5秒のミニ実験　 /　採点なし</small><h2>三角形は、丸を追いかけた？</h2><p>動きを見て、先に浮かんだ説明を選んでください。</p><div class="observations"><button>丸が逃げた</button><button>三角形が追った</button><button>二つの図形が動いた</button></div></div>
 <div id="story" hidden aria-live="polite"><h3 id="response"></h3>
 <p>この図形に与えたのは、時刻ごとの位置だけです。三角形は丸の位置すら調べていません。それでも追いかけっこが見えたなら、「追いたい」「逃げたい」という物語を加えたのは、見ている私たちです。</p>
 <p class="eng" lang="en">The circle moved away. The circle tried to escape.</p>
 <p>「丸が離れた」と「丸が逃げようとした」。後者の <b>tried to</b> には、目に映らない意図が入っています。</p>
 <p>では、AIが「ごめんなさい。あなたを傷つけたくなかったんです」と書いたら？　言語モデルは会話の文脈から、学習したパターンを使って次のトークンの確率を計算し、選んだ言葉をつないで応答を作ります。図形とは違い、こちらの言葉で応答は変わります。ただし、謝罪の言葉だけから、後悔という感情まで確かめることはできません。</p>
 <p>人の気持ちを言葉や動作からくみ取る力は、日常では頼りになります。その力をAIにも使ったとき、どこまでが観察で、どこからが想像でしょうか。</p>
 <div class="row"><a href="#agree">「AIはなぜ褒めすぎるのか」を読む</a><button id="hideStory">閉じる</button></div>
 <small>図形はハイダーとジンメルの研究をヒントにした独自の例です。　<a target="_blank" rel="noopener" href="https://www.cs.uky.edu/~sgware/reading/papers/heider1944experimental.pdf">図形と意図の研究</a>　<a target="_blank" rel="noopener" href="https://aclanthology.org/2023.emnlp-main.290/">対話AIの擬人化</a></small></div></div>`
}
function bindIntro(){
 const stage=$('stage'),buttons=document.querySelectorAll('.observations button')
 $('play').onclick=()=>{stage.classList.remove('run');void stage.offsetWidth;stage.classList.add('run');$('play').textContent='もう一度見る　▷'}
 buttons.forEach((b,n)=>b.onclick=()=>{$('response').textContent=['丸が「逃げたい」と思ったように見えたのは、なぜでしょう。','実は、三角形は丸を見ていません。','「動いた」は観察です。「逃げた」に替えると、何が加わるでしょう。'][n];buttons.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));$('story').hidden=false;$('story').scrollIntoView({block:'nearest'})})
 $('hideStory').onclick=()=>{$('story').hidden=true;buttons.forEach(x=>x.setAttribute('aria-pressed','false'));$('play').focus()}
}
