const MAGAZINE=[
  "Travel is one of Victoria's interests. She does it every chance she gets. Today, she decided to go to the north tip of Taiwan. She took a train from Taipei to the country's \"Rainy Port\"—Keelung.",
  "From Keelung Station, Victoria walked straight to the Maritime Plaza. She stood on the wood platform and took everything in. On one side, she saw the port with its many boats and cruise ships. On the other sides, she saw mountains circling the city.",
  "Victoria smiled when she saw the big white letters of the Keelung Sign. It reminded her of the Hollywood Sign in LA. Then, as she continued to look around, she spotted an eagle in the air. Victoria felt lucky to see the city bird of Keelung.",
  "Victoria spent the day visiting many of Keelung's famous sights. First, she went to Zhongzheng Park. There, she got a bird's-eye view of downtown Keelung and its port. Next, she stopped at Ershawan Fort. It once guarded the port from enemy attack.",
  "Her last stop was Zhengbin Fishing Port. She couldn't miss seeing the row of colorful houses on the shore. It reminded her of her travels in Italy and Amsterdam. By then, it was getting late, and Victoria was getting hungry.",
  "So, she went back to downtown Keelung and headed to the Miaokou Night Market. She filled herself up on famous local snacks, such as tempura, butter crab, and bubble ice. Victoria enjoyed herself in Keelung and looked forward to visiting the city again."
];

