// ===== הבנת הנקרא - אנגלית כיתה ז' (רמת א'1) =====
// לכל קטע: כותרת, סוג טקסט, פסקאות, 5 שאלות סגורות ושאלה פתוחה אחת עם תשובה לדוגמה.
// בשאלות: התשובה הנכונה היא תמיד הראשונה ברשימה (האתר מערבב את הסדר).
// tf: שאלת נכון / לא נכון. he: אפשרויות בעברית.

const TEXTS = {
  // ======================= שבוע 1 =======================
  t1: {
    title: "A New School Year", type: "Story",
    paras: [
      `Noam is starting seventh grade at a new middle school. On the first day, he was a little nervous because he did not know anyone. His new schedule was also very different. Instead of one main teacher, he now has a different teacher for every subject, and he has to walk to a different classroom after every lesson.`,
      `In his first math lesson, Noam made a mistake on the board. A few students laughed, but the teacher, Mrs. Levi, smiled and said, "Mistakes help us learn." Then she explained the exercise again, step by step. Noam noticed that many other students had the same problem.`,
      `After a few weeks, Noam felt much better. He prepared his bag every evening, checked his schedule and asked questions when he did not understand something. By the end of the first month, his grades had improved, and he had two new friends from his science class.`,
    ],
    qs: [
      { q: "Why was Noam nervous on the first day?", opts: ["He did not know anyone.", "He forgot his bag.", "He was late for class.", "He did not like math."] },
      { q: "What is different about Noam's new schedule?", opts: ["He has a different teacher for every subject.", "He has only one teacher.", "He has no math lessons.", "He studies at home."] },
      { q: "The teacher was angry when Noam made a mistake.", tf: true, opts: ["False", "True"] },
      { q: "In paragraph 2, the word \"explained\" means:", he: true, opts: ["הסבירה", "שכחה", "כתבה", "צעקה"] },
      { q: "What did Noam do every evening?", opts: ["He prepared his bag.", "He watched TV.", "He called his friends.", "He did science experiments."] },
    ],
    open: { q: "How was Noam's situation different at the end of the first month? Give two details.", model: "His grades had improved, and he had two new friends from his science class." },
  },
  t2: {
    title: "Library Rules", type: "Notice",
    paras: [
      `Welcome to the Greenfield Middle School Library! Opening hours: Sunday to Thursday, 8:00–16:00. On Fridays the library is closed.`,
      `• Every student can borrow up to three books at a time.\n• You can keep a book for two weeks. If you need more time, ask the librarian.\n• Please be quiet. Students who want to talk or work in groups can use the small room at the back.\n• The computers are for research and schoolwork only. No games, please!\n• Food and drinks are not allowed, but you may bring a bottle of water.\n• If you lose or damage a book, you must pay for it.`,
      `Need help finding a book? Our librarian, Mr. Cohen, is happy to explain how to use the online catalog.`,
    ],
    qs: [
      { q: "When is the library closed?", opts: ["On Fridays", "On Sundays", "Every day at 12:00", "On Thursdays"] },
      { q: "How many books can a student borrow at one time?", opts: ["Three", "Two", "Four", "As many as he wants"] },
      { q: "Students may eat a sandwich in the library.", tf: true, opts: ["False", "True"] },
      { q: "Where can students work in groups?", opts: ["In the small room at the back", "Next to the computers", "Outside the school", "In the main hall"] },
      { q: "What can students use the library computers for?", opts: ["Research and schoolwork", "Games", "Watching movies", "Sending messages to friends"] },
    ],
    open: { q: "What happens if a student loses a book?", model: "He / She must pay for it." },
  },
  t3: {
    title: "My Older Brother", type: "Personal Story",
    paras: [
      `My name is Daniel, and I have an older brother named Ari. Ari is seventeen, and he is five years older than me. People say we look similar, but our personalities are very different. Ari is calm and patient, while I get angry quickly.`,
      `When we were younger, we argued all the time – about the TV, about the computer and even about who would sit in the front seat of the car. Our parents always told us to share, but it was not easy.`,
      `Things changed last year, when I had a hard time at school. I was failing in math, and I was too embarrassed to tell my parents. Ari noticed that something was wrong. Every evening, he sat with me and helped me with my homework. He never laughed at me, and he never told our parents my secret. He just supported me until I felt ready to tell them myself.`,
      `Since then, I trust Ari more than anyone. We still argue sometimes, but now I know he is always on my side.`,
    ],
    qs: [
      { q: "How old is Daniel?", opts: ["12", "17", "5", "22"] },
      { q: "Which sentence describes Ari?", opts: ["He is calm and patient.", "He gets angry quickly.", "He is failing in math.", "He is younger than Daniel."] },
      { q: "When they were younger, the brothers never argued.", tf: true, opts: ["False", "True"] },
      { q: "Why didn't Daniel tell his parents about his problem in math?", opts: ["He was embarrassed.", "His parents were abroad.", "Ari told him not to.", "He did not know about it."] },
      { q: "In paragraph 3, the word \"supported\" means:", he: true, opts: ["תמך", "צחק", "עזב", "שכח"] },
    ],
    open: { q: "Why does Daniel trust Ari \"more than anyone\"?", model: "Because Ari helped him with his homework every evening when he had problems in math, and he kept his secret." },
  },
  t4: {
    title: "The Marathon Grandmother", type: "Article",
    paras: [
      `Most people think that running a marathon – 42 kilometers – is only for young athletes. Rivka Shalom, 71, from Haifa, does not agree. Last spring she finished the Tel Aviv Marathon in five hours and twenty minutes.`,
      `Rivka started running only ten years ago, after her doctor told her that she needed to be more active. "At first I could not run for more than two minutes," she remembers. "My legs hurt and I wanted to stop." But she did not give up. She practiced three times a week with a running group, and her coach helped her build a healthy plan.`,
      `Rivka says that the most important part of training is rest. "Your muscles need time to get stronger. If you run every day, you can get an injury." She also eats healthy food and sleeps eight hours every night.`,
      `Rivka does not compete to win. "I compete against myself," she says. "Every year I try to improve my own time." Her next goal? The Berlin Marathon.`,
    ],
    qs: [
      { q: "How long is a marathon?", opts: ["42 kilometers", "71 kilometers", "5 kilometers", "20 kilometers"] },
      { q: "Why did Rivka start running?", opts: ["Her doctor told her to be more active.", "She wanted to win a prize.", "Her grandson asked her to.", "She was a young athlete."] },
      { q: "In the beginning, running was easy for Rivka.", tf: true, opts: ["False", "True"] },
      { q: "According to Rivka, why is rest important?", opts: ["Muscles need time to get stronger.", "Running is boring.", "Her coach is busy.", "She wants to sleep less."] },
      { q: "What does Rivka mean when she says \"I compete against myself\"?", opts: ["She tries to improve her own time.", "She does not like other runners.", "She always wins.", "She runs alone at night."] },
    ],
    open: { q: "What is Rivka's next goal?", model: "To run the Berlin Marathon." },
  },
  t5: {
    title: "Sleep: The Secret Power of Teenagers", type: "Article",
    paras: [
      `Did you know that teenagers need between eight and ten hours of sleep every night? Scientists say that most teenagers sleep less than seven hours.`,
      `Why is sleep so important? While you sleep, your body is busy. Your muscles repair themselves, and your brain organizes everything you learned during the day. Students who sleep well remember more information and get better grades. Athletes who sleep well are faster and have fewer injuries.`,
      `Many teenagers go to sleep late because they use their phones in bed. The light from the screen tells the brain that it is still daytime, so it is harder to fall asleep.`,
      `Here are three tips for better sleep:\n1. Turn off screens at least one hour before bed.\n2. Go to sleep and wake up at the same time every day – even on weekends.\n3. Do not drink cola or coffee in the evening.`,
    ],
    qs: [
      { q: "How many hours of sleep do teenagers need?", opts: ["Between eight and ten", "Less than seven", "Six", "Twelve"] },
      { q: "What does the brain do during sleep?", opts: ["It organizes what you learned.", "It stops working.", "It plays games.", "It gets tired."] },
      { q: "Athletes who sleep well have more injuries.", tf: true, opts: ["False", "True"] },
      { q: "Why is it hard to fall asleep after using a phone in bed?", opts: ["The light tells the brain that it is still daytime.", "The phone is very noisy.", "The messages are boring.", "The phone is heavy."] },
      { q: "Which tip is NOT in the text?", opts: ["Drink warm milk before bed.", "Turn off screens one hour before bed.", "Wake up at the same time every day.", "Don't drink cola in the evening."] },
    ],
    open: { q: "Choose one tip from the text that you could use. Write it in English.", model: "For example: I could turn off my phone one hour before bed." },
  },
  t6: {
    title: "The Boy Who Invented a Bracelet", type: "Article",
    paras: [
      `When Tom was eleven, his grandfather fell at home and could not reach the phone. He lay on the floor for two hours until a neighbor found him. Tom was shocked. "There must be a better way," he thought.`,
      `Tom decided to invent a simple device to help elderly people. He did a lot of research online and learned how to build small electronic machines. After six months, he had a working model: a small bracelet that can notice when a person falls. The bracelet connects to the phone and sends a message to the family immediately.`,
      `Tom's science teacher was so impressed that she sent his project to a national competition. Tom won second place, and a technology company offered to help him produce the bracelet. Today Tom is fourteen, and more than 500 families use his invention. His grandfather wears one every day. "I feel safe now," he says. "My grandson is a genius!"`,
    ],
    qs: [
      { q: "Why did Tom decide to invent the device?", opts: ["His grandfather fell and could not call for help.", "His teacher gave him homework.", "He wanted to win money.", "A company asked him to."] },
      { q: "How did Tom learn to build electronic machines?", opts: ["He did research online.", "His grandfather taught him.", "He took a course abroad.", "The company taught him."] },
      { q: "What does the bracelet do when someone falls?", opts: ["It sends a message to the family.", "It calls the police.", "It plays loud music.", "It turns on the lights."] },
      { q: "Tom won first place in the national competition.", tf: true, opts: ["False", "True"] },
      { q: "How old was Tom when his grandfather fell?", opts: ["Eleven", "Fourteen", "Six", "Seventeen"] },
    ],
    open: { q: "How many families use Tom's invention today?", model: "More than 500 families." },
  },
  t7: {
    title: "Stage Fright", type: "Story",
    paras: [
      `Shira loved singing, but only in her room. Whenever she thought about singing in front of people, her hands started to shake. She was afraid that people would laugh at her.`,
      `One day, her music teacher asked her to sing a solo at the end-of-year show. Shira wanted to say no, but she was also excited – it was her dream. She agreed.`,
      `For a month, she practiced every day. Her teacher taught her a trick: before going on stage, take five deep breaths and look at one friendly face in the audience. On the night of the show, Shira was very nervous. When she walked on stage, the lights were so bright that she could not see anyone. For a moment she felt lonely and wanted to run away. Then she remembered the trick. She breathed slowly, found her mother's smile in the second row and started to sing.`,
      `When the song ended, there was a moment of silence – and then everyone stood up and clapped. Shira was surprised. Her mother had tears in her eyes. "I am so proud of you," she said.`,
    ],
    qs: [
      { q: "Where did Shira usually sing?", opts: ["In her room", "At school", "In shows", "With a band"] },
      { q: "Why did Shira agree to sing the solo?", opts: ["It was her dream.", "Her mother made her do it.", "Her friends asked her.", "She wanted a prize."] },
      { q: "What trick did the teacher teach her?", opts: ["Take five deep breaths and look at a friendly face.", "Close your eyes while you sing.", "Drink a lot of water.", "Sing very quietly."] },
      { q: "When Shira walked on stage, she could see everyone clearly.", tf: true, opts: ["False", "True"] },
      { q: "In the last paragraph, the word \"proud\" means:", he: true, opts: ["גאה", "נבוכה", "עייפה", "כועסת"] },
    ],
    open: { q: "How did the audience react at the end of the song?", model: "There was a moment of silence, and then everyone stood up and clapped." },
  },

  // ======================= שבוע 2 =======================
  t8: {
    title: "Plastic in the Ocean", type: "Article",
    paras: [
      `Every year, about eight million tons of plastic waste end up in the ocean. Some of it comes from ships, but most of it comes from land: bottles, bags and straws that people throw away without thinking.`,
      `Plastic does not disappear. It breaks into very small pieces, called microplastics, that can stay in the water for hundreds of years. Fish and sea birds often think that these pieces are food. When they eat them, they can become sick and die. Scientists have even found microplastics in the fish that people eat.`,
      `What can we do to protect the oceans? First, we can use less plastic: carry a reusable bottle and a cloth bag. Second, we can recycle. Third, we can join a beach clean-up. Last year, volunteers in Israel collected more than 20 tons of waste from beaches in just one day.`,
      `Small actions, repeated by millions of people, can save the oceans.`,
    ],
    qs: [
      { q: "Where does most of the plastic in the ocean come from?", opts: ["From land", "From ships", "From fish", "From the rain"] },
      { q: "What are microplastics?", opts: ["Very small pieces of plastic", "A kind of fish", "A recycling machine", "Big plastic bottles"] },
      { q: "Plastic disappears from the ocean after a few weeks.", tf: true, opts: ["False", "True"] },
      { q: "Why are microplastics dangerous for fish and birds?", opts: ["They think the pieces are food and eat them.", "They make the water hot.", "They block the sun.", "They make a lot of noise."] },
      { q: "Which suggestion is NOT in the text?", opts: ["Stop eating fish.", "Carry a reusable bottle.", "Recycle.", "Join a beach clean-up."] },
    ],
    open: { q: "What happened on one day last year in Israel?", model: "Volunteers collected more than 20 tons of waste from the beaches." },
  },
  t9: {
    title: "The Community Garden", type: "Personal Story",
    paras: [
      `Last year, there was an empty, dirty lot behind our building. People threw old furniture and waste there, and nobody wanted to walk near it.`,
      `One day our neighbor, Mrs. Katz, had an idea. "Why don't we turn this place into a garden?" At first, people laughed. But Mrs. Katz did not give up. She put a note on every door in the building and invited everyone to a meeting.`,
      `Twelve people came – including me and my little sister. We cleaned the lot together, and the city gave us soil and water. Each family received a small piece of land. We planted tomatoes, cucumbers, herbs and flowers.`,
      `Today the garden is the most popular place in our neighborhood. Old people sit there in the morning, and children play there in the afternoon. We save money because we grow our own vegetables, and we use a compost bin to recycle food waste. But the best thing is that neighbors who never spoke before are now good friends.`,
    ],
    qs: [
      { q: "What was behind the building before the garden?", opts: ["An empty, dirty lot", "A park", "A school", "A shop"] },
      { q: "How did Mrs. Katz invite people to the meeting?", opts: ["She put a note on every door.", "She called everyone.", "She wrote in the newspaper.", "She sent messages online."] },
      { q: "How many people came to the meeting?", opts: ["Twelve", "Two", "Twenty", "Everyone in the building"] },
      { q: "The city helped by giving soil and water.", tf: true, opts: ["True", "False"] },
      { q: "According to the writer, what is the BEST thing about the garden?", opts: ["Neighbors became good friends.", "They save money.", "They grow tomatoes.", "Children can play there."] },
    ],
    open: { q: "Write two ways the garden helps the people in the neighborhood.", model: "They save money because they grow their own vegetables, and neighbors who never spoke before are now friends. (Also: they recycle food waste; old people and children have a place to sit and play.)" },
  },
  t10: {
    title: "A Trip That Went Wrong", type: "Personal Story",
    paras: [
      `Last summer my family flew abroad for the first time – to Rome, Italy. We planned everything carefully, but the journey did not start well.`,
      `First, our flight had a three-hour delay because of a storm. We waited at the airport, and my little brother cried the whole time. When we finally arrived in Rome, we discovered that one of our suitcases was missing. All of my clothes were inside!`,
      `My father went to the airline office. The clerk asked for his passport and our flight number and promised that the luggage would come the next day. It did not come the next day – it came three days later. Meanwhile, I had to wear my father's T-shirts, which were much too big for me.`,
      `Still, the trip was wonderful. We had an excellent guide who told us amazing stories about ancient Rome. We visited the Colosseum, ate the best pizza of my life and threw coins into the Trevi Fountain. Now Rome is my favorite destination in the world, and I learned an important lesson: always pack a change of clothes in your hand bag!`,
    ],
    qs: [
      { q: "Why was the flight delayed?", opts: ["Because of a storm", "Because of a missing passport", "Because the brother was sick", "Because the taxi was late"] },
      { q: "What problem did the family discover in Rome?", opts: ["One suitcase was missing.", "The hotel was closed.", "They lost a passport.", "They had no guide."] },
      { q: "The luggage arrived the next day.", tf: true, opts: ["False", "True"] },
      { q: "Why did the writer wear his father's T-shirts?", opts: ["His clothes were in the missing suitcase.", "He liked his father's clothes.", "It was very cold.", "The guide told him to."] },
      { q: "What lesson did the writer learn?", opts: ["Pack a change of clothes in your hand bag.", "Never fly abroad.", "Always travel with a guide.", "Buy new clothes on every trip."] },
    ],
    open: { q: "Write two things the family did in Rome.", model: "They visited the Colosseum and threw coins into the Trevi Fountain. (Also: they ate pizza; they heard stories from a guide.)" },
  },
  t11: {
    title: "How to Make Shakshuka", type: "Recipe",
    paras: [
      `Shakshuka is a popular dish in Israel. It is easy to make, healthy and delicious. This recipe is for four people.`,
      `Ingredients: 2 tablespoons of olive oil, 1 onion, 2 red peppers, 4 fresh tomatoes (or 1 can of tomatoes), 2 cloves of garlic, salt, pepper, paprika, 6 eggs.`,
      `Instructions:\n1. Cut the onion and the peppers into small pieces.\n2. Heat the oil in a large pan and cook the onion and peppers for 5 minutes.\n3. Add the garlic and the tomatoes. Mix well and add salt, pepper and paprika.\n4. Cook the sauce on low heat for 15 minutes, until it becomes thick.\n5. Make six small holes in the sauce and break an egg into each one.\n6. Cover the pan and cook for 6–8 minutes, until the eggs are ready.`,
      `Serve hot with fresh bread. Be careful – the pan is very hot! Tip: If you like spicy food, add a little hot pepper in step 3.`,
    ],
    qs: [
      { q: "How many people is this recipe for?", opts: ["Four", "Six", "Two", "Fifteen"] },
      { q: "What do you do FIRST?", opts: ["Cut the onion and the peppers.", "Break the eggs.", "Heat the bread.", "Add the garlic."] },
      { q: "How long do you cook the sauce before you add the eggs?", opts: ["15 minutes", "5 minutes", "6–8 minutes", "One hour"] },
      { q: "You can use tomatoes from a can.", tf: true, opts: ["True", "False"] },
      { q: "What should you add if you like spicy food?", opts: ["A little hot pepper", "More eggs", "Sugar", "Bread"] },
    ],
    open: { q: "Why does the recipe say \"Be careful\"?", model: "Because the pan is very hot." },
  },
  t12: {
    title: "School Lunches Around the World", type: "Article",
    paras: [
      `What do students eat for lunch at school? The answer depends on where they live.`,
      `In Japan, students do not buy lunch in a cafeteria. Instead, they eat a healthy meal in their classroom with their teacher. The meal usually includes rice, fish or meat, soup and vegetables. Students take turns serving the food and cleaning up afterwards.`,
      `In France, lunch is an important part of the school day. Students sit down for about an hour and eat several courses: a salad, a main dish, cheese and a dessert, usually fruit. Fast food is not allowed.`,
      `In the United States, many schools have cafeterias where students choose from a menu. In the past, these meals were often unhealthy – lots of pizza, French fries and sweet drinks. In recent years, the government has tried to add more fruit, vegetables and whole grains.`,
      `In Israel, most students bring a sandwich from home and eat it during the ten o'clock break. Some schools now offer hot meals too. Which system do you prefer?`,
    ],
    qs: [
      { q: "Where do students in Japan eat lunch?", opts: ["In their classroom", "In a cafeteria", "At home", "In the park"] },
      { q: "What do Japanese students do after the meal?", opts: ["They clean up.", "They go to sleep.", "They go home.", "They play sports."] },
      { q: "In France, students eat lunch very quickly, in 15 minutes.", tf: true, opts: ["False", "True"] },
      { q: "What was the problem with school meals in the United States in the past?", opts: ["They were often unhealthy.", "They were too expensive.", "They were too small.", "There was no menu."] },
      { q: "When do most Israeli students eat their sandwich?", opts: ["During the ten o'clock break", "After school", "At 13:00", "In the evening"] },
    ],
    open: { q: "Which school lunch system do you prefer? Why?", model: "For example: I prefer the French system because the meals are healthy and students have time to eat." },
  },
  t13: {
    title: "Saving the Sea Turtles", type: "Article",
    paras: [
      `Sea turtles have lived in the oceans for more than 100 million years. Today, however, six of the seven species of sea turtles are endangered.`,
      `Female sea turtles return to the same beach where they were born to lay their eggs. They dig a hole in the sand at night, lay about 100 eggs and then go back to the sea. About two months later, the baby turtles come out and run to the water.`,
      `This is the most dangerous moment of their lives. Birds, crabs and dogs hunt them, and the bright lights of hotels and roads confuse them, so they walk away from the sea instead of towards it. Only about one baby turtle in a thousand survives and becomes an adult.`,
      `In Israel, the Nature and Parks Authority protects the turtles. Every summer, volunteers walk along the beaches early in the morning to find nests. They move the eggs to safe areas with a fence, and when the babies come out, they help them reach the sea.`,
    ],
    qs: [
      { q: "How many species of sea turtles are endangered?", opts: ["Six", "Seven", "One", "One hundred"] },
      { q: "Where do female sea turtles lay their eggs?", opts: ["On the beach where they were born", "In the sea", "On any beach", "Near hotels"] },
      { q: "Why are bright lights dangerous for baby turtles?", opts: ["The lights confuse them, so they walk away from the sea.", "The lights are too hot.", "The lights wake up the birds.", "The lights burn the eggs."] },
      { q: "Most baby turtles survive and become adults.", tf: true, opts: ["False", "True"] },
      { q: "In paragraph 3, the word \"survives\" means:", he: true, opts: ["שורד", "צד", "נעלם", "מאכיל"] },
    ],
    open: { q: "What do the volunteers in Israel do to help the turtles?", model: "They find the nests, move the eggs to safe areas with a fence and help the babies reach the sea." },
  },
  t14: {
    title: "Learning by Volunteering", type: "Article",
    paras: [
      `Many people think that a career starts after university. But for 15-year-old Yonatan Mizrahi, it started at a dog shelter.`,
      `Two years ago, Yonatan began to volunteer at an animal shelter near his home. Every Friday morning he fed the dogs, cleaned their cages and took them for walks. "At first I just wanted to be with animals," he says. "But I learned many skills there: how to work in a team, how to be responsible and how to stay calm with frightened animals."`,
      `The shelter's vet noticed Yonatan's hard work and invited him to watch simple treatments. That experience helped Yonatan set a clear goal: he wants to become a veterinarian.`,
      `Volunteering does not only help others. Research shows that teenagers who volunteer have more self-confidence, better social skills and, later, more success in finding a job. Employers like to hire young people who already have experience. "You don't earn money when you volunteer," says Yonatan, "but you earn something more important."`,
    ],
    qs: [
      { q: "Where does Yonatan volunteer?", opts: ["At an animal shelter", "At a hospital", "At a school", "At a zoo"] },
      { q: "What did Yonatan do every Friday morning?", opts: ["He fed, cleaned and walked the dogs.", "He studied for tests.", "He treated sick animals alone.", "He worked in a shop."] },
      { q: "What is Yonatan's goal?", opts: ["To become a veterinarian", "To open a shelter", "To become a teacher", "To earn a lot of money"] },
      { q: "According to research, volunteering can help teenagers find a job later.", tf: true, opts: ["True", "False"] },
      { q: "What does Yonatan mean by \"you earn something more important\"?", opts: ["You gain skills and experience.", "You get a big salary.", "You get a free dog.", "You don't need to study."] },
    ],
    open: { q: "Write two skills Yonatan learned at the shelter.", model: "How to work in a team and how to be responsible. (Also: how to stay calm with frightened animals.)" },
  },
};
