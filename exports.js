const layouts = {
  phone: { width: 360, height: 780, scale: 4, video: 2, name: "手机" },
  tablet: { width: 480, height: 360, scale: 6, video: 3, name: "平板" },
};
function surface(width, height) {
  const node = document.createElement("canvas");
  node.width = width;
  node.height = height;
  return node;
}
// Use the interactive renderer in a detached document. No playback loop,
// sound, input prompts, or changes to the editor while a frame is exported.
function composition(layout, video = false) {
  const {width:w,height:h,name} = layout;
  const zoom = video ? layout.video : layout.scale;
  const target = surface(w*zoom,h*zoom), out = target.getContext("2d",{willReadFrequently:!!layout.animated});
  out.imageSmoothingEnabled = false;
  const doc = document.implementation.createHTMLDocument("");
  doc.body.innerHTML = '<canvas></canvas><div class="cabinTools"></div><button id="guide"></button><button id="clear"></button><output></output>';
  const frame = doc.querySelector("canvas");
  frame.width=w; frame.height=h;
  const c=frame.getContext("2d"), left=(w-480)/2, top=h>w?281:10, bottom=h-top;
  c.translate(left,top);
  const backdrop=surface(w,h), flakes=[];
  let seed=804;
  const random=()=> (seed=seed*16807%2147483647)/2147483647;
  const studio={
    doc,bottom,portrait:h>w,
    shelf:{play(){},spine(b){b(51,76,4,10,"9a542d");b(52,76,2,10,"f3ba53")}},
    prepare({b,e,g,glow,cross}){
      b(-left,-top,w,top,g(-top,0,"030619","101b3c","090e29"));
      for(let i=0;i<w*top/380;i++){
        const x=Math.floor(random()*w)-left,y=-1-Math.floor(random()*top);
        b(x,y,1,1,"adceff99");
        if(i%17===0){cross(x,y,"bbdbf5");glow(x,y,6,"6e98ec",.42)}
      }
      if(bottom>350){
        b(-left,350,w,bottom-350,g(350,bottom,"637eae","475f8c","2e416a"));
        for(let i=0;i<160;i++)e(random()*w-left,351+random()*(bottom-350),2+Math.floor(random()*21),1,"c4dfff14");
      }
      for(let i=0;i<w*h/360;i++)flakes.push([random()*w-left,random()*h,12+random()*31]);
      backdrop.getContext("2d").drawImage(frame,0,0);
    },
    background(){c.drawImage(backdrop,-left,-top)},
    foreground(t){
      for(const [x,y,v] of flakes){
        const z=(y+v*t)%h-top;
        if(x>=0&&x<480&&z>=0&&z<350)continue;
        c.fillStyle=v>34?"#e9f6ffc9":"#c4deff80";
        c.fillRect(Math.round(x+Math.sin(t+y)*2),Math.round(z),1,1);
      }
      const vignette=c.createRadialGradient(240,184,131,240,184,h>w?425:380);
      vignette.addColorStop(0,"#100d2900");vignette.addColorStop(1,"#06072685");
      c.fillStyle=vignette;c.fillRect(-left,-top,w,h);
    }
  };
  const paint = fullScene(ready,"",studio);
  return {target,name,duet:event=>studio.duet(event.detail),tap(event){
    const rect=event.currentTarget.getBoundingClientRect();
    studio.tap((event.clientX-rect.left)*480/rect.width-80,(event.clientY-rect.top)*350/rect.height-105);
  },render(t){
    paint(video || layout.animated ? t : 4);
    out.drawImage(frame,0,0,target.width,target.height);
  }};
}
$("ratio").value=matchMedia("(orientation:portrait)").matches?"phone":"tablet";
const progressLabel = $("progress");
for (const [id, layout] of Object.entries(layouts)) {
  $(id).onclick = () => {
    if (!ready) return;
    clearResult();
    const shot = composition(layout);
    shot.render(0);
    shot.target.toBlob((blob) => {
      if (!blob) {
        progressLabel.textContent = "图片导出失败，请换用桌面浏览器重试。";
        return;
      }
      save(blob, "雪夜小屋-" + shot.name + ".png");
      progressLabel.textContent =
        shot.name +
        "壁纸已生成 · " +
        shot.target.width +
        " × " +
        shot.target.height;
    });
  };
}
function recordMovie() {
  if (!ready) return;
  clearResult();
  const status = (message) => {
    progressLabel.textContent=message;
    if(!message.startsWith("正在录制"))offerBrowser();
  };
  if (!window.MediaRecorder || !HTMLCanvasElement.prototype.captureStream) {
    status("当前浏览器不支持录像，请在系统浏览器中导出。");
    return;
  }
  let clip, stream,
    recorder,
    raf,
    timer,
    aborted = false;
  const buttons = [
    ...document.querySelectorAll("#exports button:not(#cancel),#ratio,#edit"),
  ];
  const close = () => {
    cancelAnimationFrame(raf);
    clearTimeout(timer);
    stream?.getTracks().forEach((track) => track.stop());
    $("editor").inert = false;
    buttons.forEach((btn) => (btn.disabled = false));
    $("cancel").hidden = true;
    if(clip) $("view").removeEventListener("click",clip.tap);
    if(clip) $("view").removeEventListener("duet",clip.duet);
    document.removeEventListener("visibilitychange", visibility);
  };
  const abort = () => {
    aborted = true;
    if (recorder?.state === "recording") recorder.stop();
    close();
    status("录制已取消。请在录制期间保持页面可见。");
  };
  const visibility = () => {
    if (document.hidden) abort();
  };
  try {
    clip = composition(layouts[$("ratio").value], true);
    const parts = [];
    clip.render(0);
    stream = clip.target.captureStream(30);
    for (const mimeType of [
      "video/mp4;codecs=avc1.42E028",
      "video/mp4",
      "video/webm;codecs=vp9",
      "video/webm",
    ]) {
      if (!MediaRecorder.isTypeSupported(mimeType)) continue;
      try {
        recorder = new MediaRecorder(stream, {
          mimeType,
          videoBitsPerSecond: 7000000,
        });
        break;
      } catch {}
    }
    if (!recorder) throw Error("codec");
    const ext = recorder.mimeType.includes("mp4") ? "mp4" : "webm";
    recorder.ondataavailable = (e) => {
      if (e.data.size) parts.push(e.data);
    };
    recorder.onerror = () => {
      if (!aborted) {
        aborted = true;
        close();
        status("录制失败，请尝试其他画幅或浏览器。");
      }
    };
    recorder.onstop = () => {
      if (aborted) return;
      close();
      if (!parts.length) {
        status("未录到画面，请重试。");
        return;
      }
      save(
        new Blob(parts, { type: "video/" + ext }),
        "雪夜小屋-" + clip.name + "." + ext,
      );
      status(
        "视频已生成 · " +
          ext.toUpperCase() +
          " · " +
          clip.target.width +
          " × " +
          clip.target.height,
      );
    };
    recorder.start();
    $("editor").inert = true;
    buttons.forEach((btn) => (btn.disabled = true));
    $("cancel").hidden = false;
    $("cancel").onclick = abort;
    $("view").addEventListener("click",clip.tap);
    $("view").addEventListener("duet",clip.duet);
    document.addEventListener("visibilitychange", visibility);
    const start = performance.now();
    function tick() {
      const t = (performance.now() - start) / 1000;
      clip.render(t);
      status(
        "正在录制 " +
          Math.min(8, Math.floor(t)) +
          " / 8 秒 · 请保持页面可见",
      );
      raf = requestAnimationFrame(tick);
    }
    tick();
    timer = setTimeout(() => {
      cancelAnimationFrame(raf);
      if (recorder.state === "recording") recorder.stop();
    }, 8000);
  } catch {
    aborted = true;
    close();
    status("此浏览器暂时无法导出视频，请试试新版 Chrome。");
  }
}
$("movie").onclick = recordMovie;