const WORDS=[
  [
    "travel",
    "[ˈtrævəl]",
    "v./n.",
    "旅行；旅遊",
    "I love to travel with my family.",
    "travel(?:s|ed|ing)?",
    "core"
  ],
  [
    "interest",
    "[ˈɪntrəst]",
    "n.",
    "興趣；關注",
    "Music is one of my interests.",
    "interests?",
    "core"
  ],
  [
    "chance",
    "[tʃæns]",
    "n.",
    "機會",
    "I take every chance to practice English.",
    "chances?",
    "core"
  ],
  [
    "decide",
    "[dɪˈsaɪd]",
    "v.",
    "決定",
    "We decided to take a train.",
    "decid(?:e|es|ed|ing)",
    "core"
  ],
  [
    "north",
    "[nɔrθ]",
    "n./adj./adv.",
    "北方；北部的；向北",
    "Taipei is in the north of Taiwan.",
    "north",
    "core"
  ],
  [
    "tip",
    "[tɪp]",
    "n.",
    "尖端；末端；小提示",
    "The boat is near the tip of the island.",
    "tips?",
    "core"
  ],
  [
    "train",
    "[tren]",
    "n.",
    "火車",
    "She took a train to Keelung.",
    "trains?",
    "core"
  ],
  [
    "country",
    "[ˈkʌntrɪ]",
    "n.",
    "國家；鄉村",
    "I want to visit another country.",
    "countr(?:y|ies)",
    "core"
  ],
  [
    "rainy",
    "[ˈrenɪ]",
    "adj.",
    "下雨的；多雨的",
    "It is a rainy day.",
    "rainy",
    "core"
  ],
  [
    "port",
    "[pɔrt]",
    "n.",
    "港口",
    "Many ships are in the port.",
    "ports?",
    "core"
  ],
  [
    "station",
    "[ˈsteʃən]",
    "n.",
    "車站",
    "Meet me at the train station.",
    "stations?",
    "core"
  ],
  [
    "straight",
    "[stret]",
    "adv./adj.",
    "直接地；筆直的",
    "Walk straight to the park.",
    "straight",
    "core"
  ],
  [
    "wood",
    "[wʊd]",
    "n.",
    "木頭；木材",
    "The floor is made of wood.",
    "wood",
    "core"
  ],
  [
    "side",
    "[saɪd]",
    "n.",
    "一側；邊",
    "There are trees on both sides of the road.",
    "sides?",
    "core"
  ],
  [
    "boat",
    "[bot]",
    "n.",
    "船",
    "We saw many boats in the harbor.",
    "boats?",
    "core"
  ],
  [
    "ship",
    "[ʃɪp]",
    "n.",
    "船；大型船舶",
    "A big ship came into the port.",
    "ships?",
    "core"
  ],
  [
    "mountain",
    "[ˈmaʊntən]",
    "n.",
    "山",
    "The mountains are beautiful today.",
    "mountains?",
    "core"
  ],
  [
    "circle",
    "[ˈsɝkəl]",
    "v./n.",
    "環繞；圓形",
    "Mountains circle the city.",
    "circl(?:e|es|ed|ing)",
    "core"
  ],
  [
    "smile",
    "[smaɪl]",
    "v./n.",
    "微笑",
    "She smiled when she saw her friend.",
    "smil(?:e|es|ed|ing)",
    "core"
  ],
  [
    "letter",
    "[ˈlɛtɚ]",
    "n.",
    "字母；信",
    "The sign has big white letters.",
    "letters?",
    "core"
  ],
  [
    "sign",
    "[saɪn]",
    "n./v.",
    "標誌；招牌；簽名",
    "Look at the sign on the wall.",
    "signs?",
    "core"
  ],
  [
    "remind",
    "[rɪˈmaɪnd]",
    "v.",
    "使想起；提醒",
    "This photo reminds me of my trip.",
    "remind(?:s|ed|ing)?",
    "core"
  ],
  [
    "continue",
    "[kənˈtɪnju]",
    "v.",
    "繼續",
    "We continued to walk around the park.",
    "continu(?:e|es|ed|ing)",
    "core"
  ],
  [
    "air",
    "[ɛr]",
    "n.",
    "空氣；天空",
    "A bird flew through the air.",
    "air",
    "core"
  ],
  [
    "lucky",
    "[ˈlʌkɪ]",
    "adj.",
    "幸運的",
    "I felt lucky to see the bird.",
    "lucky",
    "core"
  ],
  [
    "spend",
    "[spɛnd]",
    "v.",
    "花費；度過",
    "We spent the day visiting museums.",
    "spend(?:s|ing)?|spent",
    "core"
  ],
  [
    "famous",
    "[ˈfeməs]",
    "adj.",
    "著名的",
    "Keelung is famous for its night market.",
    "famous",
    "core"
  ],
  [
    "sight",
    "[saɪt]",
    "n.",
    "景點；景象",
    "There are many interesting sights to see.",
    "sights?",
    "core"
  ],
  [
    "downtown",
    "[ˈdaʊnˈtaʊn]",
    "adv./n./adj.",
    "市中心；市區（的）",
    "We went downtown for lunch.",
    "downtown",
    "core"
  ],
  [
    "once",
    "[wʌns]",
    "adv.",
    "曾經；一次",
    "This building was once a school.",
    "once",
    "core"
  ],
  [
    "enemy",
    "[ˈɛnəmɪ]",
    "n.",
    "敵人",
    "The old fort protected the city from enemies.",
    "enem(?:y|ies)",
    "core"
  ],
  [
    "attack",
    "[əˈtæk]",
    "n./v.",
    "攻擊；襲擊",
    "The old fort was built to protect the city from attack.",
    "attack(?:s|ed|ing)?",
    "core"
  ],
  [
    "miss",
    "[mɪs]",
    "v.",
    "錯過；想念",
    "Don't miss the colorful houses.",
    "miss(?:es|ed|ing)?",
    "core"
  ],
  [
    "row",
    "[ro]",
    "n.",
    "一排；一列",
    "There is a row of trees by the road.",
    "rows?",
    "core"
  ],
  [
    "colorful",
    "[ˈkʌlɚfəl]",
    "adj.",
    "色彩繽紛的",
    "The houses are colorful.",
    "colorful",
    "core"
  ],
  [
    "shore",
    "[ʃor]",
    "n.",
    "岸；海濱",
    "We walked along the shore.",
    "shores?",
    "core"
  ],
  [
    "head",
    "[hɛd]",
    "v./n.",
    "前往；頭部",
    "We headed to the night market.",
    "head(?:s|ed|ing)?",
    "core"
  ],
  [
    "local",
    "[ˈlokəl]",
    "adj./n.",
    "當地的；當地人",
    "We tried some local food.",
    "local",
    "core"
  ],
  [
    "snack",
    "[snæk]",
    "n.",
    "小吃；點心",
    "I ate a snack after school.",
    "snacks?",
    "core"
  ],
  [
    "enjoy",
    "[ɪnˈdʒɔɪ]",
    "v.",
    "享受；喜愛",
    "I enjoyed the trip.",
    "enjoy(?:s|ed|ing)?",
    "core"
  ],
  [
    "platform",
    "[ˈplætˌfɔrm]",
    "n.",
    "平台；月台",
    "We stood on a wood platform.",
    "platforms?",
    "extra"
  ],
  [
    "cruise ship",
    "[kruz ʃɪp]",
    "n.",
    "郵輪",
    "A cruise ship arrived at the port.",
    "cruise ships?",
    "extra"
  ],
  [
    "spot",
    "[spɑt]",
    "v./n.",
    "發現；地點；斑點",
    "I spotted a bird in the sky.",
    "spot(?:s|ted|ting)?",
    "extra"
  ],
  [
    "eagle",
    "[ˈiɡəl]",
    "n.",
    "鷹；老鷹",
    "An eagle flew above the city.",
    "eagles?",
    "extra"
  ],
  [
    "bird's-eye view",
    "[ˈbɝdzˌaɪ vju]",
    "phr.",
    "鳥瞰；俯瞰的景色",
    "We got a bird's-eye view of the port.",
    "bird's-eye view",
    "extra"
  ],
  [
    "fort",
    "[fɔrt]",
    "n.",
    "砲台；堡壘",
    "We visited an old fort.",
    "forts?",
    "extra"
  ],
  [
    "guard",
    "[ɡɑrd]",
    "v./n.",
    "守衛；保護；警衛",
    "The fort once guarded the port.",
    "guard(?:s|ed|ing)?",
    "extra"
  ],
  [
    "take in",
    "[tek ɪn]",
    "phr. v.",
    "欣賞；吸收；理解",
    "We took in the beautiful view.",
    "(?:take|took|taking|takes) (?:everything )?in",
    "extra"
  ],
  [
    "fill oneself up on",
    "[fɪl wʌnˈsɛlf ʌp ɑn]",
    "phr.",
    "吃得飽飽的",
    "We filled ourselves up on local snacks.",
    "fill(?:ed|s)? (?:myself|herself|himself|ourselves|themselves|yourself|oneself) up on",
    "extra"
  ],
  [
    "look forward to",
    "[lʊk ˈfɔrwɚd tu]",
    "phr. v.",
    "期待",
    "I look forward to visiting again.",
    "look(?:s|ed|ing)? forward to",
    "extra"
  ],
  [
    "tempura",
    "[tɛmˈpʊrə]",
    "n.",
    "甜不辣（本文指臺灣小吃）",
    "She tried tempura at the night market.",
    "tempura",
    "extra"
  ],
  [
    "butter crab",
    "[ˈbʌtɚ kræb]",
    "n.",
    "奶油螃蟹",
    "We ordered butter crab for dinner.",
    "butter crab",
    "extra"
  ],
  [
    "bubble ice",
    "[ˈbʌbəl aɪs]",
    "n.",
    "泡泡冰",
    "Bubble ice is a cold dessert.",
    "bubble ice",
    "extra"
  ]
];

