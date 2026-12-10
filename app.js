const SECTIONS=[
 {
  "id": "q1",
  "t": "اختيار من متعدد",
  "sub": "س١ · ٥٠ سؤال",
  "items": [
   {
    "q": "Make your bed",
    "o": [
     "fused",
     "fragment",
     "comma splice",
     "correct"
    ],
    "a": 3,
    "w": "جملة أمرية كاملة: الفاعل مفهوم (you) والمعنى تام.",
    "k": 1
   },
   {
    "q": "Although he is strong",
    "o": [
     "fragment",
     "fused",
     "comma splice",
     "correct"
    ],
    "a": 0,
    "w": "فيها Although ولسه ناقصة، محتاجة جملة تانية تكمل المعنى.",
    "k": 1
   },
   {
    "q": "That is the nicest girl I ______ seen.",
    "o": [
     "was",
     "have ever",
     "were",
     "have never"
    ],
    "a": 1,
    "w": "بتتكلم عن أجمل حاجة حصلت في حياتك → have ever مع المضارع التام.",
    "k": 0
   },
   {
    "q": "The moon ______ at night.",
    "o": [
     "appear",
     "appears",
     "appearing",
     "rises"
    ],
    "a": 1,
    "w": "The moon مفرد → الفعل ياخد s في المضارع البسيط.",
    "k": 0
   },
   {
    "q": "Ali ______ Aswan two days ago.",
    "o": [
     "will visit",
     "visits",
     "visited",
     "visit"
    ],
    "a": 2,
    "w": "two days ago وقت ماضي محدد → ماضي بسيط.",
    "k": 0
   },
   {
    "q": "While we ______, Ali fell.",
    "o": [
     "was playing",
     "playing",
     "were playing",
     "played"
    ],
    "a": 2,
    "w": "we → were + ing، والحدث ده كان مستمر لما Ali وقع.",
    "k": 0
   },
   {
    "q": "Soha ______ outside for two hours.",
    "o": [
     "were",
     "was",
     "is",
     "has been"
    ],
    "a": 3,
    "w": "for two hours مستمرة لحد دلوقتي → المضارع التام.",
    "k": 0
   },
   {
    "q": "He is better ______ solving problems than me.",
    "o": [
     "about",
     "of",
     "on",
     "at"
    ],
    "a": 3,
    "w": "better at + ing: هو أشطر في حل المشاكل.",
    "k": 0
   },
   {
    "q": "He ______ his homework before he went out.",
    "o": [
     "will do",
     "did",
     "had done",
     "doing"
    ],
    "a": 2,
    "w": "حاجة حصلت قبل حاجة تانية في الماضي → had + التصريف التالت.",
    "k": 0
   },
   {
    "q": "Put away your clothes",
    "o": [
     "fused",
     "fragment",
     "comma splice",
     "correct"
    ],
    "a": 3,
    "w": "جملة أمرية كاملة: الفاعل مفهوم (you) والمعنى تام.",
    "k": 1
   },
   {
    "q": "He didn't go to school because",
    "o": [
     "fragment",
     "fused",
     "comma splice",
     "correct"
    ],
    "a": 0,
    "w": "because في الآخر ومفيش جملة تانية → الجملة ناقصة.",
    "k": 1
   },
   {
    "q": "That is the fastest runner I ______ seen.",
    "o": [
     "was",
     "have ever",
     "were",
     "have never"
    ],
    "a": 1,
    "w": "fastest تفضيل → I have ever seen.",
    "k": 0
   },
   {
    "q": "Ice ______ if you heat it.",
    "o": [
     "melt",
     "melts",
     "melting",
     "are melt"
    ],
    "a": 1,
    "w": "حقيقة علمية → مضارع بسيط، و Ice مفرد → melts.",
    "k": 0
   },
   {
    "q": "Reem ______ Tanta two days ago.",
    "o": [
     "will visit",
     "visits",
     "visited",
     "visit"
    ],
    "a": 2,
    "w": "two days ago → ماضي بسيط.",
    "k": 0
   },
   {
    "q": "While I ______, the telephone rang.",
    "o": [
     "were watching",
     "watching",
     "was playing",
     "played"
    ],
    "a": 2,
    "w": "مع while بنستخدم was/were + ing، والفاعل I → was playing.",
    "k": 0
   },
   {
    "q": "He ______ his homework before he went out.",
    "o": [
     "will do",
     "did",
     "had done",
     "doing"
    ],
    "a": 2,
    "w": "حاجة حصلت قبل اللي بعدها → had done.",
    "k": 0
   },
   {
    "q": "Eat your meal",
    "o": [
     "fused",
     "fragment",
     "comma splice",
     "correct"
    ],
    "a": 3,
    "w": "جملة أمرية كاملة: الفاعل مفهوم (you) والمعنى تام.",
    "k": 1
   },
   {
    "q": "Because he is young",
    "o": [
     "fused",
     "fragment",
     "comma splice",
     "correct"
    ],
    "a": 1,
    "w": "Because في الأول ومفيش جملة رئيسية → ناقصة.",
    "k": 1
   },
   {
    "q": "This is the best film I ______ seen.",
    "o": [
     "was",
     "were",
     "have ever",
     "have never"
    ],
    "a": 2,
    "w": "best تفضيل → I have ever seen.",
    "k": 0
   },
   {
    "q": "The sun ______ in the morning.",
    "o": [
     "rise",
     "rose",
     "will rise",
     "rises"
    ],
    "a": 3,
    "w": "The sun مفرد وحقيقة ثابتة → rises.",
    "k": 0
   },
   {
    "q": "Mona ______ out an hour ago.",
    "o": [
     "will go",
     "goes",
     "went",
     "go"
    ],
    "a": 2,
    "w": "an hour ago → ماضي بسيط.",
    "k": 0
   },
   {
    "q": "While I ______, Ali fell.",
    "o": [
     "was playing",
     "playing",
     "played",
     "were playing"
    ],
    "a": 0,
    "w": "مع while بنستخدم was + ing. (الورقة كانت ناقصة الفاعل I، فالإجابة اللي تنفع هي was playing.)",
    "k": 0
   },
   {
    "q": "He ______ ill for ten days.",
    "o": [
     "has been",
     "was",
     "is",
     "were"
    ],
    "a": 0,
    "w": "for ten days مستمرة لحد دلوقتي → المضارع التام.",
    "k": 0
   },
   {
    "q": "I'm worried ______ the exam.",
    "o": [
     "about",
     "in",
     "on",
     "of"
    ],
    "a": 0,
    "w": "worried about حاجة معينة.",
    "k": 0
   },
   {
    "q": "I ______ my work before I went to bed.",
    "o": [
     "will finish",
     "had finished",
     "finished",
     "finishing"
    ],
    "a": 1,
    "w": "قبل ما رحت السرير → had finished.",
    "k": 0
   },
   {
    "q": "After ______ the film, he went out.",
    "o": [
     "had watched",
     "watched",
     "watching",
     "watch"
    ],
    "a": 2,
    "w": "بعد After بنستخدم ing: after watching.",
    "k": 0
   },
   {
    "q": "While my mother was cooking, I ______ English.",
    "o": [
     "studied",
     "studies",
     "studying",
     "was studying"
    ],
    "a": 3,
    "w": "اتنين كانوا مستمرين في نفس الوقت → was studying.",
    "k": 0
   },
   {
    "q": "It ______ hot in Upper Egypt.",
    "o": [
     "often are",
     "are often",
     "often is",
     "is often"
    ],
    "a": 3,
    "w": "الظرف often بيجي بعد الفعل is.",
    "k": 0
   },
   {
    "q": "I'm proud ______ being Egyptian.",
    "o": [
     "in",
     "on",
     "of",
     "at"
    ],
    "a": 2,
    "w": "proud of حاجة.",
    "k": 0
   },
   {
    "q": "They ______ at school last week.",
    "o": [
     "didn't",
     "don't",
     "doesn't",
     "weren't"
    ],
    "a": 3,
    "w": "مفيش فعل في الجملة، فالنفي بـ weren’t مش didn’t.",
    "k": 0
   },
   {
    "q": "I'm thinking of the film, It is boring.",
    "o": [
     "fused",
     "fragment",
     "comma splice",
     "correct"
    ],
    "a": 2,
    "w": "جملتين كاملتين متصلين بفاصلة بس من غير رابط → comma splice.",
    "k": 1
   },
   {
    "q": "Clean your room",
    "o": [
     "fused",
     "fragment",
     "comma splice",
     "correct"
    ],
    "a": 3,
    "w": "جملة أمرية كاملة: الفاعل مفهوم (you) والمعنى تام.",
    "k": 1
   },
   {
    "q": "Although I have a headache",
    "o": [
     "fused",
     "fragment",
     "comma splice",
     "correct"
    ],
    "a": 1,
    "w": "Although في الأول ومفيش جملة رئيسية → ناقصة.",
    "k": 1
   },
   {
    "q": "This is the best story I ______ read.",
    "o": [
     "was",
     "were",
     "have ever",
     "have never"
    ],
    "a": 2,
    "w": "best story تفضيل → have ever read.",
    "k": 0
   },
   {
    "q": "Ice ______ at zero degree Celsius.",
    "o": [
     "melt",
     "melted",
     "will melt",
     "melts"
    ],
    "a": 3,
    "w": "حقيقة ثابتة، و Ice مفرد → melts.",
    "k": 0
   },
   {
    "q": "I ______ my work 3 hours ago.",
    "o": [
     "will finish",
     "finishes",
     "finished",
     "finish"
    ],
    "a": 2,
    "w": "3 hours ago → ماضي بسيط.",
    "k": 0
   },
   {
    "q": "While I ______ TV, Noha fell asleep.",
    "o": [
     "was watching",
     "watching",
     "watched",
     "watches"
    ],
    "a": 0,
    "w": "مع while بنستخدم was + ing. (الورقة كانت ناقصة الفاعل I، فالإجابة اللي تنفع هي was watching.)",
    "k": 0
   },
   {
    "q": "I have waited you ______ 4 hours.",
    "o": [
     "for",
     "since",
     "ago",
     "by"
    ],
    "a": 0,
    "w": "for + مدة زمنية. (الورقة ناقصة for قبل you، والصح: I have waited for you for 4 hours.)",
    "k": 0
   },
   {
    "q": "Rania is afraid ______ spiders.",
    "o": [
     "of",
     "in",
     "on",
     "about"
    ],
    "a": 0,
    "w": "afraid of حاجة.",
    "k": 0
   },
   {
    "q": "The train had left before we ______ the station.",
    "o": [
     "had reached",
     "reached",
     "reaching",
     "has reached"
    ],
    "a": 1,
    "w": "بعد before بنستخدم الماضي البسيط → reached.",
    "k": 0
   },
   {
    "q": "After ______ the lunch, we ate.",
    "o": [
     "had cooked",
     "cooked",
     "cooking",
     "cook"
    ],
    "a": 2,
    "w": "بعد After بنستخدم ing → cooking.",
    "k": 0
   },
   {
    "q": "While my dad was reading a book, I ______ a match.",
    "o": [
     "played",
     "plays",
     "playing",
     "was playing"
    ],
    "a": 3,
    "w": "while + ماضي مستمر، و I → was playing.",
    "k": 0
   },
   {
    "q": "He ______ early.",
    "o": [
     "always are",
     "are always",
     "always is",
     "is always"
    ],
    "a": 3,
    "w": "الظرف always بيجي بعد الفعل is.",
    "k": 0
   },
   {
    "q": "She suffers ______ a serious disease.",
    "o": [
     "in",
     "on",
     "from",
     "at"
    ],
    "a": 2,
    "w": "suffer from مرض.",
    "k": 0
   },
   {
    "q": "Look out! The car ______",
    "o": [
     "come",
     "came",
     "coming",
     "is coming"
    ],
    "a": 3,
    "w": "Look out! الموقف دلوقتي → مضارع مستمر.",
    "k": 0
   },
   {
    "q": "We haven't seen him ______ 2010.",
    "o": [
     "since",
     "for",
     "just",
     "already"
    ],
    "a": 0,
    "w": "since + سنة (نقطة بداية).",
    "k": 0
   },
   {
    "q": "She ______ to school every day.",
    "o": [
     "walk",
     "walks",
     "walking",
     "are walking"
    ],
    "a": 1,
    "w": "She → walks في المضارع البسيط.",
    "k": 0
   },
   {
    "q": "She ______ the tickets already.",
    "o": [
     "buy",
     "buying",
     "is buying",
     "has bought"
    ],
    "a": 3,
    "w": "already → مضارع تام.",
    "k": 0
   },
   {
    "q": "We are still ______ our lunch.",
    "o": [
     "eat",
     "eats",
     "eating",
     "ate"
    ],
    "a": 2,
    "w": "still → مضارع مستمر: are eating.",
    "k": 0
   },
   {
    "q": "I ______ many photos before I went to Egypt.",
    "o": [
     "had seen",
     "saw",
     "seeing",
     "see"
    ],
    "a": 0,
    "w": "قبل ما رحت مصر → had seen.",
    "k": 0
   }
  ]
 },
 {
  "id": "q2",
  "t": "الترقيم",
  "sub": "س٢ · ١٠ جمل",
  "items": [
   {
    "q": "i need some butter garlic onions and meat",
    "a": "I need some butter, garlic, onions and meat."
   },
   {
    "q": "did you work on thursday marwa",
    "a": "Did you work on Thursday, Marwa?"
   },
   {
    "q": "sit down ali",
    "a": "Sit down, Ali."
   },
   {
    "q": "mohamed hala and nour are happy",
    "a": "Mohamed, Hala and Nour are happy."
   },
   {
    "q": "did you work on sunday marwa",
    "a": "Did you work on Sunday, Marwa?"
   },
   {
    "q": "what are you doing next suaturday",
    "a": "What are you doing next Saturday?"
   },
   {
    "q": "ali ahmed and ibrahim are missing",
    "a": "Ali, Ahmed and Ibrahim are missing."
   },
   {
    "q": "she is my sister in law",
    "a": "She is my sister-in-law."
   },
   {
    "q": "before i went out i had done my homework",
    "a": "Before I went out, I had done my homework."
   },
   {
    "q": "he went to get a drink didnt he",
    "a": "He went to get a drink, didn't he?"
   }
  ]
 },
 {
  "id": "q3",
  "t": "تصحيح الخطأ",
  "sub": "س٣ · ٢٠ جملة",
  "items": [
   {
    "q": "It snow when I left the home.",
    "a": "It was snowing when I left home."
   },
   {
    "q": "While we eat, dad arrived.",
    "a": "While we were eating, dad arrived."
   },
   {
    "q": "After I watch the match, I went out.",
    "a": "After I had watched the match, I went out."
   },
   {
    "q": "Before they play the match, they had trained.",
    "a": "Before they played the match, they had trained."
   },
   {
    "q": "She drink now.",
    "a": "She is drinking now."
   },
   {
    "q": "We have lunch at the moment.",
    "a": "We are having lunch at the moment."
   },
   {
    "q": "My brother talk on the phone, when I arrived.",
    "a": "My brother was talking on the phone when I arrived."
   },
   {
    "q": "I write three letters already.",
    "a": "I have already written three letters."
   },
   {
    "q": "They write their exams yesterday.",
    "a": "They wrote their exams yesterday."
   },
   {
    "q": "I born in 2007.",
    "a": "I was born in 2007."
   },
   {
    "q": "Yesterday, I lose my wallet.",
    "a": "Yesterday, I lost my wallet."
   },
   {
    "q": "As soon as I do my homework, I slept.",
    "a": "As soon as I had done my homework, I slept."
   },
   {
    "q": "By the time the police arrive, the thieves had left.",
    "a": "By the time the police arrived, the thieves had left."
   },
   {
    "q": "I call you yesterday.",
    "a": "I called you yesterday."
   },
   {
    "q": "We wait here for two hours now.",
    "a": "We have been waiting here for two hours now."
   },
   {
    "q": "“Because she is old,” This sentence is correct.",
    "a": "False — لأنها fragment مش جملة كاملة.",
    "w": 1
   },
   {
    "q": "“Read this sentence” This sentence is correct.",
    "a": "الجملة صحيحة (correct) — جملة أمرية كاملة.",
    "w": 1
   },
   {
    "q": "We have lived in Luxor since 19 years.",
    "a": "We have lived in Luxor for 19 years."
   },
   {
    "q": "We visited Alex next Summer.",
    "a": "We visited Alex last summer."
   },
   {
    "q": "They have finished yet.",
    "a": "They haven't finished yet."
   }
  ]
 },
 {
  "id": "q4",
  "t": "المضارع المستمر — اختيار",
  "sub": "س٤ · ٥",
  "items": [
   {
    "q": "The child ......... now.",
    "o": [
     "cried",
     "cries",
     "is crying"
    ],
    "a": 2,
    "w": "now → مضارع مستمر."
   },
   {
    "q": "He is ......... now.",
    "o": [
     "played",
     "playing",
     "play"
    ],
    "a": 1,
    "w": "بعد is بنحط الفعل + ing."
   },
   {
    "q": "These days he ......... his bike.",
    "o": [
     "use",
     "is using"
    ],
    "a": 1,
    "w": "These days → مضارع مستمر."
   },
   {
    "q": "At the moment, I ......... English.",
    "o": [
     "study",
     "am studying"
    ],
    "a": 1,
    "w": "At the moment → مضارع مستمر."
   },
   {
    "q": "What ......... doing now?",
    "o": [
     "you are",
     "are you"
    ],
    "a": 1,
    "w": "في السؤال بنقدم are على الفاعل."
   }
  ]
 },
 {
  "id": "q5",
  "t": "المضارع المستمر — صحّح",
  "sub": "س٥ · ٤",
  "items": [
   {
    "q": "Ali play at the moment.",
    "a": "Ali is playing at the moment."
   },
   {
    "q": "They run now.",
    "a": "They are running now."
   },
   {
    "q": "What you are doing?",
    "a": "What are you doing?"
   },
   {
    "q": "At the moment, I read.",
    "a": "At the moment, I am reading."
   }
  ]
 },
 {
  "id": "q6",
  "t": "الماضي البسيط",
  "sub": "س٦ · ٩",
  "items": [
   {
    "q": "I ......... my work 3 hours ago.",
    "o": [
     "finish",
     "finished"
    ],
    "a": 1,
    "w": "3 hours ago → ماضي بسيط."
   },
   {
    "q": "Ali ......... the museum yesterday.",
    "o": [
     "visit",
     "visited"
    ],
    "a": 1,
    "w": "yesterday → ماضي بسيط."
   },
   {
    "q": "We ......... a flat about a year ago.",
    "o": [
     "buy",
     "bought"
    ],
    "a": 1,
    "w": "a year ago → ماضي بسيط."
   },
   {
    "q": "She ......... her leg.",
    "o": [
     "break",
     "broke"
    ],
    "a": 1,
    "w": "break فعل شاذ → broke."
   },
   {
    "q": "Two years ago, I ......... (visit)",
    "o": [
     "visit",
     "visited"
    ],
    "a": 1,
    "w": "Two years ago → ماضي بسيط."
   },
   {
    "q": "She ......... to school yesterday.",
    "o": [
     "go",
     "went"
    ],
    "a": 1,
    "w": "go فعل شاذ → went."
   },
   {
    "q": "My dad ......... the room.",
    "o": [
     "clean",
     "cleaned"
    ],
    "a": 1,
    "w": "ماضي بسيط منتظم: clean + ed."
   },
   {
    "q": "They ......... happy yesterday. (not)",
    "o": [
     "weren't",
     "didn't"
    ],
    "a": 0,
    "w": "happy صفة، فالنفي بـ weren't مش didn't."
   },
   {
    "q": "I ......... the room. (not, clean)",
    "o": [
     "didn't clean",
     "don't clean"
    ],
    "a": 0,
    "w": "بعد didn't الفعل يفضل مصدر."
   }
  ]
 },
 {
  "id": "q7",
  "t": "المضارع البسيط",
  "sub": "س٧ · ٨",
  "items": [
   {
    "q": "Ahmed usually ......... to school every day.",
    "o": [
     "go",
     "goes",
     "went"
    ],
    "a": 1,
    "w": "usually → مضارع بسيط، و Ahmed → goes."
   },
   {
    "q": "The sun ......... from the east.",
    "o": [
     "rise",
     "rose",
     "rises"
    ],
    "a": 2,
    "w": "حقيقة ثابتة و The sun مفرد → rises."
   },
   {
    "q": "All that ......... isn't gold.",
    "o": [
     "glitters",
     "glittering"
    ],
    "a": 0,
    "w": "All that مفرد → glitters."
   },
   {
    "q": "She ......... meat.",
    "o": [
     "cook often",
     "often cook",
     "often cooks"
    ],
    "a": 2,
    "w": "الظرف before الفعل، و She → often cooks."
   },
   {
    "q": "Ali ......... eats fish.",
    "o": [
     "don't",
     "doesn't",
     "never"
    ],
    "a": 2,
    "w": "never قبل الفعل بتعطي معنى النفي."
   },
   {
    "q": "What ......... you do?",
    "o": [
     "do",
     "does"
    ],
    "a": 0,
    "w": "مع you بنستخدم do."
   },
   {
    "q": "Ice ......... at zero degrees.",
    "o": [
     "melt",
     "melts"
    ],
    "a": 1,
    "w": "Ice مفرد وحقيقة ثابتة → melts."
   },
   {
    "q": "Every morning, my mom ......... up at 6:00.",
    "o": [
     "get",
     "gets"
    ],
    "a": 1,
    "w": "my mom مفرد → gets."
   }
  ]
 },
 {
  "id": "q8",
  "t": "حروف الجر",
  "sub": "س٨ · ٤",
  "items": [
   {
    "q": "Rania is afraid ......... spiders.",
    "o": [
     "of",
     "in"
    ],
    "a": 0,
    "w": "afraid of حاجة."
   },
   {
    "q": "She is interested ......... history.",
    "o": [
     "in",
     "on"
    ],
    "a": 0,
    "w": "interested in حاجة."
   },
   {
    "q": "She suffers ......... a heart disease.",
    "o": [
     "of",
     "from"
    ],
    "a": 1,
    "w": "suffer from مرض."
   },
   {
    "q": "I'm worried ......... my exams.",
    "o": [
     "about",
     "on"
    ],
    "a": 0,
    "w": "worried about حاجة."
   }
  ]
 },
 {
  "id": "q9",
  "t": "الماضي المستمر",
  "sub": "س٩ · ٤",
  "items": [
   {
    "q": "I burnt my T-shirt while I ......... it.",
    "o": [
     "ironed",
     "was ironing"
    ],
    "a": 1,
    "w": "while + ماضي مستمر."
   },
   {
    "q": "The students ......... when the teacher entered the class.",
    "o": [
     "talk",
     "were talking"
    ],
    "a": 1,
    "w": "الحدث المستمر كان شغال → were talking."
   },
   {
    "q": "They ......... when their father arrived.",
    "o": [
     "play",
     "were playing"
    ],
    "a": 1,
    "w": "الحدث المستمر → were playing."
   },
   {
    "q": "While my father was reading, Ali .........",
    "o": [
     "come",
     "came"
    ],
    "a": 1,
    "w": "الحدث القصير اللي قطع → came."
   }
  ]
 },
 {
  "id": "q10",
  "t": "الماضي التام",
  "sub": "س١٠ · ٥",
  "items": [
   {
    "q": "The train had left before we .........",
    "o": [
     "reached",
     "had reached"
    ],
    "a": 0,
    "w": "بعد before بنستخدم الماضي البسيط."
   },
   {
    "q": "I ......... my work before I went to bed.",
    "o": [
     "had finished",
     "finished"
    ],
    "a": 0,
    "w": "حاجة حصلت قبل اللي بعدها → had finished."
   },
   {
    "q": "After mom cook, we ate.",
    "a": "After mom had cooked, we ate."
   },
   {
    "q": "After watch TV, I slept.",
    "a": "After I had watched TV, I slept."
   },
   {
    "q": "Before eat, Mom had cooked.",
    "a": "Before we ate, Mom had cooked."
   }
  ]
 },
 {
  "id": "q11",
  "t": "المضارع التام",
  "sub": "س١١ · ٥",
  "items": [
   {
    "q": "I ......... seen that movie many times.",
    "o": [
     "has",
     "have"
    ],
    "a": 1,
    "w": "مع I بنستخدم have."
   },
   {
    "q": "He ......... ill for 10 days.",
    "o": [
     "was",
     "have been",
     "has been"
    ],
    "a": 2,
    "w": "He → has been، و for 10 days → مضارع تام."
   },
   {
    "q": "This is the best film I ......... seen.",
    "o": [
     "have ever",
     "have never"
    ],
    "a": 0,
    "w": "best → have ever seen."
   },
   {
    "q": "I have waited for you ......... 4 hours.",
    "o": [
     "since",
     "for"
    ],
    "a": 1,
    "w": "for + مدة، و since + نقطة بداية."
   },
   {
    "q": "I ......... finished my work yet.",
    "o": [
     "have",
     "haven't"
    ],
    "a": 1,
    "w": "yet مع النفي في المضارع التام → haven't."
   }
  ]
 },
 {
  "id": "q12",
  "t": "خلاصة المضارع البسيط",
  "sub": "س١٢ · ٤",
  "items": [
   {
    "q": "The sun ......... in the east.",
    "o": [
     "rise",
     "rises"
    ],
    "a": 1,
    "w": "The sun مفرد → rises."
   },
   {
    "q": "Dad ......... meat every Friday.",
    "o": [
     "cook",
     "cooks"
    ],
    "a": 1,
    "w": "Dad مفرد → cooks."
   },
   {
    "q": "My mom ......... at the bank.",
    "o": [
     "work",
     "works"
    ],
    "a": 1,
    "w": "My mom مفرد → works."
   },
   {
    "q": "Every morning, my mother ......... up at 6 o'clock.",
    "o": [
     "get",
     "gets"
    ],
    "a": 1,
    "w": "my mother مفرد → gets."
   }
  ]
 },
 {
  "id": "tr",
  "t": "الترجمة",
  "sub": "٨ قطع · أسئلة الامتحانات ومذاكرتك",
  "items": [
   {
    "q": "As in all societies of the ancient world, farmers made up the majority of the population. However, the land was owned by the Pharaoh, or by one of the temples, which were extremely wealthy, or by a noble family. Farmers were also paying a labor tax and were at times required to work on public projects such as irrigation or construction works.",
    "pairs": [
     [
      "As in all societies of the ancient world, farmers made up the majority of the population.",
      "كما هو الحال في جميع مجتمعات العالم القديم، كان المزارعون يشكلون أغلبية السكان."
     ],
     [
      "However, the land was owned by the Pharaoh, or by one of the temples, which were extremely wealthy, or by a noble family.",
      "ومع ذلك، كانت الأرض مملوكة للفرعون، أو لأحد المعابد التي كانت غنية جدًا، أو لعائلة نبيلة."
     ],
     [
      "Farmers were also paying a labor tax and were at times required to work on public projects such as irrigation or construction works.",
      "وكان المزارعون يدفعون أيضًا ضريبة العمل، وكانوا في بعض الأحيان مطالبين بالعمل في مشاريع عامة مثل الري أو أعمال البناء."
     ]
    ],
    "src": "جت في ٢٠٢٢ و٢٠٢٤ و٢٠٢٥ · من ١٠ لـ ١٥ درجة"
   },
   {
    "q": "We all have problems that can make us feel stressed, but the difference is in how we manage that stress. Apparently, some of us are better at taking charge of our thoughts, feelings, schedule, and the way we deal with problems than others. Some people are able to remain calm and in control, despite the demands and pressures of everyday life.",
    "pairs": [
     [
      "We all have problems that can make us feel stressed, but the difference is in how we manage that stress.",
      "كلنا لدينا مشاكل يمكن أن تجعلنا نشعر بالتوتر، لكن الفرق يكمن في طريقة تعاملنا مع هذا التوتر."
     ],
     [
      "Apparently, some of us are better at taking charge of our thoughts, feelings, schedule, and the way we deal with problems than others.",
      "وعلى ما يبدو، فإن بعضنا أفضل من غيره في التحكم في أفكاره ومشاعره وجدول مواعيده وفي طريقة تعامله مع المشاكل."
     ],
     [
      "Some people are able to remain calm and in control, despite the demands and pressures of everyday life.",
      "وبعض الناس يستطيعون أن يبقوا هادئين ومسيطرين على أنفسهم، رغم متطلبات الحياة اليومية وضغوطها."
     ]
    ],
    "src": "امتحان ٢٠٢١ · ١٠ درجات"
   },
   {
    "q": "The civilization of Ancient Egypt is known for its obvious achievements in many fields, including art, architecture, engineering, medicine, and statecraft. Its great buildings on the banks of the River still amaze whoever see them. The civilization of Ancient Egypt was one of the earliest in world history.",
    "pairs": [
     [
      "The civilization of Ancient Egypt is known for its obvious achievements in many fields, including art, architecture, engineering, medicine, and statecraft.",
      "تُعرف حضارة مصر القديمة بإنجازاتها الواضحة في مجالات كثيرة، منها الفن والعمارة والهندسة والطب وفن الحكم."
     ],
     [
      "Its great buildings on the banks of the River still amaze whoever see them.",
      "وما زالت مبانيها العظيمة على ضفاف النهر تثير إعجاب كل من يراها."
     ],
     [
      "The civilization of Ancient Egypt was one of the earliest in world history.",
      "وكانت حضارة مصر القديمة من أقدم الحضارات في تاريخ العالم."
     ]
    ],
    "src": "امتحان ٢٠٢٣ · ١٠ درجات"
   },
   {
    "q": "I recently went to the doctor with an inexplicable stomach pain that had persisted for several days. After a brief examination, he provided his diagnosis: \"It's probably stress\" I have to admit that I was disappointed with the verdict, as I was hoping that he would find a more concrete cause that could be easily resolved with prescription drugs. I was going to have to take a look at my life-style and try to make some changes.",
    "pairs": [
     [
      "I recently went to the doctor with an inexplicable stomach pain that had persisted for several days.",
      "ذهبت مؤخرًا إلى الطبيب بسبب ألم في المعدة لا أعرف سببه واستمر عدة أيام."
     ],
     [
      "After a brief examination, he provided his diagnosis: \"It's probably stress\"",
      "وبعد فحص سريع، أعطاني تشخيصه: «غالبًا السبب هو التوتر»."
     ],
     [
      "I have to admit that I was disappointed with the verdict, as I was hoping that he would find a more concrete cause that could be easily resolved with prescription drugs.",
      "ويجب أن أعترف أنني شعرت بخيبة أمل من هذا الحكم، لأنني كنت أتمنى أن يجد سببًا أكثر وضوحًا يمكن حله بسهولة بأدوية موصوفة."
     ],
     [
      "I was going to have to take a look at my life-style and try to make some changes.",
      "وكان عليّ أن أنظر في نمط حياتي وأحاول إجراء بعض التغييرات."
     ]
    ],
    "src": "من صور مذاكرتك"
   },
   {
    "q": "Conversation strategies are the strategies speakers use to manage conversations; for example, ways to show or check understanding, to start and end conversations, or to involve other speakers in a conversation, etc. Conversations should be like a game of ping pong. You wait for the ball to come over the net, then you hit it back to the person making on the other side. Then you do it all over again-and on it goes. In a good conversation, there is both give and take. This is something we have intentionally tried to pass on to our own children. Some strategies for Good Conversation are the following",
    "pairs": [
     [
      "Conversation strategies are the strategies speakers use to manage conversations; for example, ways to show or check understanding, to start and end conversations, or to involve other speakers in a conversation, etc.",
      "استراتيجيات المحادثة هي الوسائل التي يستخدمها المتحدثون لإدارة المحادثات؛ مثل طرق إظهار الفهم أو التأكد منه، وبدء المحادثات وإنهائها، أو إشراك متحدثين آخرين في المحادثة، إلخ."
     ],
     [
      "Conversations should be like a game of ping pong. You wait for the ball to come over the net, then you hit it back to the person making on the other side. Then you do it all over again-and on it goes.",
      "يجب أن تكون المحادثة مثل لعبة تنس الطاولة؛ تنتظر الكرة حتى تعبر الشبكة، ثم تردها إلى الشخص الموجود على الجانب الآخر، ثم تكرر ذلك من جديد، وهكذا."
     ],
     [
      "In a good conversation, there is both give and take.",
      "في المحادثة الجيدة يوجد أخذ وعطاء."
     ],
     [
      "This is something we have intentionally tried to pass on to our own children.",
      "وهذا شيء حاولنا أن ننقله عن قصد إلى أطفالنا."
     ],
     [
      "Some strategies for Good Conversation are the following",
      "ومن استراتيجيات المحادثة الجيدة ما يلي:"
     ]
    ],
    "src": "من صور مذاكرتك"
   },
   {
    "q": "Technology also lends itself very well to personalized and independent learning where students can work at their own pace, complete interactive exercises in class or at home and receive immediate feedback. Gaining points for their efforts and being able to Authentic resources e-reader online forum blog wiki podcast compare their scores with their classmates is motivating for them too and adds an element of engaging to their learning.",
    "pairs": [
     [
      "Technology also lends itself very well to personalized and independent learning where students can work at their own pace, complete interactive exercises in class or at home and receive immediate feedback.",
      "التكنولوجيا أيضًا تناسب جدًا التعلم الشخصي والمستقل، حيث يستطيع الطلاب العمل بالسرعة التي تناسبهم، وإكمال تدريبات تفاعلية في الفصل أو في المنزل، والحصول على تعليقات فورية."
     ],
     [
      "Gaining points for their efforts and being able to compare their scores with their classmates is motivating for them too and adds an element of engaging to their learning.",
      "وحصولهم على نقاط مقابل مجهودهم وقدرتهم على مقارنة درجاتهم بزملائهم أمر محفز لهم أيضًا، ويضيف عنصرًا من التشويق إلى تعلمهم."
     ]
    ],
    "src": "من صور مذاكرتك"
   },
   {
    "q": "Work-life balance refers to the balance between a person's work and his personal life. Work-life balance refers to the idea that you need time for both work and other aspects of life. Other aspects of life can be personal interests, family and social or leisure activities. Many people work longer hours and use fewer vacation days, in part because of globalization, outsourcing, and a loss of job security. As a result, employees have less time for personal interests, personal development, and family. Reduced productivity, depression, high levels of stress, and burnout result from such an imbalance.",
    "pairs": [
     [
      "Work-life balance refers to the balance between a person's work and his personal life.",
      "يشير التوازن بين العمل والحياة إلى التوازن بين عمل الشخص وحياته الشخصية."
     ],
     [
      "Work-life balance refers to the idea that you need time for both work and other aspects of life.",
      "أي أنه يعني أنك تحتاج وقتًا للعمل وللجوانب الأخرى من الحياة."
     ],
     [
      "Other aspects of life can be personal interests, family and social or leisure activities.",
      "وهذه الجوانب الأخرى قد تكون اهتمامات شخصية، أو الأسرة، أو أنشطة اجتماعية أو أنشطة وقت الفراغ."
     ],
     [
      "Many people work longer hours and use fewer vacation days, in part because of globalization, outsourcing, and a loss of job security.",
      "كثير من الناس يعملون ساعات أطول ويأخذون أيام إجازة أقل، ويرجع ذلك جزئيًا إلى العولمة والاستعانة بمصادر خارجية وفقدان الأمان الوظيفي."
     ],
     [
      "As a result, employees have less time for personal interests, personal development, and family.",
      "ونتيجة لذلك، يصبح لدى الموظفين وقت أقل للاهتمامات الشخصية وتطوير الذات والأسرة."
     ],
     [
      "Reduced productivity, depression, high levels of stress, and burnout result from such an imbalance.",
      "وينتج عن هذا الخلل انخفاض الإنتاجية والاكتئاب ومستويات عالية من التوتر والإرهاق."
     ]
    ],
    "src": "من صور مذاكرتك"
   },
   {
    "q": "also helps to keep in mind that trial and error is a natural way of living. It is how we have evolved over time. It is better to be with our natural evolution than to fight it and make life harder",
    "pairs": [
     [
      "also helps to keep in mind that trial and error is a natural way of living.",
      "يساعد أيضًا على أن نضع في اعتبارنا أن المحاولة والخطأ طريقة طبيعية للحياة."
     ],
     [
      "It is how we have evolved over time.",
      "وهي الطريقة التي تطورنا بها عبر الزمن."
     ],
     [
      "It is better to be with our natural evolution than to fight it and make life harder",
      "والأفضل أن نكون مع تطورنا الطبيعي بدلًا من أن نقاومه ونجعل الحياة أصعب."
     ]
    ],
    "src": "من صور مذاكرتك · أول القطعة ناقص"
   }
  ]
 },
 {
  "id": "ex",
  "t": "أسئلة الامتحانات السابقة",
  "sub": "امتحانات ٢٠٢١ – ٢٠٢٥ · ٩٤ سؤال",
  "items": [
   {
    "y": "٢٠٢١",
    "q": "Clean your room",
    "o": [
     "fragment",
     "comma splice",
     "correct",
     "fused"
    ],
    "a": 2,
    "w": "جملة أمرية كاملة، الفاعل مفهوم (you).",
    "k": 1
   },
   {
    "y": "٢٠٢١",
    "q": "He ______ ill for 10 days.",
    "o": [
     "was",
     "is",
     "has been"
    ],
    "a": 2,
    "w": "مرتبط بالحاضر (for / since / yet / ever) → مضارع تام.",
    "k": 0
   },
   {
    "y": "٢٠٢١",
    "q": "He asked what I ______ .",
    "o": [
     "like",
     "liked",
     "has liked"
    ],
    "a": 1,
    "w": "بعد asked (كلام منقول) بنرجع زمن الفعل → liked.",
    "k": 0
   },
   {
    "y": "٢٠٢١",
    "q": "The train had left before we ______ the station.",
    "o": [
     "reached",
     "had reached",
     "has reached"
    ],
    "a": 0,
    "w": "بعد before الفعل ماضي بسيط، والتام على الحدث الأسبق.",
    "k": 0
   },
   {
    "y": "٢٠٢١",
    "q": "Ali ______ out an hour ago.",
    "o": [
     "has gone",
     "went",
     "go",
     "goes"
    ],
    "a": 1,
    "w": "وقت ماضي محدد → ماضي بسيط.",
    "k": 0
   },
   {
    "y": "٢٠٢١",
    "q": "The child ______ because he is hungry now.",
    "o": [
     "is crying",
     "cry",
     "cried"
    ],
    "a": 0,
    "w": "دلوقتي / now / at the moment → مضارع مستمر.",
    "k": 0
   },
   {
    "y": "٢٠٢١",
    "q": "He ______ the museum yesterday.",
    "o": [
     "visited",
     "visits",
     "visit",
     "will visit"
    ],
    "a": 0,
    "w": "وقت ماضي محدد → ماضي بسيط.",
    "k": 0
   },
   {
    "y": "٢٠٢١",
    "q": "I ______ my work 3 hours ago.",
    "o": [
     "finish",
     "will finish",
     "finished"
    ],
    "a": 2,
    "w": "وقت ماضي محدد → ماضي بسيط.",
    "k": 0
   },
   {
    "y": "٢٠٢١",
    "q": "He is ______ now.",
    "o": [
     "play",
     "playing",
     "played",
     "will play"
    ],
    "a": 1,
    "w": "دلوقتي / now / at the moment → مضارع مستمر.",
    "k": 0
   },
   {
    "y": "٢٠٢١",
    "q": "Although I have a headache",
    "o": [
     "fragment",
     "comma splice",
     "correct",
     "fused"
    ],
    "a": 0,
    "w": "ناقصة، محتاجة جملة تكمّل المعنى.",
    "k": 1
   },
   {
    "y": "٢٠٢١",
    "q": "Rania is afraid ______ spiders.",
    "o": [
     "from",
     "in",
     "about",
     "of"
    ],
    "a": 3,
    "w": "afraid of حاجة معينة.",
    "k": 0
   },
   {
    "y": "٢٠٢١",
    "q": "I met Nour while I ______ .",
    "o": [
     "walk",
     "will walk",
     "was walking"
    ],
    "a": 2,
    "w": "الحدث كان مستمر → ماضي مستمر (was/were + ing).",
    "k": 0
   },
   {
    "y": "٢٠٢١",
    "q": "I ______ finished my work yet.",
    "o": [
     "have not",
     "was",
     "have",
     "were"
    ],
    "a": 0,
    "w": "yet مع النفي في المضارع التام → have not.",
    "k": 0
   },
   {
    "y": "٢٠٢١",
    "q": "I was eating when my mother ______ .",
    "o": [
     "come",
     "comes",
     "came",
     "will come"
    ],
    "a": 2,
    "w": "الحدث القصير اللي قطع → ماضي بسيط.",
    "k": 0
   },
   {
    "y": "٢٠٢١",
    "q": "I ______ my work before I went to bed.",
    "o": [
     "had finished",
     "will finish",
     "finished"
    ],
    "a": 0,
    "w": "حصل قبل حاجة تانية في الماضي → had + التصريف التالت.",
    "k": 0
   },
   {
    "y": "٢٠٢١",
    "q": "after the student finished studying she took a break",
    "a": "After the student finished studying, she took a break."
   },
   {
    "y": "٢٠٢١",
    "q": "moataz please answer the call",
    "a": "Moataz, please answer the call."
   },
   {
    "y": "٢٠٢١",
    "q": "did you work on sunday marwa",
    "a": "Did you work on Sunday, Marwa?"
   },
   {
    "y": "٢٠٢١",
    "q": "sit down ali",
    "a": "Sit down, Ali."
   },
   {
    "y": "٢٠٢١",
    "q": "what are you doing next saturday",
    "a": "What are you doing next Saturday?"
   },
   {
    "y": "٢٠٢٢",
    "q": "Nourhan and Ali ______ when their parents arrived.",
    "o": [
     "were play",
     "were playing",
     "played",
     "were played"
    ],
    "a": 1,
    "w": "الحدث كان مستمر → ماضي مستمر (was/were + ing).",
    "k": 0
   },
   {
    "y": "٢٠٢٢",
    "q": "She likes tasty food but these days she ______ from fast food restaurants.",
    "o": [
     "eats",
     "eat",
     "is eating"
    ],
    "a": 2,
    "w": "these days = دلوقتي → مضارع مستمر.",
    "k": 0
   },
   {
    "y": "٢٠٢٢",
    "q": "do they ______ how to play chess?",
    "o": [
     "know",
     "knows",
     "knos"
    ],
    "a": 0,
    "w": "مع they الفعل يفضل زي ما هو → know.",
    "k": 0
   },
   {
    "y": "٢٠٢٢",
    "q": "Eat your meal",
    "o": [
     "fragment",
     "comma splice",
     "correct",
     "fused"
    ],
    "a": 2,
    "w": "جملة أمرية كاملة، الفاعل مفهوم (you).",
    "k": 1
   },
   {
    "y": "٢٠٢٢",
    "q": "I have waited you ______ the whole night.",
    "o": [
     "for",
     "ago",
     "since",
     "by"
    ],
    "a": 0,
    "w": "for + مدة زمنية (the whole night).",
    "k": 0
   },
   {
    "y": "٢٠٢٢",
    "q": "She is interested ______ History.",
    "o": [
     "about",
     "of",
     "in",
     "on"
    ],
    "a": 2,
    "w": "interested in حاجة.",
    "k": 0
   },
   {
    "y": "٢٠٢٢",
    "q": "We wanted to have a party every one agreed to come.",
    "o": [
     "fragment",
     "comma splice",
     "correct",
     "fused"
    ],
    "a": 3,
    "w": "جملتين ملزوقين من غير فاصلة ولا رابط → fused.",
    "k": 1
   },
   {
    "y": "٢٠٢٢",
    "q": "Ahmed ______ his arm on a hot iron.",
    "o": [
     "burned",
     "broke",
     "sprained"
    ],
    "a": 0,
    "w": "الحرق من مكواة → burned.",
    "k": 0
   },
   {
    "y": "٢٠٢٢",
    "q": "They ______ in Paris for 20 years.",
    "o": [
     "have been",
     "be",
     "will be",
     "has been"
    ],
    "a": 0,
    "w": "for 20 years → مضارع تام، و They → have been.",
    "k": 0
   },
   {
    "y": "٢٠٢٢",
    "q": "My sister ______ graduated from university yet.",
    "o": [
     "have not",
     "has",
     "has not",
     "is"
    ],
    "a": 2,
    "w": "yet + مفرد → has not.",
    "k": 0
   },
   {
    "y": "٢٠٢٢",
    "q": "This is the best article I ______ read.",
    "o": [
     "have ever",
     "was",
     "have never",
     "will"
    ],
    "a": 0,
    "w": "أفضل حاجة حصلت → have ever read.",
    "k": 0
   },
   {
    "y": "٢٠٢٢",
    "q": "The water ______ at 100 degrees.",
    "o": [
     "boils",
     "boiled",
     "boil",
     "will boil"
    ],
    "a": 0,
    "w": "حقيقة علمية → مضارع بسيط (٢٠٢٢ و ٢٠٢٣).",
    "k": 0
   },
   {
    "y": "٢٠٢٢",
    "q": "Amira suffers ______ diabetes.",
    "o": [
     "about",
     "in",
     "from",
     "on"
    ],
    "a": 2,
    "w": "suffer from مرض (٢٠٢٢ و ٢٠٢٣).",
    "k": 0
   },
   {
    "y": "٢٠٢٢",
    "q": "The students ______ when the teacher entered the class.",
    "o": [
     "were talk",
     "talked",
     "were talking",
     "were talked"
    ],
    "a": 2,
    "w": "الحدث المستمر كان شغال → were talking.",
    "k": 0
   },
   {
    "y": "٢٠٢٢",
    "q": "Because I'm young",
    "o": [
     "fragment",
     "comma splice",
     "correct",
     "fused"
    ],
    "a": 0,
    "w": "ناقصة، محتاجة جملة تكمّل المعنى.",
    "k": 1
   },
   {
    "y": "٢٠٢٢",
    "q": "she is my sister in law",
    "a": "She is my sister-in-law."
   },
   {
    "y": "٢٠٢٢",
    "q": "would you please read this novel",
    "a": "Would you please read this novel?"
   },
   {
    "y": "٢٠٢٢",
    "q": "mohamed hala and nour are happy",
    "a": "Mohamed, Hala and Nour are happy."
   },
   {
    "y": "٢٠٢٢",
    "q": "my mother need some tomatoes green pepper and carrots",
    "a": "My mother needs some tomatoes, green pepper and carrots."
   },
   {
    "y": "٢٠٢٢",
    "q": "before my friend finished work she called me",
    "a": "Before my friend finished work, she called me."
   },
   {
    "y": "٢٠٢٣",
    "q": "Open the door",
    "o": [
     "fragment",
     "comma splice",
     "correct",
     "fused"
    ],
    "a": 0,
    "w": "جملة أمرية كاملة، الفاعل مفهوم (you).",
    "k": 1
   },
   {
    "y": "٢٠٢٣",
    "q": "This is the best film I ______ seen.",
    "o": [
     "have ever",
     "was",
     "have never",
     "will"
    ],
    "a": 0,
    "w": "best تفضيل → have ever seen.",
    "k": 0
   },
   {
    "y": "٢٠٢٣",
    "q": "She is poor She is happy",
    "o": [
     "fragment",
     "comma splice",
     "correct",
     "fused"
    ],
    "a": 3,
    "w": "جملتين ملزوقين من غير فاصلة ولا رابط → fused.",
    "k": 1
   },
   {
    "y": "٢٠٢٣",
    "q": "Ahmed usually ______ to school every day.",
    "o": [
     "go",
     "goes",
     "went",
     "gone"
    ],
    "a": 1,
    "w": "usually → مضارع بسيط، و Ahmed → goes.",
    "k": 0
   },
   {
    "y": "٢٠٢٣",
    "q": "The sun ______ from the East.",
    "o": [
     "rises",
     "rise",
     "rose",
     "will rise"
    ],
    "a": 0,
    "w": "حقيقة ثابتة و The sun مفرد → rises.",
    "k": 0
   },
   {
    "y": "٢٠٢٣",
    "q": "She gave me a withering stare, I was really scared. This structure is",
    "o": [
     "comma splice",
     "fused one",
     "fragment"
    ],
    "a": 0,
    "w": "جملتين كاملتين بينهم فاصلة بس من غير رابط → comma splice.",
    "k": 1
   },
   {
    "y": "٢٠٢٣",
    "q": "She ______ to school yesterday.",
    "o": [
     "went",
     "goes",
     "god"
    ],
    "a": 0,
    "w": "وقت ماضي محدد → ماضي بسيط.",
    "k": 0
   },
   {
    "y": "٢٠٢٣",
    "q": "He ______ late for 30 minutes.",
    "o": [
     "was",
     "is",
     "has been"
    ],
    "a": 2,
    "w": "for 30 minutes مستمرة لحد دلوقتي → has been.",
    "k": 0
   },
   {
    "y": "٢٠٢٣",
    "q": "Every morning after breakfast, I go to college.",
    "o": [
     "comma splice",
     "fragment",
     "correct"
    ],
    "a": 2,
    "w": "فيها فاعل وفعل، والظرف في الأول بفاصلة → صح.",
    "k": 0
   },
   {
    "y": "٢٠٢٣",
    "q": "Social networking ______ have made the world really a small village.",
    "o": [
     "location",
     "places",
     "sites"
    ],
    "a": 2,
    "w": "social networking sites = مواقع التواصل.",
    "k": 0
   },
   {
    "y": "٢٠٢٣",
    "q": "He is rich he is sad.",
    "o": [
     "Fragment",
     "comma splice",
     "fused"
    ],
    "a": 2,
    "w": "جملتين ملزوقين من غير فاصلة ولا رابط → fused.",
    "k": 1
   },
   {
    "y": "٢٠٢٣ + ٢٠٢٥",
    "q": "It's a great movie. I have ______ that movie many times.",
    "o": [
     "saw",
     "seen",
     "have seen"
    ],
    "a": 1,
    "w": "بعد have بنحط التصريف التالت → seen (٢٠٢٣ و ٢٠٢٥).",
    "k": 0
   },
   {
    "y": "٢٠٢٣ + ٢٠٢٥",
    "q": "She runs two miles every day, she is very healthy.",
    "o": [
     "fragment",
     "correct",
     "comma splice"
    ],
    "a": 2,
    "w": "جملتين كاملتين بينهم فاصلة بس من غير رابط → comma splice.",
    "k": 1
   },
   {
    "y": "٢٠٢٣",
    "q": "have you been to the doctor recently",
    "a": "Have you been to the doctor recently?"
   },
   {
    "y": "٢٠٢٣ + ٢٠٢٥",
    "q": "would you please read this letter",
    "a": "Would you please read this letter?"
   },
   {
    "y": "٢٠٢٣",
    "q": "She went to get a drink didnt she",
    "a": "She went to get a drink, didn't she?"
   },
   {
    "y": "٢٠٢٣",
    "q": "the students lockers is on the left",
    "a": "The students' lockers are on the left."
   },
   {
    "y": "٢٠٢٣",
    "q": "he is my father in law",
    "a": "He is my father-in-law."
   },
   {
    "y": "٢٠٢٤",
    "q": "My aunt flew to Paris last year. She ______ on a plane before that.",
    "o": [
     "hadn't been",
     "didn't take",
     "not taken"
    ],
    "a": 0,
    "w": "حصل قبل حاجة تانية في الماضي → had + التصريف التالت.",
    "k": 0
   },
   {
    "y": "٢٠٢٤",
    "q": "At this moment, I ______ English.",
    "o": [
     "am studying",
     "study",
     "have studied"
    ],
    "a": 0,
    "w": "دلوقتي / now / at the moment → مضارع مستمر.",
    "k": 0
   },
   {
    "y": "٢٠٢٤",
    "q": "He ______ his house.",
    "o": [
     "has just left",
     "just leaves",
     "was just leaving"
    ],
    "a": 0,
    "w": "just مع المضارع التام → has just left.",
    "k": 0
   },
   {
    "y": "٢٠٢٤",
    "q": "While my dad was reading a newspaper, my brother ______ .",
    "o": [
     "came",
     "was coming",
     "had come"
    ],
    "a": 0,
    "w": "الحدث القصير اللي قطع → came.",
    "k": 0
   },
   {
    "y": "٢٠٢٤",
    "q": "We ______ a tree house last week.",
    "o": [
     "build",
     "were building",
     "built"
    ],
    "a": 2,
    "w": "وقت ماضي محدد → ماضي بسيط.",
    "k": 0
   },
   {
    "y": "٢٠٢٤",
    "q": "Two years ago, Fiona ______ her leg.",
    "o": [
     "will break",
     "had broken",
     "broke"
    ],
    "a": 2,
    "w": "وقت ماضي محدد → ماضي بسيط.",
    "k": 0
   },
   {
    "y": "٢٠٢٤",
    "q": "I ______ the dishes.",
    "o": [
     "have been washed",
     "washes",
     "have already washed"
    ],
    "a": 2,
    "w": "already → مضارع تام: have already washed.",
    "k": 0
   },
   {
    "y": "٢٠٢٤",
    "q": "Get your coat and umbrella with you; it ______ raining now.",
    "o": [
     "had been",
     "will being",
     "is"
    ],
    "a": 2,
    "w": "now → مضارع مستمر: is raining.",
    "k": 0
   },
   {
    "y": "٢٠٢٤",
    "q": "India is a fantastic country it has lovely people and great food. This structure is",
    "o": [
     "comma splice",
     "fused one",
     "fragment"
    ],
    "a": 0,
    "w": "جملتين كاملتين بينهم فاصلة بس من غير رابط → comma splice.",
    "k": 1
   },
   {
    "y": "٢٠٢٥",
    "q": "I am watching TV and my sister ______ a book.",
    "o": [
     "reading",
     "is reading",
     "reads"
    ],
    "a": 1,
    "w": "معطوف على am watching → is reading.",
    "k": 0
   },
   {
    "y": "٢٠٢٥",
    "q": "He is interested ______ History.",
    "o": [
     "about",
     "of",
     "in",
     "on"
    ],
    "a": 2,
    "w": "interested in حاجة (٢٠٢٢ و ٢٠٢٥).",
    "k": 0
   },
   {
    "y": "٢٠٢٥",
    "q": "Have you ______ really strange or interesting food?",
    "o": [
     "ever eaten",
     "never eaten",
     "ate"
    ],
    "a": 0,
    "w": "سؤال عن تجربة → have ever eaten.",
    "k": 0
   },
   {
    "y": "٢٠٢٥",
    "q": "Lina and Gehan ______ outside in the yard now.",
    "o": [
     "are playing",
     "is playing",
     "plays"
    ],
    "a": 0,
    "w": "now + فاعل جمع → are playing.",
    "k": 0
   },
   {
    "y": "٢٠٢٥",
    "q": "I couldn't watch the match because I ______ my homework at that time.",
    "o": [
     "was do",
     "was did",
     "did",
     "was doing"
    ],
    "a": 3,
    "w": "at that time الحدث كان مستمر → was doing.",
    "k": 0
   },
   {
    "y": "٢٠٢٥",
    "q": "It was kind ______ you to help.",
    "o": [
     "of",
     "in",
     "about",
     "on"
    ],
    "a": 0,
    "w": "kind of you حاجة معروفة.",
    "k": 0
   },
   {
    "y": "٢٠٢٥",
    "q": "My sister ______ ridden a bicycle. She is afraid that she will fall off.",
    "o": [
     "never",
     "has ever",
     "has never"
    ],
    "a": 2,
    "w": "has never + التصريف التالت، والمعنى نفي التجربة.",
    "k": 0
   },
   {
    "y": "٢٠٢٥",
    "q": "I can't talk to you right now because I ______ .",
    "o": [
     "am studying",
     "am study",
     "are studying"
    ],
    "a": 0,
    "w": "دلوقتي / now / at the moment → مضارع مستمر.",
    "k": 0
   },
   {
    "y": "٢٠٢٥",
    "q": "Do you ______ milk in your coffee?",
    "o": [
     "like",
     "likes",
     "liks"
    ],
    "a": 0,
    "w": "مع you الفعل يفضل زي ما هو → like.",
    "k": 0
   },
   {
    "y": "٢٠٢٥",
    "q": "I burnt my shirt while I ______ it.",
    "o": [
     "am ironing",
     "was ironing",
     "ironed",
     "irons"
    ],
    "a": 1,
    "w": "الحدث كان مستمر → ماضي مستمر (was/were + ing).",
    "k": 0
   },
   {
    "y": "٢٠٢٥",
    "q": "Should be able to visit",
    "o": [
     "fragment",
     "comma splice",
     "correct",
     "fused"
    ],
    "a": 0,
    "w": "مفيش فاعل → fragment.",
    "k": 1
   },
   {
    "y": "٢٠٢٥",
    "q": "have they been to the doctor recently",
    "a": "Have they been to the doctor recently?"
   },
   {
    "y": "٢٠٢٥",
    "q": "the students lockers is on the right",
    "a": "The students' lockers are on the right."
   },
   {
    "y": "٢٠٢٥",
    "q": "she is my mother in law",
    "a": "She is my mother-in-law."
   },
   {
    "y": "بدون سنة",
    "q": "Ice ______ at zero degree Celsius.",
    "o": [
     "melts",
     "melting",
     "melted"
    ],
    "a": 0,
    "w": "حقيقة ثابتة و Ice مفرد → melts.",
    "k": 0
   },
   {
    "y": "بدون سنة",
    "q": "All that ______ is not gold.",
    "o": [
     "glitters",
     "glittering",
     "glitter"
    ],
    "a": 0,
    "w": "All that مفرد → glitters.",
    "k": 0
   },
   {
    "y": "بدون سنة",
    "q": "Every evening after dinner",
    "o": [
     "fragment",
     "comma splice",
     "correct",
     "fused"
    ],
    "a": 0,
    "w": "ناقصة، محتاجة جملة تكمّل المعنى.",
    "k": 1
   },
   {
    "y": "بدون سنة",
    "q": "He is rich but these days he ______ his bike.",
    "o": [
     "uses",
     "use",
     "is using"
    ],
    "a": 2,
    "w": "these days → مضارع مستمر.",
    "k": 0
   },
   {
    "y": "بدون سنة",
    "q": "I broke that window while I ______ the room.",
    "o": [
     "was painting",
     "was paint",
     "painted",
     "has painted"
    ],
    "a": 0,
    "w": "الحدث كان مستمر → ماضي مستمر (was/were + ing).",
    "k": 0
   },
   {
    "y": "بدون سنة",
    "q": "I am worried ______ the exam.",
    "o": [
     "in",
     "about",
     "on",
     "of"
    ],
    "a": 1,
    "w": "worried about حاجة.",
    "k": 0
   },
   {
    "y": "بدون سنة",
    "q": "She suffers ______ a heart disease.",
    "o": [
     "about",
     "in",
     "from",
     "on"
    ],
    "a": 2,
    "w": "suffer from مرض.",
    "k": 0
   },
   {
    "y": "بدون سنة",
    "q": "We went camping on Friday we took out tents, sleeping bags, and some food.",
    "o": [
     "fragment",
     "comma splice",
     "correct",
     "fused"
    ],
    "a": 3,
    "w": "جملتين ملزوقين من غير فاصلة ولا رابط → fused.",
    "k": 1
   },
   {
    "y": "بدون سنة",
    "q": "i need some butter garlic onions and milk",
    "a": "I need some butter, garlic, onions and milk."
   },
   {
    "y": "بدون سنة",
    "q": "would you please think about this",
    "a": "Would you please think about this?"
   },
   {
    "y": "بدون سنة",
    "q": "They filmed cleopatra movie in Egypt",
    "a": "They filmed Cleopatra movie in Egypt."
   },
   {
    "y": "بدون سنة",
    "q": "why wasnt she happy to get the job",
    "a": "Why wasn't she happy to get the job?"
   },
   {
    "y": "بدون سنة",
    "q": "ali ahmed and ibrahim are missing",
    "a": "Ali, Ahmed and Ibrahim are missing."
   }
  ]
 }
];
/* ============ helpers ============ */
const AR='٠١٢٣٤٥٦٧٨٩';
const ar=n=>String(n);
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const LET=['a','b','c','d','e'];
const KEY='eq_paper_v1';
let prog={};
try{prog=JSON.parse(localStorage.getItem(KEY)||'{}')||{};}catch(e){prog={};}
const saveProg=()=>{try{localStorage.setItem(KEY,JSON.stringify(prog));}catch(e){}};
let curSec=null;

