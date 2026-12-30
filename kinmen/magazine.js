const MAGAZINE=[
  "Are you interested in military history, cool sights, and fun festivals? Then you should take a trip to Kinmen. The small island is a short flight from Taiwan or an even shorter boat ride from China.",
  "Kinmen means \"Golden Gate,\" and it once helped keep Taiwan safe. Because of that, there are a lot of old military sights on the island. You can check out the different military camps, tunnels, and museums.",
  "You can also check out Kinmen's other cool sights. Don't miss Shamei Old Street or Jiangong Islet. The first looks like the streets of Morocco. The second is like France's Mont-Saint-Michel. The road to it is under the water. So, you can only walk on it when the water drops.",
  "The best time to visit Kinmen is in the fall. You will enjoy dry weather then, and it stays around 25°C during the day. It's very comfortable, and you can enjoy the golden sorghum outside.",
  "Sorghum is a big part of Kinmen. People use it to make kaoliang liquor and other goods. Peanuts and taros are important, too. You can find the island's famous peanut candy everywhere. You can even pick your own taros at the Little Kinmen Taro Festival.",
  "The Kinmen Tunnel Music Festival is also in the fall. It takes place in the Zhaishan Tunnel. The musicians play on a very special stage. It moves up and down the waterway in the tunnel. The music is like nothing else, just like Kinmen!"
];
const WORDS=[
  [
    "interested",
    "[ˈɪntrəstɪd]",
    "adj.",
    "感興趣的",
    "I'm interested in history.",
    "interested",
    "core"
  ],
  [
    "history",
    "[ˈhɪstərɪ]",
    "n.",
    "歷史",
    "We learn about local history.",
    "history",
    "core"
  ],
  [
    "sight",
    "[saɪt]",
    "n.",
    "景點；景象",
    "There are many sights to see.",
    "sights?",
    "core"
  ],
  [
    "festival",
    "[ˈfɛstəvəl]",
    "n.",
    "節慶",
    "We went to a music festival.",
    "festivals?",
    "core"
  ],
  [
    "trip",
    "[trɪp]",
    "n.",
    "旅行",
    "Let's take a trip to Kinmen.",
    "trips?",
    "core"
  ],
  [
    "island",
    "[ˈaɪlənd]",
    "n.",
    "島嶼",
    "Kinmen is an island.",
    "islands?",
    "core"
  ],
  [
    "flight",
    "[flaɪt]",
    "n.",
    "航班；飛行",
    "It is a short flight.",
    "flights?",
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
    "ride",
    "[raɪd]",
    "n./v.",
    "搭乘（行程）；騎乘",
    "It is a short boat ride.",
    "rides?",
    "core"
  ],
  [
    "mean",
    "[min]",
    "v.",
    "意思是；意味著",
    "What does this word mean?",
    "means?",
    "core"
  ],
  [
    "once",
    "[wʌns]",
    "adv.",
    "曾經；一次",
    "This was once a school.",
    "once",
    "core"
  ],
  [
    "keep",
    "[kip]",
    "v.",
    "保持；使維持",
    "Keep the room clean.",
    "keep",
    "core"
  ],
  [
    "safe",
    "[sef]",
    "adj.",
    "安全的",
    "Stay safe on your trip.",
    "safe",
    "core"
  ],
  [
    "camp",
    "[kæmp]",
    "n.",
    "營地",
    "The old camp is now a museum.",
    "camps?",
    "core"
  ],
  [
    "tunnel",
    "[ˈtʌnəl]",
    "n.",
    "隧道",
    "We walked through the tunnel.",
    "tunnels?",
    "core"
  ],
  [
    "museum",
    "[mjuˈziəm]",
    "n.",
    "博物館",
    "Let's visit a museum.",
    "museums?",
    "core"
  ],
  [
    "miss",
    "[mɪs]",
    "v.",
    "錯過；想念",
    "Don't miss the festival.",
    "miss",
    "core"
  ],
  [
    "street",
    "[strit]",
    "n.",
    "街道",
    "This street has old houses.",
    "streets?",
    "core"
  ],
  [
    "road",
    "[rod]",
    "n.",
    "道路",
    "The road leads to a village.",
    "road",
    "core"
  ],
  [
    "drop",
    "[drɑp]",
    "v.",
    "下降；掉落",
    "The water level drops.",
    "drop(?:s)?",
    "core"
  ],
  [
    "fall",
    "[fɔl]",
    "n.",
    "秋天（autumn）",
    "The festival is in the fall.",
    "fall",
    "core"
  ],
  [
    "dry",
    "[draɪ]",
    "adj.",
    "乾燥的",
    "The weather is dry today.",
    "dry",
    "core"
  ],
  [
    "weather",
    "[ˈwɛðɚ]",
    "n.",
    "天氣（不可數）",
    "The weather is nice.",
    "weather",
    "core"
  ],
  [
    "around",
    "[əˈraʊnd]",
    "adv./prep.",
    "大約；周圍",
    "It is around 25°C.",
    "around",
    "core"
  ],
  [
    "during",
    "[ˈdʊrɪŋ]",
    "prep.",
    "在…期間",
    "We read during the day.",
    "during",
    "core"
  ],
  [
    "comfortable",
    "[ˈkʌmfɚtəbəl]",
    "adj.",
    "舒適的",
    "The weather is comfortable.",
    "comfortable",
    "core"
  ],
  [
    "golden",
    "[ˈgoldən]",
    "adj.",
    "金色的",
    "The fields look golden.",
    "golden",
    "core"
  ],
  [
    "outside",
    "[ˌaʊtˈsaɪd]",
    "adv.",
    "在外面",
    "Let's play outside.",
    "outside",
    "core"
  ],
  [
    "part",
    "[pɑrt]",
    "n.",
    "部分",
    "Music is a big part of my life.",
    "part",
    "core"
  ],
  [
    "famous",
    "[ˈfeməs]",
    "adj.",
    "著名的",
    "Kinmen is famous for local snacks.",
    "famous",
    "core"
  ],
  [
    "candy",
    "[ˈkændɪ]",
    "n.",
    "糖果",
    "This candy tastes sweet.",
    "candy",
    "core"
  ],
  [
    "everywhere",
    "[ˈɛvrɪˌhwɛr]",
    "adv.",
    "到處",
    "You can see flowers everywhere.",
    "everywhere",
    "core"
  ],
  [
    "own",
    "[on]",
    "adj.",
    "自己的",
    "Bring your own water bottle.",
    "own",
    "core"
  ],
  [
    "pick",
    "[pɪk]",
    "v.",
    "採摘；挑選",
    "We pick fruit on the farm.",
    "pick",
    "core"
  ],
  [
    "musician",
    "[mjuˈzɪʃən]",
    "n.",
    "音樂家；樂手",
    "The musicians play beautifully.",
    "musicians?",
    "core"
  ],
  [
    "special",
    "[ˈspɛʃəl]",
    "adj.",
    "特別的",
    "We had a special day.",
    "special",
    "core"
  ],
  [
    "move",
    "[muv]",
    "v.",
    "移動",
    "The boat moves slowly.",
    "moves?",
    "core"
  ],
  [
    "military",
    "[ˈmɪləˌtɛrɪ]",
    "adj.",
    "軍事的",
    "We learned about military history in class.",
    "military",
    "extra"
  ],
  [
    "islet",
    "[ˈaɪlɪt]",
    "n.",
    "小島",
    "We saw a small islet.",
    "islet",
    "extra"
  ],
  [
    "sorghum",
    "[ˈsɔrgəm]",
    "n.",
    "高粱",
    "Sorghum grows in the fields.",
    "sorghum",
    "extra"
  ],
  [
    "kaoliang liquor",
    "[ˌkaʊˈljɑŋ ˈlɪkɚ]",
    "n.",
    "高粱酒",
    "The reading mentions kaoliang liquor.",
    "kaoliang liquor",
    "extra"
  ],
  [
    "goods",
    "[gʊdz]",
    "n. pl.",
    "商品、貨物",
    "The shop sells local goods.",
    "goods",
    "extra"
  ],
  [
    "peanut",
    "[ˈpiˌnʌt]",
    "n.",
    "花生",
    "Peanut candy is a local snack.",
    "peanuts?",
    "extra"
  ],
  [
    "taro",
    "[ˈtɛro]",
    "n.",
    "芋頭",
    "We can pick taros at the farm.",
    "taros?",
    "extra"
  ],
  [
    "stage",
    "[stedʒ]",
    "n.",
    "舞台",
    "The musicians play on a stage.",
    "stage",
    "extra"
  ],
  [
    "waterway",
    "[ˈwɔtɚˌwe]",
    "n.",
    "水道",
    "The boat moves along the waterway.",
    "waterway",
    "extra"
  ],
  [
    "check out",
    "[tʃɛk aʊt]",
    "phr. v.",
    "看看；探訪",
    "Let's check out the old street.",
    "check out",
    "extra"
  ],
  [
    "take place",
    "[tek ples]",
    "phr. v.",
    "舉行；發生",
    "The festival takes place in the fall.",
    "takes? place",
    "extra"
  ]
];
const GRAMMAR=[
  [
    "be interested in + N / V-ing",
    "S + be interested in + N / V-ing",
    "Are you interested in military history, cool sights, and fun festivals?",
    "in 是介系詞，後接名詞或動名詞。",
    "I'm interested in learning about Kinmen."
  ],
  [
    "should + 原形動詞",
    "S + should + V",
    "Then you should take a trip to Kinmen.",
    "should 表建議；後面直接接原形動詞。",
    "You should visit the museum."
  ],
  [
    "比較級與 even",
    "adj. + -er / more + adj.; even + 比較級",
    "The small island is a short flight from Taiwan or an even shorter boat ride from China.",
    "short → shorter；even 加強比較級語氣。",
    "This road is even shorter."
  ],
  [
    "help + (to) V / keep + O + adj.",
    "help (to) V; keep + O + adj.",
    "It once helped keep Taiwan safe.",
    "help 後可用原形或 to V；safe 為受詞 Taiwan 的補語。",
    "We can help keep the beach clean."
  ],
  [
    "Because of + N / pron.",
    "Because of + N / pron., S + V",
    "Because of that, there are a lot of old military sights on the island.",
    "because of 接名詞或代名詞；because 接完整子句。",
    "Because of the rain, we stayed inside."
  ],
  [
    "There is / There are",
    "There are + 複數；There is + 單數或不可數",
    "There are a lot of old military sights on the island.",
    "依後方名詞的單複數決定使用 is 或 are。",
    "There are many museums in the city."
  ],
  [
    "Don't + 原形動詞",
    "Don't + V",
    "Don't miss Shamei Old Street or Jiangong Islet.",
    "否定祈使句用 Don't + 原形動詞。",
    "Don't forget your water bottle."
  ],
  [
    "look like / be like",
    "look like + N; be like + N",
    "The first looks like the streets of Morocco.",
    "look like 表看起來像，be like 表像…；the first / the second 指前文兩個項目。",
    "The old street looks like a movie scene."
  ],
  [
    "when + 子句",
    "S + V + when + S + V",
    "You can only walk on it when the water drops.",
    "when 連接時間副詞子句；這裡用現在式描述條件。",
    "We go outside when the rain stops."
  ],
  [
    "最高級與不定詞",
    "the best + N + to V",
    "The best time to visit Kinmen is in the fall.",
    "good → better → best；to visit 修飾 time。",
    "The best place to relax is the park."
  ],
  [
    "use + O + to V",
    "S + use + O + to + 原形動詞",
    "People use it to make kaoliang liquor and other goods.",
    "to V 表示使用某物的目的。it 指 sorghum。",
    "We use a map to find the museum."
  ],
  [
    "take place / 第三人稱單數",
    "S + take(s) place + 時間／地點",
    "It takes place in the Zhaishan Tunnel.",
    "take place 表「舉行、發生」，主詞為第三人稱單數時用 takes。",
    "The concert takes place on Friday."
  ]
];

