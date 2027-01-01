
/* Shared speaking support: English-letter validation and private device-only audio. */
const SpeakingSupport=(()=>{
  const acceptable=t=>{
    const s=String(t||"").trim();
    return /[A-Za-z]{2,}/.test(s)&&!Array.from(s).some(c=>/\p{L}/u.test(c)&&!/\p{Script=Latin}/u.test(c));
  };
  const hint=t=>!String(t||"").trim()?"請先輸入英文回答，或使用英文語音辨識。":"請使用英文字作答，不可包含中文或其他非拉丁字母。";
  const setupState=state=>{
    state.speakingDrafts=state.speakingDrafts||{};
    for(const [key,value] of Object.entries(state.speaking||{})){
      if(!acceptable(value)){state.speakingDrafts[key]=String(value||"");delete state.speaking[key]}
    }
  };
  function draft(state,i,value,complete=false){
    const s=String(value||"").trim();
    state.speakingDrafts[i]=s;
    if(!acceptable(s)||(!complete&&state.speaking[i]!==s))delete state.speaking[i];
    if(complete&&acceptable(s))state.speaking[i]=s;
    return acceptable(s);
  }
  function count(state){return Object.values(state.speaking||{}).filter(acceptable).length}
  let dbPromise,activeUrl=null;
  function db(){
    if(!dbPromise)dbPromise=new Promise((resolve,reject)=>{
      if(!window.indexedDB){reject(Error("IndexedDB unavailable"));return}
      const r=indexedDB.open("EnglishHubSpeakingAudio",1);
      r.onupgradeneeded=()=>{if(!r.result.objectStoreNames.contains("recordings"))r.result.createObjectStore("recordings")};
      r.onsuccess=()=>resolve(r.result);r.onerror=()=>{dbPromise=null;reject(r.error)};
    });
    return dbPromise;
  }
  async function operation(mode,fn){
    const database=await db();
    return new Promise((resolve,reject)=>{
      const tr=database.transaction("recordings",mode);let result;
      const req=fn(tr.objectStore("recordings"));
      if(req)req.onsuccess=()=>{result=req.result};
      tr.oncomplete=()=>resolve(result);tr.onerror=()=>reject(tr.error);tr.onabort=()=>reject(tr.error);
    });
  }
  function unmount(){if(activeUrl){URL.revokeObjectURL(activeUrl);activeUrl=null}}
  const markup='<section class="speaking-audio" aria-labelledby="speaking-audio-title"><h3 id="speaking-audio-title">口說音檔（選填）</h3><p class="help">選擇本機錄音檔（MP3、M4A、WAV、OGG、WebM、AAC、FLAC，最多 25 MB）。每題可保留一個音檔，僅儲存在此裝置，並不會傳送給老師。仍須輸入英文文字才能完成本題。</p><label class="audio-label" for="speakingAudioFile">選擇口說音檔</label><input type="file" id="speakingAudioFile" accept="audio/*,.mp3,.m4a,.wav,.ogg,.webm,.aac,.flac" aria-describedby="speakingAudioStatus"><p id="speakingAudioStatus" class="help" role="status">正在讀取本題音檔…</p><div id="speakingAudioPreview" hidden><audio id="speakingAudioPlayer" controls preload="metadata"></audio><div class="taskline"><a id="speakingAudioDownload" class="btn secondary" download>下載音檔</a><button id="speakingAudioDelete" type="button" class="btn secondary">刪除音檔</button></div></div></section>';
  function mount(course,i){
    const input=document.querySelector("#speakingAudioFile"),status=document.querySelector("#speakingAudioStatus"),preview=document.querySelector("#speakingAudioPreview"),player=document.querySelector("#speakingAudioPlayer"),download=document.querySelector("#speakingAudioDownload"),remove=document.querySelector("#speakingAudioDelete");
    if(!input)return;
    const key=course+":"+i;let current=null;
    function show(record){
      if(!input.isConnected)return;
      unmount();current=record;
      if(!record){preview.hidden=true;player.removeAttribute("src");download.removeAttribute("href");status.textContent="尚未選擇音檔。";return}
      activeUrl=URL.createObjectURL(record.file);player.src=activeUrl;download.href=activeUrl;download.download=record.name;preview.hidden=false;status.textContent="已儲存："+record.name;
    }
    input.disabled=true;
    operation("readonly",s=>s.get(key)).then(show).catch(()=>{if(input.isConnected)status.textContent="無法讀取本機音檔儲存空間。請確認瀏覽器允許本機儲存。"}).finally(()=>{if(input.isConnected)input.disabled=false});
    input.onchange=async()=>{
      const f=input.files&&input.files[0];input.value="";if(!f)return;
      if(!(/\.(mp3|m4a|wav|ogg|webm|aac|flac)$/i.test(f.name)||f.type.startsWith("audio/"))||f.size===0||f.size>25*1024*1024){status.textContent="請選擇非空白、25 MB 以下的音訊檔案。";return}
      if(f.type&&!f.type.startsWith("audio/")&&!["application/octet-stream","video/webm","video/mp4","application/ogg"].includes(f.type)){status.textContent="不支援此檔案類型，請選擇音訊檔案。";return}
      input.disabled=true;remove.disabled=true;status.textContent="正在儲存音檔…";
      try{const record={file:f,name:f.name};await operation("readwrite",s=>s.put(record,key));show(record)}
      catch{if(input.isConnected)status.textContent="音檔未儲存成功，請確認裝置有足夠空間或改用較小的音檔。"}
      finally{if(input.isConnected){input.disabled=false;remove.disabled=false}}
    };
    remove.onclick=async()=>{
      if(!current||!confirm("確定刪除本題的音檔嗎？"))return;
      input.disabled=true;remove.disabled=true;
      try{await operation("readwrite",s=>s.delete(key));show(null)}
      catch{if(input.isConnected)status.textContent="刪除失敗，請再試一次。"}
      finally{if(input.isConnected){input.disabled=false;remove.disabled=false}}
    };
    player.onerror=()=>{if(current&&input.isConnected)status.textContent="已儲存："+current.name+"（此瀏覽器可能不支援播放格式，可下載播放。）"};
  }
  function clearCourse(course,number){return operation("readwrite",s=>{for(let i=0;i<number;i++)s.delete(course+":"+i)})}
  // Browser voices vary by device. Prefer recognizable English female voices.
  const femaleVoice=/(\bfemale\b|\b(samantha|zira|aria|jenny|ana|ava|emma|sonia|libby|susan|hazel|karen|moira|tessa|fiona|victoria|allison|joanna|salli|kendra|kimberly|ivy|nicole|amy|olivia|serena|kate|veena|sara|nancy|michelle|meredith|linda|jane|cora|jessica|luna|nora)\b)/i;
  const maleVoice=/(\bmale\b|\b(david|mark|guy|ryan|daniel|alex|fred|tom|aaron|james|george|oliver|thomas|brian|davis|eric|roger|andrew|brian|christopher|matthew|william|liam|charlie)\b)/i;
  function promptVoice(voices){
    const english=voices.filter(v=>/^en(?:[-_]|$)/i.test(v.lang));
    const score=v=>{const name=v.name||"";const label=name.replace(/\bfemale\b/ig,"");
      if(maleVoice.test(label))return -100;
      return (femaleVoice.test(name)?100:/^Google UK English Female$/i.test(name)?100:/^Google US English$/i.test(name)?60:0)+(/^en[-_]US$/i.test(v.lang)?10:0)+(v.localService?1:0);
    };
    const ranked=english.slice().sort((a,b)=>score(b)-score(a));
    const match=ranked.find(v=>score(v)>=60);
    return {voice:match||ranked[0]||null,preferred:!!match};
  }
  function speakPrompt(text){
    const status=document.querySelector("#promptVoiceStatus");
    if(!window.speechSynthesis||!window.SpeechSynthesisUtterance){if(status)status.textContent="此瀏覽器不支援英文朗讀。";return;}
    const synth=window.speechSynthesis;
    const {voice,preferred}=promptVoice(synth.getVoices());
    const u=new SpeechSynthesisUtterance(text);
    if(voice){u.voice=voice;u.lang=voice.lang}else u.lang="en-US";
    u.volume=1;u.rate=.78;u.pitch=1;
    if(status)status.textContent=preferred?"英文女聲優先 · 最大朗讀音量":"本裝置未辨識到英文女聲，暫用系統英文語音。可於裝置的文字轉語音設定新增英文女聲。";
    u.onerror=e=>{if(status&&!["canceled","interrupted"].includes(e.error))status.textContent="無法播放，請確認裝置語音及媒體音量設定。"};
    synth.cancel();synth.speak(u);
  }
  if(typeof window!=="undefined"&&window.speechSynthesis)window.speechSynthesis.getVoices();
  return {speakPrompt,acceptable,hint,setupState,draft,count,markup,mount,unmount,clearCourse};
})();