const RULES=[
 {ar:'كتابة البراجراف',en:'How to Write a Good Paragraph',imgs:['1-r01.jpg']},
 {ar:'علامات الترقيم',en:'Punctuation Marks',imgs:['2-r02.jpg','3-r03.jpg']},
 {ar:'مشاكل الجملة',en:'Sentence Problems',imgs:['4-r04.jpg']},
 {ar:'المضارع البسيط',en:'Present Simple',imgs:['5-r05.jpg','6-r06.jpg']},
 {ar:'المضارع المستمر',en:'Present Continuous',imgs:['7-r07.jpg']},
 {ar:'المضارع التام',en:'Present Perfect',imgs:['8-r08.jpg']},
 {ar:'المضارع التام المستمر',en:'Present Perfect Continuous',imgs:['9-r09.jpg']},
 {ar:'الماضي البسيط',en:'Past Simple',imgs:['10-r10.jpg']},
 {ar:'الماضي المستمر',en:'Past Continuous',imgs:['11-r11.jpg']},
 {ar:'الماضي التام',en:'Past Perfect',imgs:['12-r12.jpg']}
];

/* ============ styles ============ */
document.head.insertAdjacentHTML('beforeend','<style>'+
'*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}'+
'html,body{margin:0;padding:0}'+
'body{background:#f4f6fa;color:#111827;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","Noto Sans Arabic",Tahoma,Arial,sans-serif;font-size:16px;line-height:1.55;-webkit-text-size-adjust:100%}'+
'.wrap{max-width:560px;margin:0 auto;padding:0 14px 44px}'+
'.top{background:linear-gradient(180deg,#0a3f9b 0%,#06307D 100%);color:#fff;padding:20px 0 22px;margin-bottom:14px}'+
'.top .inner{max-width:560px;margin:0 auto;padding:0 14px}'+
'.kick{font-size:12px;letter-spacing:.06em;color:#E7C15F;font-weight:700}'+
'h1{margin:6px 0 4px;font-size:23px;font-weight:800;letter-spacing:-.2px}'+
'.sub{margin:0;font-size:13.5px;color:rgba(255,255,255,.72)}'+
'.rule{height:3px;width:46px;background:#E7C15F;border-radius:3px;margin:12px 0 0}'+
'.secs{display:grid;gap:10px;margin-top:4px}'+
'.sec{display:flex;align-items:center;gap:12px;background:#fff;border:1px solid #e2e7f0;border-radius:14px;padding:13px 14px;cursor:pointer;text-align:right;width:100%;font-family:inherit}'+
'.sec:active{background:#eef2fa}'+
'.sec .num{flex:0 0 34px;height:34px;border-radius:10px;background:#eaf0fb;color:#06307D;font-weight:800;font-size:14px;display:flex;align-items:center;justify-content:center}'+
'.sec .tt{flex:1;min-width:0}'+
'.sec .tt b{display:block;font-size:15.5px;font-weight:700;color:#111827}'+
'.sec .tt span{display:block;font-size:12.5px;color:#5b6474;margin-top:1px}'+
'.sec .cnt{flex:0 0 auto;font-size:12px;font-weight:700;color:#0a6a32;background:#e8f6ec;border-radius:20px;padding:3px 9px}'+
'.sec .cnt.zero{color:#5b6474;background:#f0f2f7}'+
'.barhead{display:flex;justify-content:space-between;align-items:center;font-size:13px;color:#5b6474;margin:2px 2px 7px}'+
'.bar{height:7px;background:#e6eaf3;border-radius:20px;overflow:hidden;margin:0 0 16px}'+
'.bar i{display:block;height:100%;background:linear-gradient(90deg,#0a6a32,#0f8f43);border-radius:20px;transition:width .3s}'+
'.back{display:inline-flex;align-items:center;gap:6px;background:#fff;border:1px solid #e2e7f0;color:#06307D;font-family:inherit;font-weight:700;font-size:14px;padding:8px 13px;border-radius:11px;cursor:pointer;margin:0 0 12px}'+
'.sechead{margin:0 0 4px;font-size:20px;font-weight:800}'+
'.secsub{margin:0 0 14px;font-size:13px;color:#5b6474}'+
'.card{background:#fff;border:1px solid #e2e7f0;border-radius:15px;padding:14px 14px 12px;margin:0 0 12px}'+
'.qn{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:0 0 9px}'+
'.qn b{font-size:12.5px;font-weight:800;color:#06307D;background:#eaf0fb;border-radius:8px;padding:3px 9px}'+
'.qn .done{font-size:11.5px;font-weight:700;color:#0a6a32}'+
'.q{margin:0 0 10px;font-size:17px;line-height:1.5;direction:ltr;text-align:left;font-weight:600;color:#111827}'+
'.q.ar{direction:rtl;text-align:right;font-weight:400}'+
'.qlab{margin:-4px 0 10px;direction:ltr;text-align:left;font-size:12.5px;color:#5b6474}'+
'.bl{display:inline-block;min-width:62px;border-bottom:2px solid #C8922A;height:1em;vertical-align:-2px;margin:0 3px}'+
'.opts{display:grid;gap:8px}'+
'.opt{display:flex;align-items:center;gap:10px;width:100%;background:#fbfcfe;border:1.5px solid #e2e7f0;border-radius:12px;padding:11px 12px;font-family:inherit;font-size:15.5px;color:#111827;cursor:pointer;text-align:left;direction:ltr}'+
'.opt .lt{flex:0 0 22px;height:22px;border-radius:50%;background:#eef1f8;color:#5b6474;font-size:12px;font-weight:800;display:flex;align-items:center;justify-content:center;text-transform:uppercase}'+
'.opt .tx{flex:1;min-width:0}'+
'.opt:active{background:#f2f5fb}'+
'.opt.ok{border-color:#0a6a32;background:#e8f6ec}'+
'.opt.ok .lt{background:#0a6a32;color:#fff}'+
'.opt.bad{border-color:#b3261e;background:#fdecec}'+
'.opt.bad .lt{background:#b3261e;color:#fff}'+
'.opt.dim{opacity:.55}'+
'.fb{margin:10px 0 0;font-size:14.5px;font-weight:700;display:none}'+
'.fb.on{display:block}'+
'.fb.good{color:#0a6a32}'+
'.fb.bad{color:#b3261e}'+
'.why{display:none;margin:10px 0 0;background:#fff;border:1.5px solid #E7C15F;color:#8a6212;font-family:inherit;font-weight:700;font-size:13.5px;padding:7px 13px;border-radius:10px;cursor:pointer}'+
'.why.on{display:inline-block}'+
'.whybox{display:none;margin:9px 0 0;background:#fffaf0;border:1px solid #f0e0b8;border-radius:11px;padding:10px 12px;font-size:14px;color:#3f3216;line-height:1.6}'+
'.whybox.on{display:block}'+
'.show{display:block;width:100%;margin:2px 0 0;background:#06307D;color:#fff;border:0;font-family:inherit;font-weight:800;font-size:15px;padding:12px;border-radius:12px;cursor:pointer}'+
'.show.alt{background:#fff;color:#06307D;border:1.5px solid #cfd8ea}'+
'.ansbox{display:none;margin:10px 0 0;background:#eef4ff;border-right:4px solid #06307D;border-radius:11px;padding:11px 13px}'+
'.ansbox.on{display:block}'+
'.ansbox .lab{font-size:11.5px;font-weight:800;color:#06307D;letter-spacing:.04em;margin:0 0 4px}'+
'.ansbox p{margin:0;font-size:16px;direction:ltr;text-align:left;font-weight:600;color:#0b2350}'+
'.ansbox p.ar{direction:rtl;text-align:right;font-weight:500;font-size:15px}'+
'.note{margin:8px 0 0;font-size:13px;color:#5b6474}'+'.src{margin:-2px 0 10px;font-size:12.5px;color:#5b6474}'+'.pair{margin:0 0 13px}'+'.pair:last-child{margin:0}'+'.pair .en{font-size:13px;color:#5b6474;direction:ltr;text-align:left;margin:0 0 3px;line-height:1.45}'+'.pair .en .n{display:inline-block;min-width:20px;font-weight:800;color:#06307D}'+'.pair .ar{font-size:16.5px;font-weight:600;color:#0b2350;line-height:1.75}'+
'.rulecard{background:#fff;border:1px solid #e2e7f0;border-radius:15px;padding:13px 14px;margin:0 0 12px}'+
'.rulecard h3{margin:0;font-size:15.5px;font-weight:800}'+
'.rulecard .en{margin:2px 0 10px;font-size:12.5px;color:#5b6474;direction:ltr;text-align:left}'+
'.rulecard img{width:100%;border-radius:10px;border:1px solid #e6eaf3;display:block;margin:0 0 8px}'+
'.banner{position:sticky;top:0;z-index:20;background:#0a6a32;color:#fff;font-size:13.5px;font-weight:700;padding:9px 14px;display:none;align-items:center;justify-content:space-between;gap:10px}'+
'.banner.on{display:flex}'+
'.banner button{background:#fff;color:#0a6a32;border:0;font-family:inherit;font-weight:800;font-size:13px;padding:6px 11px;border-radius:9px;cursor:pointer}'+
'.foot{text-align:center;font-size:12px;color:#8b93a3;margin:18px 0 0}'+
'.secrow{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:0 0 12px}'+
'.secrow .back{margin:0}'+
'.reset{display:inline-flex;align-items:center;gap:5px;background:#fff;border:1px solid #f0c9c4;color:#b3261e;font-family:inherit;font-weight:700;font-size:13px;padding:8px 12px;border-radius:11px;cursor:pointer}'+
'.reset:active{background:#fdecec}'+
'.reset[hidden]{display:none}'+
'.resetbar{display:none;background:#fff;border:1px solid #f0c9c4;border-radius:13px;padding:12px 13px;margin:0 0 12px}'+
'.resetbar.on{display:block}'+
'.resetbar p{margin:0 0 10px;font-size:14px;color:#3f1612;font-weight:600;line-height:1.55}'+
'.resetbar .row{display:flex;gap:8px}'+
'.resetbar button{flex:1;font-family:inherit;font-weight:800;font-size:14px;padding:10px;border-radius:10px;cursor:pointer;border:0}'+
'.resetbar .yes{background:#b3261e;color:#fff}'+
'.resetbar .no{background:#f0f2f7;color:#111827}'+
'.toast{position:fixed;left:50%;transform:translateX(-50%);bottom:22px;background:#0a6a32;color:#fff;font-size:13.5px;font-weight:700;padding:9px 16px;border-radius:20px;box-shadow:0 6px 18px rgba(6,48,125,.18);opacity:0;pointer-events:none;transition:opacity .25s;z-index:40;white-space:nowrap}'+
'.toast.on{opacity:1}'+
'</style>');