// GIF89a. Build one palette from the scene and reuse it to avoid colour flicker.
function cabinGif(width,height) {
  const bytes=[], parts=[], lookup=new Int16Array(32768).fill(-1);
  const word=n=>bytes.push(n&255,n>>8);
  const text=s=>{for(const ch of s)bytes.push(ch.charCodeAt(0))};
  const flush=()=>{parts.push(Uint8Array.from(bytes));bytes.length=0};
  const palette=[];
  let previous;
  const rgb=n=>[(n>>10)*8+4,((n>>5)&31)*8+4,(n&31)*8+4];
  function header(pixels){
    const counts=new Uint32Array(32768);
    for(const n of pixels)counts[n]++;
    function box(keys){
      const lo=[255,255,255],hi=[0,0,0];
      let weight=0;
      for(const n of keys){
        weight+=counts[n];
        rgb(n).forEach((v,i)=>{lo[i]=Math.min(lo[i],v);hi[i]=Math.max(hi[i],v)});
      }
      const ranges=hi.map((v,i)=>v-lo[i]),span=Math.max(...ranges);
      return {keys,weight,axis:ranges.indexOf(span),score:span*Math.sqrt(weight)};
    }
    const boxes=[box([...new Set(pixels)])];
    while(boxes.length<255){
      boxes.sort((a,b)=>b.score-a.score);
      if(!boxes[0].score)break;
      const {keys,axis,weight}=boxes.shift(),shift=10-axis*5;
      keys.sort((a,b)=>((a>>shift)&31)-((b>>shift)&31));
      let i=0,total=0;
      while(total<weight/2 && i<keys.length-1)total+=counts[keys[i++]];
      boxes.push(box(keys.slice(0,i)),box(keys.slice(i)));
    }
    text("GIF89a");word(width);word(height);bytes.push(247,0,0);
    for(const {keys,weight} of boxes){
      const sum=[0,0,0];
      for(const n of keys)rgb(n).forEach((v,i)=>sum[i]+=v*counts[n]);
      const color=sum.map(v=>Math.round(v/weight));
      palette.push(color);bytes.push(...color);
    }
    for(let i=palette.length;i<256;i++)bytes.push(0,0,0);
    bytes.push(33,255,11);text("NETSCAPE2.0");bytes.push(3,1,0,0,0);
  }
  function nearest(n){
    if(lookup[n]>=0)return lookup[n];
    const [r,g,b]=rgb(n);
    let best=Infinity,index=0;
    for(let i=0;i<palette.length;i++){
      const c=palette[i],d=(r-c[0])**2+(g-c[1])**2+(b-c[2])**2;
      if(d<best){best=d;index=i}
    }
    return lookup[n]=index;
  }
  function compress(data){
    const dict=new Map();
    let bits=9,next=258,buffer=0,used=0,block=[];
    function emit(code){
      buffer|=code<<used;used+=bits;
      while(used>=8){
        block.push(buffer&255);buffer>>>=8;used-=8;
        if(block.length===255){bytes.push(255,...block);block=[]}
      }
    }
    bytes.push(8);emit(256);
    let prefix=data[0];
    for(let i=1;i<data.length;i++){
      const k=prefix*256+data[i],entry=dict.get(k);
      if(entry!==undefined){prefix=entry;continue}
      emit(prefix);
      if(next===(1<<bits)&&bits<12)bits++;
      if(next<4096)dict.set(k,next++);
      else {emit(256);dict.clear();next=258;bits=9}
      prefix=data[i];
    }
    emit(prefix);
    if(next===(1<<bits)&&bits<12)bits++;
    emit(257);
    if(used)block.push(buffer&255);
    if(block.length)bytes.push(block.length,...block);
    bytes.push(0);flush();
  }
  return {
    add(rgba){
      const pixels=new Uint16Array(width*height);
      for(let i=0,j=0;i<pixels.length;i++,j+=4)
        pixels[i]=((rgba[j]&248)<<7)|((rgba[j+1]&248)<<2)|(rgba[j+2]>>3);
      if(!previous)header(pixels);
      const frame=Uint8Array.from(pixels,nearest);
      // Keep the previous frame and encode only changed pixels.
      const delta=frame.slice();
      if(previous)for(let i=0;i<frame.length;i++)if(previous[i]===frame[i])delta[i]=255;
      previous=frame;
      bytes.push(33,249,4,5,10,0,255,0,44);
      word(0);word(0);word(width);word(height);bytes.push(0);
      compress(delta);
    },
    finish(){return new Blob([...parts,Uint8Array.of(59)],{type:"image/gif"})}
  };
}
// Keep media on the page in mobile webviews that ignore the download attribute.
const inWeChat=/MicroMessenger/i.test(navigator.userAgent);
const mobileSave=inWeChat||/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)||
  (navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
const result=$("mediaResult");
let resultURL;
function clearResult(){
  $("browserHelp").hidden=true;
  $("copyLook").textContent="复制链接";
  const video=result.querySelector("video");
  video.pause();
  video.removeAttribute("src");
  video.load();
  result.querySelector("img").removeAttribute("src");
  if(resultURL)URL.revokeObjectURL(resultURL);
  resultURL=null;
  $("shareMedia").onclick=null;
  $("mediaLink").removeAttribute("href");
  result.hidden=true;
}
$("closeMedia").onclick=clearResult;
function showMedia(blob,name){
  clearResult();
  const video=blob.type.startsWith("video/");
  const gif=blob.type==="image/gif";
  const img=result.querySelector("img"),player=result.querySelector("video");
  img.hidden=video;
  player.hidden=!video;
  resultURL=URL.createObjectURL(blob);
  const link=$("mediaLink");
  link.download=name;
  link.href=resultURL;
  link.hidden=inWeChat;
  link.textContent=video?"下载视频":gif?"下载 GIF":"下载图片";
  const share=$("shareMedia");
  share.hidden=true;
  if(navigator.share && navigator.canShare && window.File){
    try{
      const files=[new File([blob],name,{type:blob.type})];
      if(navigator.canShare({files})){
        share.hidden=false;
        share.onclick=async()=>{
          try{await navigator.share({files})}
          catch(e){if(e.name!=="AbortError")$("saveHelp").textContent="系统分享不可用，请在浏览器里打开小屋后重新导出。"}
        };
      }
    }catch{}
  }
  $("mediaTitle").textContent=video?"视频已生成":gif?"动图已生成":"壁纸已生成";
  $("saveHelp").textContent=video
    ? (share.hidden?"可在下方播放。":"点「系统分享」，在系统菜单中选择保存视频。")
    : gif?"长按下方动图，查看微信提供的保存选项。保存为静态图时，请用浏览器下载原始 GIF。":"长按下方图片，选择「保存图片」。";
  offerBrowser();
  if(video){
    player.src=resultURL;
    player.onerror=()=>{if(!result.hidden&&player.hasAttribute("src"))$("saveHelp").textContent="此浏览器无法播放该视频，请在系统浏览器里重新导出。"};
  }else{
    // iOS WeChat handles long presses more reliably on an actual inline image.
    const reader=new FileReader(),token=resultURL;
    reader.onload=()=>{if(resultURL===token)img.src=reader.result};
    reader.onerror=()=>{if(resultURL===token)img.src=token};
    reader.readAsDataURL(blob);
  }
  result.hidden=false;
  result.scrollIntoView({block:"start"});
}
$("gif").onclick=async()=>{
  if(!ready)return;
  const layout=layouts[$("ratio").value];
  const buttons=document.querySelectorAll("#exports button:not(#cancel),#ratio,#edit");
  buttons.forEach(b=>b.disabled=true);
  let cancelled=false;
  clearResult();
  $("cancel").hidden=false;
  $("cancel").textContent="取消生成";
  $("cancel").onclick=()=>{cancelled=true};
  try{
    const clip=composition({...layout,scale:1,animated:true});
    const ctx=clip.target.getContext("2d");
    const gif=cabinGif(layout.width,layout.height);
    for(let i=0;i<80;i++){
      if(cancelled){progressLabel.textContent="已取消生成。";return}
      clip.render(i/10);
      gif.add(ctx.getImageData(0,0,layout.width,layout.height).data);
      progressLabel.textContent="正在生成 GIF · "+Math.round((i+1)*100/80)+"%";
      await new Promise(resolve=>setTimeout(resolve,0));
    }
    const blob=gif.finish();
    save(blob,"雪夜小屋-"+layout.name+".gif");
    progressLabel.textContent="GIF 已生成 · "+layout.width+" × "+layout.height+" · "+(blob.size/1048576).toFixed(1)+" MB";

  }catch{
    progressLabel.textContent="动图生成失败，请换个浏览器重试。";
  }finally{
    $("cancel").hidden=true;
    $("cancel").textContent="取消录制";
    buttons.forEach(b=>b.disabled=false);
  }
};

if(mobileSave){
  $("phone").textContent="生成手机壁纸";
  $("tablet").childNodes[1].textContent="生成 4∶3 壁纸";
}

// Only preset indices travel in the URL fragment. Names stay in this tab.
const wardrobe={
  coat:Object.values(colors),hair:Object.values(hairstyles),skin:Object.values(skinTones),
  eyes:["311d2b","93522e","288c76","357ac4","9761bc"],
  shirt:[...Object.values(colors),"56859b","b55461","45778e"],outfit:Object.values(outfits),
  beard:["none","mustache","full"],scarf:[null,...Object.values(colors)],
  ...Object.fromEntries(["hat","glasses","bow","blush","freckles","crown","earrings","clip"].map(k=>[k,[false,true]]))
};
function costumeChoices(pet,type){
  return {type:Object.keys({...pet?petSpecies:species,...fantasy}),
    size:(Object.hasOwn(fantasy,type)?magicSizes:regularSizes).map(x=>x[1]),...wardrobe};
}
function browserVersion(){
  const codes=ready.map(role=>Object.entries(costumeChoices(role.pet,role.type))
    .map(([key,list])=>(list.indexOf(role[key])+1).toString(36)).join(""));
  const url=new URL(location.href);
  url.hash="look="+codes.join(".")+"-"+$("ratio").value;
  return url.href;
}
function offerBrowser(){
  if(!inWeChat || !ready)return;
  $("browserHelp").hidden=false;
  $("browserURL").value=browserVersion();
}
$("browserURL").onclick=event=>event.target.select();
$("copyLook").onclick=async()=>{
  const input=$("browserURL");
  input.focus();input.select();input.setSelectionRange(0,input.value.length);
  try{
    if(navigator.clipboard)await navigator.clipboard.writeText(input.value);
    else if(!document.execCommand("copy"))throw Error();
    $("copyLook").textContent="已复制";
  }catch{$("copyLook").textContent="长按链接复制"}
};
window.addEventListener("load",()=>{
  const match=location.hash.match(/^#look=([a-z0-9]{18}(?:\.[a-z0-9]{18}){1,4})-(phone|tablet)$/);
  if(!match)return;
  const codes=match[1].split(".");
  for(let i=2;i<codes.length;i++)$("add").click();
  cards().forEach((card,i)=>{
    const role=card.roleData,code=codes[i];
    const type=costumeChoices(role.pet).type[parseInt(code[0],36)-1];
    if(!type)return;
    Object.entries(costumeChoices(role.pet,type)).forEach(([key,list],j)=>{
      const value=list[parseInt(code[j],36)-1];
      if(value!==undefined)role[key]=value;
    });
    card.closePanel?.();
    card.refreshRole();
  });
  $("ratio").value=match[2];
  $("editor").requestSubmit();
});

// Share only preset indices. The image and QR are created entirely on this device.
function sharedLook(){
  return "https://rinnfox-b.github.io/snow-cabin/"+new URL(browserVersion()).hash;
}
$("editor").addEventListener("submit",()=>{
  $("shareHelp").hidden=$("poster").hidden=true;
  $("postcard").removeAttribute("src");
});
$("shareURL").onclick=event=>event.target.select();
$("shareCabin").onclick=async()=>{
  if(!ready)return;
  const url=sharedLook(),input=$("shareURL"),message=$("shareMessage");
  input.value=url;
  $("shareHelp").hidden=false;
  message.textContent="分享角色和宠物搭配，不含称呼。";
  let copied=false;
  try{
    if(navigator.clipboard){
      await navigator.clipboard.writeText(url);
      copied=true;
    }
  }catch{}
  if(!copied){
    input.focus();input.select();input.setSelectionRange(0,url.length);
    try{copied=document.execCommand("copy")}catch{}
  }
  message.textContent=copied?"链接已复制，粘贴到微信发给好友吧。":"长按下方链接复制，再粘贴到微信。";
};
$("makePoster").onclick=()=>{
  if(!ready)return;
  const panel=$("poster");
  if(!panel.hidden){panel.hidden=true;return}
  panel.hidden=false;
  const img=$("postcard");
  if(typeof qrcode!=="function"){
    $("posterTip").textContent="二维码加载失败，请先复制链接。";
    return;
  }
  const qr=qrcode(0,"M");
  qr.addData(sharedLook());qr.make();
  const shot=composition({...layouts.tablet,scale:2});
  shot.render(0);
  const card=surface(960,1040),ctx=card.getContext("2d");
  ctx.fillStyle="#121930";ctx.fillRect(0,0,960,1040);
  ctx.drawImage(shot.target,0,0);
  ctx.fillStyle="#ffda99";ctx.font="24px Georgia";ctx.fillText("✦    S N O W   C A B I N",54,793);
  ctx.fillStyle="#fff2da";ctx.font="bold 54px serif";ctx.fillText("雪夜小屋",50,868);
  ctx.font="30px serif";ctx.fillText("这个冬天，愿你有一个暖烘烘的家。",52,930);
  ctx.fillStyle="#b6bfd8";ctx.font="24px sans-serif";ctx.fillText("凛 · Rinn    /    长按识别二维码，来小屋做客",52,993);
  const n=qr.getModuleCount(),unit=Math.floor(280/(n+8)),side=unit*(n+8);
  const x=782-Math.floor(side/2),y=880-Math.floor(side/2);
  ctx.fillStyle="#fff";ctx.fillRect(x,y,side,side);
  ctx.fillStyle="#101528";
  for(let j=0;j<n;j++)for(let i=0;i<n;i++)
    if(qr.isDark(j,i))ctx.fillRect(x+(i+4)*unit,y+(j+4)*unit,unit,unit);
  img.src=card.toDataURL("image/png");
  $("posterDownload").href=img.src;
  $("posterDownload").hidden=inWeChat;
  panel.scrollIntoView({block:"nearest"});
};
