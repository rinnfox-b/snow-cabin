function keepsake(view) {
  const email = "rinnshome@gmail.com";
  const parent = view.parentElement;
  const style = document.createElement("style");
  style.textContent = `
    .cabinTools{position:absolute;left:6px;top:6px;display:flex;gap:4px}
    .cabinTools button,.cabinBook button{position:static;background:#261a2ae8;color:#ffe5b3;border:1px solid #996549;border-radius:7px;padding:5px 8px;font:13px/1.4 system-ui;cursor:pointer}
    .cabinTools button[aria-pressed=true]{color:#321e2a;background:#ffda94}
    .cabinTools button[hidden]{display:none}
    .cabinBook{box-sizing:border-box;width:min(530px,92vw);max-height:90dvh;color:#563025;padding:0;border:5px solid #853936;outline:2px solid #351823;border-radius:8px;background:#f7dfac;box-shadow:0 5px #55222b,0 10px 50px #150e2899;font:16px/1.6 Georgia,serif;text-align:center}
    .cabinBook::backdrop{background:#100d21a8}
    .cabinBook .leaves{display:grid;grid-template-columns:1fr 1fr;background:linear-gradient(90deg,#efcf96,#fff2ca 44%,#c99461 49.8%,#ffedbf 51%,#fff1cd 94%,#f1cd8a)}
    .cabinBook section{grid-template-columns:1fr;padding:28px 12px;min-width:0;display:grid;align-content:center;gap:14px}
    .cabinBook h2{font: bold 20px/1.4 Georgia,serif;margin:0;color:#833932}
    .cabinBook .signature{font:italic bold 24px Georgia,serif;color:#7f3332}
    .cabinBook a{color:#21584e;text-decoration:underline;text-underline-offset:3px;font:14px/1.5 system-ui;overflow-wrap:anywhere}
    .cabinBook a:focus{outline:none;text-decoration:underline double}
    .cabinBook .agentNote{font-size:13px;line-height:1.65;color:#754d39;margin-top:-9px}
    .cabinBook .projectName{border-top:1px dashed #bb905c;padding-top:12px;margin:3px 9px 0}
    .cabinBook small{color:#865339;letter-spacing:1px}
    .cabinBook button{justify-self:center}
    .cabinBook .closeBook{position:absolute;top:5px;right:5px;background:transparent;color:#80372b;border:0;font-size:20px;line-height:1}
    @media(max-width:500px){.cabinBook .leaves{grid-template-columns:1fr;background:linear-gradient(90deg,#e4b67b,#fff1c8 7%,#fff1c8 93%,#e4b67b)}.cabinBook section{padding:20px;gap:10px}.cabinBook section+section{border-top:1px dashed #af7246;margin:0 16px}}
  `;
  document.head.append(style);
  const book = document.createElement("dialog");
  book.className = "cabinBook";
  book.setAttribute("aria-label", "雪夜小屋 · 关于作者");
  book.innerHTML = `<div class="leaves"><section><h2>✦ 雪夜小屋 ✦</h2>
    <span>这个冬天，愿你有一个<br>暖烘烘的家。</span>
    <span class="signature">凛 · Rinn</span><small>Christmas 2026</small></section>
    <section><strong>如果你想说点什么</strong><a href="mailto:${email}">${email}</a>
    <span class="projectName">GitHub · snow-cabin</span>
    <span class="agentNote">欢迎使用自己的 Agent<br>定制专属小屋，仅限非商业用途。</span></section></div>
    <button type="button" autofocus class="closeBook" aria-label="合上书">×</button>`;
  document.body.append(book);
  const tools = document.createElement("div");
  tools.className = "cabinTools";
  tools.innerHTML = '<button type="button" aria-pressed="true">音效 · 开</button><button type="button" hidden>关于作者</button>';
  parent.append(tools);
  const [sound, about] = tools.children;
  const close = book.querySelector(".closeBook");
  // A fresh mix on each unmute keeps old trails from playing on return.
  function winterMix(ctx) {
    const bus = ctx.createGain(), now = () => ctx.currentTime;
    bus.gain.value = 0;
    bus.connect(ctx.destination);
    bus.gain.linearRampToValueAtTime(.82, now()+.13);
    const noise = ctx.createBuffer(1,ctx.sampleRate*3,ctx.sampleRate);
    const data = noise.getChannelData(0);
    for(let i=0;i<data.length;i++)data[i]=2*Math.random()-1;
    function route(node,pan){
      if (!ctx.createStereoPanner) return node.connect(bus);
      const balance=ctx.createStereoPanner();
      balance.pan.value=Math.max(-.8,Math.min(.8,pan));
      node.connect(balance).connect(bus);
    }
    function shape(node,t,peak,rise,life,pan){
      const out=ctx.createGain();
      out.gain.setValueAtTime(0,t);
      out.gain.linearRampToValueAtTime(peak,t+rise);
      out.gain.exponentialRampToValueAtTime(.00001,t+life);
      node.connect(out);route(out,pan);
    }
    function brush(t,hz,end,volume,rise,life,pan=0,q=.85){
      const src=ctx.createBufferSource(),filter=ctx.createBiquadFilter();
      src.buffer=noise;
      filter.type="bandpass";filter.Q.value=q;
      filter.frequency.setValueAtTime(hz,t);
      filter.frequency.exponentialRampToValueAtTime(end,t+life*.58);
      src.connect(filter);
      shape(filter,t,volume,rise,life,pan);
      src.start(t,Math.random()*(3-life),life);
    }
    function gleam(t,hz,volume,life,pan,attack=.019){
      for(const [ratio,power] of [[1,1],[2,.12],[3,.025]]){
        const ring=ctx.createOscillator();
        ring.frequency.value=hz*ratio;
        shape(ring,t,volume*power,attack,life,pan);
        ring.start(t);ring.stop(t+life);
      }
    }
    let lastWing=-1,lastStars=-1,lastTrail=-1;
    function stars(){
      const t=now();if(t-lastStars<.65)return;
      lastStars=t;
      brush(t,1650,2450,.016,.13,.9);
      const sparkle=[880,988,1109,1319,1480,1760,1976,2217];
      for(let i=0;i<8;i++){
        const pan=Math.sin(i*52)*.42;
        gleam(t+i*.1,sparkle[i],.012*(1-i*.08),.82+i*.065,pan);
      }
    }
    function trail(shots){
      const t=now();if(t-lastTrail<1.65)return;
      lastTrail=t;
      // A glass strike, then softer reflections spread along each trail.
      const colors=[1046.5,1318.5,1568,2093];
      shots.forEach(([,x,,distance,duration],i)=>{
        const start=t+i*.32,pan=(x-240)/300,end=(x-distance-240)/300;
        const hz=colors[i],level=[.018,.011,.009,.006][i];
        brush(start,2900,2900,.011,.012,.19,pan,1.2);
        gleam(start,hz,level,2.9+i*.16,pan,.006);
        gleam(start+.042,hz*2,level*.23,.75,pan,.013);
        gleam(start+.175,hz,level*.29,3.1,(pan+end)/2,.055);
        gleam(start+duration*.48,hz,level*.16,3.65,end,.14);
      });
    }
    function wing(key,x,near){
      if(key===lastWing||x < -12||x>492)return;
      lastWing=key;
      const t=now(),pan=(x-240)/320,force=.048+.055*near;
      brush(t,540,165,force,.062,.33,pan);
      brush(t+.045,1270,470,force*.26,.047,.24,pan);
    }
    function ember(t,amount){
      const pan=(Math.random()-.5)*.16;
      brush(t,850+Math.random()*950,370,.028*amount,.004,.093,pan,1.4);
      brush(t,380,150,.026*amount,.009,.19,pan);
    }
    function stoke(){
      const t=now();
      brush(t,185,490,.016,.14,.92);
      for(const delay of [.08,.21,.58,.91])ember(t+delay,.72);
    }
    // Overlapping low gusts keep the hearth irregular without a repeating loop.
    let timer, nextEmber=now();
    function fire(){
      const t=now();
      brush(t,160+Math.random()*90,320,.008+Math.random()*.003,.58,2.8,0,1.1);
      if(t>=nextEmber){
        nextEmber=t+1.1+Math.random()*1.25;
        const at=t+.1+Math.random()*.42;
        ember(at,.61+Math.random()*.22);
        if(Math.random()<.48)ember(at+.09+Math.random()*.14,.5);
      }
      timer=setTimeout(fire,560+Math.random()*340);
    }
    fire();
    return {bus,stars,trail,wing,stoke,chime(hz){gleam(now(),hz,.025,.48,0,.006)},stop(){
      clearTimeout(timer);
      const t=now();
      bus.gain.cancelScheduledValues(t);
      bus.gain.setTargetAtTime(0,t,.014);
      setTimeout(()=>bus.disconnect(),120);
    }};
  }
  let audio,mix, enabled = true, lastSound = -1;
  function play(paper = false) {
    if (!mix) return;
    const t = audio.currentTime;
    if (t - lastSound < .09) return;
    lastSound = t;
    // Soft, filtered noise with a short attack and a smooth tail.
    const duration = paper ? .43 : .095;
    const data = audio.createBuffer(1, Math.ceil(duration * audio.sampleRate), audio.sampleRate);
    const samples = data.getChannelData(0);
    for (let i=0;i<samples.length;i++) samples[i] = Math.random()*2-1;
    const source = audio.createBufferSource(), filter = audio.createBiquadFilter(), gain = audio.createGain();
    source.buffer = data;
    filter.type = "bandpass";
    filter.Q.value = paper ? .65 : 4;
    filter.frequency.setValueAtTime(paper ? 950 : 480, t);
    filter.frequency.exponentialRampToValueAtTime(paper ? 2050 : 230,t+duration*.55);
    gain.gain.setValueAtTime(0,t);
    gain.gain.linearRampToValueAtTime(paper ? .085 : .26,t+(paper ? .1 : .008));
    if (paper) {
      gain.gain.linearRampToValueAtTime(.015,t+.18);
      gain.gain.linearRampToValueAtTime(.06,t+.24);
    }
    gain.gain.exponentialRampToValueAtTime(.0001,t+duration);
    source.connect(filter).connect(gain).connect(mix.bus);
    source.start(t);
  }
  const gestureRequired=/MicroMessenger|iPhone|iPad|iPod/i.test(navigator.userAgent);
  let failed=false, confirmStart=false;
  function updateMix(){
    if(!enabled || document.hidden || audio?.state!=="running"){
      mix?.stop();
      mix=null;
    }else if(!mix){
      try{mix=winterMix(audio);failed=false}
      catch(e){console.error(e);failed=true}
    }
    if(mix && confirmStart){
      confirmStart=false;
      const current=mix;
      setTimeout(()=>{if(enabled && !document.hidden && mix===current)play()},145);
    }
    sound.textContent=!enabled?"音效 · 关":failed?"重试音效":mix?"音效 · 开":"轻触开启音效";
    sound.setAttribute("aria-pressed",String(enabled));
  }
  function activate(event,fromButton=false){
    if(!enabled || document.hidden || (!fromButton && event?.target===sound))return;
    if(audio?.state==="running" && mix)return;
    if(gestureRequired && !audio && !event)return;
    if(gestureRequired && !audio)confirmStart=true;
    try{
      if(event?.isTrusted || !event){
        try{if(navigator.audioSession)navigator.audioSession.type="playback"}catch{}
      }
      if(!audio || audio.state==="closed"){
        audio=new (window.AudioContext || window.webkitAudioContext)();
        audio.onstatechange=updateMix;
      }
      failed=false;
      if(audio.state!=="running"){
        const wait=audio.resume();
        if(wait)wait.then(updateMix,updateMix);
      }
      if(event && audio.state!=="running"){
        const pulse=audio.createBufferSource();
        pulse.buffer=audio.createBuffer(1,1,audio.sampleRate);
        pulse.connect(audio.destination);
        pulse.start();
      }
    }catch(e){console.error(e);failed=true}
    updateMix();
  }
  document.addEventListener("visibilitychange",()=>{
    updateMix();
    if(!document.hidden)activate();
  });
  for(const name of ["touchend","keydown","click"])
    document.addEventListener(name,activate,true);
  window.addEventListener("pageshow",event=>{if(event.persisted)activate()});
  if(gestureRequired){
    // Create the context inside a gesture on in-app browsers.
    updateMix();

  }else activate();
  sound.onclick=event=>{
    if(enabled && mix){
      enabled=false;
      updateMix();
      return;
    }
    enabled=true;
    confirmStart=true;
    activate(event,true);
  };
  close.onclick = () => book.close();
  book.onclick = ev => { if (ev.target === book) book.close(); };
  about.onclick = () => { play(true); book.showModal(); };
  return {
    play, show: about.onclick,
    get fx(){return mix},
    hint(on) { about.hidden = !on; },
    spine(b,glow,t) {
      b(51,76,4,10,"9a542d"); b(52,76,2,10,"f3ba53");
      for (const y of [77,83]) b(51,y,4,1,"ffed9a");
      const shine = Math.max(0, Math.sin(t*1.5))**12;
      if (shine) glow(53,80,7,"ffe183",shine*.85);
    },

  };
}