const ORIGINAL_ZH=[
  "你對軍事歷史、很酷的景點和有趣的節慶感興趣嗎？那麼你應該去金門旅行一趟。從臺灣搭飛機到這座小島只需短暫的飛行時間，而從中國大陸搭船前往所需的時間更短。",
  "金門的意思是「金色之門」，它曾經協助守護臺灣的安全。也因此，島上有許多昔日的軍事景點。你可以探訪各式各樣的軍營、坑道和博物館。",
  "你也可以探訪金門其他很酷的景點。千萬別錯過沙美老街或建功嶼。前者看起來像摩洛哥的街道，後者則像法國的聖米歇爾山。通往建功嶼的道路被海水淹沒，所以只有在退潮時，你才能走在那條路上。",
  "造訪金門的最佳時間是秋天。那時你可以享受乾燥的天氣，白天氣溫維持在攝氏25度左右。天氣十分舒適，你還可以在戶外欣賞金黃色的高粱。",
  "高粱是金門很重要的一部分。人們用它來製作高粱酒及其他商品。花生和芋頭也很重要。在島上到處都能找到著名的貢糖（花生糖）。你甚至可以在小金門的芋頭節親手採收芋頭。",
  "金門坑道音樂節也在秋天舉行。活動地點在翟山坑道。音樂家們在一個非常特別的舞台上演奏，而這個舞台會沿著坑道內的水道來回移動。這音樂獨一無二，就和金門一樣！"
];
const ADAPTED_ZH=[
  "金門是一座擁有有趣歷史、景點和節慶的島嶼。遊客可以從臺灣搭飛機，或從中國大陸搭船前往。",
  "金門的意思是「金色之門」。它曾經協助守護臺灣的安全。你可以參觀昔日的軍營、坑道和博物館。沙美老街看起來像摩洛哥。建功嶼有一條在漲潮時會被海水淹沒的道路。",
  "秋天是適合造訪金門的季節。文章指出，那時天氣乾燥，白天氣溫約攝氏25度。遊客可以欣賞田野中金黃色的高粱，並品嚐當地的貢糖（花生糖）。在小金門的芋頭節，人們可以採收芋頭。",
  "金門坑道音樂節在翟山坑道舉行。音樂家在沿著水道移動的舞台上表演。金門是一個值得造訪的特別地方。"
];
