// ===== אנסינים לכיתה י' – 4 יח"ל =====
// כל קטע: title, type, paras (פסקאות ממוספרות), g (מילון קטן לקטע), qs (שאלות בסגנון בגרות).
// סוגי שאלות:
//   mc   – בחירה אחת. התשובה הנכונה תמיד ראשונה ב-o (האתר מערבב).
//   two  – "Which TWO..." – בוחרים שתיים. ok = מספרי התשובות הנכונות ב-o (לא מעורבב).
//   copy – "Copy the word..." – מעתיקים מהקטע. a = תשובות מתקבלות (הראשונה מוצגת).
//   open – תשובה פתוחה קצרה. m = תשובה לדוגמה. בודקים בעצמנו מול הדוגמה.
// s = המיומנות שהשאלה בודקת (ראו SKILLS).

const SKILLS = {
  main:   { he: "רעיון מרכזי ומטרה",   icon: "🎯" },
  detail: { he: "איתור מידע בקטע",     icon: "🔎" },
  vocab:  { he: "מילים בהקשר",         icon: "📘" },
  ref:    { he: "הפניה (it / they / them)", icon: "👉" },
  infer:  { he: "הבנה והסקת מסקנות",   icon: "💡" },
};

const TEXTS = {
  u1: {
    title: "Why We Put Things Off", type: "Article",
    paras: [
      "Almost everyone has done it: you have an important assignment due next week, but instead of starting it, you clean your room, scroll through your phone, or suddenly decide to reorganize your music playlists. This habit is called procrastination, and according to psychologists, it is one of the most common problems students face.",
      "For many years, people believed that procrastinators were simply lazy or bad at managing their time. However, recent research suggests a different explanation. Many experts now see procrastination as a problem of emotions, not of time. When a task makes us feel bored, anxious or unsure of ourselves, our brain looks for a quick way to feel better. Putting the task off gives us that relief – but only for a short while.",
      "The problem is that the relief does not last. As the deadline gets closer, the stress grows, and the task often feels even harder than before. Some students end up working all night, producing work that is far below their real ability. Others feel guilty, which makes them avoid the task again. In this way, procrastination can turn into a cycle that is difficult to break.",
      "So what can be done? One popular method is to make the first step as small as possible. Instead of telling yourself \"I have to write the whole essay\", you might decide to write just the first sentence, or to work for only ten minutes. Once people begin, they usually find that the task is less unpleasant than they expected, and they often continue far beyond the ten minutes.",
      "Another useful idea is to be kind to yourself. Studies have shown that students who forgave themselves for procrastinating before one exam were less likely to procrastinate before the next one. It seems that blaming ourselves does not push us to work harder; it just adds more negative feelings – the very thing we were trying to escape in the first place.",
    ],
    g: { procrastination: "דחיינות", anxious: "חרד, לחוץ", relief: "הקלה", deadline: "מועד אחרון", guilty: "אשם", blaming: "האשמה" },
    qs: [
      { t: "mc", s: "main", q: "The main purpose of the article is to ___.", o: ["explain why people procrastinate and how to deal with it", "prove that most students are lazy", "teach readers how to organize their playlists", "compare different kinds of homework"] },
      { t: "two", s: "detail", q: "According to paragraph 2, which TWO statements are true?", o: ["Many experts connect procrastination to emotions.", "In the past, procrastinators were thought to be lazy.", "Procrastination is mainly caused by a lack of sleep.", "Most students never put things off.", "Putting off a task makes us feel better for a long time."], ok: [0, 1] },
      { t: "mc", s: "detail", q: "According to paragraph 3, what happens as the deadline gets closer?", o: ["The stress grows.", "The task becomes easier.", "Students stop feeling guilty.", "The relief becomes stronger."] },
      { t: "copy", s: "vocab", q: "Copy the word from paragraph 3 that means \"the last date by which something must be done\".", a: ["deadline"] },
      { t: "mc", s: "ref", q: "In paragraph 4, what does the word \"they\" in \"less unpleasant than they expected\" refer to?", o: ["people", "tasks", "minutes", "sentences"] },
      { t: "mc", s: "infer", q: "The writer suggests working for only ten minutes because ___.", o: ["starting is often the hardest part", "ten minutes is enough to finish an essay", "teachers prefer short pieces of work", "it helps students fall asleep"] },
      { t: "open", s: "infer", q: "According to paragraph 5, why is blaming yourself NOT a good way to stop procrastinating?", m: "Because blaming yourself only adds negative feelings, and negative feelings are exactly what make us avoid tasks in the first place." },
    ],
  },

  u2: {
    title: "The Note in the Library Book", type: "Story",
    paras: [
      "Maya had never liked the school library. It was quiet, old and smelled of dust. But in tenth grade, her history teacher gave the class a research project, and the internet did not have the information she needed. So one rainy afternoon, she found herself between the tall shelves, looking for a book about her town's history.",
      "The book she finally chose was so old that its cover was falling apart. When she opened it, a small piece of yellow paper fell onto the floor. It was a note, written in careful handwriting: \"To whoever finds this – I hope this book helps you as much as it helped me. Good luck! – R.L., 1987.\"",
      "Maya smiled. She imagined a student her age, sitting at the same table almost forty years earlier. Out of curiosity, she checked the old library card at the back of the book. The name \"Ruth Levi\" appeared there, next to the date 1987. Maya wondered what had happened to Ruth. Had she finished her project? Had she become a historian?",
      "That evening, Maya told her grandmother about the note. Her grandmother laughed so hard that she had to sit down. \"Ruth Levi?\" she said. \"That's Mrs. Cohen, the woman who runs the bakery on our street! She was a year above me at school.\" The next morning, Maya walked into the bakery holding the note. When Mrs. Cohen read it, her eyes filled with tears. \"I can't believe this little note waited for someone all these years,\" she said.",
      "Maya got an excellent grade on her project, but that was not the best part. Before returning the book, she wrote a note of her own and placed it carefully between the pages, right next to Ruth's: \"I found your note. It helped. Now it's my turn to wish the next reader good luck.\"",
    ],
    g: { shelves: "מדפים", "falling apart": "מתפרק", handwriting: "כתב יד", curiosity: "סקרנות", historian: "היסטוריון", bakery: "מאפייה" },
    qs: [
      { t: "mc", s: "detail", q: "Why did Maya go to the library?", o: ["She needed information that the internet did not have.", "She liked the smell of old books.", "Her grandmother asked her to go.", "She wanted to return a book."] },
      { t: "copy", s: "vocab", q: "Copy the word from paragraph 3 that explains WHY Maya checked the library card.", a: ["curiosity", "out of curiosity"] },
      { t: "two", s: "detail", q: "Which TWO statements are true according to paragraphs 3–4?", o: ["Ruth Levi wrote the note in 1987.", "Maya's grandmother knew Ruth.", "Ruth became a famous historian.", "Mrs. Cohen works in the school library.", "Maya found the note on the table."], ok: [0, 1] },
      { t: "mc", s: "ref", q: "In paragraph 4, \"She was a year above me at school.\" Who is \"She\"?", o: ["Ruth Levi (Mrs. Cohen)", "Maya", "Maya's grandmother", "Maya's teacher"] },
      { t: "mc", s: "infer", q: "Why did Mrs. Cohen's eyes fill with tears?", o: ["She was moved that her old note had been found.", "She was angry that Maya had taken the note.", "She was sad that the book was so old.", "She could not read her own handwriting."] },
      { t: "mc", s: "main", q: "According to paragraph 5, what was \"the best part\" of the experience for Maya?", o: ["The connection with Ruth and passing the tradition on.", "Getting an excellent grade.", "Getting free cake at the bakery.", "Finding a book about her town."] },
      { t: "open", s: "infer", q: "Why do you think Maya wrote a note of her own? Give ONE reason.", m: "Because Ruth's note encouraged her, and she wanted to pass the same encouragement on to the next student who reads the book." },
    ],
  },

  u3: {
    title: "The True Cost of a Cheap T-Shirt", type: "Article",
    paras: [
      "A T-shirt for the price of a sandwich sounds like a great deal. Today, many clothing companies offer new styles every few weeks at very low prices. This business model is known as \"fast fashion\", and it has changed the way people shop. Instead of buying a few items and wearing them for years, many young people now buy clothes often and throw them away quickly.",
      "However, these low prices have a hidden cost. Producing clothes requires huge amounts of water and energy. Growing the cotton for a single T-shirt, for example, can use thousands of liters of water. In addition, many cheap clothes are made from plastic-based materials such as polyester. When they are washed, they release tiny pieces of plastic that end up in rivers and oceans.",
      "There is also a human cost. In order to keep prices low, some factories pay their workers very little and ask them to work long hours in unsafe conditions. Several serious accidents in clothing factories have drawn the world's attention to this problem, but in many places, conditions have improved only slowly.",
      "What happens to the clothes we no longer want? Many people believe that donating them solves the problem. Unfortunately, charities receive far more clothes than they can sell. Much of what is donated is shipped abroad, and a large part eventually ends up in landfills, where it can take many years to break down.",
      "Experts say that the most effective solution is also the simplest: buy less and keep clothes longer. Wearing an item for a few more months can significantly reduce its environmental impact. Second-hand shops, clothing swaps with friends and learning to repair small holes are other ways that teenagers can enjoy fashion without paying such a high price.",
    ],
    g: { hidden: "נסתר", release: "משחררים, פולטים", conditions: "תנאים", donating: "תרומה", charities: "ארגוני צדקה", landfills: "מזבלות", impact: "השפעה" },
    qs: [
      { t: "mc", s: "detail", q: "According to paragraph 1, how has fast fashion changed the way people shop?", o: ["People buy clothes more often and keep them for less time.", "People buy fewer clothes than before.", "Clothes have become more expensive.", "People shop only once a year."] },
      { t: "copy", s: "vocab", q: "Copy the word from paragraph 2 that means \"not seen or not known\".", a: ["hidden"] },
      { t: "two", s: "detail", q: "Which TWO environmental problems are mentioned in paragraph 2?", o: ["Growing cotton uses a lot of water.", "Washing polyester releases tiny pieces of plastic.", "Clothing factories cut down forests.", "Clothes are transported by airplane.", "Old clothes cause air pollution when burned."], ok: [0, 1] },
      { t: "mc", s: "main", q: "Paragraph 3 mainly deals with ___.", o: ["the difficult conditions of some factory workers", "the history of the T-shirt", "how to wash clothes correctly", "the price of cotton"] },
      { t: "mc", s: "infer", q: "What can we learn from paragraph 4 about donating clothes?", o: ["It does not fully solve the problem.", "It is the best solution.", "It is not allowed in many countries.", "It makes new clothes cheaper."] },
      { t: "mc", s: "ref", q: "In paragraph 4, what does \"it\" in \"where it can take many years to break down\" refer to?", o: ["the donated clothing that ends up in landfills", "the landfill", "the charity", "the ship"] },
      { t: "open", s: "detail", q: "According to paragraph 5, give TWO ways teenagers can enjoy fashion and still help the environment.", m: "They can buy second-hand clothes, swap clothes with friends, repair small holes, or simply keep their clothes longer." },
    ],
  },

  u4: {
    title: "Why Do We Enjoy Being Scared?", type: "Article",
    paras: [
      "Every year, millions of people pay money to feel afraid. They watch horror movies, ride roller coasters and walk through haunted houses at amusement parks. At first, this seems strange. After all, fear is an unpleasant feeling that is supposed to protect us from danger. So why do so many of us actively look for it?",
      "Scientists explain that when we are frightened, our body prepares to face danger. The heart beats faster, we breathe more quickly, and the brain releases chemicals such as adrenaline. These chemicals make us feel extremely alert and full of energy. The key difference between a horror movie and real danger is that, deep down, we know we are safe. As a result, we can enjoy the excitement without the risk.",
      "There is also a pleasant feeling that comes afterwards. When the scary scene is over, the body relaxes, and many people feel a wave of relief and even happiness. Some researchers believe that facing a frightening experience and getting through it makes people feel stronger and more confident.",
      "Being scared can also bring people closer. Friends who scream together on a roller coaster or hide behind cushions during a film often laugh about it for days. Sharing an intense experience, psychologists say, creates a sense of connection.",
      "Of course, not everyone enjoys fear. For some people, a horror movie causes nightmares rather than excitement, and that is perfectly normal. The amount of fear we enjoy depends on our personality and on our past experiences. The important thing, experts say, is to know your own limits.",
    ],
    g: { "haunted houses": "בתי רפאים", frightened: "מפוחד", alert: "ער ודרוך", risk: "סיכון", confident: "בטוח בעצמו", intense: "עז, חזק", limits: "גבולות" },
    qs: [
      { t: "mc", s: "main", q: "Which question does the article try to answer?", o: ["Why do people enjoy feeling afraid?", "How are horror movies made?", "Which roller coaster is the scariest?", "Why do some people have nightmares?"] },
      { t: "two", s: "detail", q: "According to paragraph 2, which TWO things happen in our body when we are frightened?", o: ["Our heart beats faster.", "The brain releases adrenaline.", "We feel sleepy.", "Our body temperature drops.", "We stop breathing for a moment."], ok: [0, 1] },
      { t: "copy", s: "vocab", q: "Copy the word from paragraph 2 that means \"awake and ready to notice things\".", a: ["alert"] },
      { t: "mc", s: "infer", q: "What is \"the key difference\" between a horror movie and real danger?", o: ["When watching a movie, we know we are safe.", "Movies are louder than real danger.", "In real danger, we feel no fear.", "Movies do not affect the body."] },
      { t: "mc", s: "detail", q: "Paragraph 4 shows that being scared together can ___.", o: ["make friends feel closer", "end friendships", "cause arguments", "make people stop laughing"] },
      { t: "mc", s: "ref", q: "In paragraph 5, what does \"that\" in \"and that is perfectly normal\" refer to?", o: ["having nightmares instead of enjoying a horror movie", "watching horror movies every day", "enjoying roller coasters", "having a strong personality"] },
      { t: "open", s: "detail", q: "According to paragraph 3, how can people feel AFTER a scary experience is over? Mention TWO feelings.", m: "They can feel relief and happiness, and they may also feel stronger and more confident." },
    ],
  },

  u5: {
    title: "A Week Without Screens", type: "Personal Story",
    paras: [
      "When our school announced a \"Screen-Free Week\", most of my class groaned. No phone, no video games, no streaming series – for seven whole days, except for schoolwork. I was sure I would not last more than a day. I was used to checking my phone the moment I woke up, and I usually fell asleep with it in my hand.",
      "The first two days were honestly difficult. I kept reaching for my pocket even though my phone was locked in a drawer at home. I felt that I was missing out on everything my friends were saying. At dinner, I had nothing to do with my hands, so I actually talked to my parents. My dad looked so surprised that my mom started to laugh.",
      "By the third day, something changed. I started reading a novel that had been sitting on my shelf for a year, and I finished it in two evenings. I also went running with my neighbor, and I noticed that I was falling asleep much faster than usual. My mind felt calmer, as if someone had turned down the volume.",
      "Not everything was perfect. I missed a birthday invitation because it was sent only in a group chat, and I had to apologize later. This made me realize that screens are not just entertainment; for my generation, they are also the main way we communicate.",
      "Now that the week is over, I have my phone back, but I use it differently. I don't take it to bed anymore, and I keep it in my bag during meals. I don't think screens are evil – I just learned that I can control them, instead of letting them control me.",
    ],
    g: { groaned: "נאנחו, רטנו", "missing out": "מפספס", novel: "רומן (ספר)", apologize: "להתנצל", generation: "דור", evil: "רע, מרושע" },
    qs: [
      { t: "mc", s: "detail", q: "How did the writer feel when the Screen-Free Week was announced?", o: ["Doubtful about being able to succeed", "Excited and confident", "Angry at the parents", "Happy to have free time"] },
      { t: "copy", s: "vocab", q: "Copy the phrase from paragraph 2 that shows the writer was worried about not knowing what friends were saying.", a: ["missing out", "missing out on everything", "missing out on everything my friends were saying", "i felt that i was missing out"] },
      { t: "mc", s: "infer", q: "Why did the writer's dad look so surprised? (paragraph 2)", o: ["Because the writer was talking with the family at dinner", "Because the phone was locked in a drawer", "Because the food was bad", "Because the writer was laughing"] },
      { t: "two", s: "detail", q: "Which TWO positive changes happened from the third day on? (paragraph 3)", o: ["The writer finished a novel.", "The writer fell asleep faster.", "The writer won a running race.", "The writer bought a new phone.", "The writer joined a book club."], ok: [0, 1] },
      { t: "mc", s: "vocab", q: "In paragraph 3, \"as if someone had turned down the volume\" means that the writer felt ___.", o: ["calmer", "louder", "more tired", "angrier"] },
      { t: "mc", s: "ref", q: "In paragraph 4, what does \"it\" in \"because it was sent only in a group chat\" refer to?", o: ["the birthday invitation", "the phone", "the screen", "the week"] },
      { t: "open", s: "main", q: "What is the writer's main conclusion in paragraph 5?", m: "Screens are not bad in themselves, but it is important to control them and not let them control you." },
    ],
  },

  u6: {
    title: "Bees on the Roof", type: "Article",
    paras: [
      "On the roof of a busy office building in the center of a big city, thousands of bees are hard at work. It may sound unusual, but urban beekeeping – keeping bees in cities – has become increasingly popular in recent years. Hotels, schools and even museums in cities around the world now have their own hives.",
      "Why bring bees to the city? Bees are essential for our food supply. As they move from flower to flower collecting nectar, they carry pollen, which helps plants produce fruit and seeds. Without bees and other pollinators, many of the fruits and vegetables we eat would become rare and expensive. In recent decades, however, bee populations in many regions have declined because of pesticides, disease and the loss of natural habitats.",
      "Surprisingly, cities can be good places for bees. Parks, gardens and balconies offer a wide variety of flowers, and cities often use fewer pesticides than large farms do. Some urban beekeepers even report that their bees produce more honey than bees in the countryside.",
      "Not all experts are enthusiastic, though. Some scientists warn that adding too many honeybee hives to a city may harm wild bees, which compete with them for the same flowers. They argue that planting more flowers and creating green spaces would help all pollinators more than simply adding hives.",
      "For students, a school hive can be a living classroom. Learners can observe how a bee colony works, study biology up close and even sell their own honey. Most importantly, they learn that protecting nature does not only happen far away in forests – it can begin on the roof above their heads.",
    ],
    g: { urban: "עירוני", hives: "כוורות", essential: "חיוני", declined: "ירדו, פחתו", pesticides: "חומרי הדברה", habitats: "בתי גידול", enthusiastic: "נלהבים" },
    qs: [
      { t: "mc", s: "main", q: "What is the article mainly about?", o: ["keeping bees in cities", "how to make honey at home", "why bees are dangerous", "the history of museums"] },
      { t: "copy", s: "vocab", q: "Copy the word from paragraph 2 that means \"went down in number\".", a: ["declined"] },
      { t: "two", s: "detail", q: "According to paragraph 2, which TWO reasons explain why there are fewer bees?", o: ["pesticides", "disease", "too many cities", "cold weather", "too much honey"], ok: [0, 1] },
      { t: "mc", s: "detail", q: "According to paragraph 3, why can cities be good for bees?", o: ["They have many kinds of flowers and use fewer pesticides.", "They are colder than farms.", "They have no other insects.", "People feed the bees sugar."] },
      { t: "mc", s: "ref", q: "In paragraph 4, what does \"them\" in \"which compete with them\" refer to?", o: ["the honeybees in the hives", "the scientists", "the flowers", "the cities"] },
      { t: "mc", s: "infer", q: "What do the scientists in paragraph 4 suggest?", o: ["Planting more flowers is better than only adding hives.", "All city hives should be removed.", "Wild bees should be moved to farms.", "Cities should use more pesticides."] },
      { t: "open", s: "detail", q: "According to paragraph 5, what can students learn from a school hive? Mention ONE thing.", m: "They can learn how a bee colony works, study biology up close, or learn that protecting nature can start close to home." },
    ],
  },

  u7: {
    title: "The Song That Brings Back Memories", type: "Article",
    paras: [
      "Have you ever heard a song on the radio and suddenly found yourself remembering a summer trip, a friend or a moment from your childhood? You are not alone. Scientists have found that music is one of the strongest triggers of memory. A few notes can bring back not only events, but also the emotions we felt at the time.",
      "One reason for this is that music activates many areas of the brain at once, including areas connected to emotion, movement and memory. Because of this, memories linked to music are often stored more deeply. Interestingly, many adults feel the strongest connection to songs they heard as teenagers and young adults – a period of life full of new and intense experiences.",
      "This connection has led to remarkable results in hospitals and care homes. Some patients with dementia, a disease that damages memory, can no longer recognize members of their own family. Yet when they hear a favorite song from their youth, they may begin to sing along, smile or even talk about the past. For their families, these moments can be deeply moving.",
      "Music can also help students – but it depends on the music. Some studies suggest that calm background music without lyrics may help certain people concentrate while studying. On the other hand, songs with words can be distracting, especially when the task involves reading or writing, because the brain tries to process two sets of words at the same time.",
      "So the next time a song makes you feel nostalgic, remember that something powerful is happening in your brain. And who knows? The songs you are listening to today may become the soundtrack to your memories many years from now.",
    ],
    g: { triggers: "גורמים מעוררים", activates: "מפעיל", remarkable: "מדהים", dementia: "דמנציה (שיטיון)", lyrics: "מילים של שיר", distracting: "מסיח את הדעת", nostalgic: "נוסטלגי, מתגעגע" },
    qs: [
      { t: "mc", s: "detail", q: "According to paragraph 1, a song can bring back ___.", o: ["both events and emotions", "only sad memories", "only childhood memories", "nothing important"] },
      { t: "mc", s: "detail", q: "According to paragraph 2, why are memories linked to music stored deeply?", o: ["Music activates many areas of the brain at once.", "Music is usually very loud.", "People listen to music every day.", "Songs are short and easy."] },
      { t: "two", s: "detail", q: "Which TWO statements about patients with dementia are true? (paragraph 3)", o: ["Some cannot recognize members of their family.", "They may sing along to a favorite song.", "They all become professional singers.", "Music cures the disease completely.", "They dislike music from their youth."], ok: [0, 1] },
      { t: "copy", s: "vocab", q: "Copy the word from paragraph 4 that means \"taking your attention away from what you are doing\".", a: ["distracting"] },
      { t: "mc", s: "ref", q: "In paragraph 3, what does \"their\" in \"For their families\" refer to?", o: ["the patients'", "the doctors'", "the songs'", "the scientists'"] },
      { t: "mc", s: "infer", q: "According to paragraph 4, which is probably the BEST choice while writing an essay?", o: ["calm music without lyrics", "a loud song with words", "two songs at the same time", "a song in a language you are learning"] },
      { t: "open", s: "infer", q: "What does the writer mean by \"the soundtrack to your memories\" in paragraph 5?", m: "The songs we listen to now will remind us of this time of our lives in the future." },
    ],
  },

  u8: {
    title: "A Year Before University", type: "Article",
    paras: [
      "For many Israeli teenagers, the years after high school are already full: military or national service, and then perhaps university. But in some countries, it is common for young people to take a \"gap year\" – a year between school and university in which they travel, work or volunteer. Recently, more and more educators have been asking whether a period like this has real value.",
      "Supporters say that a gap year helps young people grow up. Away from home and from the strict schedule of school, they must make their own decisions, manage their money and solve problems on their own. Many return with a clearer idea of what they want to study. Some universities even report that students who took a gap year tend to be more motivated in their studies.",
      "Volunteering is one of the most popular ways to spend such a year. Young volunteers teach children, help build houses, work on farms or protect the environment. Daniel, 19, spent six months working with children in a small village. \"I went there thinking I would teach them,\" he says. \"In the end, they taught me much more – about patience, about happiness, and about how little you really need.\"",
      "Critics, however, point out that not everyone can afford a year without income. They also warn that some volunteer programs are organized mainly to make money, and that short-term volunteers without training may sometimes do more harm than good. They recommend checking programs carefully before joining.",
      "Whether or not a gap year is right for everyone, its supporters and critics agree on one thing: the experience is most valuable when it is planned with a clear purpose, rather than being just a long holiday.",
    ],
    g: { educators: "אנשי חינוך", supporters: "תומכים", strict: "נוקשה", motivated: "בעל מוטיבציה", critics: "מבקרים", afford: "להרשות לעצמו", income: "הכנסה" },
    qs: [
      { t: "mc", s: "vocab", q: "According to paragraph 1, what is a \"gap year\"?", o: ["a year between school and university for travel, work or volunteering", "the first year of university", "a year of military service", "a year of extra school lessons"] },
      { t: "two", s: "detail", q: "According to paragraph 2, which TWO things do young people learn to do during a gap year?", o: ["manage their money", "make their own decisions", "pass university exams", "speak several languages", "follow a strict schedule"], ok: [0, 1] },
      { t: "copy", s: "vocab", q: "Copy the word from paragraph 2 that describes students who really want to work hard.", a: ["motivated"] },
      { t: "mc", s: "infer", q: "What does Daniel mean when he says \"they taught me much more\"? (paragraph 3)", o: ["He learned important life lessons from the children.", "The children were better teachers than he was.", "He went back to school in the village.", "The children taught him math."] },
      { t: "mc", s: "detail", q: "According to paragraph 4, what is one problem that critics mention?", o: ["Not everyone can afford a year without income.", "Volunteers earn too much money.", "Universities refuse gap-year students.", "Gap years are too short."] },
      { t: "mc", s: "ref", q: "In paragraph 4, what does \"They\" in \"They recommend checking programs carefully\" refer to?", o: ["the critics", "the volunteers", "the universities", "the children"] },
      { t: "open", s: "main", q: "According to paragraph 5, when is a gap year most valuable?", m: "When it is planned with a clear purpose, and is not just a long holiday." },
    ],
  },

  u9: {
    title: "Noses That Save Lives", type: "Article",
    paras: [
      "Dogs have always been known for their excellent sense of smell. A dog's nose contains hundreds of millions of scent receptors, compared to about six million in a human nose. For years, dogs have helped police find missing people and detect hidden items. Today, scientists are training them for a new and surprising mission: detecting diseases.",
      "Many illnesses change the chemicals that the body releases, and these changes can affect the smell of a person's breath, skin or sweat. The changes are far too weak for humans to notice, but a trained dog can identify them. In experiments, dogs have been taught to recognize the smell of certain cancers, malaria and even dangerously low blood sugar in people with diabetes.",
      "Training a medical detection dog takes time. First, the dog learns to recognize a sample with a specific smell. Each time it identifies the correct sample, it receives a reward. Over many months, the dog learns to ignore other smells and focus only on the target. The best dogs can identify the correct sample with impressive accuracy.",
      "Some people with diabetes already live with specially trained \"alert dogs\". When their owner's blood sugar drops, the dog warns them by pawing or barking – sometimes even waking them up at night. For these families, the dog is not only a pet but a partner that offers a feeling of security.",
      "Scientists do not expect dogs to replace doctors or medical tests. Instead, they hope to learn exactly which chemicals the dogs are smelling and use that knowledge to develop \"electronic noses\" – machines that could one day detect diseases quickly and cheaply.",
    ],
    g: { "scent receptors": "קולטני ריח", detect: "לגלות, לזהות", mission: "משימה", experiments: "ניסויים", sample: "דגימה", reward: "פרס", accuracy: "דיוק", security: "ביטחון" },
    qs: [
      { t: "mc", s: "main", q: "What is the \"new and surprising mission\" mentioned in paragraph 1?", o: ["detecting diseases", "finding missing people", "guarding houses", "helping the police"] },
      { t: "copy", s: "vocab", q: "Copy the word from paragraph 2 that means \"tests done by scientists to discover something\".", a: ["experiments"] },
      { t: "two", s: "detail", q: "According to paragraph 2, which TWO things can trained dogs recognize?", o: ["the smell of certain cancers", "dangerously low blood sugar", "broken bones", "a high fever", "poor eyesight"], ok: [0, 1] },
      { t: "mc", s: "detail", q: "According to paragraph 3, how does a dog learn to recognize the correct smell?", o: ["It gets a reward each time it identifies the correct sample.", "It watches other dogs.", "It is punished for every mistake.", "It learns everything in one day."] },
      { t: "mc", s: "ref", q: "In paragraph 4, what does \"them\" in \"the dog warns them\" refer to?", o: ["the owners with diabetes", "the doctors", "other dogs", "the scientists"] },
      { t: "mc", s: "infer", q: "Why is the dog described as \"a partner\" in paragraph 4?", o: ["Because it helps keep its owner safe.", "Because it lives in the house.", "Because it was expensive.", "Because it can talk."] },
      { t: "open", s: "detail", q: "According to paragraph 5, what do scientists hope to develop, and why?", m: "They hope to develop \"electronic noses\" – machines that could detect diseases quickly and cheaply." },
    ],
  },

  u10: {
    title: "The Day the Lights Went Out", type: "Story",
    paras: [
      "It happened on the hottest evening of the summer. At exactly 8:15, every light in our building went out. The air conditioner stopped, the refrigerator went silent, and my brother let out a cry of horror: his computer game had disappeared just as he was about to win. Within minutes, we learned that the whole neighborhood was without electricity.",
      "At first, everyone stayed in their apartments, waiting for the power to come back. But as the heat became unbearable, people began going downstairs to the small garden in front of the building. Someone brought candles, someone else brought a guitar, and Mr. Ben-David from the fourth floor – a man I had never heard say more than \"good morning\" – arrived with a huge watermelon.",
      "Soon, the garden was full. Children ran between the trees with flashlights, and the adults sat in a circle, telling stories about the neighborhood as it had been thirty years earlier. I discovered that the quiet woman from the second floor had once been a famous dancer, and that our neighbor's teenage son wrote his own songs. When he played one of them on the guitar, everybody went silent and listened.",
      "The electricity returned a little after midnight. A loud cheer went up as the lights came back on, yet nobody hurried inside. We stayed a while longer, as if we were not quite ready to return to our separate lives.",
      "Since that night, something in our building has changed. People stop to chat in the stairwell, and once a month we hold a \"blackout party\" in the garden – with candles, music and, of course, watermelon. It took a broken power line to show us that we had been living next to a group of fascinating strangers.",
    ],
    g: { horror: "אימה", unbearable: "בלתי נסבל", flashlights: "פנסים", cheer: "קריאת שמחה", stairwell: "חדר מדרגות", fascinating: "מרתקים", strangers: "זרים" },
    qs: [
      { t: "mc", s: "detail", q: "Why was the writer's brother upset? (paragraph 1)", o: ["His computer game disappeared just before he won.", "He was afraid of the dark.", "The refrigerator was empty.", "He could not find a candle."] },
      { t: "copy", s: "vocab", q: "Copy the word from paragraph 2 that means \"too difficult to deal with or accept\".", a: ["unbearable"] },
      { t: "mc", s: "infer", q: "What does the writer suggest about Mr. Ben-David in paragraph 2?", o: ["He usually did not talk much with the neighbors.", "He was the building's electrician.", "He played the guitar.", "He was the writer's uncle."] },
      { t: "two", s: "detail", q: "Which TWO things did the writer discover in paragraph 3?", o: ["A quiet neighbor had once been a famous dancer.", "A teenage neighbor wrote his own songs.", "Mr. Ben-David grew watermelons.", "The neighborhood was built last year.", "The writer's brother could play the guitar."], ok: [0, 1] },
      { t: "mc", s: "ref", q: "In paragraph 3, what does \"one of them\" in \"he played one of them\" refer to?", o: ["his songs", "the trees", "the flashlights", "the stories"] },
      { t: "mc", s: "main", q: "What is the main message of the story?", o: ["Unexpected events can bring people closer together.", "Electricity can be dangerous.", "Summers are getting hotter.", "Children should not play computer games."] },
      { t: "open", s: "detail", q: "According to paragraph 5, how has life in the building changed since the blackout? Mention ONE change.", m: "People stop to chat in the stairwell, and once a month they hold a \"blackout party\" in the garden." },
    ],
  },
};

