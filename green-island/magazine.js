// Original magazine passage supplied by the teacher; one obvious OCR typo ("lt's") corrected.
const MAGAZINE=[
"Green Island is one of Taiwan's many islands. It's popular with visitors from all over the world. They go there for its natural beauty, island culture and beautiful coral reefs.",
"There are many things to see and do on Green Island. One famous place to see is the Green Island Lighthouse. It's 33.3 meters tall, and from the top of its 150 stairs, you can see the whole island.",
"Another place is the Zhaori Hot Spring. It's one of only three saltwater hot springs in the world. The temperature of the water is around 60 to 70°C. It's also close to the sea, and there's nothing over it. So, visitors can enjoy the water while they watch the sun or stars come up.",
"One big thing to do on Green Island is check out all the natural scenery. The best spot is on the island's east coast. There, visitors can check out Sleeping Beauty Rock, Pekingese Dog Rock, Confucius Rock, and more.",
"However, the best thing to do is experience the beautiful coral reefs. The warm, clear waters around Green Island are perfect for growing coral. So, visitors can enjoy over 300 kinds of coral. They can also see lots of colorful fish.",
"That's not all. They can even send postcards home from under the water. They just need to drop them in one of the two underwater mailboxes. There are many more cool things to do on Green Island. Why not go and experience everything for yourself?"
];
// [headword or phrase, KK, POS, Traditional Chinese, example, matching forms, category]
const WORDS=[
["island","[ˈaɪlənd]","n.","島嶼","Green Island is a beautiful island.","islands?","core"],
["popular","[ˈpɑpjəlɚ]","adj.","受歡迎的","This beach is popular with tourists.","popular","core"],
["visitor","[ˈvɪzɪtɚ]","n.","遊客、訪客","Many visitors come here in summer.","visitors?","core"],
["natural","[ˈnætʃərəl]","adj.","自然的、天然的","We enjoy the natural beauty.","natural","core"],
["beauty","[ˈbjutɪ]","n.","美麗、美景","I love the beauty of the sea.","beauty","core"],
["culture","[ˈkʌltʃɚ]","n.","文化","We can learn about island culture.","culture","core"],
["famous","[ˈfeməs]","adj.","著名的","The lighthouse is famous.","famous","core"],
["meter","[ˈmitɚ]","n.","公尺","The tree is ten meters tall.","meters?","core"],
["top","[tɑp]","n.","頂端","We can see the sea from the top.","top","core"],
["stair","[stɛr]","n.","階梯","Walk up the stairs slowly.","stairs?","core"],
["whole","[hol]","adj.","整個的","You can see the whole island.","whole","core"],
["another","[əˈnʌðɚ]","adj./pron.","另一個","Let's visit another place.","another","core"],
["temperature","[ˈtɛmpərətʃɚ]","n.","溫度","What is the temperature today?","temperature","core"],
["around","[əˈraʊnd]","adv./prep.","大約；在…周圍","It is around 25°C.","around","core"],
["close","[klos]","adj.","接近的（close to）","The hotel is close to the sea.","close","core"],
["enjoy","[ɪnˈdʒɔɪ]","v.","享受、欣賞","We enjoy looking at the stars.","enjoy","core"],
["while","[hwaɪl]","conj.","當…的時候","I read while my sister cooks.","while","core"],
["scenery","[ˈsinərɪ]","n.","風景（不可數）","The scenery is beautiful.","scenery","core"],
["spot","[spɑt]","n.","地點","This is a good spot for a photo.","spot","core"],
["coast","[kost]","n.","海岸","They live on the east coast.","coast","core"],
["however","[haʊˈɛvɚ]","adv.","然而","It is hot. However, we still have fun.","however","core"],
["experience","[ɪkˈspɪrɪəns]","v./n.","體驗；經驗","You can experience island life.","experience","core"],
["clear","[klɪr]","adj.","清澈的、清楚的","The water is clear.","clear","core"],
["perfect","[ˈpɝfɪkt]","adj.","極適合的、完美的","This spot is perfect for taking photos.","perfect","core"],
["grow","[gro]","v.","生長、種植","Plants grow in sunlight.","grow(?:ing|s)?","core"],
["colorful","[ˈkʌlɚfəl]","adj.","色彩繽紛的","We saw colorful fish.","colorful","core"],
["kind","[kaɪnd]","n.","種類","There are many kinds of fish.","kinds?","core"],
["even","[ˈivən]","adv.","甚至","You can even see stars here.","even","core"],
["send","[sɛnd]","v.","寄送","I will send you a postcard.","send","core"],
["postcard","[ˈpostˌkɑrd]","n.","明信片","She sends a postcard home.","postcards?","core"],
["drop","[drɑp]","v.","投入、丟下","Drop the letter in the mailbox.","drop","core"],
["cool","[kul]","adj.","很酷的；涼爽的","That's a cool idea!","cool","core"],
["everything","[ˈɛvrɪˌθɪŋ]","pron.","一切事物","We can't see everything in one day.","everything","core"],
["yourself","[jʊrˈsɛlf]","pron.","你自己","Try it for yourself.","yourself","core"],
["coral reef","[ˈkɔrəl rif]","n.","珊瑚礁","Please protect the coral reefs.","coral reefs?|coral","extra"],
["lighthouse","[ˈlaɪtˌhaʊs]","n.","燈塔","The lighthouse helps ships.","lighthouse","extra"],
["hot spring","[hɑt sprɪŋ]","n.","溫泉","A hot spring is a tourist attraction.","hot springs?","extra"],
["saltwater","[ˈsɔltˌwɔtɚ]","adj./n.","鹹水（的）","Coral grows in saltwater.","saltwater","extra"],
["check out","[tʃɛk aʊt]","phr. v.","看看、探訪","Let's check out this beach.","check out","extra"],
["underwater","[ˈʌndɚˌwɔtɚ]","adj./adv.","水下的、在水下","There is an underwater mailbox.","underwater","extra"],
["mailbox","[ˈmelˌbɑks]","n.","郵筒、信箱","Put the letter in the mailbox.","mailbox(?:es)?","extra"]
];
const GRAMMAR=[
["one of + 複數名詞","one of + (the/限定詞) + plural noun","Green Island is one of Taiwan's many islands.","one of 表示「許多…之一」；of 後接複數，整體主詞通常為單數。","Taipei 101 is one of Taiwan's famous buildings."],
["There is / There are","There is + 單數/不可數；There are + 複數","There are many things to see and do on Green Island.","用來表示某地有某物。依後方名詞的單複數選 is 或 are。","There are many fish in the sea."],
["不定詞作形容詞","名詞 + to + V","One famous place to see is the Green Island Lighthouse.","to see 修飾 place，表示「可以參觀的地方」。","I have many things to do."],
["高度與 How tall","S + be + 數字 + 單位 + tall","It's 33.3 meters tall.","How tall is it? — It's 33.3 meters tall. 單位在數字大於一時通常用複數。","The tree is five meters tall."],
["be popular with / be close to","be + adj. + prep. + N","It's popular with visitors from all over the world.","popular with + 人；close to + 地點；from all over the world 表示來自世界各地。","The park is popular with children."],
["while 表同時","S + V + while + S + V","Visitors can enjoy the water while they watch the sun or stars come up.","while 連接兩個同時發生的動作，後接完整子句。","I listen to music while I study."],
["感官動詞 watch","watch + O + 原形 V / V-ing","They watch the sun or stars come up.","原形動詞著重完整動作；V-ing 著重正在進行的動作。","We watched the birds fly away."],
["最高級","the + superlative + N","The best spot is on the island's east coast.","good → better → best；best 常與 the 搭配。","The best time to visit is spring."],
["主詞含 do 的補語","The best thing to do is + (to) V","The best thing to do is experience the beautiful coral reefs.","含 do 的主詞後，be 的補語可用原形動詞，也可加 to。","The first thing to do is (to) check the map."],
["介系詞 + V-ing","be perfect for + N / V-ing","The warm, clear waters around Green Island are perfect for growing coral.","for 是介系詞；後接動詞時改為 V-ing。","The park is perfect for taking photos."],
["need to + V / can + V","need to + 原形；can + 原形","They just need to drop them in one of the two underwater mailboxes.","need to 表需要做某事；can 後不加 to。them 指前文 postcards。","You can send a card. You need to write a message."],
["Why not + V?","Why not + 原形動詞?","Why not go and experience everything for yourself?","用於提出建議，相當於 Why don't you + V?","Why not visit the lighthouse?"]
];
DATA.passageOriginal=MAGAZINE.map((p,i)=>[String(i+1),p]);
DATA.vocab.push(
["popular","Green Island is ___ with visitors.",["著名的","受歡迎的","清澈的"],1,"be popular with + 人：受某群人歡迎。"],
["visitor","Many ___ go there every year.",["遊客","郵筒","海岸"],0,"visitor 是遊客；複數為 visitors。"],
["culture","We can learn about island ___.",["溫度","文化","階梯"],1,"culture (n.) 文化。"],
["famous","The lighthouse is a ___ place.",["完美的","清澈的","著名的"],2,"famous (adj.) 著名的。"],
["experience","I want to ___ island life.",["體驗","寄送","放下"],0,"experience 可作動詞，表示體驗。"],
["perfect","The warm sea is ___ for growing coral.",["受歡迎的","極適合的","整個的"],1,"perfect for + N/V-ing：非常適合。"],
["however","It is rainy. ___, we can still have fun.",["甚至","大約","然而"],2,"however 表轉折。"],
["clear","The water is warm and ___.",["清澈的","熱鬧的","遙遠的"],0,"clear 指水清澈、透明。"],
["kind","There are many ___ of coral.",["郵筒","種類","溫度"],1,"kind 作名詞表示種類；many kinds of。"],
["send","I want to ___ a postcard home.",["生長","欣賞","寄送"],2,"send a postcard 寄明信片。"],
["another","Let's visit ___ place.",["另一個","全部","甚至"],0,"another + 單數可數名詞。"],
["while","I read ___ my friend swims.",["因為","當…的時候","然而"],1,"while 後接子句，表示同時發生。"]
);
const oldExplanations=["第1段：旅客為自然之美、文化與珊瑚礁而來。","第2段：33.3 meters 是高度。","第2段：150 stairs 指150級階梯。","第3段：文章說明溫泉水溫約60至70°C；不是建議泡湯溫度。","第4段：on the island's east coast。","第5段：warm, clear waters are perfect for growing coral。","第5段：over 300 kinds of coral；over 表超過。","第6段：遊客可投遞水下郵筒中的明信片。"];
DATA.reading.forEach((q,i)=>q[3]=oldExplanations[i]);
DATA.reading[3][1][1]="The hot spring water temperature.";
DATA.reading.push(
["What makes Zhaori Hot Spring special?",["It is one of only three saltwater hot springs in the world.","It is on the top of the lighthouse.","It is always cold."],0,"第3段：one of only three saltwater hot springs。"],
["Which place is NOT a rock mentioned on the east coast?",["Confucius Rock","Sleeping Beauty Rock","Green Island Lighthouse"],2,"第4段：燈塔在第2段，並非岩石景點。"],
["In paragraph 6, what does 'them' refer to?",["Colorful fish","Postcards","Mailboxes"],1,"代名詞 them 指前一句的 postcards。"],
["What is the main idea of the passage?",["Green Island offers natural beauty and many interesting activities.","Green Island has only one attraction.","Green Island is famous for shopping malls."],0,"主旨題：全文介紹綠島的景點、自然環境與活動。"]
);
DATA.grammar.push(
["Green Island is one of Taiwan's many ___.",["island","islands","island's"],1,"one of + 複數名詞。"],
["There ___ many things to do here.",["is","are","be"],1,"many things 是複數，使用 There are。"],
["I have a lot of places ___ today.",["visit","visiting","to visit"],2,"to visit 修飾 places。"],
["How tall is the tower? — It is 20 ___ tall.",["meters","meter","meter's"],0,"20 meters tall：數字加複數單位。"],
["The hot spring is close ___ the sea.",["with","to","at"],1,"be close to + 地點。"],
["We watched the sun ___ up.",["comes","to come","come"],2,"watch + O + 原形動詞，著重看見完整動作。"],
["This is the ___ spot for photos.",["best","better","good"],0,"good 的最高級是 best。"],
["You need ___ a postcard first.",["write","to write","writing"],1,"need to + 原形動詞。"],
["Why not ___ the lighthouse?",["visiting","to visit","visit"],2,"Why not + 原形動詞？提出建議。"],
["They can ___ colorful fish.",["see","seeing","to see"],0,"情態助動詞 can 後接原形動詞。"]
);