/* ============ render ============ */
const appEl=document.getElementById('app');
const BLANK='<span class="bl"></span>';

function pct(sec){
 const total=sec.items.length;
 let done=0;
 sec.items.forEach((it,k)=>{ if(prog[sec.id+':'+k]) done++; });
 return {done:done,total:total};
}
function allStats(){
 let d=0,t=0;
 SECTIONS.forEach(s=>{const p=pct(s);d+=p.done;t+=p.total;});
 return {done:d,total:t};
}
function barHTML(p){
 const pc=p.total?Math.round(p.done/p.total*100):0;
 return '<div class="barhead"><span>حليت '+ar(p.done)+' من '+ar(p.total)+'</span><span>'+ar(pc)+'٪</span></div>'
  +'<div class="bar"><i style="width:'+(p.total?(p.done/p.total*100):0)+'%"></i></div>';
}

function renderHome(){
 curSec=null;
 const st=allStats();
 appEl.innerHTML=''
 +'<div class="top"><div class="inner">'
 +'<div class="kick">إنجليزي · ترم أول ٢٠٢٦ – ٢٠٢٧</div>'
 +'<h1>مراجعة Grade 2</h1>'
 +'<p class="sub">ورقة المراجعة + الترجمة + الامتحانات السابقة — '+ar(st.total)+' سؤال</p>'
 +'<div class="rule"></div>'
 +'</div></div>'
 +'<div class="wrap">'
 +barHTML(st)
 +'<div class="secs">'
 +SECTIONS.map((s,i)=>{
 const p=pct(s);
 return '<button class="sec" data-s="'+i+'">'
  +'<span class="num">'+ar(i+1)+'</span>'
  +'<span class="tt"><b>'+esc(s.t)+'</b><span>'+esc(s.sub)+'</span></span>'
  +'<span class="cnt'+(p.done?'':' zero')+'">'+ar(p.done)+'/'+ar(p.total)+'</span>'
  +'</button>';
 }).join('')
 +'<button class="sec" data-s="rules">'
 +'<span class="num">ق</span>'
 +'<span class="tt"><b>صور القواعد</b><span>من الملزمة — للمراجعة السريعة</span></span>'
 +'<span class="cnt">'+ar(RULES.length)+'</span>'
 +'</button>'
 +'</div>'
 +'<p class="foot">اضغط على أي سؤال، جاوب، وشوف الإجابة في نفس المكان.</p>'
 +'</div>';
 appEl.querySelectorAll('.sec').forEach(b=>{
 b.onclick=()=>{ const v=b.dataset.s; if(v==='rules'){renderRules();} else {renderSec(+v);} window.scrollTo(0,0); };
 });
}