const GRAMMAR=[
  [
    "one of + 複數名詞",
    "one of + 所有格／the + 複數名詞",
    "Travel is one of Victoria's interests.",
    "one of 表示「……之一」，後接複數名詞。",
    "Music is one of my hobbies."
  ],
  [
    "decide to + 原形動詞",
    "S + decide(s)/decided + to V",
    "Today, she decided to go to the north tip of Taiwan.",
    "decide 後接不定詞 to V，表示決定做某事。",
    "We decided to visit the park."
  ],
  [
    "take + 交通工具 + from ... to ...",
    "take a train / bus from A to B",
    "She took a train from Taipei to the country's \"Rainy Port\"—Keelung.",
    "take 表示搭乘；from ... to ... 表從……到……。",
    "I took a bus from home to school."
  ],
  [
    "過去式",
    "S + 規則 V-ed／不規則過去式",
    "She stood on the wood platform and took everything in.",
    "描述過去事件：stand→stood；take→took；see→saw；go→went。",
    "We saw many boats yesterday."
  ],
  [
    "when / as + 子句",
    "S + V + when/as + S + V",
    "Victoria smiled when she saw the big white letters of the Keelung Sign.",
    "when、as 作時間連接詞，表示「當……時」。",
    "I smiled when I saw my friend."
  ],
  [
    "see + O + V-ing",
    "see + 受詞 + V-ing",
    "She saw mountains circling the city.",
    "V-ing 補充描述受詞的狀態或正在進行的動作。",
    "We saw birds flying in the sky."
  ],
  [
    "remind + O + of + N",
    "remind + 人 + of + 人／事物",
    "It reminded her of the Hollywood Sign in LA.",
    "remind 人 of 事物：使某人想起……。",
    "This song reminds me of my childhood."
  ],
  [
    "spend + 時間 + V-ing",
    "spend + 時間 + V-ing",
    "Victoria spent the day visiting many of Keelung's famous sights.",
    "spend time V-ing 表示花時間做……，過去式為 spent。",
    "I spent two hours reading."
  ],
  [
    "感官／連綴動詞 + 形容詞",
    "feel / get + adj.",
    "Victoria felt lucky to see the city bird of Keelung.",
    "feel、get 可接形容詞，表示感覺或狀態變化；get hungry 是變得飢餓。",
    "I felt happy. I was getting tired."
  ],
  [
    "couldn't miss + V-ing",
    "miss + 名詞／V-ing",
    "She couldn't miss seeing the row of colorful houses on the shore.",
    "miss 後接名詞或動名詞；can't miss 在本文表示不能錯過。",
    "Don't miss seeing the show."
  ],
  [
    "反身代名詞",
    "enjoy oneself；fill oneself up on + N",
    "Victoria enjoyed herself in Keelung.",
    "herself 指 Victoria 自己；enjoy oneself 表玩得開心。",
    "We enjoyed ourselves at the market."
  ],
  [
    "look forward to + V-ing / N",
    "look forward to + 動名詞／名詞",
    "Victoria enjoyed herself in Keelung and looked forward to visiting the city again.",
    "此處 to 為介系詞，後面接名詞或 V-ing，而不是原形動詞。",
    "I look forward to seeing you."
  ]
];

