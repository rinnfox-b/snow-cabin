// Self-contained so downloaded cabins can draw their own cast offline.
function portrait(role) {
  if(role.pet) return petPortrait(role);
  const v = document.createElement("canvas");
  v.width = v.height = 32;
  const ctx = v.getContext("2d");
  const {type:kind, coat, scarf, glasses, hair, bow} = role;
  const type=({kitsune:"fox",angelcat:"cat",moonbun:"rabbit",griffin:"bird"})[kind]||kind;
  const boy = type === "boy", person = boy || type === "human", panda = type === "panda", bird = type === "bird";
  const mix = (hex, target, weight) => hex.match(/../g).map((s,i) =>
    Math.round(parseInt(s,16)*(1-weight)+target[i]*weight).toString(16).padStart(2,"0")).join("");
  const shade = hex => mix(hex,[54,22,46],.42);
  const light = hex => mix(hex,[255,245,198],.42);
  const skin=role.skin||"ffc99e",shirt=role.shirt||"56859b";
  const fur = panda ? "fff2d9" : person && hair==="bald"?skin:coat;
  const palette = {
    v:"79bf68",x:"301d31", f:fur, h:light(fur), s:shade(fur), c:"fff2d9", p:"ff9d91",
    d:panda ? coat : shade(coat), k:skin, a:person?shirt:coat,
    i:role.eyes||"311d2b",m:shade(skin),u:coat,n:shade(coat),j:light(shirt),b:person?shade(shirt):shade(coat), r:scarf||"d83954", t:shade(scarf||"d83954"),
    l:light(scarf||"d83954"), g:"ffc452", w:"ffffff"
  };
  function stamp(x,y,rows,flip=false) {
    rows.split("/").forEach((row,j)=>[...row].forEach((ch,i)=>{
      if(ch===".") return;
      ctx.fillStyle="#"+palette[ch];
      ctx.fillRect(flip?31-x-i:x+i,y+j,1,1);
    }));
  }
  const both=(x,y,rows)=>{stamp(x,y,rows);stamp(x,y,rows,true)};
  // Wings and tails sit behind the seated leads.
  if(kind==="kitsune"){
    both(1,10,"xx/xccx/xcccx/xfccfx/xfffsx/.xfffsx/..xfffsx/...xffssx");
    both(0,17,"xxx/xcccx/xfccffx/.xfffffsx/..xssssssx");
    both(1,22,"xxxx/xccfffx/.xccffffx/..xssssssx");
    both(2,27,"...xxxxx/.xccffffx/xccfffssx/.xxxxxxx");
  }
  if(["angelcat","griffin"].includes(kind))
    both(0,14,"xx/xwx/xwwwxx/xcwwwwxx/xccwwwwwx/.xccccwwwx/xcwccccccx/.xxcccccxx/..xcccxx/...xxx");
  if(kind==="dragon"||kind==="bat")
    both(0,13,"...xxx/..xfffx/.xffssfx/xsfpppsfx/xspppppsfx/xpppspppsx/xppsxspxss/xpsx.xsx.x/xsx...x/xx");
  if(type==="fox" && kind!=="kitsune") stamp(0,19,"..xx/.xccx/xccchx/xcccffx/xchffffx/xfffffsx/.xfffssxx/.xfffssffx/..xssssffx/...xxxxxxx");
  if(type==="cat") stamp(0,20,".xxx/xhhfx/xffsx/.xssx/.xffx/.xffxxx/..xssffxx/...xxxxxx");
  if(person && hair==="twins") both(0,10,"..xxxxx/.xhhfffx/xhffffffx/xffssssxx/xffsx/xfffx/xfffsx/.xfffx/.xffsx/xsfsx/xssx/.xx");
  if(person && hair==="pony") stamp(16,1,"...xxxxxx/..xhhffffxx/.xhfffffffxx/xffsssssffffx/xssxx..xshfffx/.......xshfffx/........xsfffx/........xsfffx/.........xssfx/..........xxx");
  if(person && hair==="bob") both(4,12,".xxxxx/xfffsx/xfffsx/xfffsx/xfffsx/xfffsx/xfffsx/xfffsx/xssfsx/.xxxx");
  if(person && hair==="long") both(3,11,"..xxxxxx/.xfffffx/.xfffffx/.xfffffx/.xfffffx/.xfffffx/.xfffffx/.xfffffx/.xfffffx/.xfffffx/xffssffx/xsfssfxx/xssfsxx/.xxxx");
  if(person && hair==="buns") both(2,3,"..xxxx/.xhhffx/xhhffffx/xffffffx/xfffsssx/.xssssx/..xxxx");
  both(7,20,"..xxxxxxx/.xaaaaaaa/xaaaaaacc/xaaaaaccc/xaaabcccc/xaabbcccc/xbbabcccc/.xbaacccc/.xxbbbaaa/xcccxbbbb/xsssxbbxx/.xxx");
  const ear = {
    bat:[3,1,"xx/xfx/xfpx/xfppx/xfpppx/xspppfx/xspppffx/.xsffffx/.xssfffx"],
    dragon:[5,1,".xx/.xgx/.xggx/.xggx/..xggx/..xfffx/xxfffffx/xhhffffxx"],
    unicorn:[5,3,"xx/xhx/xfpx/xfppx/xffpfx/xsffffx"],
    frost:[3,2,"...x/..xwx/x.xwx/xwxcx/.xwwwxx/..xccwx/...xcwx"],
    fox:[4,1,".xx/.xhx/.xhfx/.xfffx/.xfppfx/xfpppffx/xspppfffx/xssfffffx"],
    cat:[5,3,"xx/xhx/xhfx/xfpfx/xfppfx/xsppffx/xsfffffx"],
    rabbit:[7,0,".xxx/xhhfx/xfppfx/xfppfx/xfppfx/xfppfx/xsppfx/xsppfx/.xfffx"],
    raccoon:[4,4,"..xxx/.xhhfx/xfdddfx/xfdddfx/xsssssx"],
    bear:[4,4,"..xxxx/.xhhffx/xffddffx/xfdddffx/xffddfsx/.xssfsx"],
    panda:[3,4,"..xxxx/.xddddx/xddddddx/xddddddx/xddddddx/.xddddx/..xxxx"],
    deer:[5,0,"..xx/..xgx/x.xgx/xgxgx/.xggx/..xgx/..xgx"],
    bird:[12,3,"..xx/..xfx/xxfhfx/xhfffx/.xfffx"]
  }[type];
  if(ear) both(...ear);
  both(5,6,".......xxxx/....xxxhhhh/...xhhfffff/..xhfffffff/.xhffffffff/xffffffffff/xffffffffff/xffffffffff/xffffffffff/xffffffffff/xffffffffff/xsfffffffff/xsfffffffff/.xsffffffff/..xssffffff/...xxssssss/.....xxxxxx");
  if(kind==="dragon"){
    both(2,10,"xxxx/xhhffx/.xfffsx/..xssx");
    stamp(13,8,"..gg/.gggg/..gg");
    stamp(11,17,".cccccccc/ccxcccxccc/.cccccccc");
  }
  if(kind==="unicorn"){
    stamp(9,5,"...pppppp/..pppwwpppp/.ppwwpppppp/pppppp....pp/pppp/p");
    stamp(13,0,"..xx/..xgx/.xwgx/.xggx/.xwgx/xggggx/xwgggx/.xxxx");
    both(2,12,"..xx/.xppx/xpwppx/xppppx/.xpppx/.xpppx/xpppx/xppx/.xx");
  }
  if(kind==="kitsune")stamp(13,9,"..g/..r/.rrr/..r");
  if(kind==="moonbun")stamp(13,8,".ggg/gg/gg/gg..g/.ggg");
  if(kind==="flame"){
    stamp(7,0,".........x/........xfx/.......xhfx/.x....xhffx/.xfxxhfffffx/..xfffhffffx.x/..xffhhfffffxfx/.xffhhfffffffffx/xhffhfffffffffffx");
    both(8,12,"...h/..hh/.hhh/hhhh/hhhhh/hhhhhhhh/hhhhhhhh");
  }
  if(kind==="slime"){
    stamp(12,2,"...xx/..xhfx/.xhhffx/xhhffffx/xffffffx");
    stamp(8,9,"..www/.ww/ww/w");
    both(4,18,"xff/xhff/xfffs/xsssss/.xxxxxx");
  }
  if(kind==="rootling"){
    stamp(6,0,"..xxxx......xxxx/.xvvvxxx..xxvvvx/xvvvvvxvxxvvvvvx/.xxvvvvxvvvvxxx/...xxxxvvxxx/.......vv/.......vv");
    both(6,22,".xhx/xhfx/xffx/xsx/.x");
  }
  if(kind==="mushroom"){
    both(3,4,"........xxxxx/.....xxxhhhhh/...xxfffffccc/..xfffccffccc/.xfffccccffcc/.xffffccfffff/xccffffffffff/xccffffffccff/xffffffffffff/.xxxxxxxxxxxx");
    both(7,13,".cccccccc/.cccccccc/.cccccccc/.cccccccc/.cccccccc/..ccccccc/...cccccc");
  }
  if(kind==="frost")both(5,10,"...w/..www/...w");
  if(kind==="bat")stamp(13,19,"w...w");
  if(type==="deer"){
    both(1,7,"xxxx/xhffxx/.xppffx/..xsffx/...xxx");
    both(10,10,"cc/...cc");
  }
  if(type==="raccoon"){
    both(6,12,".cccccc/..ddddd/..ddddd/..ddddd/...dddd");
    stamp(0,19,".xxx/xhffx/xdddx/xdddx/xhffx/xfffsxx/.xdddfxx/.xdddfssx/..xxxsssx/.....xxxx");
  }
  if(type==="dog") {
    both(2,8,"...xxxx/..xdddfx/.xdddddx/.xddddd/xdddddx/xdddddx/xdddddx/xdddddx/.xddddx/.xdddxx/..xxx");
    stamp(9,12,".dddd/ddddd/ddddd/ddddd/.dddd");
  }
  if(person){
    both(7,12,"...kkkkkk/..kkkkkkk/.kkkkkkkk/.kkkkkkkk/.kkkkkkkk/.kkkkkkkk/..kkkkkkk/...kkkkkk/.....kkkk");
    stamp(10,9,"hhh..hh/..h");
    if(hair==="crop" || hair==="part"){
      both(6,12,".kk/kkk/kk/kp/kk/.k");
      if(hair==="crop"){
        stamp(9,3,"...xx...xx/..xffx.xfx/xxfhffxffxx/.xfffhfffffx");
        stamp(8,10,"ffhhffffffffffff/fffkkffkkkffkkff/ffkkkkfkkkkkkkff/fkkkkkkkkkkkkkkf");
      }else{
        stamp(8,9,"fffffffhhsfffffh/ffffffhhskffffff/fffffhskkkkfffff/fffsskkkkkkkkfff/ffkkkkkkkkkkkkff");
      }
    } else stamp(10,11,hair==="short"?"fffffff/fff.ff/ff..f/f":"ffffffffffff/fff.ffff.fff/ff...ff...ff");
    if(hair==="bald"){
      both(6,10,"..kkkkkkkk/.kkkkkkkkk/kkkkkkkkkk/kkkkkkkkkk/kk/kk/kk/kk/.kk");
    }
    if(hair==="bob")stamp(8,11,"ffffffffffffffff/ffffffffffffffff/ssffssffssffssff");
    if(hair==="curl"){
      for(const [x,y] of [[4,9],[7,6],[11,5],[16,5],[20,7],[22,10],[8,9],[13,9],[18,9]])
        stamp(x,y,".xxx/xhhfx/xfffx/xfsfx/.xss");
    }
    if(boy){
      both(7,13,"ff/ff/ff/f/k/k/.k");
      both(9,13,".xxx");

    }
  } else {
    if(panda) both(8,12,"..ddd/.ddddd/dddddd/dddddd/ddddd/.ddd");
    if(bird) both(7,12,"..cccc/.cccccc/cccccccc/ccccccccc/ccccccccc/ccccccccc/.cccccccc/..ccccccc/...cccccc");
    if(type==="cat") both(6,12,"ddd/...../dd/...../dd");
    if(type==="fox") both(4,15,"xx/xcxx/.xccxx/..xcccccccc/....xccccccc");
    both(9,17,".....cc/...cccc/..ccccc/...cccc");
  }
  both(10,14,".xx/.xx/.xx");
  if(!person||role.blush!==false)both(8,17,"ppp");
  if(person){
    both(11,15,"ii/ii");
    if(role.freckles)both(9,17,"m.m/.m.m");
    if(role.beard==="full")both(8,17,"u/uu/nuuu/nuuuuu/.nuuuuuu/..nnnnnn");
    if(["mustache","full"].includes(role.beard))both(12,18,"..uu/.uuu/nn");
    if(role.earrings)both(6,18,"g/w/g");
    if(role.clip)stamp(20,10,"g..g/gggg/g..g");
    if(role.crown)for(let x=6;x<=24;x+=4)stamp(x,9,".p/pgp/.p");
    // Each pattern fills one half of the sweater, mirrored at the centre.
    const pattern={
      knit:"aabccc/aajaaa/aaajaa/abajaa/aaajaa/aaajaa/bbbbbb",
      hood:"bjjjcc/abjjjj/aabbbb/aaacaa/abacaa/aaabbb/abaaaa",
      overalls:"ccbaac/ccbaac/ccbgac/ccbaaa/cbaaaa/cbaabb/ccbaaa",
      shirt:"aaccbb/aaaccc/aaaaca/aaaaag/aaaaab/aaaaag/bbbbbb",
      cardigan:"aajjcc/aaajcc/abajcc/abajgc/abajcc/aaajgc/bbbjcc",
      winter:"aabccc/aaaaaa/cccccc/aaacaa/aaccca/aaacaa/cccccc"
    };
    both(10,22,pattern[role.outfit]||pattern.knit);
    both(8,28,"kkk/kkk");
  }
  if(glasses) both(8,13,".xxxxx/x.....x/x.....xx/x.....x/x.....x/.xxxxx");
  stamp(14,18,bird?"gggg/.gg":person?".xx":".xx.");
  if(!person&&!bird) stamp(14,19,".xx./x..x");
  if(scarf){
    stamp(7,21,"xllllrrrrrrrrrrrrx/xrrrrrrrrrrrrrrrrx/.xttttttttttttttx");
    stamp(19,23,"xrlrx/xrlrx/xrrrx/xgggx/xtttx/.x.x");
  }
  if(bow) stamp(9,22,"xx...xx/xrx.xrx/xrrgrrx/xrx.xrx/xx...xx");
  if(bird) both(8,29,"..ggg/.gggg");
  return v;
}