function renderSec(idx){
 const s=SECTIONS[idx];
 curSec=idx;
 const p=pct(s);
 appEl.innerHTML=''
 +'<div class="top"><div class="inner">'
 +'<div class="kick">'+esc(s.sub)+'</div>'
 +'<h1>'+esc(s.t)+'</h1>'
 +'<p class="sub">حليت '+ar(p.done)+' من '+ar(p.total)+'</p>'
 +'<div class="rule"></div>'
 +'</div></div>'
 +'<div class="wrap">'
 +'<div class="secrow">'
 +'<button class="back" id="back">‹ كل الأقسام</button>'
 +(p.done?'<button class="reset" id="reset">↺ ابدأ القسم من الأول</button>':'<button class="reset" id="reset" hidden>↺ ابدأ القسم من الأول</button>')
 +'</div>'
 +'<div class="resetbar" id="resetbar"><p>هتمسح كل إجابات القسم ده وتبدأ من الأول. متأكد؟</p><div class="row"><button class="yes" id="resetyes">أيوه، امسح</button><button class="no" id="resetno">لا، خليني</button></div></div>'
 +barHTML(p)
 +'<div id="items"></div>'
 +'</div>';
 document.getElementById('back').onclick=()=>{renderHome();window.scrollTo(0,0);};
 const rBtn=document.getElementById('reset'), rBar=document.getElementById('resetbar');
 if(rBtn && p.done) rBtn.onclick=()=>{ rBar.classList.add('on'); rBtn.hidden=true; };
 document.getElementById('resetno').onclick=()=>{ rBar.classList.remove('on'); rBtn.hidden=!p.done; };
 document.getElementById('resetyes').onclick=()=>{ resetSection(idx); };
 const box=document.getElementById('items');
 box.innerHTML=s.items.map((it,k)=>card(it,s.id,k)).join('');
 wire(s,box);
}

