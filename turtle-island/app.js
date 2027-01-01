const el=s=>document.querySelector(s);
const groups={vocab:DATA.vocab,reading:DATA.reading,grammar:DATA.grammar};
const totalQuestions=Object.values(groups).reduce((n,a)=>n+a.length,0);
const names={vocab:"Vocabulary Challenge",reading:"Reading Treasure Hunt",grammar:"Sentence Builder"};
const chinese={vocab:"選出單字對應的中文意思。",reading:"閱讀雜誌原文，找出關鍵資訊及代名詞指涉。",grammar:"選出最適合句子的答案。"};
const fresh=()=>({vocab:{},reading:{},grammar:{},speaking:{},speakingDrafts:{},index:{vocab:0,reading:0,grammar:0,speaking:0}});
let state=fresh();let tab="magazine",recognizer=null;
try{let s=JSON.parse(localStorage.getItem("turtleIslandA2_magazine_v1"));if(s&&s.vocab&&s.reading&&s.grammar&&s.speaking&&s.index)state=s}catch{}
function save(){try{localStorage.setItem("turtleIslandA2_magazine_v1",JSON.stringify(state))}catch{}}
SpeakingSupport.setupState(state);save();
function escape(s){return String(s).replace(/[&<>"']/g,x=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[x]))}
function details(k,i){let q=groups[k][i];return k==="vocab"?{word:q[0],stem:q[1],options:q[2],correct:q[3],explain:q[4]}:{stem:q[0],options:q[1],correct:q[2],explain:q[3]}}
function counts(k){let a=state[k];let correct=Object.keys(a).filter(i=>groups[k][i]&&a[i]===details(k,Number(i)).correct).length;return [correct,Object.keys(a).length,groups[k].length]}
function summary(){let answered=0,points=0;Object.keys(groups).forEach(k=>{let [p,a,n]=counts(k);answered+=a;points+=p;el("#"+k+"Count").textContent=a+"/"+n});el("#speakingCount").textContent=SpeakingSupport.count(state)+"/5";el("#total").textContent=points+" / "+totalQuestions;el("#progress").style.width=answered/totalQuestions*100+"%";el("#progressLabel").textContent=answered+" / "+totalQuestions+" 題";return {answered,points}}
function speech(text){if(!("speechSynthesis" in window)){alert("此瀏覽器不支援英文朗讀，請自行朗讀。");return}window.speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(text);u.lang="en-US";u.rate=.85;window.speechSynthesis.speak(u)}
const courseTabs=["magazine","vocab","reading","grammar","speaking","results"];
function readCourseTab(){const k=location.hash.slice(1);return courseTabs.includes(k)?k:"magazine"}
function selectTab(k,options={}){
  if(!courseTabs.includes(k))k="magazine";
  tab=k;
  if(recognizer){try{recognizer.abort()}catch{};recognizer=null}
  if(options.record!==false&&location.hash!=="#"+k)history.pushState(null,"","#"+k);
  document.querySelectorAll("#tabs button").forEach(b=>{b.classList.toggle("active",b.dataset.tab===k);b.setAttribute("aria-current",b.dataset.tab===k?"page":"false")});
  render();
  if(options.scroll!==false){
    const target=el("#content"),header=document.querySelector("body>header");
    if(target&&header){const top=target.getBoundingClientRect().top+window.scrollY-header.getBoundingClientRect().height-10;window.scrollTo({top:Math.max(0,top),behavior:"instant"})}
  }
}
document.querySelectorAll("#tabs button").forEach(b=>b.addEventListener("click",()=>selectTab(b.dataset.tab)));
window.addEventListener("popstate",()=>{selectTab(readCourseTab(),{record:false})});
window.addEventListener("hashchange",()=>{if(readCourseTab()!==tab)selectTab(readCourseTab(),{record:false})});
function render(){
  SpeakingSupport.unmount();summary();
  if(tab==="magazine")return renderMagazine();
  if(tab==="speaking")renderSpeaking();else if(tab==="results")renderResults();else renderQuiz(tab);
  const panel=el("#content .panel");
  if(panel){const back=document.createElement("button");back.type="button";back.className="btn secondary return-guide";back.textContent="返回原文導讀／活動選單";back.onclick=()=>selectTab("magazine");panel.prepend(back)}
}
function renderQuiz(k){const i=state.index[k],n=groups[k].length,d=details(k,i),a=state[k][i],done=a!==undefined;const [p,answered]=counts(k);
const passage=k==="reading"?'<aside class="passage"><h3>Read the original article</h3><p class="help">雜誌原文 · 點選畫線單字查看詞義。<button id="readAloud" class="btn secondary">朗讀全文</button></p>'+languageControls()+articleParagraphs(DATA.passageOriginal,ORIGINAL_ZH)+'<div id="wordDetail" class="word-detail" aria-live="polite">點選單字查看 KK 音標、詞性、中文及例句。</div></aside>':"";
const tips=k==="grammar"?'<details class="grammar-notes" open><summary>Grammar Guide 國中文法重點</summary>'+grammarNotes()+'</details>':"";
el("#content").innerHTML='<section class="panel"><h2>'+names[k]+'</h2><p class="panel-intro">'+chinese[k]+' 每題 1 分，記錄第一次作答。</p>'+tips+'<div class="'+(k==="reading"?"split":"quizgrid")+'">'+passage+'<div><div class="qtop"><span class="tag">Question '+(i+1)+' / '+n+'</span><span class="muted">'+p+' / '+n+' 分</span></div>'+(d.word?'<div class="word">'+escape(d.word)+'</div><button class="btn secondary" id="hear">聽單字</button>':'')+'<p class="stem">'+escape(d.stem)+'</p><div class="options">'+d.options.map((opt,j)=>'<button class="option '+(done&&j===d.correct?'good':done&&a===j?'wrong':'')+'" data-answer="'+j+'" '+(done?'disabled':'')+'>'+String.fromCharCode(65+j)+'. '+escape(opt)+(done&&j===d.correct?' ✓':'')+'</button>').join("")+'</div><div aria-live="polite">'+(done?'<div class="feedback '+(a===d.correct?'':'wrong')+'"><strong>'+(a===d.correct?'Great job! 答對了！':'Keep learning! 再接再厲！')+'</strong><br>正解：'+escape(d.options[d.correct])+'<br>'+escape(d.explain)+'</div>':'')+'</div><div class="actions"><button id="prev" class="btn secondary" '+(i===0?'disabled':'')+'>上一題</button><button id="next" class="btn" '+(!done?'disabled':'')+'>'+(i===n-1?'查看下一任務':'下一題')+'</button></div><p class="help">已作答 '+answered+' / '+n+' 題</p></div></div></section>';
document.querySelectorAll("[data-answer]").forEach(b=>b.onclick=()=>{if(state[k][i]!==undefined)return;state[k][i]=Number(b.dataset.answer);save();render()});
el("#prev").onclick=()=>{if(i>0){state.index[k]--;save();render()}};el("#next").onclick=()=>{if(!done)return;if(i<n-1){state.index[k]++;save();render()}else{selectTab(k==="vocab"?"reading":k==="reading"?"grammar":"speaking")}};
if(el("#hear"))el("#hear").onclick=()=>speech(d.word);if(el("#readAloud"))el("#readAloud").onclick=()=>speech(MAGAZINE.join(" "));
bindWords();if(k==="reading")bindArticleLanguage();
}
function renderSpeaking(){const i=state.index.speaking;const q=DATA.speaking[i];const prev=state.speakingDrafts[i]??state.speaking[i]??"";const last=DATA.speaking.length-1;el("#content").innerHTML='<section class="panel"><h2>Be a Tour Guide</h2><p class="panel-intro">聽問題、朗讀回答，再到 ChatGPT 進行真正 AI 對話。口說是完成度紀錄，不自動判定發音或文法分數。</p><div class="speaking"><div><div class="qtop"><span class="tag">Turn '+(i+1)+' / 5</span><span class="muted" id="spokenDoneCount">'+SpeakingSupport.count(state)+' / 5 完成</span></div><div class="speaking-nav" aria-label="口說題目切換"><button type="button" class="btn secondary" data-speaking-move="-1" '+(i===0?'disabled':'')+'>← 上一題</button><button type="button" class="btn" data-speaking-move="1">'+(i===last?'查看學習成果 →':'下一題 →')+'</button></div><p class="stem">'+escape(q[0])+'</p><div class="taskline"><button class="btn secondary" id="speakQuestion">🔊 聽問題</button><button class="btn secondary" id="showModel">參考回答</button></div><p class="help" id="promptVoiceStatus" role="status">優先使用英文女聲。若音量不足，請調高裝置媒體音量。</p><div id="model" class="feedback hidden">'+escape(q[1])+'<br><button class="btn secondary" id="hearModel">聽範例</button></div><p class="help">提示：'+escape(q[2])+'</p><label for="spoken"><strong>My answer</strong>（先說出來，再輸入英文或使用英文語音辨識）</label><textarea class="answer" id="spoken" lang="en" aria-describedby="status" placeholder="Type or speak your English answer here.">'+escape(prev)+'</textarea><div class="taskline"><button class="btn secondary" id="mic">使用麥克風</button><span id="micIndicator" role="status" hidden style="color:#a32020;font-weight:700">● 錄音中</span><button class="btn" id="saveSpeak">完成此回合</button></div><p id="status" class="help" role="status">請使用英文作答。中文及空白回答不會計入完成度；草稿儲存於本裝置。請勿輸入姓名、學號或其他個人資料。</p>'+SpeakingSupport.markup+'<div class="actions"><button class="btn secondary" id="sprev" '+(i===0?'disabled':'')+'>← 上一題</button><button class="btn" id="snext">'+(i===last?'查看學習成果 →':'下一題 →')+'</button></div></div><aside><h3>AI Speaking Partner</h3><p>複製提示詞、開啟 ChatGPT，貼上後使用語音或文字對話。依服務或帳號設定，語音可能不可用；也可同儕互練。</p><div class="promptbox">'+escape(DATA.prompt)+'</div><div class="actions"><button class="btn secondary" id="copy">複製 AI 提示詞</button><a class="btn" href="https://chatgpt.com/" target="_blank" rel="noopener">開啟 ChatGPT</a></div><p class="help" id="copyStatus" role="status"></p><div class="notice">本頁的語音辨識由瀏覽器提供，可能使用其線上服務。AI 對話在外部 ChatGPT 進行，不在本網站內生成。作答不需開啟麥克風。</div></aside></div></section>';
el("#speakQuestion").onclick=()=>SpeakingSupport.speakPrompt(q[0]);el("#showModel").onclick=()=>el("#model").classList.toggle("hidden");el("#hearModel").onclick=()=>SpeakingSupport.speakPrompt(q[1]);
const answerStatus=(message,error=false)=>{el("#status").textContent=message;el("#status").classList.toggle("speaking-answer-error",error);el("#spoken").setAttribute("aria-invalid",String(error));};
const updateAnswerCount=()=>{summary();const count=el("#spokenDoneCount");if(count)count.textContent=SpeakingSupport.count(state)+" / 5 完成";};
const checkDraft=()=>{const t=el("#spoken").value.trim();const valid=SpeakingSupport.draft(state,i,t);save();updateAnswerCount();if(t&&!valid)answerStatus(SpeakingSupport.hint(t),true);else answerStatus(t?"英文草稿已儲存，按完成此回合或下一題正式記錄。":"請先輸入英文回答，或使用英文語音辨識。");};
el("#spoken").oninput=checkDraft;
if(prev&&!SpeakingSupport.acceptable(prev))answerStatus(SpeakingSupport.hint(prev),true);
el("#saveSpeak").onclick=()=>{const t=el("#spoken").value.trim(),valid=SpeakingSupport.draft(state,i,t,true);save();updateAnswerCount();if(!valid){answerStatus(SpeakingSupport.hint(t),true);el("#spoken").focus();return}answerStatus("已記錄英文回答。可以按下一題。");};
SpeakingSupport.mount("turtle-island",i);
const moveSpeaking=step=>{if(step<0&&i===0)return;const draft=el("#spoken").value.trim();const valid=SpeakingSupport.draft(state,i,draft,true);save();updateAnswerCount();if(step>0&&draft&&!valid){answerStatus(SpeakingSupport.hint(draft),true);el("#spoken").focus();return;}if(recognizer){try{const r=recognizer;recognizer=null;r.onresult=null;r.onerror=null;r.onend=null;r.abort()}catch{}};if(i+step>last){save();selectTab("results");return}state.index.speaking=Math.max(0,i+step);save();selectTab("speaking",{record:false})};el("#sprev").onclick=()=>moveSpeaking(-1);el("#snext").onclick=()=>moveSpeaking(1);document.querySelectorAll("[data-speaking-move]").forEach(b=>b.onclick=()=>moveSpeaking(Number(b.dataset.speakingMove)));
el("#copy").onclick=async()=>{try{await navigator.clipboard.writeText(DATA.prompt);el("#copyStatus").textContent="已複製，請貼到 ChatGPT。"}catch{el("#copyStatus").textContent="無法自動複製；請選取上方提示詞並手動複製。"}};
el("#mic").onclick=()=>{
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  const button=el("#mic"),indicator=el("#micIndicator");
  if(!SR){el("#status").textContent="此瀏覽器不支援語音辨識，請直接輸入英文。";return}
  if(recognizer)return;
  let r,finished=false;
  const current=()=>button.isConnected&&recognizer===r;
  const listening=active=>{indicator.hidden=!active;button.textContent=active?"🎙 錄音中":"使用麥克風";};
  const started=()=>{if(current()&&!finished){listening(true);answerStatus("錄音中，請說英文回答…");}};
  try{
    r=new SR();recognizer=r;r.lang="en-US";r.interimResults=false;
    button.disabled=true;button.textContent="正在開啟麥克風…";answerStatus("正在開啟麥克風，請允許權限。");
    r.onstart=started;r.onaudiostart=started;
    r.onaudioend=()=>{if(current()){listening(false);if(!finished)answerStatus("錄音已結束，正在辨識英文…");}};
    r.onresult=e=>{if(!current())return;finished=true;el("#spoken").value=e.results[0][0].transcript;checkDraft();if(SpeakingSupport.acceptable(el("#spoken").value))answerStatus("已辨識英文，請檢查內容再完成此回合。");};
    r.onerror=()=>{if(!current())return;finished=true;listening(false);answerStatus("無法辨識或未取得麥克風權限，可直接輸入。");};
    r.onend=()=>{if(!current())return;listening(false);button.disabled=false;recognizer=null;if(!finished)answerStatus("錄音已結束，未辨識到回答。請再試一次或直接輸入英文。");};
    r.start();
  }catch{if(recognizer===r)recognizer=null;listening(false);button.disabled=false;answerStatus("麥克風不可用，請直接輸入。");}
};
}
function renderResults(){let {points,answered}=summary();const sp=SpeakingSupport.count(state);el("#content").innerHTML='<section class="panel"><h2>My Learning Results</h2><p class="panel-intro">客觀題總分 '+points+' / '+totalQuestions+'；已答 '+answered+' / '+totalQuestions+'。口說任務完成 '+sp+' / 5。</p><div class="summarygrid">'+Object.keys(groups).map(k=>'<div class="stat">'+names[k]+'<strong>'+counts(k)[0]+'/'+groups[k].length+'</strong>已答 '+counts(k)[1]+' 題</div>').join("")+'<div class="stat">Speaking<strong>'+sp+'/5</strong>完成回合</div></div><div class="actions"><button class="btn secondary" id="download">下載成績紀錄（CSV）</button><button class="btn secondary" id="restart">重置練習</button></div><h3 style="margin-top:25px">Review my answers 答題解析</h3>'+Object.keys(groups).map(k=>'<h4>'+names[k]+'</h4>'+groups[k].map((q,i)=>{let d=details(k,i),a=state[k][i];if(a===undefined)return '<p class="muted">'+(i+1)+'. '+escape(d.word||d.stem)+' — 未作答</p>';return '<div class="review-item"><strong>'+(i+1)+'. '+escape(d.word||d.stem)+'</strong><p>你的答案：'+escape(d.options[a])+' '+(a===d.correct?'✓':'✗')+'</p><p>正解：'+escape(d.options[d.correct])+' — '+escape(d.explain)+'</p></div>'}).join("")).join("")+'</section>';
el("#restart").onclick=async()=>{if(confirm("確定清除本裝置的全部答題紀錄及本課程口說音檔，重新開始嗎？")){try{await SpeakingSupport.clearCourse("turtle-island",DATA.speaking.length)}catch{alert("若裝置不支援本機音檔儲存，可能無法清除音檔。")}state=fresh();save();selectTab("vocab")}};
el("#download").onclick=()=>{let rows=[["Section","Correct","Answered","Total"],...Object.keys(groups).map(k=>[k,...counts(k)]),["Total",points,answered,totalQuestions],["Speaking completion","",sp,5]];const blob=new Blob(["\ufeff"+rows.map(r=>r.join(",")).join("\n")],{type:"text/csv;charset=utf-8;"});let a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="Turtle_Island_A2_Results.csv";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)};
}
function highlight(t){
  const all=WORDS.map((w,i)=>({pattern:w[5],i})).sort((a,b)=>b.pattern.length-a.pattern.length);
  const re=new RegExp("\\b(?:"+all.map(x=>x.pattern).join("|")+")\\b","gi");
  let out="",last=0;for(const match of t.matchAll(re)){
    const found=all.find(x=>new RegExp("^(?:"+x.pattern+")$","i").test(match[0]));
    out+=escape(t.slice(last,match.index))+'<button type="button" class="word-mark '+WORDS[found.i][6]+'" data-word="'+found.i+'" aria-label="查看 '+escape(match[0])+'">'+escape(match[0])+'</button>';
    last=match.index+match[0].length;
  }return out+escape(t.slice(last));
}
function grammarNotes(){return '<div class="grammar-list">'+GRAMMAR.map((g,i)=>'<details class="grammar-card"><summary>'+escape(g[0])+'</summary><p class="pattern">'+escape(g[1])+'</p><p><strong>原文：</strong>'+escape(g[2])+'</p><p>'+escape(g[3])+'</p><p><strong>例句：</strong>'+escape(g[4])+'</p><button class="btn secondary" data-grammar-speak="'+i+'">聽原文例句</button></details>').join("")+'</div>'}
function wordCard(w,i){return '<article class="word-card"><div><strong>'+escape(w[0])+'</strong> <button class="sound" type="button" aria-label="聽 '+escape(w[0])+'" data-hear="'+i+'">🔊</button></div><div class="phonetic">'+escape(w[1])+' · '+escape(w[2])+'</div><p>'+escape(w[3])+'</p><p class="example">'+escape(w[4])+'</p></article>'}
function bindWords(){
  document.querySelectorAll("[data-word]").forEach(b=>b.onclick=()=>{let i=Number(b.dataset.word),w=WORDS[i],box=el("#wordDetail"); if(!box)return; box.innerHTML=wordCard(w,i);box.querySelector("[data-hear]").onclick=()=>speech(w[0]);box.scrollIntoView({block:"nearest",behavior:"smooth"})});
  document.querySelectorAll("[data-hear]").forEach(b=>b.onclick=()=>speech(WORDS[Number(b.dataset.hear)][0]));
  document.querySelectorAll("[data-grammar-speak]").forEach(b=>b.onclick=()=>speech(GRAMMAR[Number(b.dataset.grammarSpeak)][2]));
}
let bilingual=false;
try{bilingual=localStorage.getItem("turtleIslandArticleLanguage")==="bilingual"}catch{}
function languageControls(){
  return '<div class="language-controls" role="group" aria-label="文章顯示語言"><button type="button" data-article-language="english" aria-pressed="'+(!bilingual)+'" class="btn '+(!bilingual?'':'secondary')+'">顯示英文</button><button type="button" data-article-language="bilingual" aria-pressed="'+bilingual+'" class="btn '+(bilingual?'':'secondary')+'">顯示中/英文</button></div>';
}
const ARTICLE_PLACE_NAMES={"Turtle Island":"龜山島","Turtle Mountain":"龜山","Milky Sea":"牛奶海","Yilan":"宜蘭","visitor center":"遊客中心"};
function highlightPlaces(text){
  const pattern=new RegExp("\\b(?:"+Object.keys(ARTICLE_PLACE_NAMES).join("|")+")\\b","g");
  let result="",last=0;for(const m of text.matchAll(pattern)){result+=highlight(text.slice(last,m.index))+highlight(m[0])+' <span lang="zh-Hant">('+escape(ARTICLE_PLACE_NAMES[m[0]])+')</span>';last=m.index+m[0].length;}
  return result+highlight(text.slice(last));
}
function articleParagraphs(rows,translations){
  return rows.map(([n,t],i)=>'<div class="article-paragraph"><p lang="en"><span class="tag">'+escape(n)+'</span> '+highlightPlaces(t)+'</p><p lang="zh-Hant" class="paragraph-translation" data-paragraph-translation '+(bilingual?'':'hidden')+'>'+escape(translations[i])+'</p></div>').join("");
}
function bindArticleLanguage(){
  document.querySelectorAll("[data-article-language]").forEach(button=>button.onclick=()=>{
    bilingual=button.dataset.articleLanguage==="bilingual";
    try{localStorage.setItem("turtleIslandArticleLanguage",bilingual?"bilingual":"english")}catch{}
    document.querySelectorAll("[data-paragraph-translation]").forEach(p=>{p.hidden=!bilingual;p.classList.toggle("hidden",!bilingual)});
    document.querySelectorAll("[data-article-language]").forEach(b=>{const active=(b.dataset.articleLanguage==="bilingual")===bilingual;b.setAttribute("aria-pressed",String(active));b.classList.toggle("secondary",!active)});
  });
}
let readingMode="original";
function renderMagazine(){
  const original=readingMode==="original";
  const reading=original?DATA.passageOriginal:DATA.passage;
  el("#content").innerHTML='<section class="panel"><h2>Turtle Island: A Cool Place to Visit</h2><p class="panel-intro">雜誌原文與 A2 改寫版 · 國中重點字彙與文法導讀</p><div class="taskline"><button class="btn '+(original?'':'secondary')+'" id="original">雜誌原文</button><button class="btn '+(!original?'':'secondary')+'" id="adapted">A2 改寫</button><button class="btn secondary" id="fullSpeech">🔊 朗讀全文</button></div>'+languageControls()+'<p class="legend"><span class="key core">國中常用2000字重點</span><span class="key extra">旅遊延伸單字／片語</span> 點選畫線單字可查詢音標、詞義與例句。</p><div class="article-layout"><article class="original-text">'+articleParagraphs(reading,original?ORIGINAL_ZH:ADAPTED_ZH)+'</article><aside id="wordDetail" class="word-detail" aria-live="polite">點選文章中的重點單字，即可查看 KK 音標、中文及例句。</aside></div><p class="help">編輯註：修正原稿明顯筆誤 Turtle lsland → Turtle Island、l met → I met，並將語意不完整的 The last went 改為 Finally, we went。地名以括號標註。</p><div class="actions"><button class="btn" id="toVocab">開始單字闖關</button><button class="btn secondary" id="toReading">開始閱讀理解</button><button class="btn secondary" id="toGrammar">開始文法練習</button><button class="btn secondary" id="toSpeaking">開始 AI 口說</button></div><h3>Vocabulary Bank 重點字彙</h3><p class="help">課綱參考字彙選錄；延伸詞彙另外標色。發音使用裝置的英語朗讀功能。</p><div class="taskline"><label for="wordSearch">搜尋單字</label><input id="wordSearch" placeholder="English 或中文" class="search-input"><select id="wordFilter" aria-label="詞彙分級"><option value="all">全部</option><option value="core">國中2000字重點</option><option value="extra">旅遊延伸</option></select></div><div class="word-grid" id="wordGrid"></div><p class="help"><a href="https://www.bgp.kh.edu.tw/upload/21/104_49332/%E8%8B%B1%E8%AA%9E%E9%A0%98%E7%B6%B1.pdf#page=56" target="_blank" rel="noopener">十二年國教英語文課綱附錄五（參考字彙表）</a></p><h3>Grammar Guide 國中文法重點</h3>'+grammarNotes()+'</section>';
  const fill=()=>{const q=el("#wordSearch").value.trim().toLowerCase(),f=el("#wordFilter").value;el("#wordGrid").innerHTML=WORDS.map((w,i)=>({w,i})).filter(({w})=>(f==="all"||w[6]===f)&&[w[0],w[3]].some(t=>t.toLowerCase().includes(q))).map(({w,i})=>wordCard(w,i)).join("")||'<p>找不到符合的單字。</p>';bindWords()};
  el("#wordSearch").oninput=fill;el("#wordFilter").onchange=fill;
  el("#original").onclick=()=>{readingMode="original";renderMagazine()};
  el("#adapted").onclick=()=>{readingMode="adapted";renderMagazine()};
  el("#fullSpeech").onclick=()=>speech(reading.map(x=>x[1]).join(" "));
  el("#toVocab").onclick=()=>selectTab("vocab");el("#toReading").onclick=()=>selectTab("reading");el("#toGrammar").onclick=()=>selectTab("grammar");el("#toSpeaking").onclick=()=>selectTab("speaking");fill();bindArticleLanguage();
}
selectTab(readCourseTab(),{record:false,scroll:false});
