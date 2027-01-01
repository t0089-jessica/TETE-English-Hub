/* English Learning Hub school-domain cloud upload bridge.
 * Set DEPLOYMENT_URL only after a school-account Web App is deployed and verified.
 * Leave empty until then; no student information is collected by this component.
 */
const SchoolAudioCloud=(()=>{
  const DEPLOYMENT_URL="";
  const MAX_DIRECT=10*1024*1024;
  const validEndpoint=()=>{try{const u=new URL(DEPLOYMENT_URL);return u.protocol==="https:"&&u.hostname==="script.google.com"&&/^\/(?:a\/macros\/[A-Za-z0-9.-]+\/s\/|macros\/s\/)[A-Za-z0-9_-]+\/exec\/?$/.test(u.pathname)&&!u.search&&!u.hash?u.href:""}catch{return ""}};
  const randomId=()=>typeof crypto!=="undefined"&&crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)+"-"+Math.random().toString(36).slice(2)+"-"+Math.random().toString(36).slice(2);
  function mount(host,options){
    if(!host)return;
    const endpoint=validEndpoint();
    if(!endpoint){host.innerHTML='<p class="help">學校雲端收件尚未啟用。請保留或下載本題音檔。</p>';return}
    host.innerHTML='<section style="border:1px solid #bdd2c8;border-radius:10px;padding:14px;margin:12px 0"><h3>雲端繳交本題音檔</h3><p class="help">請使用正義中學 Google 帳號。每次只繳交當前題目；收件確認會在學校 Google 頁面顯示。</p><label class="field">班級<input type="text" maxlength="12" data-classroom autocomplete="off" placeholder="例如：201" style="display:block;width:100%;padding:9px;margin:5px 0"></label><label class="field">座號<input type="number" min="1" max="99" data-seat autocomplete="off" style="display:block;width:100%;padding:9px;margin:5px 0"></label><button type="button" class="btn" data-submit>上傳本題音檔</button><p data-status role="status" class="help">請先完成本題音檔。</p><button type="button" class="btn secondary" data-fallback>開啟學校收件頁（手動選檔）</button></section>';
    const classroom=host.querySelector("[data-classroom]"),seat=host.querySelector("[data-seat]"),btn=host.querySelector("[data-submit]"),status=host.querySelector("[data-status]");
    try{classroom.value=sessionStorage.getItem("hubCloudClass")||"";seat.value=sessionStorage.getItem("hubCloudSeat")||""}catch{}
    const getTask=()=>String(typeof options.task==="function"?options.task():options.task);
    function portal(){const u=new URL(endpoint);u.searchParams.set("course",options.course);u.searchParams.set("task",getTask());window.open(u.href,"_blank","noopener")}
    host.querySelector("[data-fallback]").onclick=portal;
    let lastFile,lastMeta,lastId;
    btn.onclick=()=>{
      const cl=classroom.value.trim(),st=seat.value.trim(),file=options.getFile(),task=getTask();
      if(!/^[A-Za-z0-9\u4e00-\u9fff]{1,12}$/.test(cl)||!/^\d{1,2}$/.test(st)||+st<1||+st>99){status.textContent="請填寫班級及 1–99 的座號。";return}
      if(!file||!file.size){status.textContent="請先錄製或選擇本題音檔。";return}
      if(file.size>MAX_DIRECT){status.textContent="此音檔超過 10 MB，請下載本題音檔，再使用學校收件頁手動選檔（上限 25 MB）。";return}
      try{sessionStorage.setItem("hubCloudClass",cl);sessionStorage.setItem("hubCloudSeat",st)}catch{}
      const meta=options.course+":"+task+":"+cl+":"+st;
      if(lastFile!==file||lastMeta!==meta){lastId=randomId();lastFile=file;lastMeta=meta;}
      const id=lastId, target="hubAudio_"+randomId().replace(/-/g,""),child=window.open("",target);
      if(!child){status.textContent="瀏覽器阻擋開啟收件頁，請允許彈出視窗或改用手動選檔。";return}
      btn.disabled=true;status.textContent="正在準備本題音檔，請在開啟的學校收件頁確認繳交。";
      const reader=new FileReader();
      reader.onerror=()=>{btn.disabled=false;try{child.close()}catch{}status.textContent="無法讀取音檔，請下載後手動繳交。"};
      reader.onload=()=>{
        if(!host.isConnected){btn.disabled=false;try{child.close()}catch{}return}
        const src=String(reader.result||""),audio=src.slice(src.indexOf(",")+1);
        const form=document.createElement("form");form.method="POST";form.action=endpoint;form.target=target;form.hidden=true;
        for(const [key,value] of Object.entries({course:options.course,task,classroom:cl,seat:st,requestId:id,mime:file.type||"audio/webm",audio})){const input=document.createElement("input");input.type="hidden";input.name=key;input.value=value;form.append(input)}
        document.body.append(form);
        try{form.submit();status.textContent="已開啟學校收件頁，請完成核對及繳交，並以學校頁面顯示的收件確認為準。此處尚未收到成功回覆。"}catch{try{child.close()}catch{}status.textContent="無法開啟雲端收件頁，請保留本題音檔。"}finally{form.remove();btn.disabled=false}
      };
      reader.readAsDataURL(file);
    };
  }
  return {mount};
})();
