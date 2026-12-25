const quickStyle=document.createElement("style");
quickStyle.textContent=`
  #peek {display:none}
  #editor {padding:18px;background:#14192bd9;border:1px solid #393f57;border-radius:18px}
  #editor>p.muted {margin:4px 0 14px}
  .quick-title {display:flex;align-items:center;justify-content:space-between}
  #match {font-size:14px;padding:6px 10px;border-color:#886144;background:#33262d}
  .quick-card .row {display:grid;grid-template-columns:72px minmax(0,1fr) auto;gap:12px}
  .quick-card .thumb {padding:0;border-color:#685041}
  .quick-card .thumb:hover,.quick-card .thumb[aria-expanded=true]{border-color:#ffd493}
  .quick-card .actions {display:grid;gap:4px}
  .quick-card .actions button {padding:5px 7px;color:#ffda99}
  .quick-card .actions .remove {font-size:12px;color:#b8bfd5;background:none;border:none}
  #editor .quick-card[data-panel=closed]>:not(.row),
  #editor .quick-card[data-panel=looks]>:not(.row,.types,h3),
  #editor .quick-card[data-panel=details]>.types,#editor .quick-card[data-panel=details]>h3 {display:none}
  .quick-card[data-panel=closed] .row{position:static}
  .quick-card .nickname input {padding:6px;font-size:16px}
  .quick-card strong {font-size:14px}
  .quick-card .random {display:block;margin:12px 0 0 auto}
  .quick-card .actions button[aria-expanded=true] {color:#241b27;background:#ffda99}
  #editor>.nickname {font-size:13px;color:#b4c0d2;margin:0}
  #visitorName {padding:6px 9px}
  #editor>.line {margin-top:10px;padding-top:12px;border-top:1px solid #333b51}
  #make {font-size:17px;letter-spacing:2px;box-shadow:inset 0 -3px #d2985e}
  #count {font-size:14px}
  @media(max-width:1060px) and (min-width:821px){main>section{grid-template-columns:1.35fr minmax(340px,1fr);gap:16px}}
  @media(max-width:480px){
    #editor {padding:12px}
    .quick-card {padding:8px}
    .quick-card .row {gap:6px}
    .quick-card .nickname {min-width:0}
    .quick-card .nickname input{font-size:14px}
    .quick-card strong {font-size:12px}
    .quick-card .actions button {padding:6px 4px}
    aside {margin-bottom:12px}
    aside>p.muted {display:none}
    #make {margin-top:10px}
  }
  @media(max-width:820px) and (orientation:portrait), (max-width:530px) {
    body:has(#editor:not([hidden])) {min-height:0}
    main:has(#editor:not([hidden])) {padding:6px 3% max(6px,env(safe-area-inset-bottom));height:100dvh;display:flex;flex-direction:column;gap:6px;max-width:580px}
    main:has(#editor:not([hidden])) header {margin:0}
    main:has(#editor:not([hidden])) h1 {font-size:19px}
    main:has(#editor:not([hidden])) header a {font-size:12px}
    main>section:has(#editor:not([hidden])) {display:flex;align-items:stretch;flex-direction:column;flex:1;gap:6px;min-height:0}
    aside:has(.room:not(.wide)) {margin:0;position:static}
    aside:has(.room:not(.wide)) :is(nav, p.muted) {display:none}
    #editor:not([hidden]) {display:flex;flex-direction:column;gap:5px;min-height:0;padding:8px;flex:1;border-radius:13px}
    #editor>p,.quick-card[data-panel=closed] .random {display:none}
    #editor .quick-title h2 {font-size:16px}
    #match,#add {font-size:13px;padding:5px 8px}
    #editor .line {margin:0;padding:0;border:0}
    #leads,#pets:not(:empty) {display:grid;gap:4px;margin:0}
    #editor .quick-card {padding:4px 6px;margin:0;border-radius:10px}
    #editor .quick-card .row {grid-template-columns:42px minmax(0,1fr) auto;gap:6px;padding:0}
    #editor .thumb {width:42px;height:42px;overflow:hidden}
    #editor .thumb canvas {max-width:40px}
    #editor .nickname {display:flex;align-items:center;gap:5px;min-width:0;margin:0}
    #editor .nickname strong {font-size:12px;white-space:nowrap}
    #editor .nickname input {padding:5px;margin:0;font-size:16px;height:36px;min-width:0}
    #editor .nickname input::placeholder {font-size:12px}
    #editor .actions {display:flex;gap:3px}
    #editor .actions button {font-size:12px;padding:4px;min-height:36px}
    #editor .actions .remove {width:28px;font-size:18px}
    #editor .actions .remove span {display:none}
    #editor .actions .remove:after {content:"×"}
    #editor:not(:has(.quick-card:not([data-panel=closed]))) {flex:0 0 auto}
    #editor #make {margin:3px 0 0;padding:8px;min-height:42px}
    #editor #pets:empty {display:none}
    #editor:has(#pets article:nth-child(2)) .quick-card.pet strong {font-size:11px}
    main:has(#editor:not([hidden])) .room {max-width:calc((100dvh - 310px) * 1.652);margin:auto}
    main:has(#pets article):has(#editor:not([hidden])) .room {max-width:max(250px,calc((100dvh - 420px) * 1.652))}
    #editor:has(.quick-card:not([data-panel=closed])) :is(.quick-title,.line,.quick-card[data-panel=closed],#make),
    #editor:has(.quick-card:not([data-panel=closed]))>.nickname,
    #editor:has(.quick-card:not([data-panel=closed])) #leads:not(:has([data-panel=looks],[data-panel=details])),
    #editor:has(.quick-card:not([data-panel=closed])) #pets:not(:has([data-panel=looks],[data-panel=details])) {display:none!important}
    #editor:has(.quick-card:not([data-panel=closed])) :is(#leads,#pets) {min-height:0;flex:1;grid-template-rows:minmax(0,1fr)}
    #editor .quick-card:not([data-panel=closed]) {overflow-y:auto;overscroll-behavior:contain;scroll-padding-top:54px}
    #editor .quick-card:not([data-panel=closed]) .row {top:-4px;padding:4px 0}
    #editor .quick-card .types canvas {width:34px}
    #editor .quick-card .types button {font-size:12px;padding:2px 0}
    #editor .quick-card[data-panel=looks] .types {grid-template-columns:repeat(6,minmax(0,1fr))}
    #editor .quick-card[data-panel=looks] .types button {font-size:11px}
    #editor .quick-card[data-panel=looks] .types button canvas {max-width:100%}
    #editor .quick-card[data-panel=looks] .random {display:none}
    #editor .quick-card h3 {margin-top:5px}
    #editor .quick-card .options {margin-top:6px}
    #editor .close-panel {min-height:38px;background:#ffda99;color:#281d28;font-weight:600}
    #editor:not(:has(.quick-card:not([data-panel=closed]))) .close-panel {display:none}
    @media(max-height:630px){
      #editor .thumb {height:34px;width:36px}
      #editor .thumb canvas {max-width:33px}
      #editor .quick-card .row {grid-template-columns:36px minmax(0,1fr) auto}
    }
    @media(max-height:730px){
      main:has(#editor:not([hidden])) header {display:none}
      #editor:not([hidden]) {gap:3px;padding:5px}
      #editor .quick-card {padding:2px 4px}
    }
    @media(max-width:370px){
      #editor .pet .nickname strong {display:none}
      #editor .quick-card[data-panel=looks] .types {grid-template-columns:repeat(4,minmax(0,1fr))}
    }
  }
  @media(min-width:821px),(min-width:531px) and (orientation:landscape){.close-panel{display:none}}
`;
document.head.append(quickStyle);
function quickButton(label,handler){
  const btn=document.createElement("button");
  btn.type="button";
  btn.textContent=label;
  btn.onclick=handler;
  return btn;
}
const title=$("editor").querySelector("h2");
const titleRow=document.createElement("div");
titleRow.className="quick-title";
title.before(titleRow);
titleRow.append(title);
title.textContent="谁来过圣诞？";
titleRow.nextElementSibling.textContent="点头像换形象，点屋里的主角选动作。";
function simplify(card){
  card.classList.add("quick-card");
  const row=card.querySelector(".row");
  const [random,remove]=row.querySelectorAll("button");
  const old=card.querySelector(".thumb");
  const avatar=quickButton("",()=>toggle("looks"));
  avatar.className="thumb";
  avatar.setAttribute("aria-label","更换形象");
  avatar.append(...old.childNodes);
  old.replaceWith(avatar);
  const actions=document.createElement("div");
  actions.className="actions";
  const details=quickButton("精细打扮",()=>toggle("details"));
  actions.append(details);
  if(remove){
    remove.className="remove";
    remove.setAttribute("aria-label","移除宠物");
    remove.innerHTML="<span>移除</span>";
    actions.append(remove);
  }
  row.append(actions);
  random.className="random";
  random.textContent="随机造型";
  card.append(random);
  function show(panel){
    card.dataset.panel=panel;
    card.scrollTop=0;
    avatar.setAttribute("aria-expanded",panel==="looks");
    details.setAttribute("aria-expanded",panel==="details");
    details.textContent=panel==="details"?"完成打扮":"精细打扮";
  }
  function toggle(panel){
    const next=card.dataset.panel===panel?"closed":panel;
    cards().forEach(other=>other.closePanel?.());
    show(next);
  }
  card.closePanel=()=>show("closed");
  card.addEventListener("click",event=>{
    if(event.target.closest(".types button")) show("closed");
  });
  show("closed");
}
const closePanel=quickButton("完成，返回搭配",()=>cards().forEach(card=>card.closePanel()));
closePanel.className="close-panel";
$("editor").append(closePanel);
cards().forEach(simplify);
$("add").addEventListener("click",()=>{
  const last=$("pets").lastElementChild;
  simplify(last);
  last.querySelector(".thumb").click();
  last.scrollIntoView({block:"nearest"});
});
const pairs=[
  [["fox","杏橙","莓红"],["rabbit","奶油","松绿"]],
  [["cat","墨黑","蜂蜜"],["cat","奶油","莓红"]],
  [["dragon","松绿","蜂蜜"],["human","栗棕","藤紫"]],
  [["boy","墨黑","湖蓝"],["human","焦糖","莓红"]],
  [["frost","奶油","湖蓝"],["flame","杏橙","蜂蜜"]],
  [["moonbun","藤紫","奶油"],["angelcat","樱粉","莓红"]]
];
let currentPair=0;
const match=quickButton("✦ 帮我搭配",()=>{
  currentPair=(currentPair+1+Math.floor(Math.random()*(pairs.length-1)))%pairs.length;
  pairs[currentPair].forEach(([type,coat,scarf],i)=>{
    const card=$("leads").children[i];
    Object.assign(card.roleData,{type,coat:colors[coat],scarf:colors[scarf],size:1,
      hair:type==="boy"?"crop":"long",shirt:i?"b55461":"45778e",outfit:i?"winter":"hood"});
    card.closePanel();
    card.refreshRole();
  });
});
match.id="match";
titleRow.append(match);