// Indoor companions face left. The room mirrors them on the return trip.
function petPortrait(role, step=false) {
  const v=document.createElement("canvas");
  v.width=v.height=24;
  const ctx=v.getContext("2d");
  const {type,coat,scarf}=role;
  const tint=(color,target)=>color.match(/../g).map((n,i)=>
    Math.round(parseInt(n,16)*.6+target[i]*.4).toString(16).padStart(2,"0")).join("");
  const colors={f:coat,h:tint(coat,[255,245,202]),s:tint(coat,[55,21,42]),
    x:"321e32",c:"fff2d9",p:"fc9990",g:"ffad40",r:scarf||"d63347",a:"dc3144",w:"ffffff",b:"507461"};
  const grid=Array.from({length:24},()=>Array(24).fill(""));
  function put(x,y,k){if(grid[y]&&x>=0&&x<24)grid[y][x]=k}
  function draw(x,y,rows){
    rows.split("/").forEach((line,j)=>[...line].forEach((k,i)=>{
      if(k!==".")put(x+i,y+j,k);
    }));
  }
  function shape(x,y,rows){
    rows.forEach(([start,end,k],j)=>{
      for(let i=start;i<=end;i++)put(x+i,y+j,k);
    });
  }
  function eye(x,y){
    draw(x,y,"wx/xx/xx");
    draw(x+1,y+3,"pp");
  }
  let crown,collar,glasses;
  const paw=step?1:0;
  if(["dragon","griffin","angelcat","kitsune","unicorn","moonbun"].includes(type)){
    const dragon=type==="dragon",fox=type==="kitsune",pony=type==="unicorn";
    const bunny=type==="moonbun",eagle=type==="griffin";
    if(fox){
      for(const [x,y] of [[10,4],[14,4],[18,5],[19,9],[19,13],[17,16],[13,8],[15,11],[16,14]])
        draw(x,y,"..c/.cc/.ff/ffs/fs");
    }else if(pony)draw(16,11,".pppp/ppwwpp/..pppp/..ppwp/...ppp/...ppp/....pp");
    else if(bunny)draw(17,13,"..g/.ggg/ggwgg/.ggg/..g");
    else draw(15,10,dragon?".....g/....gg/....ff/...hff/..hffs/.fffss/ffsss":".....cc/....cc/....ff/...fff/..hffs/.fffs/ffss");
    draw(6,13,"..hhhhhhhh/.hfffffffff/hffffffffffs/fffffffffffs/fffffffffffs/ccfffffffsss/ccccccsssss");
    for(const x of [6+paw,14-paw])draw(x,19,pony?"ff/ff/ss":"fff/fff/ccc");
    if(pony){
      draw(8,7,"pppp/ppwwp/pppppp/..ppwp/..pppp/..ppp/..ppwp/..ppp");
      draw(3,2,"g/gg/.wg/.ggg/..wgg/..ggg");
    }
    if(bunny)draw(4,2,"hh.....hh/hpf...hpf/hpf..hpf/hpf.hpf/hpf.hpf/hpfhpf/hffhf/ffff");
    if(fox||type==="angelcat"||pony)draw(3,6,"f.......f/hf.....hf/hpf...hpf/hpffffppf");
    if(dragon){
      draw(4,5,"g......g/gg....gg/gg....gg/.gg..gg/.ffffff");
      draw(9,8,"...g/..ggg/.fffg");
    }
    draw(2,9,"..hhhhhh/.hfffffff/hfffffffff/ffffffffff/ffffffffff/ffffffffff/ccfffffffs/.ccccccss");
    if(eagle)draw(2,8,"...cc.ccc/..cccccc/.cccccccc/cccccccccc/cccccccccc/cccccccccc/cccccccccc/gcccccccc/ggcccccc/g");
    if(pony)draw(5,9,"ppwwpp/ppppp/pp");
    if(fox)draw(4,10,".a/aaa/.a");
    if(bunny)draw(5,9,"gg/g/ggg");
    if(dragon||pony)draw(1,14,"fffff/cxccc/cccc");
    else if(!eagle)draw(2,14,"xccc/cccc");
    eye(6,12);
    if(dragon)draw(11,step?7:10,step?"......ff/....hff/...hfsf/..hfssf/.hfsssf/hfssfss/hffsf.f/ff.f":".....fff/...ffss/.ffssssf/ffssfsff/fff.f.f");
    if(eagle||type==="angelcat")draw(11,step?8:12,step?"......w/....www/..wwwwc/.wwwccc/wwwwwc/wwcccc/ccc":".....www/..wwwww/.wwwwcc/wwwwwc/ccccc");
    crown=[7,9];collar=[10,16];glasses=[5,11];
  }else if(["slime","flame","frost","rootling","mushroom","bat"].includes(type)){
    const slime=type==="slime",bat=type==="bat",root=type==="rootling",cap=type==="mushroom";
    const y=slime&&!step?12:8;
    if(bat){
      for(let i=0;i<6;i++){
        const j=step?i:5-i;
        draw(i,9+j,"f/s/p/p/s");
        draw(23-i,9+j,"f/s/p/p/s");
      }
      draw(5,4,"f............f/ff..........ff/fpf........fpf/fppf......fppf/fppff....ffppf/ffffffffff");
    }
    if(type==="flame")draw(5,2,".......f/......ff/..f..fhff/..ffhhfff.f/.ffhhffffff/.ffhffffffff/ffhffffffffff");
    if(type==="frost")draw(3,5,"..w............w/w.w.w........w.w.w/.www..........www/..ww..........ww/...ww........ww");
    if(root)draw(4,3,"bbb.........bbb/bbbbbb...bbbbbb/.bbbbbb.bbbbbb/...bbbbbbbb/......bbb/.......b");
    if(slime)draw(9,y-3,"..h/.hhf/hhfff");
    const face=cap?"c":"f";
    for(let j=y;j<=20;j++){
      const inset=j===y?4:j===y+1?2:j===y+2?1:slime?0:j===20?4:j===19?2:j===18?1:0;
      const width=slime?9:root||cap?6:7;
      for(let i=12-width+inset;i<12+width-inset;i++)put(i,j,j===20?"s":j===y?"h":face);
    }
    if(root||cap){draw(7+paw,20,"fff/ffs");draw(14-paw,20,"fff/ffs")}
    if(cap)draw(3,5,"......hhhhhh/....hhfffffff/..hffccffffccff/.hffccccfffccfff/hffffccffffffffff/ccfffffffccffffff/ccffffffccccfffcc/sssssssssssssssss");
    if(type==="flame")draw(6,12,"..h....h/.hhh..hhh/.hhhhhhhhhh/hhhhhhhhhhh/hhhhhhhhhhh/.ggggggggg/..ggggggg");
    if(slime)draw(6,y+1,"..ww/ww/w");
    if(type==="frost")draw(9,8,"..g/.gwg/..g");
    const ey=slime?y+3:14;
    draw(8,ey,"xx....xx/xx....xx");
    draw(7,ey+2,"pp..xx..pp");
    if(bat)draw(10,ey+3,"w..w");
    crown=[12,cap?6:y];collar=[11,18];glasses=[7,ey-1];
  }
 else if(["cat","dog","rabbit","chinchilla","hamster"].includes(type)){
    const tiny=type==="hamster", bunny=type==="rabbit", chin=type==="chinchilla";
    const dog=type==="dog", cat=type==="cat";
    if(cat)draw(16,9,"....cc/...scc/...ff/....ff/....ff/....ss/....ff/...ffs/..ffs/fffs");
    if(dog)draw(16,10,"...cc/...ccf/....ff/...hff/..hffs/ffffs/ffss");
    if(chin)draw(15,8,"...hhh/..hfffs/..hfffs/...fffs/...fffs/..hfffs/..fffs/.ffffs/ffffs/sssss");
    if(bunny)draw(18,14,".cc/cccc/cccc/.cc");
    if(!tiny){
      shape(7,11,[[5,9,"h"],[3,11,"f"],[1,12,"f"],[0,12,"f"],[0,12,"f"],[0,12,"f"],[0,12,"f"],[0,12,"s"],[1,11,"s"],[2,10,"s"]]);
      draw(14,16,".sss/sfff/sfff/sfffs");
      draw(14-paw,20,"cccc/cccs");
    } else {
      draw(9,14,"..hhhh/.hfffff/hfffffff/ffffffff/fffffffs/fffffffs/ffffffss/cccccss");
      draw(13-paw,21,"ppp");
    }
    const x=tiny?5:2,y=tiny?12:9;
    if(cat)draw(x,6,"f.........f/hf.......hf/hpf.....hpf/hppfffffppf");
    if(bunny){
      draw(4,2,"hh.....hh/hpf...hpf/hpf..hpf/hpf..hpf/hpf.hpf/hpf.hpf/ff..ff/ff.ff");
    }
    if(chin||tiny){
      const ear=chin?".hhh./hpppf/hpppf/fpppf/.fff":".hh/hppf/fppf/.ff";
      draw(x,y-(chin?4:2),ear);draw(x+8,y-(chin?4:2),ear);
    }
    if(dog)draw(2,10,"sss/sss/sss/sss/ss");
    shape(x,y,[[3,7,"h"],[1,9,"f"],[0,10,"f"],[0,10,"f"],[0,10,"f"],[0,10,"f"],[0,10,"f"],[1,9,"c"],[2,8,"c"],[4,7,"c"]]);
    if(dog)draw(11,10,".ss/ssss/ssss/ssss/ssss/sssf/.ss");
    if(cat)draw(5,10,"s.s.s/s.s.s/..s");
    if(chin||tiny||bunny)draw(x+4,y+1,".c/.c/ccc/ccc/ccc");
    draw(x+1,y+5,"..ccc/.ccccc/ccccccc");
    draw(x+1,y+3,"x....xx/x....xx/.....xx");
    draw(x+3,y+5,dog?"xx/.x":"pp/.x");
    draw(x+8,y+6,"pp");
    if(!tiny)draw(6,18,"cccc/cccc/cccs");
    draw(x+2+paw,20,tiny?"ccc/ppp":"cccc/cccs");
    crown=[x+5,y]; collar=[x+7,y+7]; glasses=[x,y+2];
  } else if(["chick","duck","parrot"].includes(type)){
    const duck=type==="duck", parrot=type==="parrot";
    if(parrot)draw(13,15,"ff/ffs/.ffs/..ffs/...ffs/....ss");
    draw(7+paw,19,".g....g/.g....g/ggg..ggg");
    shape(5,duck?13:11,[[2,9,"h"],[1,12,"f"],[0,14,"f"],[0,13,"f"],[0,12,"f"],[1,11,"s"],[2,10,"c"]]);
    if(!duck)draw(6,17,"cccccccfff/.cccccccs/..cccccc");
    draw(duck?4:5,duck?7:5,"...hhhh/.hhfffff/hffffffff/hffffffff/fffffffff/fffffffff/fffffffff/.cccccfff/..ccccfff");
    if(!duck)draw(8,4,"h.h/hhh");
    eye(duck?6:7,duck?10:8);
    draw(duck?1:3,duck?13:11,duck?"ggggg/ggggg":parrot?"ggg/gg/g":"ggg/.gg");
    draw(11,duck?14:12,parrot?".hhhh/hbbbbf/bbbbb/bbbs/sss":".hhhh/hfffff/ffffs/ssss");
    crown=duck?[9,7]:[9,5];collar=duck?[9,15]:[10,13];glasses=duck?[5,9]:[6,7];
  } else if(type==="snake"){
    draw(5,13,"......hhhh/...hhffffff/..fffs..ffff/..ss.....sff/..fffffffffs...f/.hhhhhssssss..ff/hffffffhhhhffffs/ffffssssffffffs/.ssssssssssss");
    draw(5,12,"cccf/cccf/cccs/cccf/cccf/cccs/cccf");
    draw(2,7,"..hhhhh/.hffffff/fffffffff/fffffffff/fffffffff/cccccccc/.cccccc");
    eye(6,8); draw(0,12,step?"pp/p":"pp");
    crown=[6,7];collar=[7,14];glasses=[5,7];
  } else {
    const turtle=type==="turtle", gecko=type==="gecko";
    if(turtle){
      draw(7,10,"....hhhhhh/..hhbbhbbhh/.hbbbbhbbbbh/hhbbbhhhbbbhh/hhhhhbbbhhhhh/hbbbhbbbhbbbh/hbbbhbbbhbbbh/ccccccccccccc/.sssssssssss");
      draw(19,17,"fff/ff");
    }else{
      draw(6,15,".hhhhhhhhh/fffffffffff/fffffffffffs/ccfffffffss/.ssssssss");
      draw(15,gecko?13:11,gecko?"....hh/...hffs/..hfffs/.hssffs/ffsssfs/fffffs/sssss":".....ff/......f/......f/.....ff/....ff/...ff/.fffs/ffss");
      draw(10,16,gecko?"s.s.s/.s.s":"hhhhhh");
      draw(10,13,"..ff.f/.fff/fff");
    }
    draw(6+paw,19,"ff/ff/fff");
    draw(14-paw,19,"ff/ff/fff");
    draw(1,13,"...hhh/.hhffff/hfffffff/ffffffff/ffffffff/ccccccc/.ccccc");
    eye(4,14);draw(2,17,"x");
    if(gecko)draw(6,13,"s.s/.s");
    crown=[5,13];collar=[9,17];glasses=[3,13];
  }
  const [cx,cy]=collar;
  if(scarf)draw(cx-2,Math.min(19,cy),"rrrrr/rrrrr/...rr");
  if(role.bow)draw(cx-2,Math.min(19,cy-1),"rr.rr/rrgrr/rr.rr");
  if(role.glasses){
    const [gx,gy]=glasses;
    draw(gx,gy,"xxxx/x..x/x..x/x..x/xxxx");
    if(gx===2||type==="hamster"||gx===7)draw(gx+(gx===7?5:4),gy,".xxxx/.x..x/xx..x/.x..x/.xxxx");
  }
  v.crown=crown;
  if(role.hat){
    const [x,y]=crown;
    draw(x-3,Math.max(0,y-5),"...aaaa/..aaaaac/.aaaaaac/.aaaaaa/aaaaaaa/ccccccc");
  }
  grid.forEach((row,y)=>row.forEach((k,x)=>{
    if(!k && [row[x-1],row[x+1],grid[y-1]?.[x],grid[y+1]?.[x]].some(Boolean))k="x";
    if(k){ctx.fillStyle="#"+colors[k];ctx.fillRect(x,y,1,1)}
  }));
  return v;
}

function drawPet(ctx,frames,role,x,y,phase,right) {
  const moving=phase<6||phase>12;
  const flying=["bat","angelcat","flame","frost"].includes(role.type);
  const flap=role.type==="dragon" && phase%3<.65;
  const step=moving||flying||flap ? Math.floor(phase*6)%2 : 0;
  const size=Math.round(20*role.size);
  const hop=flying?1:["moonbun","rabbit","slime","mushroom","rootling","griffin"].includes(role.type)?2:["chick","duck","parrot","hamster"].includes(role.type)?1:0;
  ctx.save();
  ctx.imageSmoothingEnabled=false;
  ctx.translate(Math.round(x),Math.round(y)-step*hop-(flying?2:0));
  if(right)ctx.scale(-1,1);
  ctx.drawImage(frames[step],-Math.round(size/2),-size,size,size);
  ctx.restore();
}
