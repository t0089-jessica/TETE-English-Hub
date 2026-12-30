const MAGAZINE=[
  "There's a special place in central Taiwan. It's called Qingjing Farm. I had some free time, so I went there for a visit. When I arrived at the main entrance, I saw a big white castle.",
  "After I took some photos, I went in and bought a ticket. The clerk also stamped my hand. That let me enter all three parts of Qingjing Farm. When I came out from the castle, I was in the first part—Green Green Grassland (青青草原).",
  "It was so big, open, and green, and I saw many sheep eating grass. I also saw a machine with sheep food, so I bought some. As I walked around, I stopped to feed the sheep here and there. That was a lot of fun!",
  "Soon, it was time for the farm's sheep show. At the beginning, a shepherd and his sheep dog guided some sheep around the theater. Then, he got on stage with a sheep and gave it a complete haircut. He made it look so easy!",
  "After that, I headed to the second part of the farm—Guanshan Pastoral Area (觀山牧區). I passed by more sheep before I arrived at the horse show area. The show was like a circus, and the people did so many cool tricks with the horses.",
  "Then, I made my way to Shoushan Park (壽山園). It's the farm's last part, and it has the Great Nature Theater (大自然劇場). There, I learned about the area's plants and animals. I had a fantastic time at Qingjing Farm, and so will you!"
];