function card(it,sid,k){
 const id=sid+':'+k;
 const done=!!prog[id];
 const q=esc(it.q).replace(/\.{5,}/g,BLANK).replace(/_{3,}/g,BLANK);
 let h='<div class="card" data-k="'+k+'">'
 +'<div class="qn"><b>س '+ar(k+1)+(it.y?' · '+esc(it.y):'')+'</b>'

 +(done?'<span class="done">تم ✓</span>':'')
 +'</div>'
 +'<p class="q">'+q+'</p>';
 if(it.k) h+='<p class="qlab">This sentence is:</p>';
 if(it.src) h+='<p class="src">'+esc(it.src)+'</p>';
 if(it.o){
 h+='<div class="opts">'+it.o.map((o,i)=>'<button class="opt" data-i="'+i+'">'
  +'<span class="lt">'+LET[i]+'</span><span class="tx">'+esc(o)+'</span></button>').join('')+'</div>'
  +'<div class="fb"></div>';
 if(it.w) h+='<button class="why">ليه الإجابة دي؟</button><div class="whybox">'+esc(it.w)+'</div>';
 }else{
 const body=it.pairs?
  it.pairs.map((p,i)=>'<div class="pair"><p class="en"><span class="n">'+(i+1)+'</span> '+esc(p[0])+'</p><p class="ar">'+esc(p[1])+'</p></div>').join('')
  :'<p>'+esc(it.a)+'</p>';
 h+='<button class="show">إظهار الإجابة</button>'
  +'<div class="ansbox"><div class="lab">الإجابة</div>'+body+'</div>';
 }
 return h+'</div>';
}