const ORIGINAL_ZH=[
  "旅行是維多莉亞的興趣之一。只要有機會，她就會去旅行。今天，她決定前往臺灣的最北端。她搭火車從臺北前往臺灣的「雨港」——基隆。",
  "維多莉亞從基隆車站直接步行到海洋廣場。她站在木造平台上，盡情欣賞眼前的一切。在一側，她看見港口裡有許多船隻和郵輪；在其他幾側，她看見環繞城市的群山。",
  "當維多莉亞看見基隆地標的大型白色字母時，她笑了。這讓她想起洛杉磯的好萊塢標誌。接著，當她繼續四處張望時，她發現空中有一隻老鷹。維多莉亞覺得很幸運，能看見基隆的市鳥。",
  "維多莉亞花了一整天參觀基隆許多著名的景點。首先，她去了中正公園。在那裡，她可以鳥瞰基隆市區和港口。接著，她在二沙灣砲台停留。這座砲台曾經守護港口，免受敵人攻擊。",
  "她的最後一站是正濱漁港。她可不能錯過欣賞岸邊那一排色彩繽紛的房屋。這讓她想起在義大利和阿姆斯特丹的旅行。到了那時，天色漸晚，維多莉亞也漸漸感到飢餓。",
  "於是，她回到基隆市區，前往廟口夜市。她享用著名的當地小吃，像是甜不辣、奶油螃蟹和泡泡冰，讓自己吃得飽飽的。維多莉亞在基隆玩得很開心，並期待再次造訪這座城市。"
];

const ADAPTED_ZH=[
  "維多莉亞喜歡旅行。今天，她搭火車從臺北前往臺灣的雨港——基隆。她從基隆車站走到海洋廣場，看見船隻、郵輪，以及城市周圍的群山。",
  "她看見大型白色的基隆地標。這讓她想起洛杉磯的好萊塢標誌。她也看見天空中有一隻老鷹，覺得很幸運。老鷹是基隆的市鳥。",
  "首先，維多莉亞參觀中正公園。她從高處看見基隆市區和港口。接著，她去了二沙灣砲台。它曾經保護港口。她的最後一站是正濱漁港，在那裡，她看見一排色彩繽紛的房屋。",
  "傍晚，維多莉亞肚子餓了。她去了廟口夜市，品嚐甜不辣、奶油螃蟹和泡泡冰等當地小吃。她玩得很開心，想再次造訪基隆。"
];
