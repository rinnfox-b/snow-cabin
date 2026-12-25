const $ = (id) => document.getElementById(id);
const cards = () => [...document.querySelectorAll("article")];
const room=document.querySelector(".room");
const controlsStyle=document.createElement("style");
controlsStyle.textContent=weatherCSS;
document.head.append(controlsStyle);
room.insertAdjacentHTML("beforeend",weatherControls);
let scene,
  ready = null;
$("progress").textContent = "";
function preview() {
  ready = null;
  $("progress").textContent = "";
  $("exports").hidden = true;
  $("edit").hidden = true;
  $("feedback").textContent = "";
  const roster = cards().map((el) => el.roleData);
  const n = roster.slice(0, 2).filter(Boolean).length;
  $("status").textContent =
    n === 0 ? "炉火正暖，等两位主角入住。" : n + " / 2 位主角已就位";
  if(roster.length<2)return;
  const visitor=$("visitorName").value.trim();
  if(scene)scene.updateRoster(roster,visitor);
  else scene=fullScene(roster,visitor,null,{onHat:(i,on)=>cards()[i]?.showHat(on)});
}
$("visitorName").oninput=preview;
function renumber() {
  let pets = [...$("pets").children];
  $("visitorName").closest("label").style.display=pets.length?"none":"";
  pets.forEach(
    (el, i) => (el.querySelector("strong").textContent = i===0?"宠物 1 · 送帽子":"宠物 " + (i + 1)),
  );
  $("count").textContent = "宠物 · " + pets.length + " / 3";
  $("add").disabled = pets.length >= 3;
}
const colors = {
  奶油:"fff1d7", 杏橙:"f59445", 焦糖:"b97448", 栗棕:"774839", 墨黑:"4a4053",
  雾灰:"a5abba", 樱粉:"ff98ac", 莓红:"cc354d", 蜂蜜:"ffc555", 松绿:"62b398",
  湖蓝:"60addb", 藤紫:"ac91de"
};
const species = {
  fox:["狐狸","杏橙"], rabbit:["兔子","奶油"], cat:["小猫","雾灰"],
  dog:["小狗","蜂蜜"], bear:["小熊","焦糖"], bird:["小鸟","湖蓝"],
  deer:["小鹿","焦糖"], raccoon:["浣熊","雾灰"], panda:["熊猫","墨黑"], boy:["男孩","墨黑"], human:["女孩","栗棕"]
};
const petSpecies = {
  cat:["猫","杏橙"],dog:["狗","焦糖"],hamster:["仓鼠","蜂蜜"],chinchilla:["龙猫","雾灰"],
  rabbit:["兔子","奶油"],turtle:["乌龟","松绿"],chick:["小鸡","蜂蜜"],duck:["小鸭","奶油"],
  lizard:["蜥蜴","松绿"],gecko:["守宫","杏橙"],snake:["蛇","藤紫"],parrot:["鹦鹉","湖蓝"]
};
const fantasy = {
  dragon:["幼龙","松绿"], slime:["史莱姆","湖蓝"], unicorn:["独角兽","奶油"], kitsune:["九尾狐","杏橙"],
  angelcat:["羽翼猫","樱粉"], rootling:["曼德拉草","蜂蜜"], flame:["火焰精灵","杏橙"], frost:["雪精灵","奶油"],
  mushroom:["蘑菇精灵","莓红"], griffin:["狮鹫幼崽","焦糖"], moonbun:["月光兔","藤紫"], bat:["小蝙蝠","藤紫"]
};
const skinTones={瓷白:"ffe4cd",蜜桃:"ffc99e",暖杏:"e8ac79",小麦:"c4865a",琥珀:"965c43",深棕:"643b32"};
const hairstyles={碎短发:"crop",侧分:"part",短发:"short",卷发:"curl",长发:"long",波波头:"bob",双马尾:"twins",高马尾:"pony",双丸子:"buns",光头:"bald"};
const outfits={毛衣:"knit",连帽衫:"hood",背带裤:"overalls",衬衫:"shirt",针织开衫:"cardigan",圣诞毛衣:"winter"};
const regularSizes=[["迷你",.75],["小巧",.85],["标准",1],["大号",1.13],["特大",1.2]];
const magicSizes=[.75,.83,.91,1,1.1,1.2,1.3,1.4,1.5,1.6].map((scale,i)=>[String(i+1),scale]);
const sample = list => list[Math.floor(Math.random()*list.length)];
function createRole(label, pet = false) {
  const el = document.createElement("article");
  const everyday = pet ? petSpecies : species;
  const choices = {...everyday,...fantasy};
  const types = Object.keys(choices);
  const initial = pet ? ["cat","dog","hamster"][$("pets").childElementCount] :
    $("leads").childElementCount ? "rabbit" : "fox";
  const role = el.roleData = {pet,type:initial,coat:colors[choices[initial][1]],size:1,
    hair:initial==="boy"?"crop":initial==="human"?"long":"short",scarf:pet?null:initial==="fox"?colors.莓红:colors.松绿,
    hat:true,glasses:false,bow:false,nickname:""};
  const person=()=>role.type==="human"||role.type==="boy";
  const magical=()=>Object.hasOwn(fantasy,role.type);
  const sizes=()=>magical()?magicSizes:regularSizes;
  if(!pet)Object.assign(role,{skin:skinTones.蜜桃,eyes:"311d2b",blush:true,shirt:"56859b",outfit:"knit",beard:"none"});
  let tab="face";
  el.innerHTML = '<div class="row"><div class="thumb"></div><label><strong></strong><input maxlength="16" placeholder="称呼（选填）"></label><button type="button">随机</button></div>';
  if(pet) el.className="pet";
  const pick = s=>el.querySelector(s);
  pick("strong").textContent=label;
  pick("label").className="nickname";
  pick("input").oninput=e=>{role.nickname=e.target.value.trim();preview()};
  const controls=[];
  function group(text,key,options,style="",visible=()=>true){
    const box=document.createElement("div");
    box.className="options "+style;
    box.setAttribute("role","group");
    box.setAttribute("aria-label",text);
    if(style!=="types") {
      const title=document.createElement("span");
      title.textContent=text;
      box.append(title);
    }
    for(const [name,value] of options){
      const b=document.createElement("button");
      b.type="button";
      b.title=key==="size"?name+" · "+Math.round(value*100)+"%":name;
      b.setAttribute("aria-label",name);
      if(style==="types") b.append(portrait({pet,type:value,hair:value==="boy"?"crop":"long",coat:colors[choices[value][1]]}));
      if(style.startsWith("swatches")) b.style.setProperty("--tone","#"+value);
      else b.append(name);
      const field=key||value;
      b.onclick=()=>{
        if(key==="tab"){
          tab=value;
          controls.forEach(update=>update());
          return;
        }
        role[field]=key?value:!role[field];
        if(key==="type"){
          role.size=sizes().reduce((a,b)=>Math.abs(a[1]-role.size)<Math.abs(b[1]-role.size)?a:b)[1];
        }
        if(key==="type") role.coat=colors[choices[value][1]];
        if(key==="type" && value==="boy") role.hair="crop";
        if(key==="type" && value==="human") role.hair="long";
        if(field==="scarf" && role.scarf===true) role.scarf=colors.莓红;
        refresh();
      };
      box.append(b);
      controls.push(()=>b.setAttribute("aria-pressed",key==="tab"?tab===value:key?role[key]===value:!!role[field]));
    }
    el.append(box);
    controls.push(()=>box.hidden=!visible());
  }
  function gallery(title,collection){
    const heading=document.createElement("h3");
    heading.textContent=title;
    el.append(heading);
    group(title,"type",Object.entries(collection).map(([key,[name]])=>[name,key]),"types");
  }
  gallery(pet?"日常宠物":"日常形象",everyday);
  gallery("幻想伙伴",fantasy);
  group("体型","size",regularSizes,"sizes",()=>!magical());
  group("体型","size",magicSizes,"sizes magic",magical);
  group("颜色","coat",Object.entries(colors),"swatches",()=>!person());
  if(!pet){
    group("打扮","tab",[["脸蛋","face"],["头发","hair"],["衣服","clothes"],["配饰","extras"]],"tabs",person);
    const page=name=>()=>person() && tab===name;
    group("肤色","skin",Object.entries(skinTones),"swatches tones",page("face"));
    group("眼睛","eyes",Object.entries({深墨:"311d2b",栗色:"93522e",碧绿:"288c76",海蓝:"357ac4",紫罗兰:"9761bc"}),"swatches tones",page("face"));
    group("特征",null,[["雀斑","freckles"],["腮红","blush"]],"",page("face"));
    group("胡须","beard",[["无","none"],["小胡子","mustache"],["络腮胡","full"]],"",page("face"));
    group("发型","hair",Object.entries(hairstyles),"",page("hair"));
    group("发色","coat",Object.entries(colors),"swatches",page("hair"));
    group("款式","outfit",Object.entries(outfits),"",page("clothes"));
    group("衣色","shirt",Object.entries(colors),"swatches",page("clothes"));
    group("饰品",null,[["发夹","clip"],["耳环","earrings"],["花冠","crown"]],"",page("extras"));
  }
  const accessories=()=>!person()||tab==="extras";
  group("配饰",null,[["圣诞帽","hat"],["眼镜","glasses"],["围巾","scarf"],["蝴蝶结","bow"]],"",accessories);
  group("围巾","scarf",Object.entries(colors),"swatches",()=>accessories()&&!!role.scarf);
  let delivered=false;
  el.showHat=on=>{
    delivered=on;
    const thumb=portrait({...role,hat:on});
    if(!pet && on){
      const c=thumb.getContext("2d");
      c.fillStyle="#de3543";
      for(let i=0;i<7;i++) c.fillRect(12-i, i, 12+i,1);
      c.fillStyle="#fff4dc";c.fillRect(6,6,19,3);c.fillRect(23,1,4,4);
    }
    thumb.style.width=Math.round((magical()?45:60)*role.size)+"px";
    pick(".thumb").replaceChildren(thumb);
  };
  function refresh(){
    controls.forEach(update=>update());
    el.showHat(delivered && role.hat);
    preview();
  }
  pick("button").onclick=()=>{
    role.type=sample(types);
    role.coat=sample(Object.values(colors));
    role.hair=sample(Object.values(hairstyles));
    if(person()){
      role.skin=sample(Object.values(skinTones));
      role.outfit=sample(Object.values(outfits));
      role.shirt=sample(Object.values(colors));
    }
    role.size=sample(sizes())[1];
    role.scarf=sample([null,...Object.values(colors)]);
    for(const key of ["glasses","bow"]) role[key]=Math.random()<.4;
    refresh();
  };
  if(pet){
    const remove=document.createElement("button");
    remove.type="button";
    remove.textContent="移除";
    remove.onclick=()=>{el.remove();renumber();preview()};
    pick(".row").append(remove);
  }
  el.refreshRole=refresh;
  $(pet?"pets":"leads").append(el);
  renumber();
  refresh();
}
createRole("主角 1");
createRole("主角 2");
$("add").onclick=()=>{
  if($("pets").childElementCount<3) createRole("宠物 "+($("pets").childElementCount+1),true);
};
const tips=[
  "点月亮看流星，点壁炉烤棉花糖。",
  "点花环抖落星星，点圣诞树换彩灯。",
  "点茶杯碰杯，点床铺钻进被窝。",
  "点主角选动作，拥抱、送礼物或玩乐器。",
  "试试拆开三份礼物，再找找书架上的金色书脊。",
  "点「可点哪里？」就能看到闪光提示。"
];
let tipIndex=0;
$("moreTips").onclick=()=>{
  tipIndex=(tipIndex+1)%tips.length;
  $("tips").querySelector("span").textContent="✦ "+tips[tipIndex];
};
for(const [x,y] of [[87,54],[240,199],[161,207]]){
  const spark=document.createElement("span");
  spark.className="spark";
  spark.style.left=x/480*100+"%";
  spark.style.top=y/350*100+"%";
  room.append(spark);
}
$("editor").onsubmit = (ev) => {
  ev.preventDefault();
  ready = cards().map((el) => el.roleData);
  $("status").textContent =
    "小屋已生成 · 2 位主角，" + (ready.length - 2) + " 只宠物";
  $("exports").hidden = $("edit").hidden = false;
  $("editor").hidden=$("peek").hidden=true;
  $("tips").hidden=false;
  clearResult();
  for(const [id,canvas] of [["phone","lockPreview"],["tablet","tabletPreview"]]){
    const shot=composition({...layouts[id],scale:1});
    shot.render(0);
    $(canvas).getContext("2d").drawImage(shot.target,0,0);
  }
  scene.setPanorama(true);
  room.classList.add("wide");
  document.querySelector("aside").scrollIntoView({ block: "start" });
};
$("edit").onclick = () => {
  $("editor").hidden=$("peek").hidden=false;
  room.classList.remove("wide");
  $("tips").hidden=true;
  scene.setPanorama(false);
  preview();
  document.querySelector("aside").scrollIntoView({block:"start"});
};
$("peek").onclick=()=>$("editor").requestSubmit();
function save(blob, name) {
  if(!blob){$("progress").textContent="生成失败，请重试。";return}
  if(mobileSave && /^(image|video)\//.test(blob.type))return showMedia(blob,name);
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 20000);
}
function fullFile(roster = ready) {
  return new Blob([fullPage(roster, $("visitorName").value.trim())], { type:"text/html;charset=utf-8" });
}
$("full").onclick = () => {
  const url = URL.createObjectURL(fullFile(cards().map(el=>el.roleData)));
  window.open(url, "_blank", "noopener");
  setTimeout(() => URL.revokeObjectURL(url), 60000);
};
$("download").onclick = () => {
  if (ready) save(fullFile(), "雪夜小屋 · 月下初雪.html");
};
$("png").onclick = () => {
  const v = document.createElement("canvas");
  v.width = 1920;
  v.height = 1400;
  const c = v.getContext("2d");
  c.imageSmoothingEnabled = false;
  scene.capture(frame=>{
    c.drawImage(frame,0,0,v.width,v.height);
    v.toBlob((blob) => save(blob, "雪夜小屋.png"));
  });
};
