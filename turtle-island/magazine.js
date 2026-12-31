const MAGAZINE=[
  "Last month, I went to Yilan and took a boat to Turtle Island. It is a cool place. There was once a fishermen's town there. Then, it became an army base, and now it is a nature park.",
  "The boat went around the island before it stopped there. That gave me the chance to check out its shape. I could see the turtle's head, back, and tail. Near the turtle's head, I saw the \"Milky Sea.\" It is from the hot springs under the water. They make the blue sea look milky.",
  "Also from the boat, I saw dolphins in the water. They swam next to the boat, and one came really close. I took some pictures of them before they left. It was so much fun.",
  "On Turtle Island, I got off the boat near the turtle's tail. Then, I walked to the visitor center. I met my guide there, and he showed me around. First, we visited the town's old temple and elementary school.",
  "After that, the guide took me to the old army base and tunnels. Finally, we went to some bunkers in Turtle Mountain. Soldiers would stay in them and watch for attacks. It was nice to experience some of Taiwan's history.",
  "I wanted to hike Turtle Mountain, but I didn't have time. I had to go back to the turtle's tail and get on the boat. That is OK because I will go to Turtle Island again. It really is a cool place to visit."
];
const WORDS=[
  [
    "month",
    "[mʌnθ]",
    "n.",
    "月份；月",
    "My birthday is next month.",
    "months?",
    "core"
  ],
  [
    "boat",
    "[bot]",
    "n.",
    "船",
    "We took a boat to the island.",
    "boats?",
    "core"
  ],
  [
    "island",
    "[ˈaɪlənd]",
    "n.",
    "島嶼",
    "Taiwan is an island.",
    "islands?",
    "core"
  ],
  [
    "cool",
    "[kul]",
    "adj.",
    "很棒的；涼爽的",
    "This is a cool place to visit.",
    "cool",
    "core"
  ],
  [
    "place",
    "[ples]",
    "n.",
    "地方",
    "The park is a quiet place.",
    "places?",
    "core"
  ],
  [
    "once",
    "[wʌns]",
    "adv.",
    "曾經；一次",
    "This was once a small town.",
    "once",
    "core"
  ],
  [
    "fisherman",
    "[ˈfɪʃɚmən]",
    "n.",
    "漁夫",
    "The fisherman went out to sea.",
    "fisherm[ae]n(?:'s)?",
    "core"
  ],
  [
    "town",
    "[taʊn]",
    "n.",
    "城鎮；村鎮",
    "My grandparents live in a small town.",
    "towns?",
    "core"
  ],
  [
    "become",
    "[bɪˈkʌm]",
    "v.",
    "變成；成為",
    "The old building became a museum.",
    "becom(?:e|es|ing)|became",
    "core"
  ],
  [
    "army",
    "[ˈɑrmɪ]",
    "n.",
    "軍隊；陸軍",
    "The island was once an army base.",
    "army",
    "core"
  ],
  [
    "base",
    "[bes]",
    "n.",
    "基地；底部",
    "The old base is a historical site.",
    "bases?",
    "core"
  ],
  [
    "nature",
    "[ˈnetʃɚ]",
    "n.",
    "大自然",
    "We enjoy spending time in nature.",
    "nature",
    "core"
  ],
  [
    "park",
    "[pɑrk]",
    "n.",
    "公園",
    "Let's take a walk in the park.",
    "parks?",
    "core"
  ],
  [
    "around",
    "[əˈraʊnd]",
    "prep./adv.",
    "環繞；在周圍",
    "We walked around the lake.",
    "around",
    "core"
  ],
  [
    "before",
    "[bɪˈfɔr]",
    "conj./prep.",
    "在……之前",
    "Wash your hands before you eat.",
    "before",
    "core"
  ],
  [
    "stop",
    "[stɑp]",
    "v./n.",
    "停止；停留",
    "The bus stopped at the station.",
    "stop(?:s|ped|ping)?",
    "core"
  ],
  [
    "chance",
    "[tʃæns]",
    "n.",
    "機會",
    "I had a chance to meet her.",
    "chances?",
    "core"
  ],
  [
    "shape",
    "[ʃep]",
    "n.",
    "形狀",
    "The cloud has a funny shape.",
    "shapes?",
    "core"
  ],
  [
    "turtle",
    "[ˈtɝtəl]",
    "n.",
    "烏龜",
    "We saw a turtle at the zoo.",
    "turtles?",
    "core"
  ],
  [
    "head",
    "[hɛd]",
    "n.",
    "頭部",
    "The turtle has a small head.",
    "heads?",
    "core"
  ],
  [
    "back",
    "[bæk]",
    "n./adv.",
    "背部；回去",
    "The turtle has a hard back.",
    "back",
    "core"
  ],
  [
    "tail",
    "[tel]",
    "n.",
    "尾巴",
    "The dog has a long tail.",
    "tails?",
    "core"
  ],
  [
    "near",
    "[nɪr]",
    "prep./adv.",
    "在……附近",
    "My school is near a park.",
    "near",
    "core"
  ],
  [
    "sea",
    "[si]",
    "n.",
    "海洋",
    "The sea looks blue.",
    "seas?",
    "core"
  ],
  [
    "water",
    "[ˈwɔtɚ]",
    "n.",
    "水",
    "Fish live in water.",
    "water",
    "core"
  ],
  [
    "swim",
    "[swɪm]",
    "v.",
    "游泳",
    "We swam in the pool yesterday.",
    "swim(?:s|ming)?|swam|swum",
    "core"
  ],
  [
    "close",
    "[klos]",
    "adj./adv.",
    "靠近的；接近地",
    "The boat came close to the island.",
    "close",
    "core"
  ],
  [
    "picture",
    "[ˈpɪktʃɚ]",
    "n.",
    "照片；圖畫",
    "I took a picture of the sea.",
    "pictures?",
    "core"
  ],
  [
    "leave",
    "[liv]",
    "v.",
    "離開",
    "They left before lunch.",
    "leav(?:e|es|ing)|left",
    "core"
  ],
  [
    "fun",
    "[fʌn]",
    "n./adj.",
    "樂趣；有趣的",
    "We had fun at the beach.",
    "fun",
    "core"
  ],
  [
    "visitor",
    "[ˈvɪzɪtɚ]",
    "n.",
    "遊客；訪客",
    "Many visitors come here in summer.",
    "visitors?",
    "core"
  ],
  [
    "center",
    "[ˈsɛntɚ]",
    "n.",
    "中心",
    "Let's meet at the visitor center.",
    "centers?",
    "core"
  ],
  [
    "guide",
    "[ɡaɪd]",
    "n./v.",
    "導遊；引導",
    "Our guide told us about the island.",
    "guides?",
    "core"
  ],
  [
    "temple",
    "[ˈtɛmpəl]",
    "n.",
    "寺廟",
    "We visited an old temple.",
    "temples?",
    "core"
  ],
  [
    "elementary school",
    "[ˌɛləˈmɛntərɪ skul]",
    "n.",
    "國民小學",
    "My sister is in elementary school.",
    "elementary schools?",
    "core"
  ],
  [
    "soldier",
    "[ˈsoldʒɚ]",
    "n.",
    "士兵",
    "The museum tells stories about soldiers.",
    "soldiers?",
    "core"
  ],
  [
    "stay",
    "[ste]",
    "v.",
    "停留；待在",
    "We stayed at a hotel last night.",
    "stay(?:s|ed|ing)?",
    "core"
  ],
  [
    "experience",
    "[ɪkˈspɪrɪəns]",
    "v./n.",
    "體驗；經驗",
    "I want to experience local culture.",
    "experienc(?:e|es|ed|ing)",
    "core"
  ],
  [
    "history",
    "[ˈhɪstərɪ]",
    "n.",
    "歷史",
    "I like learning about Taiwan's history.",
    "history",
    "core"
  ],
  [
    "hike",
    "[haɪk]",
    "v./n.",
    "健行；徒步旅行",
    "We hiked up the mountain.",
    "hik(?:e|es|ed|ing)",
    "core"
  ],
  [
    "mountain",
    "[ˈmaʊntən]",
    "n.",
    "山",
    "The mountain is very high.",
    "mountains?",
    "core"
  ],
  [
    "visit",
    "[ˈvɪzɪt]",
    "v./n.",
    "參觀；拜訪",
    "We visited our aunt yesterday.",
    "visit(?:s|ed|ing)?",
    "core"
  ],
  [
    "check out",
    "[tʃɛk aʊt]",
    "phr. v.",
    "查看；探索",
    "Let's check out this park.",
    "check(?:s|ed|ing)? out",
    "extra"
  ],
  [
    "milky",
    "[ˈmɪlkɪ]",
    "adj.",
    "乳白色的",
    "The water looks milky.",
    "milky",
    "extra"
  ],
  [
    "hot spring",
    "[hɑt sprɪŋ]",
    "n.",
    "溫泉",
    "The town is famous for its hot springs.",
    "hot springs?",
    "extra"
  ],
  [
    "dolphin",
    "[ˈdɑlfɪn]",
    "n.",
    "海豚",
    "We saw dolphins in the sea.",
    "dolphins?",
    "extra"
  ],
  [
    "get off",
    "[ɡɛt ɔf]",
    "phr. v.",
    "下車；下船",
    "We got off the bus at school.",
    "(?:get|gets|got|getting) off",
    "extra"
  ],
  [
    "show someone around",
    "[ʃo ˈsʌmˌwʌn əˈraʊnd]",
    "phr.",
    "帶某人四處參觀",
    "She showed me around the school.",
    "(?:show|shows|showed) (?:me|us|him|her|them|you) around",
    "extra"
  ],
  [
    "tunnel",
    "[ˈtʌnəl]",
    "n.",
    "隧道；坑道",
    "The old tunnel is now a historical site.",
    "tunnels?",
    "extra"
  ],
  [
    "bunker",
    "[ˈbʌŋkɚ]",
    "n.",
    "碉堡；掩體",
    "We learned about bunkers at the museum.",
    "bunkers?",
    "extra"
  ],
  [
    "watch for",
    "[wɑtʃ fɔr]",
    "phr. v.",
    "留意；警戒",
    "Watch for cars when you cross the road.",
    "watch(?:es|ed|ing)? for",
    "extra"
  ],
  [
    "attack",
    "[əˈtæk]",
    "n./v.",
    "攻擊；襲擊",
    "The history book describes an attack.",
    "attack(?:s|ed|ing)?",
    "extra"
  ],
  [
    "get on",
    "[ɡɛt ɑn]",
    "phr. v.",
    "登上；搭乘",
    "We got on the train at noon.",
    "(?:get|gets|got|getting) on",
    "extra"
  ],
  [
    "have to",
    "[hæv tu]",
    "phr.",
    "必須；不得不",
    "I have to finish my homework.",
    "(?:have|has|had) to",
    "extra"
  ]
];
const GRAMMAR=[
  [
    "過去簡單式",
    "S + V-ed／不規則過去式",
    "Last month, I went to Yilan and took a boat to Turtle Island.",
    "過去已完成的動作：go→went；take→took；see→saw；swim→swam；leave→left。",
    "Yesterday, I went to the zoo and saw a tiger."
  ],
  [
    "There was / were",
    "There was + 單數名詞；There were + 複數名詞",
    "There was once a fishermen's town there.",
    "表示過去「有……」，依後方名詞的單複數選擇 was 或 were。",
    "There were many boats in the port."
  ],
  [
    "become + 名詞／形容詞",
    "S + become(s)/became + N/adj.",
    "Then, it became an army base, and now it is a nature park.",
    "become 是連綴動詞，表示「變成」，過去式為 became。",
    "The sky became dark."
  ],
  [
    "before + 時間子句",
    "S + V + before + S + V",
    "The boat went around the island before it stopped there.",
    "before 作連接詞，表示「在……之前」。",
    "I finished my homework before I went to bed."
  ],
  [
    "give + 人 + 事物",
    "give + O1 + O2",
    "That gave me the chance to check out its shape.",
    "give 的過去式 gave；雙受詞表示給某人某物。the chance to V 表做某事的機會。",
    "My teacher gave me a chance to speak."
  ],
  [
    "could + 原形動詞",
    "S + could + V",
    "I could see the turtle's head, back, and tail.",
    "could 可表示過去的能力；後方接原形動詞。",
    "I could swim when I was six."
  ],
  [
    "make + 受詞 + 原形動詞",
    "make + O + V",
    "They make the blue sea look milky.",
    "使役動詞 make 後接受詞及原形動詞；look + 形容詞表示看起來……。",
    "The story made me laugh."
  ],
  [
    "感官／連綴動詞 look + 形容詞",
    "S + look(s)/looked + adj.",
    "They make the blue sea look milky.",
    "look 接形容詞描述外觀，不能用副詞取代形容詞。",
    "The sky looks beautiful."
  ],
  [
    "next to / near",
    "next to + N；near + N",
    "They swam next to the boat, and one came really close.",
    "next to 表示緊鄰；near 表在附近。",
    "I sit next to my friend."
  ],
  [
    "show + 人 + around",
    "show + O + around",
    "I met my guide there, and he showed me around.",
    "show someone around 表示帶領某人四處參觀。",
    "My friend showed us around the school."
  ],
  [
    "It is/was + adj. + to V",
    "It + be + adj. + to V",
    "It was nice to experience some of Taiwan's history.",
    "It 作虛主詞，真正的主詞是後面的不定詞。",
    "It is fun to learn English."
  ],
  [
    "want to / have to + V",
    "want to + V；have to + V",
    "I wanted to hike Turtle Mountain, but I didn't have time.",
    "want to 表想要；have to 表必須，過去式 had to。didn't 後面用原形。",
    "I want to play, but I have to study."
  ],
  [
    "because / will",
    "because + S + V；will + V",
    "That is OK because I will go to Turtle Island again.",
    "because 說明原因，will 表未來，後接原形動詞。",
    "I will visit again because I love this place."
  ]
];
const ORIGINAL_ZH=[
  "上個月，我去了宜蘭，並搭船前往龜山島。這是一個很酷的地方。那裡曾經有一座漁村。後來，它成為一座軍事基地，而現在是一座自然公園。",
  "船在停靠龜山島之前先繞島航行。這讓我有機會仔細觀察它的形狀。我看得見烏龜的頭、背和尾巴。在龜頭附近，我看見了「牛奶海」。它是由海底的溫泉形成的。這些溫泉讓藍色的海水看起來像牛奶一樣乳白。",
  "我也從船上看見水中的海豚。牠們在船旁游泳，其中一隻游得非常近。在牠們離開之前，我拍了一些照片。真是太有趣了！",
  "到了龜山島，我在龜尾附近下船。接著，我步行前往遊客中心。我在那裡遇見導遊，他帶我四處參觀。首先，我們參觀了村子裡的老廟和國小。",
  "之後，導遊帶我前往舊軍事基地和坑道。最後，我們去了龜山山中的一些碉堡。士兵過去會待在裡面，警戒可能的攻擊。能夠體驗臺灣的一些歷史，真是很棒。",
  "我想健行登上龜山，但我沒有時間。我必須回到龜尾搭船。沒關係，因為我還會再來龜山島。這真的是一個很酷、值得造訪的地方。"
];
const ADAPTED_ZH=[
  "上個月，我從宜蘭搭船前往龜山島。那裡曾是漁村，後來成為軍事基地。現在是一座自然公園。",
  "船繞著島航行。我看見它像烏龜的形狀，以及龜頭附近乳白色的海水。海底溫泉使海水看起來像牛奶。我也看到了海豚並拍照。",
  "我在龜尾附近下船，在遊客中心遇見導遊。我們參觀一座老廟、一所國小和島上的歷史景點。",
  "我想健行登上龜山，但沒有時間。我搭船返回。我希望能再訪龜山島。"
];