function wire(s,box){
 box.querySelectorAll('.card').forEach(c=>{
 const k=+c.dataset.k, it=s.items[k], id=s.id+':'+k;
 if(it.o){
 const fb=c.querySelector('.fb'), why=c.querySelector('.why'), wb=c.querySelector('.whybox');
 const opts=Array.from(c.querySelectorAll('.opt'));
 const lock=()=>opts.forEach(o=>o.disabled=true);
 const markDone=()=>{ if(!c.querySelector('.done')) c.querySelector('.qn').insertAdjacentHTML('beforeend','<span class="done">تم ✓</span>'); };
 if(prog[id]){
  const pick=prog[id].p;
  opts.forEach(o=>{
  const i=+o.dataset.i;
  if(i===it.a) o.classList.add('ok');
  else if(i===pick) o.classList.add('bad');
  else o.classList.add('dim');
  });
  fb.className='fb on '+(pick===it.a?'good':'bad');
  fb.innerHTML=pick===it.a?'صح ✓':'غلط — الصح: '+esc(it.o[it.a]);
  if(why) why.classList.add('on');
  lock();
 }
 opts.forEach(o=>{
  o.onclick=()=>{
  const i=+o.dataset.i, ok=(i===it.a);
  prog[id]={p:i,ok:ok?1:0}; saveProg();
  opts.forEach(x=>{
   const j=+x.dataset.i;
   if(j===it.a) x.classList.add('ok');
   else if(j===i) x.classList.add('bad');
   else x.classList.add('dim');
  });
  fb.className='fb on '+(ok?'good':'bad');
  fb.innerHTML=ok?'صح ✓':'غلط — الصح: '+esc(it.o[it.a]);
  if(why) why.classList.add('on');
  lock();
  markDone();
  updateBar(s);
  };
 });
 if(why) why.onclick=()=>{ wb.classList.toggle('on'); };
 }else{
 const btn=c.querySelector('.show'), ab=c.querySelector('.ansbox');
 if(prog[id]){ ab.classList.add('on'); btn.textContent='إخفاء الإجابة'; btn.classList.add('alt'); }
 btn.onclick=()=>{
  const on=ab.classList.toggle('on');
  btn.textContent=on?'إخفاء الإجابة':'إظهار الإجابة';
  btn.classList.toggle('alt',on);
  if(on){
  prog[id]={p:-1,ok:1}; saveProg(); updateBar(s);
  if(!c.querySelector('.done')) c.querySelector('.qn').insertAdjacentHTML('beforeend','<span class="done">تم ✓</span>');
  }
 };
 }
 });
}