const WORDS=[
  [
    "cloud",
    "[klaʊd]",
    "n.",
    "雲",
    "White clouds are in the sky.",
    "clouds?",
    "core"
  ],
  [
    "central",
    "[ˈsɛntrəl]",
    "adj.",
    "中央的；中心的",
    "The farm is in central Taiwan.",
    "central",
    "core"
  ],
  [
    "visit",
    "[ˈvɪzɪt]",
    "n./v.",
    "參觀；遊覽",
    "We went there for a visit.",
    "visits?|visited",
    "core"
  ],
  [
    "main",
    "[men]",
    "adj.",
    "主要的",
    "This is the main road.",
    "main",
    "core"
  ],
  [
    "entrance",
    "[ˈɛntrəns]",
    "n.",
    "入口",
    "Meet me at the entrance.",
    "entrances?",
    "core"
  ],
  [
    "castle",
    "[ˈkæsəl]",
    "n.",
    "城堡",
    "We saw a white castle.",
    "castles?",
    "core"
  ],
  [
    "beginning",
    "[bɪˈɡɪnɪŋ]",
    "n.",
    "開始；起始",
    "We sat down at the beginning of the show.",
    "beginning",
    "core"
  ],
  [
    "guide",
    "[ɡaɪd]",
    "v./n.",
    "引導；帶領；導遊",
    "The teacher guided us to our seats.",
    "guid(?:e|es|ed|ing)",
    "core"
  ],
  [
    "theater",
    "[ˈθiətɚ]",
    "n.",
    "劇場；劇院",
    "We watched a show in the theater.",
    "theaters?",
    "core"
  ],
  [
    "haircut",
    "[ˈhɛrˌkʌt]",
    "n.",
    "剪髮；（動物）剪毛",
    "I got a haircut yesterday.",
    "haircuts?",
    "core"
  ],
  [
    "head",
    "[hɛd]",
    "v.",
    "朝某方向前進",
    "We headed home after school.",
    "head(?:s|ed|ing)?",
    "core"
  ],
  [
    "horse",
    "[hɔrs]",
    "n.",
    "馬",
    "The horse ran across the field.",
    "horses?",
    "core"
  ],
  [
    "special",
    "[ˈspɛʃəl]",
    "adj.",
    "特別的",
    "We visited a special place.",
    "special",
    "core"
  ],
  [
    "free",
    "[fri]",
    "adj.",
    "空閒的；自由的",
    "I have some free time today.",
    "free",
    "core"
  ],
  [
    "arrive",
    "[əˈraɪv]",
    "v.",
    "抵達",
    "We arrived at the farm.",
    "arriv(?:e|es|ed|ing)",
    "core"
  ],
  [
    "photo",
    "[ˈfoto]",
    "n.",
    "照片",
    "I took some photos.",
    "photos?",
    "core"
  ],
  [
    "ticket",
    "[ˈtɪkɪt]",
    "n.",
    "門票；票",
    "Please buy a ticket first.",
    "tickets?",
    "core"
  ],
  [
    "clerk",
    "[klɝk]",
    "n.",
    "店員；職員",
    "The clerk helped me buy a ticket.",
    "clerks?",
    "core"
  ],
  [
    "enter",
    "[ˈɛntɚ]",
    "v.",
    "進入",
    "You can enter the park here.",
    "enter(?:s|ed|ing)?",
    "core"
  ],
  [
    "part",
    "[pɑrt]",
    "n.",
    "部分；區域",
    "The farm has three parts.",
    "parts?",
    "core"
  ],
  [
    "open",
    "[ˈopən]",
    "adj./v.",
    "開闊的；開著的；打開",
    "We saw an open field.",
    "open(?:s|ed|ing)?",
    "core"
  ],
  [
    "sheep",
    "[ʃip]",
    "n.",
    "綿羊（單複數同形）",
    "Many sheep are eating grass.",
    "sheep",
    "core"
  ],
  [
    "grass",
    "[ɡræs]",
    "n.",
    "草",
    "The sheep are eating grass.",
    "grass",
    "core"
  ],
  [
    "machine",
    "[məˈʃin]",
    "n.",
    "機器",
    "This machine sells food.",
    "machines?",
    "core"
  ],
  [
    "feed",
    "[fid]",
    "v.",
    "餵食",
    "I fed the sheep.",
    "feed(?:s|ing)?|fed",
    "core"
  ],
  [
    "show",
    "[ʃo]",
    "n./v.",
    "表演；展示",
    "We watched a horse show.",
    "shows?",
    "core"
  ],
  [
    "complete",
    "[kəmˈplit]",
    "adj./v.",
    "完整的；完成",
    "The shepherd gave the sheep a complete haircut.",
    "complete(?:s|d)?",
    "core"
  ],
  [
    "easy",
    "[ˈizɪ]",
    "adj.",
    "容易的",
    "It looks easy.",
    "easy",
    "core"
  ],
  [
    "trick",
    "[trɪk]",
    "n.",
    "特技；把戲",
    "The horse show had many cool tricks.",
    "tricks?",
    "core"
  ],
  [
    "plant",
    "[plænt]",
    "n.",
    "植物",
    "We learned about local plants.",
    "plants?",
    "core"
  ],
  [
    "animal",
    "[ˈænəməl]",
    "n.",
    "動物",
    "We saw many animals.",
    "animals?",
    "core"
  ],
  [
    "fantastic",
    "[fænˈtæstɪk]",
    "adj.",
    "極好的；很棒的",
    "I had a fantastic time.",
    "fantastic",
    "core"
  ],
  [
    "field",
    "[fild]",
    "n.",
    "田野；原野",
    "The sheep were in a field.",
    "fields?",
    "core"
  ],
  [
    "stamp",
    "[stæmp]",
    "v./n.",
    "蓋章；印章",
    "The worker stamped my hand.",
    "stamp(?:s|ed|ing)?",
    "extra"
  ],
  [
    "shepherd",
    "[ˈʃɛpɚd]",
    "n.",
    "牧羊人",
    "The shepherd guided the sheep.",
    "shepherds?",
    "extra"
  ],
  [
    "sheep dog",
    "[ˈʃip ˌdɔɡ]",
    "n.",
    "牧羊犬",
    "The sheep dog ran around the field.",
    "sheep dogs?",
    "extra"
  ],
  [
    "stage",
    "[stedʒ]",
    "n.",
    "舞臺",
    "The performers got on stage.",
    "stages?",
    "extra"
  ],
  [
    "circus",
    "[ˈsɝkəs]",
    "n.",
    "馬戲團",
    "The show was like a circus.",
    "circus",
    "extra"
  ],
  [
    "grassland",
    "[ˈɡræsˌlænd]",
    "n.",
    "草原",
    "We walked into the grassland.",
    "grasslands?",
    "extra"
  ],
  [
    "here and there",
    "[hɪr ən ðɛr]",
    "phr.",
    "到處；各地",
    "There were sheep here and there.",
    "here and there",
    "extra"
  ],
  [
    "pass by",
    "[pæs baɪ]",
    "phr. v.",
    "經過；路過",
    "I passed by a small shop.",
    "pass(?:ed|es|ing)? by",
    "extra"
  ],
  [
    "make one's way to",
    "[mek wʌnz we tu]",
    "phr. v.",
    "朝……前進；前往",
    "We made our way to the park.",
    "(?:make|makes|made|making) (?:my|his|her|our|their|your|one's) way to",
    "extra"
  ]
];

