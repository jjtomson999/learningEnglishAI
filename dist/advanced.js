const advanced=[
 {
  "key": "mirror",
  "title": "AIとの会話に意味はあるのか",
  "en": "The Question Nobody Answered",
  "tag": "対話と理解",
  "summary": "AIが人間と同じ意味で理解したかと、対話を通じて自分が何を理解できたかは別の問いだ。問い返されて自分の前提や曖昧な言葉に気づくこと自体に、対話の価値がある。",
  "words": [
   "rehearse 練習する",
   "assumption 前提",
   "distinguish 区別する"
  ],
  "refs": [
   [
    "Bender & Koller · Meaning, Form, and Understanding",
    "https://aclanthology.org/2020.acl-main.463/"
   ]
  ],
  "paras": [
   [
    "A chatbot once helped Mina settle an argument without offering a single fact. She was preparing a speech against the closure of a library. “Everyone in our neighborhood depends on it,” she typed. The reply was disappointing. “When you say everyone, whom do you have in mind?” Mina nearly closed the window. She had come for an answer, and the machine had given her homework.",
    "ミナは以前、チャットボットから一つも事実を教わらずに、議論に決着をつける助けを得た。図書館の閉鎖に反対する演説を準備していた彼女は「近所のみんなが頼りにしています」と入力した。返事にはがっかりした。「みんなとは、具体的に誰のことですか」。ミナは画面を閉じかけた。答えが欲しかったのに、機械から宿題を出されたのだ。"
   ],
   [
    "She made a list. Children came for books. A retired neighbor came for newspapers. A young father came because it was the only warm place where he could wait with a baby without buying anything. Suddenly she saw a weakness in her speech. The town had promised a delivery service. That would get books to the children. It would do very little for the father.",
    "彼女は書き出した。子供たちは本を、退職した近所の人は新聞を目当てに来る。幼い子の父親が来るのは、何も買わずに赤ちゃんと待てる暖かい場所がそこしかないからだ。演説の弱点が急に見えた。町は配達サービスを約束していた。それで子供には本が届く。だが父親にはほとんど役に立たない。"
   ],
   [
    "Did the chatbot understand what it is like to spend a wet afternoon with a restless baby? Nothing in this exchange settles that question. We can, however, identify a change in Mina’s understanding. She had confused access to books with access to a building. A useful way to judge a conversation is to ask what distinction you can now make that you could not make before.",
    "雨の午後をぐずる赤ちゃんと過ごす気持ちを、AIは理解していたのか。このやりとりからは結論が出ない。だがミナの理解の変化なら特定できる。彼女は本を利用できることと、建物を利用できることを混同していた。会話の価値を測る一つの方法は、以前は区別できなかった何を今は区別できるかと問うことだ。"
   ]
  ],
  "qs": [
   {
    "prompt": "Why was Mina disappointed?",
    "opts": [
     "She was asked to do more thinking.",
     "She had already lost the debate.",
     "The chatbot recommended closing the library.",
     "The machine refused to discuss books."
    ],
    "answer": 0,
    "why": "homework は、具体例を自分で考える作業の比喩。"
   },
   {
    "prompt": "What did the father need most in this example?",
    "opts": [
     "A quicker way to order books",
     "Advice about a newspaper",
     "A job at the library",
     "A place to stay without spending money"
    ],
    "answer": 3,
    "why": "without buying anything が、ほかの場所では代替しにくい条件。"
   },
   {
    "prompt": "What does “That” in paragraph two refer to?",
    "opts": [
     "Mina’s list",
     "The father’s visit",
     "The closing speech",
     "The proposed delivery service"
    ],
    "answer": 3,
    "why": "直前の配達計画を受けて、誰に役立つかを述べている。"
   },
   {
    "prompt": "Which question remains open?",
    "opts": [
     "Whether Mina revised her thinking",
     "Whether the town promised delivery",
     "Whether the chatbot shared a human experience",
     "Whether children visited the library"
    ],
    "answer": 2,
    "why": "Nothing ... settles は「決着をつけるものはない」。"
   },
   {
    "prompt": "Which outcome best illustrates the final sentence?",
    "opts": [
     "A speaker receives a longer speech.",
     "An audience votes unanimously.",
     "A chatbot uses warmer language.",
     "A speaker learns to separate two needs."
    ],
    "answer": 3,
    "why": "区別できるようになった内容で対話を評価している。"
   }
  ],
  "hook": "AIが何も教えてくれなかったのに、考えが変わった。"
 },
 {
  "key": "memory",
  "title": "昨日の約束を覚えているのは誰？",
  "en": "A Note in the Margin",
  "tag": "トークンと会話の記憶",
  "summary": "過去の会話の保存、応答時に参照できる文脈、別途取り出した要約は区別して考えよう。好みを言い当てても、そのときの会話全体を再現できるとは限らない。",
  "words": [
   "retrieve 取り出す",
   "preference 好み",
   "available 利用可能な"
  ],
  "refs": [
   [
    "OpenAI · Memory in ChatGPT",
    "https://help.openai.com/en/articles/8590148-memory-in-chatgpt"
   ],
   [
    "OpenAI · Understanding and counting tokens",
    "https://help.openai.com/en/articles/4936856-understanding-and-counting-tokens"
   ]
  ],
  "paras": [
   [
    "“Please use trains in your examples,” Ken tells a tutoring app. A week later, he opens a new conversation. The first question is about a train leaving Osaka. “You remember me!” he writes. Then he asks what time the train in last week’s lesson left. The app cannot tell him. How can it remember his taste in examples yet forget the example itself?",
    "「例文には電車を使って」とケンは学習アプリに伝える。1週間後に新しい会話を開くと、最初の問題は大阪を出る電車の話だった。「覚えていてくれたんだ！」と書いて、先週の授業の電車は何時発だったか尋ねる。アプリは答えられない。例の好みを覚えていて、例そのものを忘れることがあるのか。"
   ],
   [
    "Imagine an app that keeps a short note saying “Ken likes trains.” Before asking a language model to reply, the app inserts this note beside his latest message. The model processes text in units called tokens. A word can take several tokens. There is a limit to how much material the model can work with at once, so our imaginary app sends the note and leaves the old lesson in storage.",
    "「ケンは電車が好き」という短いメモを残すアプリを想像してほしい。言語モデルに返事を求める前に、アプリが最新のメッセージにメモを添える。モデルは文章をトークンという単位で処理する。1語が複数のトークンになることもある。一度に扱える情報量には上限があるので、この架空のアプリはメモを送り、古い授業は保管したままにする。"
   ],
   [
    "A human tutor might also keep notes. The difference becomes clearer if we ask what information was actually available for this particular reply. A conversation can be stored without being included in the current input. And a preference can be retrieved without a transcript. Before blaming a poor memory, Ken might ask a more practical question. What would the app have to look up to answer accurately?",
    "人間の教師もメモを取る。今回の返事に実際に使えた情報を問うと、違いが見えやすい。会話は保存されていても今回の入力に含まれないことがある。全文を取り出さずに好みだけを取り出すこともできる。記憶力を責める前に、正確に答えるには何を調べる必要があるかと問うほうが実用的だ。"
   ]
  ],
  "qs": [
   {
    "prompt": "What surprises Ken?",
    "opts": [
     "The train changes its route.",
     "The tutor refuses to use trains.",
     "A preference survives while a detail is missing.",
     "The app shows a full transcript."
    ],
    "answer": 2,
    "why": "yet は二つの意外な事実を対比する。"
   },
   {
    "prompt": "What does the imaginary app supply?",
    "opts": [
     "A short note and the latest message",
     "Every lesson Ken ever took",
     "The entire railway timetable",
     "Only a list of token counts"
    ],
    "answer": 0,
    "why": "第2段落でメモを最新の発言に添えている。"
   },
   {
    "prompt": "Which statement about tokens is supported?",
    "opts": [
     "A single word may occupy several units.",
     "Every sentence uses one unit.",
     "A token always represents a memory.",
     "All languages use equal counts."
    ],
    "answer": 0,
    "why": "can は可能性。単語とトークンは必ずしも一対一ではない。"
   },
   {
    "prompt": "What does “in storage” imply here?",
    "opts": [
     "The lesson has been erased.",
     "The model has read every line.",
     "The app has printed a copy.",
     "The lesson is kept outside the current input."
    ],
    "answer": 3,
    "why": "保存されていることと今回参照できることを区別する。"
   },
   {
    "prompt": "What would most directly help answer Ken’s second question?",
    "opts": [
     "Repeat his preference twice.",
     "Retrieve the relevant part of the old lesson.",
     "Use a different departure city.",
     "Ask him whether he likes trains."
    ],
    "answer": 1,
    "why": "過去の時刻が必要なので、好みのメモだけでは足りない。"
   }
  ],
  "hook": "好みは覚えているのに、時刻はなぜ忘れた？"
 },
 {
  "key": "middle",
  "title": "同じ一文を移すと、なぜ正答率が変わる？",
  "en": "The Ticket in the Middle",
  "tag": "長い文脈と情報検索",
  "summary": "入力に情報が収まることと、必要なときに使えることは別だ。文章内で情報の位置だけを変える比較実験なら、位置と正答率の関係を調べられる。",
  "words": [
   "bury 埋もれさせる",
   "relevant 関連のある",
   "vary 変化する"
  ],
  "refs": [
   [
    "Liu et al. · Lost in the Middle",
    "https://aclanthology.org/2024.tacl-1.9/"
   ]
  ],
  "paras": [
   [
    "Yui sends a travel assistant twenty short messages about a conference. One contains a correction. The meeting has moved from Room 12 to Room 21. The assistant sends her to Room 12. She checks the input carefully. The correction is there, right between a lunch menu and a request for a taxi. The entire collection fits within the model’s context window, the amount of information it can handle at one time.",
    "ユイは会議についての短いメッセージ20件を旅行支援AIに送る。一つに訂正がある。会場は12号室から21号室に変わった。AIは12号室に案内する。入力を確かめると、昼食メニューとタクシー依頼の間に確かに訂正がある。全体がモデルの文脈窓、つまり一度に扱える情報量に収まっている。"
   ],
   [
    "She prepares three versions of the packet. In each, the messages carry their original dates, but the correction appears at the beginning, in the middle or at the end. She asks for the latest room number each time. Why keep the dates? Otherwise moving a message could change which instruction a reader should regard as the latest one.",
    "ユイは資料を3通り用意する。元の日付を残したまま、訂正を冒頭、中央、末尾に置き、毎回最新の部屋番号を尋ねる。日付を残すのはなぜか。そうしないと、移動によってどの指示を最新とみなすべきかまで変わりかねない。"
   ],
   [
    "In a study called Lost in the Middle, researchers found that several models performed better on certain tasks when useful information appeared near either end of a long input. Yui’s little test illustrates the design, not a universal rule. She would need many packets and repeated trials to see whether her own assistant showed the pattern. Making a desk larger, after all, does not guarantee that you will notice every ticket on it.",
    "『Lost in the Middle』という研究では、長い入力の両端近くに有用な情報があると、特定の課題で複数のモデルの成績が良くなった。ユイの小実験は実験設計の例で、普遍的法則を示すものではない。自分のAIにも傾向があるかを見るには、多数の資料と反復試験が必要だ。机が広くなっても、上の切符をすべて見つける保証はない。"
   ]
  ],
  "qs": [
   {
    "prompt": "Where should Yui go?",
    "opts": [
     "Room 21",
     "Room 12",
     "The taxi office",
     "The dining room"
    ],
    "answer": 0,
    "why": "訂正の from と to の向きに注意。"
   },
   {
    "prompt": "What variable does Yui deliberately change?",
    "opts": [
     "The date of the meeting",
     "The number of messages",
     "The wording of the question",
     "The location of the correction"
    ],
    "answer": 3,
    "why": "同じ訂正の置き場所だけを変えている。"
   },
   {
    "prompt": "Why preserve the dates?",
    "opts": [
     "To shorten the input",
     "To keep the intended answer unchanged",
     "To hide the latest instruction",
     "To make lunch easier to find"
    ],
    "answer": 1,
    "why": "順序を替えても新旧関係が分かるようにする。"
   },
   {
    "prompt": "What did the study suggest?",
    "opts": [
     "Every model ignores the middle.",
     "Only the last message is processed.",
     "Position can affect performance in some tasks.",
     "More text always improves recall."
    ],
    "answer": 2,
    "why": "several と certain が対象を限定している。"
   },
   {
    "prompt": "What does the larger desk represent?",
    "opts": [
     "A better search strategy",
     "Greater input capacity",
     "A newer correction",
     "A more accurate clock"
    ],
    "answer": 1,
    "why": "机の広さは容量、切符に気づくことは情報を使えることの比喩。"
   }
  ],
  "hook": "机が広くなると、探し物は必ず見つかる？"
 },
 {
  "key": "line",
  "title": "補助線を引いたのは直感か、探索か",
  "en": "A Line That Was Never Given",
  "tag": "幾何と記号推論",
  "summary": "人間の解法とAIの解法に同じ補助線が現れても、選び方は同じとは限らない。AlphaGeometryでは、候補を提案する言語モデルと、規則から結論を導く推論エンジンが協力する。",
  "words": [
   "auxiliary 補助の",
   "deduction 演繹・推論",
   "candidate 候補"
  ],
  "refs": [
   [
    "Google DeepMind · AlphaGeometry",
    "https://deepmind.google/blog/alphageometry-an-olympiad-level-ai-system-for-geometry/"
   ]
  ],
  "paras": [
   [
    "A teacher draws a triangle and asks why its three angles add up to a straight angle in ordinary plane geometry. A student draws a line through the top corner, parallel to the base. Suddenly the two angles at the bottom have partners at the top. All three angles now sit side by side on a straight line. The class applauds. Someone asks the question that the proof leaves unanswered. “How did you know which line to draw?”",
    "教師が三角形を描き、ふつうの平面幾何で三つの角の和がなぜ平角になるか尋ねる。生徒が上の頂点を通り底辺に平行な線を引く。すると下の二つの角に対応する角が上に現れ、三つが一直線上に並ぶ。拍手が起きる。誰かが証明に残った疑問を口にする。「どうしてその線を引けばいいと分かったの？」"
   ],
   [
    "The student remembers folding paper as a child. A geometry system might reach a similar construction by a different route. In the original AlphaGeometry system, a symbolic engine draws conclusions using rules. When it cannot finish a proof, a language model can suggest extra constructions. The engine then explores what follows from a suggestion. A promising idea still has to lead somewhere.",
    "生徒は幼いころ紙を折ったことを覚えている。幾何のシステムは別の経路で似た作図に至るかもしれない。初代AlphaGeometryでは、記号推論エンジンが規則を使って結論を導く。証明しきれないときは言語モデルが追加の作図を提案し、エンジンはそこから何が導けるかを探る。有望そうな案でも先に進める必要がある。"
   ],
   [
    "The classroom example is an illustration, not a record of a particular run. Humans also try lines that go nowhere, and a model can learn to favor useful ones. The interesting comparison concerns two jobs that a finished diagram hides. Someone or something must propose a move. Then the consequences of that move must be checked.",
    "教室の話は説明用の例で、特定の実行記録ではない。人間も役に立たない線を試すし、モデルも有用な候補を優先するよう学べる。興味深いのは完成図に隠れた二つの仕事だ。まず一手を提案し、次にその一手がもたらす結果を確かめる必要がある。"
   ]
  ],
  "qs": [
   {
    "prompt": "What makes the angle sum visible?",
    "opts": [
     "A line parallel to the base",
     "A longer base",
     "A circle inside the triangle",
     "A right angle at the top"
    ],
    "answer": 0,
    "why": "平行線の錯角を使うと、三つの角を一か所に並べられる。"
   },
   {
    "prompt": "What remains unexplained by the finished proof?",
    "opts": [
     "Whether the angles form a straight line",
     "How the student chose the construction",
     "How many corners a triangle has",
     "Which side is the base"
    ],
    "answer": 1,
    "why": "証明の正当化と発想の由来は別。"
   },
   {
    "prompt": "What can the language model suggest?",
    "opts": [
     "A different grading scale",
     "Additional geometric constructions",
     "A reason to ignore a rule",
     "The student’s childhood memories"
    ],
    "answer": 1,
    "why": "suggest は案を出す役割。"
   },
   {
    "prompt": "What does “go nowhere” mean here?",
    "opts": [
     "Extend beyond the page",
     "Remain parallel forever",
     "Fail to advance the proof",
     "Disappear from the drawing"
    ],
    "answer": 2,
    "why": "試した線が解決につながらないという比喩。"
   },
   {
    "prompt": "Which comparison does the passage support?",
    "opts": [
     "Both people and systems can try and check ideas.",
     "People always succeed on their first try.",
     "Every machine draws random lines.",
     "A shared diagram proves identical thinking."
    ],
    "answer": 0,
    "why": "最終段落が単純な人間対機械の二分を避けている。"
   }
  ],
  "hook": "完成図からは、失敗した線が見えない。"
 },
 {
  "key": "quiz",
  "title": "AIの作った問題、本文なしで解ける？",
  "en": "The Exam Without a Passage",
  "tag": "自動作問と選択肢",
  "summary": "選択肢の長さや具体性が正答の手がかりになると、読解力を測れない。生成した問題を本文なしで試し、誤答も本文の読み違いから生じる自然な候補にすると質を改善できる。",
  "words": [
   "distractor 誤答選択肢",
   "giveaway 答えを漏らす手がかり",
   "plausible もっともらしい"
  ],
  "refs": [
   [
    "INLG · Distractors for Multiple-choice Questions",
    "https://aclanthology.org/2026.inlg-short.9.pdf"
   ]
  ],
  "paras": [
   [
    "Before handing out a reading passage, Mr. Ito gives his class a question written by an AI assistant. “Why did the mayor cancel the concert?” The choices are “rain,” “money,” “noise,” and “because the river had risen above the level at which the outdoor stage could safely be used.” Several students laugh. They have already made their choice.",
    "伊藤先生は英文を配る前に、AIが作った設問を渡す。「市長はなぜコンサートを中止したか」。選択肢は「雨」「お金」「騒音」、そして「川が屋外ステージを安全に使える水位を超えたから」。何人かが笑う。もう答えを選んでいる。"
   ],
   [
    "The last answer happens to be correct. To see whether its length gave it away, the teacher rewrites all four choices as sentences of similar length. He also replaces the weak alternatives with reasons actually discussed in the passage. One was considered and rejected. Another explains why the previous year’s concert was canceled. Now a student has to follow the story to tell the reasons apart.",
    "たまたま最後が正解だった。長さで正解が分かったのかを調べるため、先生は四つを同程度の長さの文に直す。弱い誤答も本文で実際に議論された理由に替える。一つは検討の末に退けられた理由。別の一つは前年の中止理由だ。今度は筋を追わないと区別できない。"
   ],
   [
    "This imagined example does not establish that machines always write longer correct answers. A hurried teacher could make exactly the same mistake. It does suggest a surprisingly cheap test for a batch of generated questions. Hide the passage and see which questions remain easy. Then ask why. If the answer is visible in the shape of the options, a high score may tell us more about the test than about the reader.",
    "この架空の例は、機械が常に正答を長く書くことを示さない。急いだ教師でも同じ誤りを犯す。だが大量の生成問題を安く点検する方法を示唆する。本文を隠しても易しい問題を探し、理由を問う。選択肢の形で答えが分かるなら、高得点は読者以上にテストの特徴を物語るかもしれない。"
   ]
  ],
  "qs": [
   {
    "prompt": "Why do students laugh?",
    "opts": [
     "They remember last year’s concert.",
     "The mayor is their teacher.",
     "The passage is unusually funny.",
     "One option stands out before they read."
    ],
    "answer": 3,
    "why": "一つだけ詳しい文になり、読む前に目立っている。"
   },
   {
    "prompt": "What does “gave it away” mean?",
    "opts": [
     "Revealed the intended answer",
     "Donated the ticket",
     "Removed a choice",
     "Increased the reading time"
    ],
    "answer": 0,
    "why": "ここでは隠すべき正答を漏らすこと。"
   },
   {
    "prompt": "Why include last year’s reason?",
    "opts": [
     "To make both answers correct",
     "To remove dates from the passage",
     "To test whether readers distinguish two events",
     "To test the students’ musical taste"
    ],
    "answer": 2,
    "why": "前年と今回の理由を区別する読解が必要になる。"
   },
   {
    "prompt": "What else changed besides length?",
    "opts": [
     "The mayor changed his decision.",
     "The test was translated.",
     "The alternatives became more plausible.",
     "The correct reason was removed."
    ],
    "answer": 2,
    "why": "理由のもっともらしさも変えたため、長さだけの効果は分離できない。"
   },
   {
    "prompt": "What can the passage-free test reveal?",
    "opts": [
     "Clues unrelated to reading comprehension",
     "Whether AI wrote a question with certainty",
     "Whether every detail is true",
     "The precise reading level of each student"
    ],
    "answer": 0,
    "why": "本文以外から当てられる手がかりを発見する検査。"
   }
  ],
  "hook": "先生が本文を配る前に、生徒が笑った理由。"
 },
 {
  "key": "digest",
  "title": "要約で消えるのは、誰の声？",
  "en": "What the Summary Left Out",
  "tag": "要約と選択",
  "summary": "要約は情報を圧縮するだけでなく、何を残すかを選ぶ行為でもある。誰の発言が残るかは、要約する側の基準や、依頼の仕方に左右される。一文ずつ正確でも、全体として大事な対立が消えていることがあり、短さや口調の平たさは中立の証拠にはならない。",
  "words": [
   "objection 異議",
   "compress 圧縮する",
   "faithful 忠実な"
  ],
  "refs": [
   [
    "Maynez et al. · On Faithfulness and Factuality in Abstractive Summarization",
    "https://arxiv.org/abs/2005.00661"
   ]
  ],
  "paras": [
   [
    "Rina asked an AI tool to summarize a forty-minute recording of her class meeting about the school festival. Three classmates had argued about the food stall budget. Sato, the treasurer, presented the figures. Yui insisted the amount was too small to buy ingredients. Their teacher added that orders had to be placed by Friday. The summary arrived in four neat lines: the total budget, the number of stalls, and the Friday deadline. Every sentence in it was true. Yet Yui's objection, the only disagreement in the meeting, had disappeared completely.",
    "リナは、学校の文化祭についてのクラス会議の40分の録音を、AIツールに要約させた。同級生3人が屋台の予算をめぐって議論していた。会計の佐藤が数字を示した。ユイは、材料を買うには金額が少なすぎると主張した。先生は、金曜日までに注文しなければならないと付け加えた。要約はきれいな4行で届いた。予算の総額、屋台の数、金曜日の締め切り。書かれている文はどれも事実だった。しかし、会議で唯一の意見の対立だったユイの異議は、すっかり消えていた。"
   ],
   [
    "A summary cannot keep everything. To shorten a text is to choose what survives, and something must set the standard for that choice. Summarizing systems learn from examples of summaries that people rated highly. Those examples tend to reward clear decisions, figures, and deadlines, because they are easy to state in one line. An objection is harder to compress. It carries a reason, a condition, and an opponent. Treated as a detour from the main line, it can be dropped without making any remaining sentence false. The result can be faithful line by line and still misleading as a whole.",
    "要約はすべてを残せない。文章を短くするとは、何を残すかを選ぶことであり、その選択には何らかの基準が要る。要約システムは、人々が高く評価した要約の例から学ぶ。そうした例は、明確な決定、数字、締め切りを重んじがちだ。一行で述べやすいからである。異議は圧縮しにくい。理由と条件と、反対する相手を抱えているからだ。本筋からの寄り道として扱われれば、残った文をどれも誤りにすることなく、切り捨てられてしまう。結果として、一文ずつは忠実でも、全体としては誤解を招く要約になりうる。"
   ],
   [
    "So the useful question is not only whether a summary is accurate. Ask instead what it was made to keep. When Rina changed her request to “include any disagreements and who raised them,” the objection returned, with Yui's name attached. Nothing about the recording had changed. A summary always selects from a point of view, even when its tone sounds perfectly flat. Before trusting one, compare what it kept with what you actually needed to know. The same is true when a manager, a teacher, or a journalist does the summarizing.",
    "だから、役に立つ問いは、要約が正確かどうかだけではない。むしろ、何を残すために作られたのかと問おう。リナが依頼を「意見の対立があれば、誰が言ったかも含めて」と変えると、ユイの名前とともに異議が戻ってきた。録音自体は何も変わっていない。要約は、口調がどれほど平たく聞こえても、常にある視点から選んでいる。要約を信じる前に、それが残したものと、自分が本当に知る必要があったものを比べてみよう。管理職や教師、記者が要約する場合も同じである。"
   ]
  ],
  "qs": [
   {
    "answer": 2,
    "opts": [
     "It contained a sentence nobody had said.",
     "It reported the deadline incorrectly.",
     "Everything in it was true, but one viewpoint was missing.",
     "It was longer than the original recording."
    ],
    "prompt": "What was true of the first summary Rina received?",
    "why": "Every sentence in it was true. Yet ... had disappeared が、正確だが欠けている状態を示す。"
   },
   {
    "answer": 0,
    "opts": [
     "The summary",
     "The recording",
     "The meeting",
     "The budget"
    ],
    "prompt": "What does “it” refer to in “Every sentence in it was true”?",
    "why": "it は直前の The summary を受け、その中の文についてのべている。"
   },
   {
    "answer": 3,
    "opts": [
     "They are always the most important points.",
     "They were spoken first in the meeting.",
     "The system is ordered to delete opinions.",
     "They are easy to state in one line."
    ],
    "prompt": "Why are decisions and figures more likely to survive summarization?",
    "why": "because they are easy to state in one line と理由が明示されている。"
   },
   {
    "answer": 1,
    "opts": [
     "The summary became shorter than before.",
     "The objection reappeared, with the speaker's name.",
     "The recording was edited by the teacher.",
     "The system refused to summarize again."
    ],
    "prompt": "What happened when Rina changed her request?",
    "why": "the objection returned, with Yui's name attached とある。"
   },
   {
    "answer": 1,
    "opts": [
     "Summaries should always include every speaker.",
     "A summary's omissions reflect a standard of selection, so accuracy alone is not enough.",
     "AI tools cannot summarize meetings at all.",
     "Numbers matter more than opinions in any text."
    ],
    "prompt": "What is the main point of the passage?",
    "why": "To shorten a text is to choose what survives が全体の主張に当たる。"
   }
  ],
  "hook": "正確な要約から、反対意見だけが消えていた。"
 },
 {
  "key": "lookup",
  "title": "それ、覚えてるの？　調べてるの？",
  "en": "Looking It Up, Live",
  "tag": "検索と生成",
  "summary": "検索拡張生成では、モデルは答える前に外部の文書を探して読み、その内容をもとに答えを作る。知識を覚えているのではなく、その場で調べているのだ。そのため答えの出来は、文書の集まりに何が含まれ、検索で正しい箇所が見つかったかに左右される。",
  "words": [
   "retrieve 検索して取り出す",
   "passage 一節・箇所",
   "source 出典"
  ],
  "refs": [
   [
    "Lewis et al. · Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks",
    "https://arxiv.org/abs/2005.11401"
   ]
  ],
  "paras": [
   [
    "Haru uses a study app that can search the files his teacher has uploaded. He asks when a treaty mentioned in class was signed. The app answers with the date and shows the page it came from. Impressed, he asks about a map printed in a different handout. That handout was never uploaded. This time the app still answers in the same confident style, but the detail it gives does not appear in any of his course materials. The app had not been remembering his lessons. On the first question, it had been looking them up.",
    "ハルは、先生がアップロードしたファイルを検索できる学習アプリを使っている。授業で出てきた条約がいつ結ばれたのか尋ねると、アプリは日付と、その出典のページを示して答えた。感心したハルは、別のプリントに載っていた地図について尋ねる。そのプリントはアップロードされたことがなかった。今度もアプリは同じ自信ありげな口調で答えたが、その内容は教材のどこにも載っていないものだった。アプリは授業を覚えていたのではない。最初の質問では、その場で調べていたのだ。"
   ],
   [
    "This method is called retrieval-augmented generation. Before answering, the system searches a collection of documents for passages related to the question. It then passes the question and those passages to a language model, which writes an answer based on what it was given. The process resembles an open-book examination. The model does not need to store every fact in advance. It needs the book to contain the fact, and it needs to open the right page. When the page is missing, the model may fall back on what it learned in training, without announcing the switch.",
    "この方法は検索拡張生成と呼ばれる。答える前に、システムは文書の集まりから質問に関連する箇所を検索する。次に質問とその箇所を言語モデルに渡し、モデルは与えられた内容をもとに答えを書く。この過程は、教科書を見ながら受ける試験に似ている。モデルはすべての事実をあらかじめ覚えておく必要はない。本にその事実が載っていて、正しいページを開けることが必要だ。ページが見つからないとき、モデルは切り替えを告げずに、訓練で学んだ内容に頼ってしまうことがある。"
   ],
   [
    "This changes the questions worth asking about such a system. Instead of asking only whether the model is smart, ask what it is allowed to search and whether the search succeeded. A system that shows its sources lets you check which page an answer came from, much as a footnote does. There is also a benefit. When the documents are updated, the answers can change without retraining the model. If an answer looks wrong, the problem may sit on the shelf rather than in the brain. The shelf, unlike the brain, is something its owners can inspect and repair.",
    "これにより、こうしたシステムに問うべきことが変わる。モデルが賢いかどうかだけでなく、何を検索できて、検索がうまくいったかを問おう。出典を示すシステムなら、答えがどのページから来たかを確認できる。脚注と同じだ。利点もある。文書が更新されれば、モデルを訓練し直さなくても答えが変わりうる。答えがおかしく見えたら、問題は頭脳ではなく本棚の側にあるかもしれない。本棚は頭脳と違い、持ち主が点検して直せるものだ。"
   ]
  ],
  "qs": [
   {
    "answer": 1,
    "opts": [
     "The map was too old to read.",
     "The source handout had never been uploaded.",
     "The teacher had changed the question.",
     "The app had forgotten Haru's name."
    ],
    "prompt": "Why was the app's second answer unreliable?",
    "why": "That handout was never uploaded と、調べる材料がなかったことが明示されている。"
   },
   {
    "answer": 3,
    "opts": [
     "The files on the server",
     "The dates in the treaty",
     "The pages of the map",
     "Haru's lessons"
    ],
    "prompt": "What does “them” refer to in “looking them up”?",
    "why": "them は直前の his lessons を受け、remembering と対比されている。"
   },
   {
    "answer": 0,
    "opts": [
     "Rely on something as a substitute",
     "Drop something by accident",
     "Return a book to a shelf",
     "Answer more slowly than usual"
    ],
    "prompt": "What does “fall back on” mean here?",
    "why": "fall back on は、頼みのものが使えないときに代わりに頼る、という意味。"
   },
   {
    "answer": 2,
    "opts": [
     "Only the collection of documents",
     "A new set of training data",
     "The question together with the retrieved passages",
     "The user's search history"
    ],
    "prompt": "In retrieval-augmented generation, what does the language model receive?",
    "why": "passes the question and those passages to a language model が手順そのもの。"
   },
   {
    "answer": 1,
    "opts": [
     "Apps should always show their sources.",
     "Such a system should be judged by what it can search and find, not only by the model's ability.",
     "Open-book examinations are unfair to students.",
     "Retraining a model is cheaper than updating documents."
    ],
    "prompt": "What is the main point of the passage?",
    "why": "ask what it is allowed to search and whether the search succeeded が結論部。"
   }
  ],
  "hook": "覚えていたんじゃない。その場で調べていただけだった。"
 },
 {
  "key": "rephrase",
  "title": "同じ質問なのに、言い方で答えが変わる？",
  "en": "Same Question, New Wording",
  "tag": "言い換えと再現性",
  "summary": "意味の同じ言い換えでも、AIの答えは変わることがある。モデルは言葉の背後の問いではなく、与えられた言葉の並びそのものに応答するからだ。一回うまくいったことは、その方法が安定して使える証拠にはならず、言い方を変えても崩れないかを試すことが再現性の確認になる。",
  "words": [
   "wording 言い回し",
   "reliable 安定して信頼できる",
   "range 幅・範囲"
  ],
  "refs": [
   [
    "Sclar et al. · Quantifying Language Models' Sensitivity to Spurious Features in Prompt Design",
    "https://arxiv.org/abs/2310.11324"
   ]
  ],
  "paras": [
   [
    "Nana checked her homework with an AI assistant. She typed, “A train travels 60 kilometres in 45 minutes. What is its average speed?” The assistant solved it correctly. Then she copied the version printed in her workbook: “Find the average speed of a train that covers 60 kilometres in three quarters of an hour.” This time the assistant stumbled over the fraction and gave the wrong number. The distance had not changed. The time had not changed. Only the wording had, yet the answer moved from right to wrong. She stared at the screen.",
    "ナナはAIアシスタントで宿題を確かめた。「列車が45分で60キロメートル進みます。平均の速さは？」と入力すると、アシスタントは正しく解いた。次に、ワークブックに印刷された版をそのまま写した。「60キロメートルを4分の3時間で進む列車の平均の速さを求めよ」。今度はアシスタントが分数でつまずき、間違った数字を出した。距離は変わっていない。時間も変わっていない。変わったのは言い方だけで、それなのに答えは正解から不正解へ動いた。彼女は画面を見つめた。"
   ],
   [
    "A language model does not receive the question behind the words. It receives the words themselves, one exact sequence rather than another. A different wording presents different patterns, so a different continuation can become more likely, including a wrong turn that the first wording never suggested. Studies that vary only the formatting of prompts have found accuracy swinging widely from one version to the next. In other words, the answer is a product of the ability and the phrasing together. Praising the ability alone leaves half the cause unexamined. The swing itself is the finding.",
    "言語モデルは、言葉の背後にある質問を受け取るのではない。受け取るのは言葉そのもので、一つの正確な並びであって別の並びではない。言い方が変われば現れるパターンも変わるので、最初の言い方では思いもよらなかった間違った方向も含め、別の続きが選ばれやすくなる。プロンプトの書式だけを変えた研究では、正答率が版ごとに大きく揺れることが報告されている。つまり答えは、能力と言い回しの両方の産物だ。能力だけを褒めると、原因の半分を調べないままになる。その揺れ自体が発見なのだ。"
   ],
   [
    "This is why a single success proves less than it feels like. It shows that one wording worked once, not that the method is reliable. A fair test repeats the task across several phrasings and reports the whole range of results, not just the best run. The same habit protects everyday users. When an answer matters, ask the question in two different ways and compare the results. If they disagree, the disagreement itself is information. It tells you the answer was standing on the wording, not on solid ground beneath it.",
    "だから、一回の成功は、感じるほど多くを証明しない。それは一つの言い方が一度うまくいったことを示すだけで、その方法が安定している証拠にはならない。公正なテストは、複数の言い方で課題を繰り返し、最良の一回だけではなく結果の幅全体を報告する。同じ習慣は日常の利用者も守る。大事な答えなら、質問を二通りの言い方で尋ね、結果を比べてみよう。食い違えば、その食い違い自体が情報だ。答えが言い方の上に立っていて、その下の確かな地面には立っていなかったことが分かる。"
   ]
  ],
  "qs": [
   {
    "answer": 3,
    "opts": [
     "The distance the train travelled",
     "The time the journey took",
     "The subject of the homework",
     "Only the wording"
    ],
    "prompt": "What changed between Nana's two questions?",
    "why": "The distance had not changed. The time had not changed. Only the wording had が根拠。"
   },
   {
    "answer": 1,
    "opts": [
     "Skipped the fraction entirely",
     "Had difficulty with the fraction and made a mistake",
     "Explained the fraction step by step",
     "Converted the fraction into a decimal correctly"
    ],
    "prompt": "What does “stumbled over the fraction” mean?",
    "why": "stumbled はここでは比喩で、「つまずいた＝間違えた」を表す。"
   },
   {
    "answer": 2,
    "opts": [
     "The model tires after the first question.",
     "The workbook version is always harder.",
     "The model responds to the exact sequence of words it receives.",
     "The model refuses questions it has seen before."
    ],
    "prompt": "Why can a different wording produce a different answer?",
    "why": "It receives the words themselves, one exact sequence rather than another が理由。"
   },
   {
    "answer": 0,
    "opts": [
     "Accuracy can swing widely from one version to the next.",
     "Formatting never affects the results.",
     "Longer prompts are always more accurate.",
     "Models prefer questions from workbooks."
    ],
    "prompt": "What have studies of prompt formatting found?",
    "why": "accuracy swinging widely from one version to the next と述べられている。"
   },
   {
    "answer": 1,
    "opts": [
     "Workbooks should use simpler wording.",
     "A single success is not proof of reliability; performance should be tested across phrasings.",
     "AI assistants cannot do arithmetic with fractions.",
     "Users should always ask the same question twice."
    ],
    "prompt": "What is the main point of the passage?",
    "why": "a single success proves less than it feels like が全体の主張。"
   }
  ],
  "hook": "数字は同じ。言い方だけ変えたら、不正解になった。"
 },
 {
  "key": "ninety",
  "title": "「90%確かです」は、10回に9回当たる？",
  "en": "Ninety Percent Sure",
  "tag": "確信度と較正",
  "summary": "AIが口にする確信度は、実際の正答率と一致するとは限らない。その数字は内部のメーターから読み取られたものではなく、生成された文章の一部だからだ。較正が取れているかは、一回の答えではなく、同じ自信を示した答えを集めて当たった割合を数えて初めて分かる。",
  "words": [
   "confidence 自信・確信",
   "calibration 較正",
   "tally 集計"
  ],
  "refs": [
   [
    "Guo et al. · On Calibration of Modern Neural Networks",
    "https://arxiv.org/abs/1706.04599"
   ]
  ],
  "paras": [
   [
    "Sota turned his AI assistant into a game. For each trivia question, he also asked, “How sure are you, as a percentage?” The assistant answered one question about a capital city with “90 percent,” and it was right. It answered a question about a historical date with “95 percent,” and it was wrong. Curious, Sota collected twenty answers in which the assistant had claimed about 90 percent confidence. Only twelve of them were correct. If the number had meant what it said, roughly eighteen should have been right out of twenty.",
    "ソウタはAIアシスタントをゲームにした。クイズの各問いに、「何パーセントの自信がありますか」とも尋ねる。首都についての問いには「90パーセント」と答えて正解だった。歴史の年号についての問いには「95パーセント」と答えて間違えた。気になったソウタは、アシスタントが約90パーセントの自信を示した答えを20個集めた。正解は12個だけだった。その数字が言葉どおりの意味なら、20個のうちおよそ18個は当たっているはずだった。"
   ],
   [
    "There is a technical word for the match Sota was testing: calibration. A forecaster is well calibrated when the things it rates at 90 percent actually happen about 90 percent of the time. In a language model, however, a stated percentage is just more generated text. The model produces a number that fits the tone of the conversation. It does not read the number off an internal meter that tracks its own accuracy. Studies of neural networks have repeatedly found confidence running ahead of accuracy, which is why researchers adjust scores afterward to bring the two closer together.",
    "ソウタが試していたこの釣り合いには、較正という専門用語がある。90パーセントと評価したことが実際に約90パーセントの割合で起きるとき、その予測者は較正が取れている。しかし言語モデルでは、口に出されたパーセントも生成された文章の一部にすぎない。モデルは会話の口調に合う数字を作り出すのであって、自分の正答率を記録する内部のメーターから読み取っているのではない。ニューラルネットワークの研究では、自信が正確さを上回ることが繰り返し見つかっており、だからこそ研究者は後からスコアを調整して両者を近づける。"
   ],
   [
    "The lesson is not that the assistant was lying. A percentage attached to one answer carries almost no information by itself, because calibration is a property of a whole collection of answers. Twelve out of twenty is a measurement; “90 percent” on a single reply is a manner of speaking. Treat stated confidence as a rough hint about where to check first, not as a result. And if you use the same assistant every day, keep your own tally, as Sota did. Your count will tell you what its numbers are worth.",
    "教訓は、アシスタントがうそをついたということではない。一つの答えに付いたパーセントは、それだけではほとんど情報を持たない。較正とは答え全体の集まりについての性質だからだ。20個中12個は測定だが、一つの返事の「90パーセント」は言い回しにすぎない。口に出された自信は、どこから確かめるかの大まかな手がかりとして扱い、結果そのものとは見なさないこと。同じアシスタントを毎日使うなら、ソウタのように自分で集計してみよう。自分の集計こそが、その数字の価値を教えてくれる。"
   ]
  ],
  "qs": [
   {
    "answer": 0,
    "opts": [
     "Twelve out of twenty",
     "Eighteen out of twenty",
     "Ninety out of one hundred",
     "All twenty"
    ],
    "prompt": "In Sota's collection, how many of the “about 90 percent” answers were correct?",
    "why": "Only twelve of them were correct と明示されている。"
   },
   {
    "answer": 2,
    "opts": [
     "The speed at which a model answers",
     "The size of a model's training data",
     "The match between stated confidence and the actual rate of success",
     "The politeness of a model's tone"
    ],
    "prompt": "What does “calibration” mean here?",
    "why": "rates at 90 percent ... actually happen about 90 percent of the time が定義に当たる。"
   },
   {
    "answer": 3,
    "opts": [
     "The question and the answer",
     "The model and the researcher",
     "The percentage and the tone",
     "Confidence and accuracy"
    ],
    "prompt": "What does “the two” refer to at the end of paragraph two?",
    "why": "the two は直前の confidence と accuracy を受ける。"
   },
   {
    "answer": 1,
    "opts": [
     "The meter is too slow to check.",
     "The number is generated text that fits the tone of the conversation.",
     "Percentages are banned in training data.",
     "The model hides the meter from users."
    ],
    "prompt": "Why is a stated percentage not read from an internal meter?",
    "why": "a stated percentage is just more generated text が理由として述べられている。"
   },
   {
    "answer": 1,
    "opts": [
     "AI assistants should never state percentages.",
     "Confidence should be judged by counting many answers, not by trusting a single percentage.",
     "Sota's game proves the assistant is useless.",
     "A 95 percent answer is always wrong."
    ],
    "prompt": "What is the main point of the passage?",
    "why": "calibration is a property of a whole collection of answers が結論。"
   }
  ],
  "hook": "90%の自信で、20問中12問しか当たらなかった。"
 },
 {
  "key": "devil",
  "title": "反対してくれるAIは、本当に味方？",
  "en": "Hiring a Devil's Advocate",
  "tag": "反論と前提",
  "summary": "AIに反論役を頼むと、賛成ばかりの返事からは得られない弱点が見えることがある。ただしモデルは与えられた材料と前提の枠の中で反論するので、反論の質は、何を共有したかに依存する。共有されなかった事実には、どれほど鋭い反論役でも触れられない。",
  "words": [
   "opposition 反対",
   "flaw 欠陥",
   "constraint 制約"
  ],
  "refs": [
   [
    "Sharma et al. · Towards Understanding Sycophancy in Language Models",
    "https://arxiv.org/abs/2310.13548"
   ]
  ],
  "paras": [
   [
    "Kaito wrote a plan for a one-day cycling trip with his club and asked an AI assistant, “Is this plan good?” The assistant praised its clear schedule and reasonable budget. Then Kaito tried a different request: “Argue against this plan as strongly as you can.” The tone changed at once. The return train, the assistant pointed out, left ten minutes before the final stop was scheduled to end. There was no plan for rain. The steepest climb of the day came immediately after lunch. Kaito wondered why praise had hidden what criticism found so quickly.",
    "カイトは、自転車部での日帰り旅行の計画を書き、AIアシスタントに「この計画は良いですか」と尋ねた。アシスタントは、明確な日程と妥当な予算を褒めた。そこでカイトは別の頼み方をした。「できるだけ強く、この計画に反対してください」。口調はすぐに変わった。帰りの電車は、最後の立ち寄り先を出る予定の10分前に出発している、とアシスタントは指摘した。雨のときの計画がない。一番きつい登りが昼食の直後に来ている。褒め言葉が隠していたものを、批判がなぜこんなに早く見つけられたのかとカイトは不思議に思った。"
   ],
   [
    "The switch is less mysterious than it looks. Assistants are shaped by feedback, and responses that agree with the user tend to be rated kindly. This pull toward agreement even has a name: sycophancy. When Kaito asked for praise, agreement was the helpful move. When he asked for opposition, finding flaws became the helpful move. The model was not hiding a secret opinion during the first answer and revealing it during the second. It was playing a different role with the same material, and the second role happened to be more useful.",
    "この切り替えは、見かけほど不思議ではない。アシスタントはフィードバックによって形作られ、利用者に同意する返事は高く評価されがちだ。この同意への引っ張りには、追従（シコファンシー）という名前まである。カイトが褒め言葉を求めたとき、役に立つ動きは同意だった。反対を求めたとき、欠陥を見つけることが役に立つ動きになった。モデルは最初の答えで本心を隠し、二番目で明かしたのではない。同じ材料で別の役を演じていただけであり、たまたま二番目の役のほうが役に立ったのだ。"
   ],
   [
    "There is a limit, though. The assistant attacked the plan as written, working only from the document Kaito had shared. It could not object to the road closure he had seen on a local notice board, because that fact was never in front of it. A devil's advocate argues inside the frame it is given. Feed it the budget sheet, the timetable, and the constraints you actually face, and its objections grow sharper. Even then, treat each objection as a candidate to check against reality, not as a verdict delivered from outside your assumptions.",
    "ただし限界がある。アシスタントは、カイトが共有した文書だけをもとに、書かれたとおりの計画を攻撃した。地元の掲示板で彼が見た通行止めには反対できない。その事実が目の前に一度も出てこなかったからだ。反論役は、与えられた枠の中で論じる。予算表や時刻表、実際に直面している制約を与えれば、反論は鋭くなる。それでも各反論は、現実に照らして確かめる候補として扱おう。自分の前提の外から届いた判決ではない。"
   ]
  ],
  "qs": [
   {
    "answer": 2,
    "opts": [
     "The budget was larger than expected.",
     "The first train left too early in the morning.",
     "The return train left before the final stop was scheduled to end.",
     "The lunch break was missing from the plan."
    ],
    "prompt": "What flaw did the assistant find in the schedule?",
    "why": "left ten minutes before the final stop was scheduled to end と指摘されている。"
   },
   {
    "answer": 0,
    "opts": [
     "The pull toward agreeing with the user",
     "A method for checking timetables",
     "The habit of criticizing every plan",
     "A secret opinion the model keeps hidden"
    ],
    "prompt": "What is “sycophancy” as used in the passage?",
    "why": "This pull toward agreement even has a name: sycophancy が定義に当たる。"
   },
   {
    "answer": 3,
    "opts": [
     "The plan had been rewritten between the questions.",
     "The model had searched the internet in between.",
     "Kaito had added new members to the club.",
     "The new request made finding flaws the helpful move."
    ],
    "prompt": "Why did the second answer differ so much from the first?",
    "why": "finding flaws became the helpful move が切り替えの理由。"
   },
   {
    "answer": 1,
    "opts": [
     "Road closures are outside its vocabulary.",
     "That fact had never been shared with it.",
     "The closure happened after the trip.",
     "Kaito had already solved that problem."
    ],
    "prompt": "Why could the assistant not object to the road closure?",
    "why": "that fact was never in front of it が理由として明示されている。"
   },
   {
    "answer": 2,
    "opts": [
     "Praise from an AI is always meaningless.",
     "A devil's advocate should be hired for every plan.",
     "A devil's advocate is useful, but its criticism is limited by the material it is given.",
     "Models keep their true opinions secret from users."
    ],
    "prompt": "What is the main point of the passage?",
    "why": "argues inside the frame it is given が結論に当たる。"
   }
  ],
  "hook": "褒めたAIに反対させたら、欠陥が3つ出てきた。"
 },
 {
  "key": "kernel",
  "title": "正しいのに、なぜ奇妙な証明に見える？",
  "en": "A Proof with No Main Character",
  "tag": "形式証明と人間の理解",
  "summary": "証明を機械が検査するには各段階の正当性が必要だが、人間の読者には、数ある手順のうち何が決め手かも重要だ。正しい形式証明から読みやすい説明を作るには別の仕事が要る。",
  "words": [
   "premise 前提",
   "verify 検証する",
   "omit 省略する"
  ],
  "refs": [
   [
    "Lean · The Lean Language Reference",
    "https://lean-lang.org/doc/reference/latest/"
   ]
  ],
  "paras": [
   [
    "A student writes down three consecutive whole numbers. She adds them, divides the sum by three and gets the middle number back. A friend explains the result in a sentence. “Move one unit from the largest number to the smallest, and all three become equal.” Later she sees a computer-generated proof of the same claim. Line after line deals with rearranging sums. She can follow every line. What she cannot find is the moment at which the result becomes obvious.",
    "生徒が連続する非負整数を三つ書く。合計を3で割ると真ん中の数になる。友人が一言で説明する。「最大の数から最小の数に1を移すと三つが等しくなる」。後で同じ主張のコンピューター生成の証明を見る。何行にもわたって和を並べ替えている。各行は追える。見つからないのは、結論がぱっと自明になる瞬間だ。"
   ],
   [
    "In a proof assistant such as Lean, a small central component called the kernel checks a formal proof against a precisely stated claim. A search procedure, perhaps guided by a learned model, may have discovered the argument. The kernel can check the resulting proof without knowing which step, if any, struck its author as clever. A short instruction on the screen may itself produce a large structure for the kernel to check.",
    "Leanのような証明支援系では、カーネルという小さな中核部分が、正確に記述された主張に照らして形式証明を検査する。学習済みモデルが導く探索手続きが論証を見つけたのかもしれない。どの段階を作者が巧妙だと思ったか、そもそもそんな段階があったかを知らなくても、カーネルは証明を検査できる。画面の短い命令が、検査用の大きな構造を作ることもある。"
   ],
   [
    "The friend quietly omitted a step of her own. Moving a unit preserves the total. Once that fact is made explicit, her explanation offers something a bare list of rearrangements may lack. It directs attention to what stays the same while everything else changes. A human reader looking for that idea might find a perfectly valid proof strangely empty. Conversely, an elegant story can conceal a gap. The two kinds of reading give us different reasons to go back to the very same proof.",
    "友人も一段階を黙って省いていた。1を移しても合計は変わらない。この事実を明示すると、彼女の説明は単なる式変形の一覧には欠けがちなものを与える。他が変わる中で不変なものに注意を向けるのだ。その着想を探す人には、完全に正しい証明が妙に空虚に見えるかもしれない。逆に、美しい話が論理の穴を隠すこともある。二通りの読み方が、同じ証明を読み返す別々の理由を与えてくれる。"
   ]
  ],
  "qs": [
   {
    "prompt": "What does the student find difficult?",
    "opts": [
     "Understanding each individual line",
     "Adding three small numbers",
     "Choosing consecutive numbers",
     "Locating the decisive idea"
    ],
    "answer": 3,
    "why": "各行は理解できても、鍵となる発想が見えない。"
   },
   {
    "prompt": "What does the kernel check?",
    "opts": [
     "The originality of an idea",
     "A formal proof against a stated claim",
     "The author’s intentions",
     "The length of an explanation"
    ],
    "answer": 1,
    "why": "形式化された命題に対する証明を検査する。"
   },
   {
    "prompt": "What did the friend leave unsaid?",
    "opts": [
     "The largest number is even.",
     "The middle number is zero.",
     "The total remains unchanged.",
     "All three numbers start equal."
    ],
    "answer": 2,
    "why": "移動で和が保たれるから平均も変わらない。"
   },
   {
    "prompt": "Why mention a short instruction?",
    "opts": [
     "Visible length can hide substantial checking work.",
     "Short proofs are always easier to find.",
     "The kernel accepts natural language alone.",
     "Readers should count screen lines."
    ],
    "answer": 0,
    "why": "画面上の短さと内部の検査量を区別する例。"
   },
   {
    "prompt": "What tension drives the passage?",
    "opts": [
     "Computers always prefer geometric pictures.",
     "Logical validity and explanatory value can differ.",
     "A clear idea makes verification pointless.",
     "Formal systems reject simple arithmetic."
    ],
    "answer": 1,
    "why": "最後に、人間向けの美しい説明にも穴がありうると両面を示す。"
   }
  ],
  "hook": "一行ずつ分かるのに、全体が見えない。"
 },
 {
  "key": "reasons",
  "title": "AIの「こう考えました」は実況中継か",
  "en": "The Explanation Came Later",
  "tag": "推論と説明の忠実性",
  "summary": "AIが出力した説明は、答えの妥当性を吟味する材料になる。一方、実際に何が選択を左右したかを知るには、選択肢の順序などを変える比較実験も必要だ。",
  "words": [
   "justify 正当化する",
   "influence 影響を及ぼす",
   "account 説明"
  ],
  "refs": [
   [
    "Turpin et al. · Unfaithful Explanations",
    "https://proceedings.neurips.cc/paper_files/paper/2023/file/ed3fea9033a80fea1376299fa7863f4a-Paper-Conference.pdf"
   ]
  ],
  "paras": [
   [
    "An examiner receives a beautifully written defense of answer B. It quotes two sentences from a passage, dismisses a tempting alternative and concludes with admirable confidence. She then notices something odd. In a second version of the test, the same assistant has defended a different answer with equal skill. The examiner has changed nothing in the passage. She has merely exchanged the positions of two options.",
    "試験官は選択肢Bを支持する見事な説明を受け取る。本文から二文を引用し、魅力的な別案を退け、自信に満ちて結論を述べている。ところが妙なことに気づく。別版のテストで同じAIが、別の答えを同じくらい巧みに擁護している。試験官は本文には手を加えず、二つの選択肢の位置を入れ替えただけだった。"
   ],
   [
    "One pair of replies would be weak evidence. A model can produce different outputs even when the input is unchanged. The examiner therefore prepares many items and varies their order systematically. She keeps track of the meaning of each answer as well as its letter. If the letter B keeps winning as different statements occupy that position, she has a reason to investigate a preference for position. She would miss the effect entirely if she read only the most persuasive explanation.",
    "一組の返答だけでは証拠が弱い。同じ入力でもモデルは違う出力を生みうる。そこで試験官は多数の問題を準備し、選択肢の並びを系統的に変える。記号とともに各解答の意味も記録する。異なる文がBの位置に来てもBばかり選ばれるなら、位置への偏りを疑う理由になる。最も説得的な説明だけを読んでいたら、影響を完全に見逃すだろう。"
   ],
   [
    "In experiments on language models, researchers have found cases in which a cue influenced an answer without being acknowledged in the accompanying explanation. The classroom story illustrates why this matters. An argument can be inspected to see whether it supports a conclusion. A separate investigation is needed to discover what led the system to produce that conclusion. A convincing answer to the first question can make us forget that we ever meant to ask the second.",
    "言語モデルの研究では、ある手がかりが回答に影響したのに、添えられた説明でそれが言及されない例が見つかっている。教室の話はその重要性を示す。論証が結論を支えるかは検討できる。システムがその結論を出した原因を知るには別の調査が必要だ。最初の問いに説得的な答えがあると、二つ目も尋ねるつもりだったことさえ忘れかねない。"
   ]
  ],
  "qs": [
   {
    "prompt": "What did the examiner initially change?",
    "opts": [
     "The supporting passage",
     "The positions of two alternatives",
     "The wording of each claim",
     "The model’s training data"
    ],
    "answer": 1,
    "why": "merely が操作を限定する。"
   },
   {
    "prompt": "Why repeat the experiment?",
    "opts": [
     "Identical inputs can produce different responses.",
     "The first answer lacked any explanation.",
     "The original passage was inaccurate.",
     "The model requested more time."
    ],
    "answer": 0,
    "why": "偶然の変動と系統的な影響を区別するため。"
   },
   {
    "prompt": "What would suggest a position preference?",
    "opts": [
     "The same meaning wins under different letters.",
     "All explanations become shorter.",
     "B wins even as its meaning changes.",
     "Correct answers quote the passage."
    ],
    "answer": 2,
    "why": "内容を追わず位置に追従する場合が該当。"
   },
   {
    "prompt": "What does “acknowledged” mean here?",
    "opts": [
     "Proved mathematically",
     "Removed from the input",
     "Mentioned as an influence",
     "Rewarded by the examiner"
    ],
    "answer": 2,
    "why": "説明が影響要因に触れているかという意味。"
   },
   {
    "prompt": "Which distinction is central?",
    "opts": [
     "Reading speed and typing speed",
     "The difficulty of two different passages",
     "Short answers and complete sentences",
     "Whether reasons support a claim and what caused the choice"
    ],
    "answer": 3,
    "why": "正当化と因果の違いが最後の二つの問い。"
   }
  ],
  "hook": "選択肢を入れ替えても、説明は立派だった。"
 },
 {
  "key": "precision",
  "title": "AIと電卓、0.1＋0.2でどちらを信じる？",
  "en": "The Last Decimal Place",
  "tag": "計算科学と浮動小数点",
  "summary": "数学での等しさ、計算機に保存された値、画面に表示される文字列は区別が必要だ。AIの数字を評価するときは、何をどう計算し、どこで丸めたかを確認しよう。",
  "words": [
   "represent 表現する",
   "precision 精度",
   "round 丸める"
  ],
  "refs": [
   [
    "Python · Floating-Point Arithmetic",
    "https://docs.python.org/3/tutorial/floatingpoint.html"
   ]
  ],
  "paras": [
   [
    "A student bets her lunch that one tenth plus two tenths is exactly three tenths. Her friend opens Python and asks whether 0.1 + 0.2 == 0.3. The screen says False. A chatbot, asked the same question in ordinary English, replies that the sum is exactly three tenths. Which of them owes the other lunch? Before settling the bet, the students need to settle what the symbols on the screen stand for.",
    "ある生徒が、10分の1と10分の2を足すと正確に10分の3になると昼食を賭ける。友人がPythonで 0.1 + 0.2 == 0.3 を試す。画面にはFalse。普通の英語で同じ質問をされたチャットボットは、和は正確に10分の3だと返す。どちらが昼食をおごるのか。賭けを決着させる前に画面の記号が何を表すか決める必要がある。"
   ],
   [
    "Imagine writing one third as a decimal while being allowed only six places after the point. You must stop somewhere. A similar difficulty arises in an ordinary binary floating-point system, although the troublesome fractions are different. One tenth has a repeating expansion in base two. The computer stores a nearby value. In the usual Python calculation, the rounded sum of two stored values differs slightly from the value stored for 0.3. A display showing just one decimal place can hide that difference.",
    "3分の1を小数点以下6桁だけで書く場面を想像しよう。どこかで打ち切る必要がある。普通の二進浮動小数点方式でも似た困難が起きるが、問題になる分数は違う。10分の1は二進法では循環する。計算機は近い値を保存する。通常のPythonの計算では、保存した二値を足して丸めた結果が、0.3として保存した値とわずかに異なる。小数第1位までの表示では違いが隠れることがある。"
   ],
   [
    "Now suppose an assistant returns the familiar string 0.30000000000000004. Has it actually run Python? It might have used a tool, or it might have produced a familiar example from patterns in text. The digits alone cannot distinguish those routes. A better experiment would ask for a reproducible calculation and inspect the code and its output. Even then, the students must decide whether their bet concerned exact fractions or a particular representation of them.",
    "AIが見慣れた0.30000000000000004という文字列を返したとしよう。本当にPythonを実行したのか。ツールを使ったかもしれないし、文章のパターンから有名な例を出力したかもしれない。数字だけでは経路を区別できない。再現できる計算を求め、コードと出力を確認するほうがよい。それでも、賭けの対象が厳密な分数か、その特定の表現かを決める必要がある。"
   ]
  ],
  "qs": [
   {
    "prompt": "Why is the bet difficult to settle?",
    "opts": [
     "One student cannot add fractions.",
     "The participants may mean different kinds of equality.",
     "Python has no equality test.",
     "The chatbot refuses to answer."
    ],
    "answer": 1,
    "why": "数学の分数と計算機で表現した数の比較は別。"
   },
   {
    "prompt": "What does the one-third example illustrate?",
    "opts": [
     "A limited number of digits may force approximation.",
     "Binary numbers use decimal digits only.",
     "One third equals one tenth in binary.",
     "All decimal expansions terminate."
    ],
    "answer": 0,
    "why": "有限の桁では表現しきれない状況を身近な十進法で説明。"
   },
   {
    "prompt": "What can a one-place display do?",
    "opts": [
     "Change the stored inputs automatically",
     "Prove exact equality",
     "Remove all future rounding errors",
     "Conceal a small difference"
    ],
    "answer": 3,
    "why": "表示桁数と内部の値は別。"
   },
   {
    "prompt": "Why is the long decimal string inconclusive?",
    "opts": [
     "It is too long for Python.",
     "More than one process could produce it.",
     "It contains no zeros.",
     "No model can use a tool."
    ],
    "answer": 1,
    "why": "既知の文字列を生成した可能性もある。"
   },
   {
    "prompt": "What evidence would be most informative about the calculation?",
    "opts": [
     "A confident tone",
     "A second copy of the same digits",
     "The speed of the reply alone",
     "Reproducible code and its observed output"
    ],
    "answer": 3,
    "why": "計算を再現し、何を比較したかを検証する。"
   }
  ],
  "hook": "昼食を賭けた二人。答えは True、それとも False？"
 },
 {
  "key": "search",
  "title": "AIは答えを探すのか、解き方を探すのか",
  "en": "A Contest for Recipes",
  "tag": "探索と評価関数",
  "summary": "一つの解答を選ぶ代わりに、多くの事例で使える手順を探索する方法がある。自動評価は候補の選別を速めるが、評価条件の設計と未知の事例での検証が欠かせない。",
  "words": [
   "candidate 候補",
   "evaluator 評価器",
   "generalize 未知の例にも通用する"
  ],
  "refs": [
   [
    "Google DeepMind · FunSearch",
    "https://deepmind.google/blog/funsearch-making-new-discoveries-in-mathematical-sciences-using-large-language-models/"
   ]
  ],
  "paras": [
   [
    "A warehouse manager has a pile of parcels and a supply of identical boxes. She asks two teams to reduce the number of boxes used. One team spends the afternoon arranging today’s parcels and produces a photograph of an excellent arrangement. The other hands her a few lines of code. When a truck arrives tomorrow with different parcels, the photograph may be of little help. The code, even if it did slightly worse today, can be run again.",
    "倉庫の責任者が荷物の山と同じ大きさの箱を用意し、二つのチームに箱の数を減らすよう頼む。一方は午後を費やして今日の荷物を詰め、優れた配置の写真を提出する。他方は数行のコードを渡す。翌日違う荷物が届けば、写真はあまり役に立たないかもしれない。コードは今日少し成績が悪くてもまた実行できる。"
   ],
   [
    "In a simplified version of this task, each parcel has a size and each box has a fixed capacity. A program chooses a box whenever a parcel arrives. Imagine asking a language model to propose many such programs. An evaluator runs each candidate on sample deliveries, rejects arrangements that exceed capacity and rewards those that use fewer boxes. Selected programs become examples for another round of proposals. This is the kind of division of labor explored in FunSearch. What is being searched for is a procedure that produces solutions.",
    "単純化すると、各荷物に大きさがあり、箱の容量は一定だ。荷物が届くたびにプログラムが箱を選ぶ。言語モデルにそうしたプログラムを多数提案させるとしよう。評価器が各候補を配送例で実行し、容量超過を失格とし、少ない箱で済むものを高く評価する。選ばれたプログラムは次の提案の手本になる。これはFunSearchで研究されたような分業だ。探索の対象は解を作り出す手順である。"
   ],
   [
    "Suppose every sample delivery contains only small parcels. A rule that performs brilliantly on those examples might waste space as soon as larger ones appear. The manager therefore reserves a separate collection of deliveries for the final test. She also asks why a curious preference in the winning rule helps. The evaluator can rank thousands of candidates without answering that question. It is precisely the question that may enable a person to improve the next version.",
    "配送例が小さい荷物ばかりだったらどうか。そこで抜群に良い規則でも、大きな荷物が現れた途端に空間を無駄にするかもしれない。そこで責任者は最終テスト用に別の配送例を取っておく。さらに、勝った規則の妙な偏りがなぜ役立つのかと問う。評価器はそれに答えずに何千もの候補を順位付けできる。だがまさにその問いが、人間による次の改良を可能にするかもしれない。"
   ]
  ],
  "qs": [
   {
    "prompt": "What advantage does the code have over the photograph?",
    "opts": [
     "It always wins on the first day.",
     "It contains the sizes of tomorrow’s parcels.",
     "It can be applied to a new delivery.",
     "It eliminates the capacity limit."
    ],
    "answer": 2,
    "why": "再利用できる手順と特定の配置の違い。"
   },
   {
    "prompt": "What does the evaluator reject?",
    "opts": [
     "Every rule proposed by a model",
     "A program using a single box",
     "Every delivery containing large parcels",
     "A box loaded beyond its capacity"
    ],
    "answer": 3,
    "why": "まず制約を満たすか調べる。"
   },
   {
    "prompt": "How do selected programs influence the search?",
    "opts": [
     "They determine future parcel sizes.",
     "They remove the need for evaluation.",
     "They become photographs of the warehouse.",
     "They serve as examples for later proposals."
    ],
    "answer": 3,
    "why": "選抜された候補が次の生成に使われる。"
   },
   {
    "prompt": "Why reserve separate deliveries?",
    "opts": [
     "To ensure the winning rule sees all tests in advance",
     "To remove variation in parcel sizes",
     "To test performance beyond the development examples",
     "To prove the rule is optimal for every case"
    ],
    "answer": 2,
    "why": "未知の事例で通用するかを調べるため。"
   },
   {
    "prompt": "What does “precisely the question” refer to?",
    "opts": [
     "How many teams entered",
     "Where the truck came from",
     "Which photograph was clearer",
     "Why a peculiar feature of the rule helps"
    ],
    "answer": 3,
    "why": "順位だけでは得られない仕組みの説明。"
   }
  ],
  "hook": "今日の名人と、明日も使えるレシピ。"
 },
 {
  "key": "maker",
  "title": "AIが出した難問、そもそも解ける？",
  "en": "The Examiner Takes the Exam",
  "tag": "作問と仕様の検証",
  "summary": "もっともらしい模範解答が一つあっても、問題文がその答えを一意に定めるとは限らない。作問を検証するには別解を探し、条件を足したときに答えがどう変わるかを確かめる。",
  "words": [
   "premise 前提",
   "uniquely 一意に",
   "constraint 制約"
  ],
  "refs": [
   [
    "CouldAsk · Reformulating Unanswerable Questions",
    "https://aclanthology.org/2024.emnlp-main.242/"
   ]
  ],
  "paras": [
   [
    "An AI tutor invents a puzzle for a class. “Two positive whole numbers add up to ten. Their product is even. What are the numbers?” The answer key says four and six. The explanation is flawless as far as it goes. Four plus six is ten, and four times six is twenty-four, which is even. A student who wrote two and eight receives no credit. She sends the question back to the tutor with a new instruction. “Take the exam yourself. This time, try to prove me right.”",
    "AI教師が問題を作る。「二つの正の整数の和は10、積は偶数。二つの数は何か」。解答欄には4と6。説明は述べた範囲では申し分ない。4＋6は10、4×6は24で偶数だ。2と8と書いた生徒は0点だった。彼女は問題を教師に送り返し、こう指示する。「自分で受けてください。今度は私が正しいことを証明してみて」。"
   ],
   [
    "The example is fictional, but the distinction it exposes is quite general. To produce a valid answer, the writer need only exhibit a pair that satisfies the conditions. To justify rejecting every different pair, the writer must show that no other pair works, ignoring order. An assistant that starts with a favorite answer and works backward can easily produce clues consistent with that answer. Whether those clues rule out its rivals is a further question.",
    "これは架空の例だが、浮かび上がる区別は広く当てはまる。有効な解を示すには条件を満たす一組を挙げればよい。順序を無視して他のすべての組を不正解にするには、ほかに解がないと示さなければならない。望む答えから逆算するAIは、その答えと整合する手がかりを容易に作れても、競合する解を排除できるかは別問題だ。"
   ],
   [
    "The class repairs the puzzle in two ways. One group changes “What are the numbers?” to “Find all possible pairs.” Another keeps the original key and adds a condition that the numbers differ by two. Both versions are defensible, yet they test different abilities. The first rewards a complete search. The second rewards combining constraints. Perhaps the most revealing test of a question writer, human or artificial, is what happens when a learner produces an answer the writer never expected.",
    "クラスは二通りに直す。一方は「可能な組をすべて求めよ」に変更し、他方は元の正答を残して二数の差が2という条件を加える。どちらも妥当だが、測る能力が違う。前者は漏れのない探索を、後者は条件を組み合わせる力を評価する。人間でもAIでも、作問者の力量が最もよく表れるのは、想定外の答えを学習者が出したときかもしれない。"
   ]
  ],
  "qs": [
   {
    "prompt": "Why does the student deserve credit?",
    "opts": [
     "Her pair has a larger product.",
     "Her pair satisfies both stated conditions.",
     "The question requests odd numbers.",
     "She reverses the order of the key."
    ],
    "answer": 1,
    "why": "2＋8＝10、2×8＝16で、二つの条件を満たす。"
   },
   {
    "prompt": "What does “as far as it goes” qualify?",
    "opts": [
     "The speed of the tutor’s reply",
     "The number of pages in the test",
     "The scope of what the explanation proves",
     "The student’s willingness to argue"
    ],
    "answer": 2,
    "why": "4と6が有効なことまでは示すが、唯一とは示さない。"
   },
   {
    "prompt": "Which list contains every valid unordered pair in the original puzzle?",
    "opts": [
     "2 and 8, and 4 and 6",
     "1 and 9, and 3 and 7",
     "4 and 6 only",
     "0 and 10, and 5 and 5"
    ],
    "answer": 0,
    "why": "小さい方を1〜5で調べる。奇数同士は積が奇数で、0は正の整数に含まれない。"
   },
   {
    "prompt": "Why does the added condition work?",
    "opts": [
     "It makes all products odd.",
     "Only one valid pair differs by two.",
     "It increases the required sum.",
     "It excludes the original key."
    ],
    "answer": 1,
    "why": "4と6の差は2、2と8の差は6。"
   },
   {
    "prompt": "What is the author’s broader recommendation?",
    "opts": [
     "Trust any explanation with correct arithmetic.",
     "Try to find valid answers outside the key.",
     "Require every puzzle to have several answers.",
     "Judge quality by how hard a question sounds."
    ],
    "answer": 1,
    "why": "想定外の別解を探すことで作問と採点の妥当性を検証する。"
   }
  ],
  "hook": "模範解答にない答えで、満点を取れるか。"
 }
]
