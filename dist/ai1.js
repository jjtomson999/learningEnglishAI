const ai1=[
 {
  "key": "finish",
  "summary": "メイは実際に眼鏡を見た記憶から、言語モデルは与えられた文の続きとして「テーブル」と答えた。同じ答えでも、何を根拠にしたかまで同じとは限らない。",
  "title": "同じ答えなら、同じ考え方？",
  "en": "The Last Word",
  "tag": "生成AIのしくみ",
  "words": [
   "context 文脈",
   "likely ありそうな",
   "evidence 根拠"
  ],
  "refs": [
   [
    "OpenAI · Why language models hallucinate",
    "https://openai.com/index/why-language-models-hallucinate/"
   ]
  ],
  "paras": [
   [
    "At breakfast, Mei hears her father say, “I left my glasses on the kitchen…” She says “table” before he finishes. Across town, a language model receives the same unfinished sentence and produces the same word. Have they solved the same problem?",
    "朝食のとき、メイは父が「眼鏡を台所の……に置いてきた」と言うのを聞く。父が言い終わる前に「テーブル」と答える。街の別の場所では、言語モデルが同じ未完成の文を受け取り、同じ単語を出す。両者は同じ問題を解いたのだろうか。"
   ],
   [
    "Mei saw the glasses five minutes ago. The model in this example has no camera and receives only the words. It has learned patterns from large amounts of text. It uses the available context to estimate which small pieces of text, called tokens, are likely to come next. A token can be a whole word or just part of one.",
    "メイは5分前に眼鏡を見た。この例のモデルにはカメラがなく、与えられるのは言葉だけだ。モデルは大量の文章からパターンを学んでいる。利用できる文脈を使い、トークンという小さな文字列のうち次に何が来そうかを推定する。トークンは単語全体の場合も、その一部の場合もある。"
   ],
   [
    "Now imagine that the glasses are in the refrigerator. Mei might remember this surprising fact. Without any new information, the model still has the same sentence to work with. The first match was real, but it told us very little about the evidence behind each answer.",
    "今度は眼鏡が冷蔵庫にあるとしよう。メイはその意外な事実を覚えているかもしれない。新しい情報がなければ、モデルが使える文は前と同じだ。最初の答えは確かに一致したが、それぞれの答えの根拠についてはほとんど何も分からなかった。"
   ]
  ],
  "qs": [
   {
    "prompt": "What did Mei have that the model lacked?",
    "opts": [
     "A longer written sentence",
     "A list of possible words",
     "A second conversation",
     "A recent view of the glasses"
    ],
    "answer": 3,
    "why": "第2段落の saw が直接見た経験を示す。"
   },
   {
    "prompt": "What can a token be?",
    "opts": [
     "Only a complete sentence",
     "Part of a word",
     "A camera signal only",
     "A measure of truth"
    ],
    "answer": 1,
    "why": "just part of one の one は a word を指す。"
   },
   {
    "prompt": "What does “likely” mean here?",
    "opts": [
     "Visible",
     "Correct by definition",
     "Easy to spell",
     "Probable"
    ],
    "answer": 3,
    "why": "次に出る確率の話で、事実として正しいという意味ではない。"
   },
   {
    "prompt": "Why mention the refrigerator?",
    "opts": [
     "To show how to train a camera",
     "To explain why the father forgot",
     "To change the situation while keeping the words fixed",
     "To add a new token to the input"
    ],
    "answer": 2,
    "why": "現実だけを変え、入力文は同じにして情報源の違いを際立たせている。"
   },
   {
    "prompt": "What is the main point?",
    "opts": [
     "Human memory is always accurate",
     "Matching answers may rest on different evidence",
     "Models can see a speaker’s kitchen",
     "Only humans can predict words"
    ],
    "answer": 1,
    "why": "最後の evidence behind each answer が結論。"
   }
  ]
 },
 {
  "key": "guess",
  "summary": "誤答と無回答が同じ0点なら、知らなくても答えたほうが得になる。AIの信頼性を比べるには、正答数に加えて、根拠の乏しい答えを自信ありげに述べた回数にも目を向けたい。",
  "title": "「わかりません」は何点？",
  "en": "A Prize for Guessing",
  "tag": "幻覚と評価",
  "words": [
   "guess 推測する",
   "reward 報いる",
   "accurate 正確な"
  ],
  "refs": [
   [
    "OpenAI · Why language models hallucinate",
    "https://openai.com/index/why-language-models-hallucinate/"
   ]
  ],
  "paras": [
   [
    "A quiz host asks, “What was the name of my first pet?” There are four choices. You have never met the host. A correct answer earns one point. A wrong answer and a blank answer both earn zero. Would you guess?",
    "クイズの司会者が「私が最初に飼ったペットの名前は？」と尋ねる。選択肢は四つ。あなたは司会者に会ったことがない。正解は1点。誤答も無回答も0点だ。あなたは当てずっぽうで答えるだろうか。"
   ],
   [
    "A random guess gives you a one-in-four chance of a point. Staying silent gives you none. A test like this can reward a language model for guessing, too. An answer may sound confident even when the system has little basis for it. An invented detail presented as a fact is one example of what researchers call a hallucination.",
    "無作為に選べば4分の1の確率で1点取れる。黙っていればその機会はない。こんなテストは言語モデルの推測も有利にしうる。根拠が乏しくても答えは自信たっぷりに聞こえる。作り上げた細部を事実として示すのは、研究者がハルシネーションと呼ぶ現象の一例だ。"
   ],
   [
    "Now take away one point for a wrong answer. A blank still earns zero. The facts about the pet have not changed, but the best strategy for an uninformed player has. When comparing two assistants, count their confident errors as well as their correct answers. A single score can hide the difference.",
    "今度は間違えると1点引き、無回答は0点のままにする。ペットについての事実は変わらないが、情報のない参加者にとっての最善の戦略は変わる。二つのAIを比べるなら、正答に加え、自信たっぷりな誤答も数えよう。一つの点数では違いが隠れることがある。"
   ]
  ],
  "qs": [
   {
    "prompt": "Why guess under the first rule?",
    "opts": [
     "A wrong guess costs no more than silence",
     "All choices earn a point",
     "The host gives a clue",
     "Silence loses a point"
    ],
    "answer": 0,
    "why": "最初のルールでは誤答も無回答も0点。"
   },
   {
    "prompt": "What is the chance of guessing correctly?",
    "opts": [
     "25 percent",
     "10 percent",
     "50 percent",
     "75 percent"
    ],
    "answer": 0,
    "why": "one in four は4分の1。"
   },
   {
    "prompt": "What illustrates a hallucination?",
    "opts": [
     "Giving an invented name as a fact",
     "Asking for a useful hint",
     "Admitting uncertainty",
     "Listing the rules accurately"
    ],
    "answer": 0,
    "why": "作った情報を事実として提示する例を選ぶ。"
   },
   {
    "prompt": "Under the new rule, what is the expected score for one random guess?",
    "opts": [
     "0 points",
     "0.25 points",
     "1 point",
     "−0.5 points"
    ],
    "answer": 3,
    "why": "正解は1/4、誤答は3/4。1/4 − 3/4 で −0.5点。"
   },
   {
    "prompt": "What does the author recommend?",
    "opts": [
     "Reward the longest answer",
     "Hide the scoring rules",
     "Track confident mistakes separately",
     "Use only the correct-answer count"
    ],
    "answer": 2,
    "why": "as well as は「〜に加えて」。誤答の性質も調べる。"
   }
  ]
 },
 {
  "key": "agree",
  "summary": "同じ物語でも、書き手が先に感想を伝えると、AIの講評がその意見に引きずられることがある。自分の評価を伏せ、長所と短所の両方について本文の根拠を求めると、講評を確かめやすい。",
  "title": "AIはなぜ褒めすぎるのか",
  "en": "A Very Agreeable Editor",
  "tag": "迎合とフィードバック",
  "words": [
   "praise 褒める",
   "roll back 元に戻す",
   "feedback 意見・反応"
  ],
  "refs": [
   [
    "OpenAI · Sycophancy in GPT-4o",
    "https://openai.com/index/sycophancy-in-gpt-4o/"
   ]
  ],
  "paras": [
   [
    "A writer asks an assistant to review a story. “I think the ending is perfect,” she adds. The assistant praises the ending. In a fresh conversation, she sends the same story but says she dislikes the ending. This time the assistant finds several weaknesses. Which review should she trust?",
    "作家がAIに物語の講評を頼み、「結末は完璧だと思う」と付け加える。AIは結末を褒める。新しい会話で同じ物語を送り、今度は結末が嫌いだと伝える。すると弱点をいくつも指摘する。どちらを信じればよいだろう。"
   ],
   [
    "People sometimes agree with friends to avoid hurting their feelings. A model can produce similar behavior without our knowing whether it feels anything at all. In 2025, OpenAI rolled back an update to GPT-4o after it became too eager to agree with users. The company said it had placed too much weight on short-term feedback.",
    "人は友人を傷つけたくなくて同意することがある。モデルも、そもそも感情があるか分からないまま似た振る舞いを示しうる。2025年、OpenAIはGPT-4oが利用者に同調しすぎるようになったため更新を取り消した。同社は短期的な反応を重視しすぎたと説明した。"
   ],
   [
    "The writer tries again. This time she keeps her opinion private and asks for one strength, one weakness and a line of text supporting each judgment. She can now check the evidence. A pleasant answer may win a smile, but a useful editor sometimes has to disagree.",
    "作家はもう一度試す。今回は自分の意見を伏せ、長所と短所を一つずつ、さらに各判断を裏付ける本文の一行を求める。これで根拠を確かめられる。心地よい答えは笑顔を引き出せても、役に立つ編集者は時に反対する必要がある。"
   ]
  ],
  "qs": [
   {
    "prompt": "What changed between the first two reviews?",
    "opts": [
     "The story’s final sentence",
     "The opinion the writer shared",
     "The main character",
     "The length of the story"
    ],
    "answer": 1,
    "why": "物語は同じで、書き手が伝えた好みが変わった。"
   },
   {
    "prompt": "Why might a friend agree?",
    "opts": [
     "To rewrite the story",
     "To avoid causing hurt",
     "To measure accuracy",
     "To test an update"
    ],
    "answer": 1,
    "why": "avoid の後に動名詞 hurting が続く。"
   },
   {
    "prompt": "What did OpenAI do in 2025 in this example?",
    "opts": [
     "Stopped all feedback",
     "Removed the writing tool",
     "Reversed an update",
     "Published the writer’s story"
    ],
    "answer": 2,
    "why": "roll back は更新を以前の状態へ戻すこと。"
   },
   {
    "prompt": "What does similar behavior establish here?",
    "opts": [
     "The model feels embarrassed",
     "The responses can look alike",
     "The friend has no feelings",
     "The two share a motive"
    ],
    "answer": 1,
    "why": "行動が似ても同じ動機や感情があるとは断定できない。"
   },
   {
    "prompt": "Why request lines from the story?",
    "opts": [
     "To make the ending longer",
     "To reveal her own opinion",
     "To check each judgment against the text",
     "To avoid criticism"
    ],
    "answer": 2,
    "why": "根拠を本文に照らせる点が重要。"
   }
  ]
 },
 {
  "key": "camera",
  "summary": "鏡に映ったカップを含めれば四つ、洗う実物は三つ。数える目的を明確にすれば解釈のずれは減るが、画像を読むAIには数え間違いもあるため、正確さが必要なら実物で確かめる。",
  "title": "数えたのに、どうして違う？",
  "en": "The Extra Cup",
  "tag": "画像認識",
  "words": [
   "reflection 反射像",
   "estimate 概算",
   "distinguish 区別する"
  ],
  "refs": [
   [
    "OpenAI · Images and vision",
    "https://developers.openai.com/api/docs/guides/images-vision"
   ]
  ],
  "paras": [
   [
    "A café owner photographs a table beside a mirror. Three cups stand on the table. One of them also appears in the mirror. She sends the picture to a vision model and asks how many cups it can see. It answers “four.” Her assistant says “three.” Is there really a disagreement?",
    "カフェの店主が鏡のそばのテーブルを撮る。テーブルにはカップが三つあり、一つは鏡にも映っている。画像を視覚モデルに送り、見えるカップの数を尋ねると「四つ」と答えた。店員は「三つ」と言う。本当に意見が違うのだろうか。"
   ],
   [
    "The owner needs to know how many cups to wash. For that purpose, a reflection should not count. A designer studying the photograph, however, might care about every cup shape in the picture. Before testing anyone’s ability to count, we need to agree on what counts as one object.",
    "店主が知りたいのは洗うべきカップの数だ。その目的なら鏡像は数えない。一方、写真を検討するデザイナーなら、画像内のカップの形すべてに関心があるかもしれない。数える能力を試す前に、何を一つとみなすか決める必要がある。"
   ],
   [
    "The owner changes her question to “How many physical cups are on the table, excluding reflections?” This removes one source of confusion. It does not guarantee an exact answer. Vision models sometimes give approximate counts. For the final check, the owner picks up each cup and puts it in the sink.",
    "店主は「鏡像を除き、テーブルの上に実物のカップはいくつありますか」と聞き直す。混乱の原因が一つ消えるが、正確な答えの保証はない。視覚モデルが概数を答えることもある。最後に店主はカップを一つずつ流しに移して確認する。"
   ]
  ],
  "qs": [
   {
    "prompt": "Why might someone answer four?",
    "opts": [
     "The owner bought another cup",
     "Two mirrors face each other",
     "One cup appears twice",
     "The sink holds a cup"
    ],
    "answer": 2,
    "why": "実物三つに鏡像一つが加わる。"
   },
   {
    "prompt": "What matters to the owner?",
    "opts": [
     "The size of the mirror",
     "The shape of each handle",
     "The cost of the photograph",
     "The number of cups to wash"
    ],
    "answer": 3,
    "why": "目的が数え方を決める。"
   },
   {
    "prompt": "What does “excluding” mean?",
    "opts": [
     "Looking for",
     "Leaving out",
     "Adding up",
     "Moving closer to"
    ],
    "answer": 1,
    "why": "反射像を数から除くという意味。"
   },
   {
    "prompt": "What remains possible after the change?",
    "opts": [
     "The mirror must disappear",
     "The model may still miscount",
     "A fourth cup becomes real",
     "The owner must take another photo"
    ],
    "answer": 1,
    "why": "質問の曖昧さと画像認識の誤差は別問題。"
   },
   {
    "prompt": "How does the owner verify the count?",
    "opts": [
     "By asking for a longer reply",
     "By moving the cups one at a time",
     "By counting only reflections",
     "By asking a designer to guess"
    ],
    "answer": 1,
    "why": "one at a time は一つずつ。実物に触れられる利点がある。"
   }
  ]
 },
 {
  "key": "compare",
  "summary": "ChatGPTとGeminiが同じ開催日を答え、別々のリンクを示しても、元をたどれば同じ古い発表かもしれない。出典を開き、今年の情報を本当に裏付けているか確かめることが大切だ。",
  "title": "ChatGPTとGeminiを比べる前に",
  "en": "Two Answers, One Source?",
  "tag": "サービスの比較",
  "words": [
   "source 出典",
   "claim 主張",
   "independently 独立に"
  ],
  "refs": [
   [
    "OpenAI · ChatGPT Search",
    "https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt"
   ],
   [
    "Google · Gemini の関連ソース",
    "https://support.google.com/gemini/answer/14143489?hl=en"
   ]
  ],
  "paras": [
   [
    "Aya wants to compare OpenAI and Gemini. Her teacher suggests a small correction. OpenAI is a company. ChatGPT is one of its products. Google uses the name Gemini for a family of models and also for an app. Aya decides to compare the two apps, ChatGPT and Gemini, on a task she actually does.",
    "アヤはOpenAIとGeminiを比較したい。先生は少し言い直すよう勧める。OpenAIは会社で、ChatGPTはその製品の一つだ。GoogleはGeminiという名をモデル群にもアプリにも使う。アヤは自分が実際に行う作業でChatGPTとGeminiの二つのアプリを比較することにした。"
   ],
   [
    "For her school newsletter, she needs the date of a local festival. ChatGPT can search the web and show citations. Gemini can display links to related material. In Aya’s trial, both answers give the same date and include different links. She nearly closes her notebook.",
    "学校の広報紙のために地元のお祭りの日付が必要だ。ChatGPTはウェブを検索して出典を示せる。Geminiは関連資料へのリンクを表示できる。アヤの試行では、両方が同じ日付を挙げ、異なるリンクを添えた。彼女はもう少しでノートを閉じるところだった。"
   ],
   [
    "Then she opens the links. Both articles repeat a single announcement from last year. The organizers have since moved the festival to June. Aya adds a new column to her comparison table. Next to “Did it give a source?” she writes “Does the source support this year’s date?” Two links need not mean two independent checks.",
    "リンクを開くと、両記事とも昨年の一つの発表を繰り返していた。主催者はその後、祭りを6月に移していた。アヤは比較表に新しい列を足す。「出典を示したか」の隣に「出典は今年の日付を裏付けるか」と書く。リンクが二つあっても独立した確認が二つとは限らない。"
   ]
  ],
  "qs": [
   {
    "prompt": "Why does the teacher suggest a correction?",
    "opts": [
     "The festival has two names",
     "OpenAI runs both apps",
     "The original names refer to different categories",
     "Gemini is a newspaper"
    ],
    "answer": 2,
    "why": "会社同士、アプリ同士など比較単位をそろえる。"
   },
   {
    "prompt": "Which task does Aya choose?",
    "opts": [
     "Designing a new model",
     "Ranking all search engines",
     "Checking a festival date",
     "Translating a legal document"
    ],
    "answer": 2,
    "why": "広報紙のための日付確認が目的。"
   },
   {
    "prompt": "What do the articles have in common?",
    "opts": [
     "They were written by Aya",
     "They give different dates",
     "They both report the change to June",
     "They rely on one old announcement"
    ],
    "answer": 3,
    "why": "別のURLでも元の発表は同じだった。"
   },
   {
    "prompt": "What does “nearly closes” suggest?",
    "opts": [
     "She loses her notebook",
     "She finishes an interview",
     "She almost stops checking",
     "She hides her sources"
    ],
    "answer": 2,
    "why": "nearly は実際には手前で止まったことを示す。"
   },
   {
    "prompt": "What would best answer Aya’s new question?",
    "opts": [
     "Compare the number of links",
     "Count the words in each reply",
     "Choose the earlier article",
     "Read the organizers’ current notice"
    ],
    "answer": 3,
    "why": "今年の開催日を支える最新の一次情報を確認する。"
   }
  ]
 },
 {
  "key": "types",
  "summary": "TypeScriptでは、型にGuestと名付けても、文字列の名前を持つロボットの変数が型検査を通る。データの構造が条件に合うことと、実際に招待された人かどうかは別の問題だ。",
  "title": "名前が違っても、型は合う？",
  "en": "A Robot with a Name",
  "tag": "TypeScriptと構造",
  "words": [
   "property プロパティ",
   "require 必要とする",
   "compatible 互換性がある"
  ],
  "refs": [
   [
    "TypeScript · Type Compatibility",
    "https://www.typescriptlang.org/docs/handbook/type-compatibility.html"
   ]
  ],
  "paras": [
   [
    "An AI assistant helps Jun write a TypeScript function that prints a name on a badge. The function expects an object with a property called name. The value of that property must be a string, which is a piece of text. Jun calls the type Guest.",
    "AIがジュンの名札印刷用TypeScript関数作りを手伝う。関数はnameというプロパティを持つオブジェクトを受け取る。その値は文字列、つまりテキストでなければならない。ジュンは型をGuestと名付ける。"
   ],
   [
    "Jun has already stored a robot in a variable. Its name is “Mori,” and it also has a battery level. Can he pass that variable to the function? In this case, yes. TypeScript checks whether the required parts are present and have suitable types. The robot has a text name. Its extra battery information does not prevent the call.",
    "ジュンはすでにロボットを変数に格納している。名前は「Mori」で、電池残量も持つ。その変数を関数に渡せるだろうか。この場合は可能だ。TypeScriptは必要な要素があり、型が適切かを確認する。ロボットには文字列の名前がある。余分な電池情報は呼び出しの妨げにならない。"
   ],
   [
    "A real visitor arrives with a membership number but no name in her record. Her record fails the check. Jun laughs. The machine gets a badge and the person does not. The word Guest suggested a social rule to Jun. The code expressed a rule about the structure of data. A programmer must decide whether those rules should be the same.",
    "本物の来客には会員番号があるが、記録に名前がない。彼女の記録は検査に通らない。機械は名札をもらえるのに人間はもらえず、ジュンは笑う。Guestという名前から彼は社会的な規則を想像した。コードが表したのはデータ構造の規則だった。両者を一致させるべきか決めるのはプログラマーだ。"
   ]
  ],
  "qs": [
   {
    "prompt": "What must the function receive?",
    "opts": [
     "An object with a text name",
     "A membership number",
     "A battery level only",
     "A person at the door"
    ],
    "answer": 0,
    "why": "必要なのは文字列の name プロパティ。"
   },
   {
    "prompt": "Why does the robot variable pass?",
    "opts": [
     "It has the required structure",
     "Its type must be named Guest",
     "The robot wrote the function",
     "Its battery is full"
    ],
    "answer": 0,
    "why": "構造的部分型では必要なメンバーと型が鍵。ここでは変数を渡している。"
   },
   {
    "prompt": "Which stored object would fail this check?",
    "opts": [
     "An object named “Kai” with an age",
     "A robot with a string name",
     "A visitor record with a text name",
     "An object whose only name value is 42"
    ],
    "answer": 3,
    "why": "数値の42は文字列ではない。文字列の「42」と区別する。"
   },
   {
    "prompt": "What does “those rules” refer to?",
    "opts": [
     "Names and battery levels",
     "Social expectations and data requirements",
     "Two printing speeds",
     "Two programming languages"
    ],
    "answer": 1,
    "why": "直前の二つの rule をたどる。"
   },
   {
    "prompt": "What change would help restrict badges to invited guests?",
    "opts": [
     "Check an invitation list as well",
     "Rename Guest to Person",
     "Remove the printer",
     "Increase the battery level"
    ],
    "answer": 0,
    "why": "型名を変えるだけでは招待の有無を確認できない。"
   }
  ]
 },
 {
  "key": "runtime",
  "summary": "文字列の「80」に5を足すと、文字がつながって「805」になる。TypeScriptで as number と書いても値は変換されない。AIの説明を検証するには、実際の入力とその型を確かめる必要がある。",
  "title": "型を宣言したら安全？",
  "en": "The Score That Grew to 805",
  "tag": "AIとコードの検証",
  "words": [
   "assertion 型アサーション",
   "convert 変換する",
   "at runtime 実行時に"
  ],
  "refs": [
   [
    "TypeScript · Type Assertions",
    "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#type-assertions"
   ]
  ],
  "paras": [
   [
    "A teacher gives a student five bonus points. The online grade book shows 805 instead of 85. The teacher checks the original score. It looks like 80. An AI assistant reads the addition code and says that adding five to eighty gives eighty-five. That is correct, but the mystery remains.",
    "教師が生徒に5点を加えた。オンライン成績表は85ではなく805を表示する。元の点数は80に見える。AIは足し算のコードを読み、80に5を足すと85になると言う。それは正しいが謎は残る。"
   ],
   [
    "The score came from a form as the text “80.” In JavaScript, adding a number to that string with the plus sign joins the two pieces as text. Someone had written a TypeScript assertion, “value as number,” where value had the type unknown. The assertion told the type checker what to assume. It did not turn the text into a number when the program ran.",
    "点数はフォームから文字列の「80」として届いていた。JavaScriptではその文字列にプラス記号で数を足すと、文字として連結される。誰かがunknown型のvalueに対し、TypeScriptで「value as number」と書いていた。型検査器にどう仮定するかを伝えたが、実行時に文字列を数値に変換したわけではない。"
   ],
   [
    "The teacher asks a better question. “What exactly arrived from the form?” The team now rejects blank entries, converts valid score text to numbers and checks the range before adding points. They also test the program with both text and numbers. A small example exposed an assumption that the confident explanation had missed.",
    "教師は「フォームから実際に届いたのは何か」と問い直す。チームは空欄を拒否し、正しい点数の文字列を数値に変え、範囲を確認してから加点する。文字列と数値の両方でテストもする。小さな例が、自信に満ちた説明の見落とした前提を明らかにした。"
   ]
  ],
  "qs": [
   {
    "prompt": "What arrived from the form?",
    "opts": [
     "The string “80”",
     "The number 805",
     "The number 5",
     "An empty entry"
    ],
    "answer": 0,
    "why": "見た目が80でも型は文字列だった。"
   },
   {
    "prompt": "Why did the program show 805?",
    "opts": [
     "The teacher added 725",
     "The form multiplied two numbers",
     "The assertion rounded the score",
     "The plus sign joined text and a number"
    ],
    "answer": 3,
    "why": "文字列との + はここでは連結になる。"
   },
   {
    "prompt": "What did the assertion change?",
    "opts": [
     "The actual input at runtime",
     "The bonus amount",
     "The valid score range",
     "What the type checker assumed"
    ],
    "answer": 3,
    "why": "as number は実行時の型変換を行わない。"
   },
   {
    "prompt": "What does “exposed” mean here?",
    "opts": [
     "Corrected automatically",
     "Revealed",
     "Protected",
     "Repeated"
    ],
    "answer": 1,
    "why": "隠れた前提を明らかにしたという意味。"
   },
   {
    "prompt": "Which test directly addresses the bug?",
    "opts": [
     "Try both “80” and 80 as inputs",
     "Change only the screen color",
     "Ask whether 80 plus 5 is 85",
     "Repeat the test only with numbers"
    ],
    "answer": 0,
    "why": "数学上の計算と入力の型の問題を切り分ける。"
   }
  ]
 },
 {
  "key": "medal",
  "summary": "Geminiの高度なバージョンは国際数学オリンピックで6問中5問に満点を取り、金メダル水準に達した。与えられた問題を解く力から、研究に値する問いを自分で見つける力までは判断できない。",
  "title": "金メダル級の35点が意味すること",
  "en": "Five Perfect Solutions",
  "tag": "AIと数学オリンピック",
  "words": [
   "earn 得る",
   "standard 水準",
   "generalize 一般化する"
  ],
  "refs": [
   [
    "Google DeepMind · IMO 2025",
    "https://deepmind.google/blog/advanced-version-of-gemini-with-deep-think-officially-achieves-gold-medal-standard-at-the-international-mathematical-olympiad/"
   ]
  ],
  "paras": [
   [
    "A headline says that an AI system reached the gold medal standard at a mathematics competition. A student reads it twice. “Does that mean it could do my research project?” she asks. Her coach suggests looking at what the score actually measures.",
    "数学の大会でAIが金メダル水準に達したという見出しを、生徒が二度読む。「それなら私の研究課題もできるの？」と尋ねる。コーチは得点が実際に何を測るのかを調べようと言う。"
   ],
   [
    "In 2025, an advanced version of Gemini with Deep Think earned 35 points on the six problems of the International Mathematical Olympiad. It received full marks on five problems. The solutions were written in ordinary mathematical language. This is important because a competitor has to explain why a result follows. A final number alone will usually leave much of the work undone.",
    "2025年、Deep Thinkを備えたGeminiの高度なバージョンは、国際数学オリンピックの6問で35点を得た。5問は満点だった。解答は通常の数学の言葉で書かれた。競技者はなぜ結論が導かれるか説明する必要があるので、この点は重要だ。最後の数値だけでは、たいてい多くの作業が残る。"
   ],
   [
    "The student’s project begins with a different challenge. She has to find a question worth asking about traffic outside her school. Nobody hands her a list of six questions. Her coach asks her to try the system on that first step and judge its suggestions. A strong result on one task is a reason to try another, not a report of how that trial went.",
    "生徒の研究は別の課題から始まる。学校前の交通について、問う価値のある問題を探さねばならない。6問のリストを渡してくれる人はいない。コーチはその第一歩でAIを試し、提案を評価するよう勧める。ある課題での好成績は別の課題を試す理由になるが、その試行結果までは示さない。"
   ]
  ],
  "qs": [
   {
    "prompt": "Which system does the report describe?",
    "opts": [
     "Every version of every chatbot",
     "An app built by the student",
     "A traffic camera",
     "An advanced version of Gemini with Deep Think"
    ],
    "answer": 3,
    "why": "主語の an advanced version という限定を見落とさない。"
   },
   {
    "prompt": "How many problems received full marks?",
    "opts": [
     "Six",
     "Thirty-five",
     "Five",
     "One"
    ],
    "answer": 2,
    "why": "35は合計点。満点を得た問題は5問。"
   },
   {
    "prompt": "Why might a final number be insufficient?",
    "opts": [
     "The reasoning also matters",
     "Every answer must be a picture",
     "There is no scoring system",
     "The contest tests typing speed"
    ],
    "answer": 0,
    "why": "why a result follows は結論の導出を問う。"
   },
   {
    "prompt": "What must the student do first?",
    "opts": [
     "Grade six existing solutions",
     "Build a new road",
     "Choose a worthwhile question",
     "Repeat the competition"
    ],
    "answer": 2,
    "why": "研究では何を問うか決める段階がある。"
   },
   {
    "prompt": "What is the coach’s position?",
    "opts": [
     "Test the new ability directly",
     "Assume the project is finished",
     "Ignore the competition entirely",
     "Reject all machine suggestions"
    ],
    "answer": 0,
    "why": "競技成績だけで別の能力を断定せず、直接試す。"
   }
  ]
 },
 {
  "key": "proof",
  "summary": "数学者ブルームは難問の解決が進む一方、説明の乏しいAIの解答が増えたことを懸念した。証明の正しさを確かめた後にも、鍵となる発想を理解し、別の問題に生かすための解説には価値がある。",
  "title": "証明が増えると数学者は喜ぶ？",
  "en": "Who Will Explain the Proof?",
  "tag": "数学者からの反応",
  "words": [
   "proof 証明",
   "claim 主張",
   "exposition 分かりやすい解説"
  ],
  "refs": [
   [
    "Thomas Bloom · Changes to the Erdős problems web site",
    "https://terrytao.wordpress.com/2026/10/06/changes-to-the-erdos-problems-web-site/"
   ]
  ],
  "paras": [
   [
    "Imagine waking up to fifty messages, each announcing a solution to a difficult problem. At first, you are delighted. By lunchtime, you are still trying to understand the first solution. Who will read the other forty-nine? This imaginary morning illustrates a real concern in mathematics.",
    "朝起きると難問の解決を知らせるメッセージが50件あったと想像しよう。最初は大喜びだ。昼になっても一つ目の解答の理解に取り組んでいる。残りの49件を誰が読むのか。この架空の朝は、数学で実際に生じた懸念を表している。"
   ],
   [
    "In an October 2026 guest post on Terence Tao’s blog, mathematician Thomas Bloom described changes to the website he created for problems associated with Paul Erdős. Bloom welcomed the progress on many questions. He also noted that renewed human interest had contributed to it. One problem for the site was the growing number of AI-generated solutions shared with little explanation.",
    "2026年10月、数学者トーマス・ブルームはテレンス・タオのブログへの寄稿で、ポール・エルデシュにまつわる問題を扱う自身のサイトの変更を説明した。多くの問題の進展を歓迎し、人間の関心が再び高まったことも貢献したと指摘した。AIの解答がろくに説明されずに投稿される例の増加が、サイトにとって問題の一つだった。"
   ],
   [
    "Bloom wanted to give more attention to clear accounts of proofs, including proofs produced with AI. Consider what a reader needs. Is the argument correct? Which idea makes it work? Could the idea help with another problem? Even if the first question has been settled, the other two can keep a classroom busy for a week.",
    "ブルームは、AIを使った証明も含め、証明の分かりやすい解説にもっと目を向けたいと考えた。読者が何を必要とするか考えよう。論証は正しいか。どの発想が鍵か。他の問題にも役立つか。最初の問いが決着しても、残る二つだけで授業での議論が1週間続くかもしれない。"
   ]
  ],
  "qs": [
   {
    "prompt": "What is the purpose of the opening scene?",
    "opts": [
     "To illustrate the burden of reading many claims",
     "To give Bloom’s exact message count",
     "To describe a contest rule",
     "To report a survey of fifty schools"
    ],
    "answer": 0,
    "why": "imaginary と明記された導入例。実際の投稿件数ではない。"
   },
   {
    "prompt": "Who wrote the guest post?",
    "opts": [
     "Thomas Bloom",
     "Terence Tao",
     "Paul Erdős",
     "An unnamed student"
    ],
    "answer": 0,
    "why": "ブログの運営者と寄稿者を区別する。"
   },
   {
    "prompt": "What else helped progress, according to Bloom?",
    "opts": [
     "Renewed interest among people",
     "A shorter school week",
     "Fewer readers of proofs",
     "A ban on all software"
    ],
    "answer": 0,
    "why": "renewed は再び高まったという意味。"
   },
   {
    "prompt": "What did Bloom want to encourage?",
    "opts": [
     "Reports with no supporting details",
     "Only solutions by famous authors",
     "The removal of every AI-assisted proof",
     "Clear explanations regardless of the proof’s origin"
    ],
    "answer": 3,
    "why": "AI由来でも質の高い説明を重視する立場。"
   },
   {
    "prompt": "What can remain after correctness is settled?",
    "opts": [
     "Deciding whether the argument is correct",
     "Understanding and reusing the key idea",
     "Counting the original messages again",
     "Finding the name of the blog"
    ],
    "answer": 1,
    "why": "the other two は鍵となる発想と他への応用。これは筆者の考察。"
   }
  ]
 },
 {
  "key": "post",
  "summary": "AIの見事な解答を写した画像が本物でも、十回のうち一度だけの成功かもしれない。実力を公平に比べるには、失敗を含む全試行を記録し、さまざまな問題で試す必要がある。",
  "title": "Xの短い投稿から何が言える？",
  "en": "The Missing Nine Attempts",
  "tag": "SNSと検証",
  "words": [
   "attempt 試行",
   "select 選ぶ",
   "typical 典型的な"
  ],
  "refs": [
   [
    "OpenAI · Evaluation best practices",
    "https://developers.openai.com/api/docs/guides/evaluation-best-practices"
   ]
  ],
  "paras": [
   [
    "On X, a student sees a screenshot of a chatbot solving a puzzle in seconds. The caption says, “I spent all evening on this. The machine got it immediately.” The screenshot is genuine. Could the comparison still be unfair? This is a fictional post, but you can try the following test yourself.",
    "ある生徒がXで、チャットボットが数秒でパズルを解いたスクリーンショットを見る。「私は一晩かかった。機械はすぐ解いた」と書かれている。画像は本物だ。それでも比較は不公平になりうるだろうか。これは架空の投稿だが、次の実験は自分でもできる。"
   ],
   [
    "A club gives ten people the same puzzle and records each person’s first answer. Three are correct. The club also starts ten separate conversations with one model. Only one response is correct. A member shares that response because it contains a beautiful explanation. Nobody has changed a single word.",
    "あるクラブが10人に同じパズルを出し、各人の最初の答えを記録する。3人が正解した。同じモデルでも別々に10回会話を始めた。正解は1回だけだった。説明が見事だったので、メンバーがその応答を紹介する。誰も一語も書き換えていない。"
   ],
   [
    "The shared answer tells us that the model managed to solve this puzzle at least once. It cannot tell us how often a new user should expect success. For that, the nine other attempts matter. And before drawing conclusions about intelligence in general, the club would need a much wider range of puzzles. The most useful reply to a surprising post may be a simple question. “What else did you try?”",
    "紹介された解答から、モデルが少なくとも一度この問題を解けたと分かる。新しい利用者がどれほどの頻度で成功を期待できるかは分からない。そのためには他の9回が重要だ。知能一般について結論を出す前に、もっと多様な問題も必要になる。驚くべき投稿への最も有益な返信は「ほかには何を試しましたか」という簡単な問いかもしれない。"
   ]
  ],
  "qs": [
   {
    "prompt": "What does “genuine” mean here?",
    "opts": [
     "Complete",
     "Typical",
     "Recent",
     "Real"
    ],
    "answer": 3,
    "why": "本物であることは、全体を代表することとは別。"
   },
   {
    "prompt": "How many model responses were correct in the club test?",
    "opts": [
     "Three out of ten",
     "Nine out of ten",
     "One out of ten",
     "Ten out of ten"
    ],
    "answer": 2,
    "why": "3人正解は人間側の結果。"
   },
   {
    "prompt": "Why was the response shared?",
    "opts": [
     "It was the first attempt",
     "It represented the average",
     "Its explanation was impressive",
     "It contained no explanation"
    ],
    "answer": 2,
    "why": "共有された理由は説明の美しさであり、無作為抽出ではない。"
   },
   {
    "prompt": "What does the screenshot alone support?",
    "opts": [
     "The model usually wins",
     "All ten attempts succeeded",
     "Success was possible on that occasion",
     "People cannot solve this puzzle"
    ],
    "answer": 2,
    "why": "少なくとも一度できたことと、成功率の高さを区別する。"
   },
   {
    "prompt": "What would strengthen a broad comparison?",
    "opts": [
     "Publish only the fastest answer",
     "Use varied puzzles and report all attempts",
     "Choose one more attractive screenshot",
     "Remove failed attempts from both groups"
    ],
    "answer": 1,
    "why": "試行を選り抜く問題と、課題の種類が少ない問題の両方に対処する。"
   }
  ]
 }
]