const GRAMMAR=[
  [
    "There is / There are",
    "There is + 單數／不可數；There are + 複數",
    "There's a special place in central Taiwan.",
    "There’s 是 There is 的縮寫；依主詞單複數選擇 is 或 are。",
    "There are many sheep on the farm."
  ],
  [
    "被動語態：be called",
    "S + be + called + 名稱",
    "It's called Qingjing Farm.",
    "be called 表示「被稱為」，用 be 動詞加過去分詞。",
    "It's called Green Green Grassland."
  ],
  [
    "過去式：規則／不規則動詞",
    "S + V-ed / 不規則過去式",
    "I had some free time, so I went there for a visit.",
    "描述已發生的事情：have → had，go → went，see → saw，buy → bought，feed → fed。",
    "Yesterday, we saw some sheep."
  ],
  [
    "when / after / before + 子句",
    "S + V + when/after/before + S + V",
    "After I took some photos, I went in and bought a ticket.",
    "時間連接詞後接完整子句；after 之後、before 之前、when 當……時。",
    "After we bought a ticket, we entered the farm."
  ],
  [
    "let / make + O + 原形動詞",
    "let/make + 受詞 + 原形動詞",
    "That let me enter all three parts of Qingjing Farm.",
    "let 表允許，make 表使得，受詞後接原形動詞。",
    "They made the trick look easy."
  ],
  [
    "open 的形容詞與動詞",
    "be + open；open + 受詞",
    "It was so big, open, and green.",
    "open 可表示開闊的、開著的，也可作動詞「打開」。",
    "The door is open. Please open the window."
  ],
  [
    "see + O + V-ing",
    "see + 受詞 + V-ing",
    "I saw many sheep eating grass.",
    "看見某人／動物正在做某事，使用 V-ing。",
    "We saw horses running."
  ],
  [
    "stop to V／stop V-ing",
    "stop to + V（停下原本動作，去做另一件事）",
    "I stopped to feed the sheep here and there.",
    "stop to feed 是停下來餵羊；stop feeding 是停止餵羊。",
    "I stopped to take a photo."
  ],
  [
    "here and there",
    "here and there = 到處",
    "I stopped to feed the sheep here and there.",
    "副詞片語，可放在句尾表示到處。",
    "Flowers grew here and there."
  ],
  [
    "pass by + 地點／事物",
    "pass by + N",
    "I passed by more sheep before I arrived at the horse show area.",
    "pass by 表示經過，過去式為 passed by。",
    "I passed by a shop."
  ],
  [
    "make one's way to + 地點",
    "make/made + 所有格 + way to + 地點",
    "Then, I made my way to Shoushan Park.",
    "表示前往某地；所有格依主詞改成 my、our 等。",
    "We made our way to the theater."
  ],
  [
    "so + 助動詞 + 主詞",
    "so + 助動詞 + S",
    "I had a fantastic time at Qingjing Farm, and so will you!",
    "表示對方也一樣；助動詞配合時態，如 so do I、so did I、so will you。",
    "I'll enjoy the show, and so will you."
  ]
];

const ORIGINAL_ZH=[
  "臺灣中部有一個特別的地方，叫做清境農場。我有一些空閒時間，所以就到那裡參觀。當我抵達主要入口時，看見了一座白色大城堡。",
  "拍了一些照片之後，我走進去買了一張門票。售票員還在我的手上蓋了章。這樣我就能進入清境農場的三個園區。當我走出城堡時，我來到了第一個園區——青青草原。",
  "這裡又大、又開闊，而且一片翠綠。我看見許多綿羊正在吃草。我也看見一臺販賣羊飼料的機器，所以買了一些。我四處走動時，不時停下來餵羊。真是太有趣了！",
  "不久，就到了農場的綿羊秀表演時間。一開始，一位牧羊人和他的牧羊犬帶領一些綿羊在劇場裡走動。接著，他帶著一隻綿羊上舞臺，將牠的羊毛完整剪了一遍。他讓這件事看起來好簡單！",
  "之後，我前往農場的第二個園區——觀山牧區。在抵達馬術表演區之前，我又經過了更多綿羊。表演就像馬戲團一樣，表演者和馬匹一起展現了許多很酷的特技。",
  "接著，我前往壽山園。這是農場最後一個園區，裡面有大自然劇場。在那裡，我學到了這個地區的植物與動物。我在清境農場度過了美好的時光，你也會的！"
];

const ADAPTED_ZH=[
  "上週末，我去臺灣中部的清境農場參觀。天空中有白雲。在主要入口，我看見一座白色的大城堡。我拍了照片並買了一張門票。一位工作人員在我的手上蓋章，所以我可以進入農場的三個園區。",
  "首先，我走進青青草原。那是一片又大又開闊的綠色草地。到處都有綿羊正在吃草。我買了一些羊飼料並餵牠們。綿羊秀開始時，一位牧羊人和他的牧羊犬帶領綿羊在劇場裡走動。接著，牧羊人在舞臺上替一隻綿羊剪毛。",
  "接下來，我前往觀山牧區。在前往馬術表演的路上，我又經過了更多綿羊。表演者和馬匹一起展現許多很酷的特技。那看起來就像馬戲團！",
  "最後，我前往壽山園。我去了大自然劇場，並學到了當地的植物及動物。我在清境農場度過了一段美好的時光。"
];