function updateBar(s){
 const p=pct(s);
 const pc=p.total?Math.round(p.done/p.total*100):0;
 const bh=document.querySelector('.barhead');
 const b=document.querySelector('.bar i');
 if(bh) bh.innerHTML='<span>حليت '+ar(p.done)+' من '+ar(p.total)+'</span><span>'+ar(pc)+'٪</span>';
 const sub=document.querySelector('.top .sub');
 if(sub) sub.textContent='حليت '+ar(p.done)+' من '+ar(p.total);
 if(b) b.style.width=(p.total?(p.done/p.total*100):0)+'%';
 const rb=document.getElementById('reset');
 if(rb) rb.hidden=!(p.done>0);
}

let toastT=null;
function toast(msg){
 let el=document.getElementById('toast');
 if(!el){ document.body.insertAdjacentHTML('beforeend','<div class="toast" id="toast"></div>'); el=document.getElementById('toast'); }
 el.textContent=msg; el.classList.add('on');
 clearTimeout(toastT); toastT=setTimeout(()=>el.classList.remove('on'),2400);
}
function resetSection(idx){
 const s=SECTIONS[idx];
 const pre=s.id+':';
 Object.keys(prog).forEach(k=>{ if(k.indexOf(pre)===0) delete prog[k]; });
 saveProg();
 renderSec(idx);
 toast('مسحت القسم — ابدأ من الأول');
 window.scrollTo(0,0);
}