// שני אנסינים בכל יום
const DAYS = [
  { day: 1, texts: ["u1", "u2"] },
  { day: 2, texts: ["u3", "u4"] },
  { day: 3, texts: ["u5", "u6"] },
  { day: 4, texts: ["u7", "u8"] },
  { day: 5, texts: ["u9", "u10"] },
];

// מילים "בינוניות" – פחות קשות, אבל טוב שאפשר לבדוק אותן בלחיצה
const MORE_GLOSS = {
  u1: { assignment: "מטלה", "instead of": "במקום", habit: "הרגל", "according to": "לפי", common: "נפוץ", lazy: "עצלן", research: "מחקר", suggests: "מציע, מרמז", emotions: "רגשות", task: "משימה", ability: "יכולת", avoid: "להימנע", method: "שיטה", unpleasant: "לא נעים", expected: "ציפו", forgave: "סלחו", escape: "לברוח" },
  u2: { quiet: "שקט", "research project": "עבודת חקר", rainy: "גשום", cover: "כריכה", "whoever": "מי שלא יהיה", imagined: "דמיינה", earlier: "מוקדם יותר", wondered: "תהתה", grandmother: "סבתא", tears: "דמעות", excellent: "מצוין", returning: "להחזיר", carefully: "בזהירות", turn: "תור" },
  u3: { price: "מחיר", deal: "עסקה", items: "פריטים", throw: "לזרוק", however: "אבל, עם זאת", producing: "ייצור", huge: "ענק", amounts: "כמויות", energy: "אנרגיה", tiny: "זעיר", factories: "מפעלים", workers: "עובדים", unsafe: "לא בטוח", accidents: "תאונות", improved: "השתפרו", abroad: "לחו\"ל", eventually: "בסופו של דבר", effective: "יעיל", reduce: "להפחית", repair: "לתקן" },
  u4: { afraid: "מפחד", strange: "מוזר", "after all": "הרי, בסופו של דבר", unpleasant: "לא נעים", "supposed to": "אמור ל-", danger: "סכנה", prepares: "מתכונן", breathe: "לנשום", chemicals: "חומרים כימיים", extremely: "מאוד, ביותר", excitement: "התרגשות", afterwards: "אחר כך", relaxes: "נרגע", scream: "לצרוח", nightmares: "סיוטים", personality: "אישיות", experiences: "חוויות" },
  u5: { announced: "הודיעה", "except for": "חוץ מ-", "used to": "רגיל ל-", honestly: "בכנות", "reaching for": "מושיט יד אל", drawer: "מגירה", surprised: "מופתע", shelf: "מדף", neighbor: "שכן", noticed: "שמתי לב", invitation: "הזמנה", realize: "להבין", entertainment: "בידור", communicate: "לתקשר", differently: "אחרת", control: "לשלוט" },
  u6: { roof: "גג", unusual: "לא רגיל", increasingly: "יותר ויותר", popular: "פופולרי", "food supply": "אספקת מזון", collecting: "אוספות", pollen: "אבקה", produce: "לייצר", seeds: "זרעים", rare: "נדיר", expensive: "יקר", decades: "עשורים", surprisingly: "באופן מפתיע", variety: "מגוון", countryside: "כפר, אזור כפרי", warn: "מזהירים", harm: "להזיק", compete: "מתחרות", observe: "לצפות", colony: "מושבה" },
  u7: { suddenly: "פתאום", childhood: "ילדות", "you are not alone": "אתה לא לבד", emotions: "רגשות", areas: "אזורים", brain: "מוח", connected: "קשורים", stored: "נשמרים", deeply: "עמוק", period: "תקופה", patients: "מטופלים", recognize: "לזהות", youth: "נעורים", moving: "מרגש", concentrate: "להתרכז", "on the other hand": "מצד שני", process: "לעבד", powerful: "חזק, עוצמתי" },
  u8: { already: "כבר", service: "שירות", perhaps: "אולי", common: "נפוץ", volunteer: "להתנדב", value: "ערך", decisions: "החלטות", manage: "לנהל", clearer: "ברור יותר", "tend to": "נוטים ל-", village: "כפר", patience: "סבלנות", happiness: "אושר", "point out": "מציינים", organized: "מאורגנים", training: "הכשרה", harm: "נזק", recommend: "ממליצים", "agree on": "מסכימים על", purpose: "מטרה", holiday: "חופשה" },
  u9: { "sense of smell": "חוש ריח", missing: "נעדרים", items: "פריטים", illnesses: "מחלות", breath: "נשימה", sweat: "זיעה", weak: "חלש", trained: "מאומן", identify: "לזהות", certain: "מסוימים", "blood sugar": "סוכר בדם", specific: "מסוים", ignore: "להתעלם", target: "מטרה", impressive: "מרשים", owner: "בעלים", drops: "יורד", warns: "מזהיר", partner: "שותף", replace: "להחליף", knowledge: "ידע", cheaply: "בזול" },
  u10: { exactly: "בדיוק", "air conditioner": "מזגן", refrigerator: "מקרר", silent: "שקט", disappeared: "נעלם", "within minutes": "תוך דקות", neighborhood: "שכונה", electricity: "חשמל", apartments: "דירות", downstairs: "למטה", candles: "נרות", huge: "ענק", circle: "מעגל", discovered: "גיליתי", returned: "חזר", hurried: "מיהר", separate: "נפרד", chat: "לפטפט", "power line": "קו חשמל" },
};
for (const id in MORE_GLOSS) TEXTS[id].g = { ...MORE_GLOSS[id], ...TEXTS[id].g };
