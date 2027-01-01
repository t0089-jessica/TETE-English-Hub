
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
  let dbPromise,activeUrl=null,activeCapture=null;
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
  function revokePreview(){if(activeUrl){URL.revokeObjectURL(activeUrl);activeUrl=null}}
  function unmount(){revokePreview();if(activeCapture){const capture=activeCapture;activeCapture=null;capture.finish();}}
  const markup='<section class="speaking-audio" aria-labelledby="speaking-audio-title"><h3 id="speaking-audio-title">本題口說音檔（每題獨立）</h3><p class="help">每完成一題即可錄製或選擇該題音檔，不需要等五題全部完成。音檔目前僅暫存於此裝置，尚未傳送至教師的 Google Drive。</p><div class="taskline"><button id="speakingAudioRecord" type="button" class="btn secondary">錄製本題音檔</button><button id="speakingAudioStop" type="button" class="btn secondary" disabled>停止錄音</button><strong id="speakingAudioRecording" role="status" hidden style="color:#a32020">● 錄音中</strong></div><label class="audio-label" for="speakingAudioFile">或選擇本題口說音檔（25 MB 以內）</label><input type="file" id="speakingAudioFile" accept="audio/*,.mp3,.m4a,.wav,.ogg,.webm,.aac,.flac" aria-describedby="speakingAudioStatus"><p id="speakingAudioStatus" class="help" role="status">正在讀取本題音檔…</p><div id="speakingAudioPreview" hidden><audio id="speakingAudioPlayer" controls preload="metadata"></audio><div class="taskline"><a id="speakingAudioDownload" class="btn secondary" download>下載本題音檔</a><button id="speakingAudioDelete" type="button" class="btn secondary">刪除本題音檔</button></div></div><div id="schoolAudioUpload"></div></section>';
  function mount(course,i){
    const input=document.querySelector("#speakingAudioFile"),status=document.querySelector("#speakingAudioStatus"),preview=document.querySelector("#speakingAudioPreview"),player=document.querySelector("#speakingAudioPlayer"),download=document.querySelector("#speakingAudioDownload"),remove=document.querySelector("#speakingAudioDelete"),recordButton=document.querySelector("#speakingAudioRecord"),stopButton=document.querySelector("#speakingAudioStop"),indicator=document.querySelector("#speakingAudioRecording"),speechMic=document.querySelector("#mic");
    if(!input)return;
    const key=course+":"+i, q=i+1;let current=null,busy=false,capture=null;
    const live=()=>input.isConnected;
    if(typeof SchoolAudioCloud!=="undefined")SchoolAudioCloud.mount(document.querySelector("#schoolAudioUpload"),{course,task:"Q"+q,getFile:()=>current?.file});
    const setStatus=t=>{if(live())status.textContent=t};
    function setBusy(value){busy=value;if(live()){input.disabled=value;remove.disabled=value;recordButton.disabled=value;}}
    function show(record){
      if(!live())return;
      revokePreview();current=record;
      if(!record){preview.hidden=true;player.removeAttribute("src");download.removeAttribute("href");setStatus("第 "+q+" 題尚未儲存音檔。");return}
      activeUrl=URL.createObjectURL(record.file);player.src=activeUrl;download.href=activeUrl;download.download=record.name;preview.hidden=false;setStatus("✓ 第 "+q+" 題音檔已儲存於本機，可直接前往下一題。尚未雲端繳交。");
    }
    function recordingUI(active){
      if(!live())return;
      indicator.hidden=!active;recordButton.textContent=active?"🎙 錄音中":"錄製本題音檔";stopButton.disabled=!active;
      if(speechMic)speechMic.disabled=active;
    }
    async function saveFile(f,name){
      setBusy(true);setStatus("正在儲存第 "+q+" 題音檔…");
      try{const record={file:f,name};await operation("readwrite",s=>s.put(record,key));show(record)}
      catch{if(live()){current={file:f,name};revokePreview();activeUrl=URL.createObjectURL(f);player.src=activeUrl;download.href=activeUrl;download.download=name;preview.hidden=false;setStatus("本機永久儲存失敗，請先下載第 "+q+" 題音檔。");}}
      finally{setBusy(false);}
    }
    setBusy(true);
    operation("readonly",s=>s.get(key)).then(show).catch(()=>setStatus("無法讀取本機音檔儲存空間。請確認瀏覽器允許本機儲存。")).finally(()=>setBusy(false));
    input.onchange=async()=>{
      const f=input.files&&input.files[0];input.value="";if(!f||busy)return;
      if(!(/\.(mp3|m4a|wav|ogg|webm|aac|flac)$/i.test(f.name)||f.type.startsWith("audio/"))||f.size===0||f.size>25*1024*1024){setStatus("請選擇非空白、25 MB 以下的音訊檔案。");return}
      if(f.type&&!f.type.startsWith("audio/")&&!["application/octet-stream","video/webm","video/mp4","application/ogg"].includes(f.type)){setStatus("不支援此檔案類型，請選擇音訊檔案。");return}
      if(current&&!confirm("以此音檔取代第 "+q+" 題原有音檔？"))return;
      const ext=(f.name.match(/\.[a-z0-9]+$/i)||[""])[0];await saveFile(f,course+"_Q"+q+ext);
    };
    recordButton.onclick=async()=>{
      if(busy||capture)return;
      if(speechMic?.disabled){setStatus("請先等上方英文語音辨識結束，再錄製本題音檔。");return;}
      if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){setStatus("此瀏覽器不支援直接錄音，請使用手機錄音機，再選擇本題的音檔。");return;}
      if(current&&!confirm("重新錄製第 "+q+" 題？新錄音成功後才會取代原音檔。"))return;
      setBusy(true);if(speechMic)speechMic.disabled=true;recordButton.textContent="等待麥克風授權…";setStatus("請允許麥克風權限。");
      let stream,recorder,timer,closed=false,failed=false,chunks=[];
      const stopTracks=()=>stream?.getTracks().forEach(t=>t.stop());
      const finish=()=>{closed=true;if(timer)clearTimeout(timer);if(recorder&&recorder.state!=="inactive"){try{recorder.stop()}catch{stopTracks()}}else stopTracks();recordingUI(false);};
      capture={finish};activeCapture=capture;
      try{
        stream=await navigator.mediaDevices.getUserMedia({audio:true});
        if(closed||!live()){stopTracks();return;}
        const mime=["audio/webm;codecs=opus","audio/mp4","audio/webm","audio/ogg"].find(t=>MediaRecorder.isTypeSupported(t));
        recorder=new MediaRecorder(stream,mime?{mimeType:mime}:{});
        recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
        recorder.onstart=()=>{if(!closed&&live()){recordingUI(true);setStatus("錄音中，請說出第 "+q+" 題的英文回答。");}};
        recorder.onerror=()=>{failed=true;finish();if(activeCapture===capture)activeCapture=null;capture=null;setStatus("錄音失敗，請重新錄製或選擇音檔。");setBusy(false);};
        recorder.onstop=async()=>{
          stopTracks();if(timer)clearTimeout(timer);if(activeCapture===capture)activeCapture=null;capture=null;recordingUI(false);
          if(failed){setBusy(false);return;}
          const type=recorder.mimeType||"audio/webm",blob=new Blob(chunks,{type});
          if(!blob.size||blob.size>25*1024*1024){setStatus("錄音未成功或超過 25 MB，請重新錄製。");setBusy(false);return;}
          const ext=type.includes("mp4")?"m4a":type.includes("ogg")?"ogg":"webm";await saveFile(blob,course+"_Q"+q+"."+ext);
        };
        recorder.start();if(recorder.state==="recording"){recordingUI(true);setStatus("錄音中，請說出第 "+q+" 題的英文回答。");}
        timer=setTimeout(()=>{finish();setStatus("已達 2 分鐘，正在儲存本題音檔…");},120000);
      }catch{stopTracks();if(activeCapture===capture)activeCapture=null;capture=null;recordingUI(false);setBusy(false);setStatus("無法取得麥克風，請確認權限或選擇已錄製的音檔。");}
    };
    stopButton.onclick=()=>{if(capture){capture.finish();setStatus("錄音已結束，正在儲存第 "+q+" 題音檔…");}};
    remove.onclick=async()=>{
      if(!current||busy||!confirm("確定刪除本題的音檔嗎？"))return;
      setBusy(true);
      try{await operation("readwrite",s=>s.delete(key));show(null)}
      catch{setStatus("刪除失敗，請再試一次。")}
      finally{setBusy(false);}
    };
    player.onerror=()=>{if(current&&live())setStatus("已儲存第 "+q+" 題（此瀏覽器可能無法播放此格式，可下載播放）。")};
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