function renderRules(){
 curSec=null;
 appEl.innerHTML=''
 +'<div class="top"><div class="inner">'
 +'<div class="kick">من الملزمة</div>'
 +'<h1>صور القواعد</h1>'
 +'<p class="sub">صور من الملزمة — للمراجعة السريعة</p>'
 +'<div class="rule"></div>'
 +'</div></div>'
 +'<div class="wrap">'
 +'<button class="back" id="back">‹ كل الأقسام</button>'
 +RULES.map(r=>'<div class="rulecard"><h3>'+esc(r.ar)+'</h3><div class="en">'+esc(r.en)+'</div>'
  +r.imgs.map(n=>'<img src="'+n+'" alt="'+esc(r.en)+'" loading="lazy">').join('')+'</div>').join('')
 +'</div>';
 document.getElementById('back').onclick=()=>{renderHome();window.scrollTo(0,0);};
}

/* ============ offline + updates ============ */
document.body.insertAdjacentHTML('afterbegin','<div class="banner" id="upd"><span>في نسخة جديدة من الموقع</span><button id="updbtn">تحديث</button></div>');
let swReg=null, waitingWorker=null;
function showUpdate(w){ waitingWorker=w; document.getElementById('upd').classList.add('on'); }
if('serviceWorker' in navigator){
 window.addEventListener('load',()=>{
 navigator.serviceWorker.register('sw.js').then(reg=>{
 swReg=reg;
 if(reg.waiting && navigator.serviceWorker.controller) showUpdate(reg.waiting);
 reg.addEventListener('updatefound',()=>{
 const nw=reg.installing;
 if(!nw) return;
 nw.addEventListener('statechange',()=>{
 if(nw.state==='installed' && navigator.serviceWorker.controller) showUpdate(nw);
 });
 });
 document.addEventListener('visibilitychange',()=>{ if(document.visibilityState==='visible') reg.update().catch(()=>{}); });
 }).catch(()=>{});
 });
 document.getElementById('updbtn').onclick=()=>{
 if(waitingWorker){ waitingWorker.postMessage('skip'); }
 setTimeout(()=>location.reload(),120);
 };
 let refreshed=false;
 navigator.serviceWorker.addEventListener('controllerchange',()=>{
 if(refreshed) return; refreshed=true;
 if(!waitingWorker) location.reload();
 });
}

renderHome();