const ORIGINAL_ZH=[
  "綠島是臺灣眾多島嶼之一，深受世界各地遊客的喜愛。他們前往綠島，是為了欣賞當地的自然美景、美麗的珊瑚礁，以及體驗島嶼文化。",
  "綠島有許多值得觀賞的事物和可以體驗的活動。其中一個著名的景點是綠島燈塔。它高達33.3公尺，從150級階梯的頂端，你可以俯瞰整座島嶼。",
  "另一個景點是朝日溫泉。它是世界上僅有的三處海水溫泉之一，水溫約為攝氏60至70度。它也十分靠近海邊，而且上方沒有任何遮蔽物。因此，遊客可以一邊享受泡湯的樂趣，一邊欣賞太陽或星星升起。",
  "在綠島，一項重要的活動就是欣賞各種自然景色。最佳地點位於島嶼的東海岸。在那裡，遊客可以欣賞睡美人岩、哈巴狗岩、孔子岩等景點。",
  "然而，最棒的活動就是親身體驗美麗的珊瑚礁。綠島周圍溫暖、清澈的海水非常適合珊瑚生長。因此，遊客可以欣賞超過300種珊瑚，還能看見許多色彩繽紛的魚。",
  "還不只如此。他們甚至可以從水下寄明信片回家。只要把明信片投入兩個水下郵筒中的其中一個即可。綠島還有許多有趣的活動。何不親自前往，體驗這一切呢？"
];
const ADAPTED_ZH=[
  "綠島是臺灣的一座小島。遊客為了當地的自然美景、文化及珊瑚礁而來。這裡有許多值得造訪的有趣景點。",
  "綠島燈塔高33.3公尺，有150級階梯。從頂端可以看見整座島嶼。朝日溫泉位於海邊附近。文章指出，溫泉源頭的水溫約為攝氏60至70度。遊客可以欣賞景色，並觀看日出。",
  "在東海岸，你可以看見形狀有趣的岩石，包括睡美人岩和哈巴狗岩。溫暖、清澈的海水非常適合珊瑚生長。這裡有超過300種珊瑚，你還能看見許多色彩繽紛的魚。",
  "遊客也可以從水下寄送明信片。文章介紹了兩個水下郵筒。綠島提供許多有趣的景點和活動。"
];
