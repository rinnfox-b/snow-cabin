function fullScene(cast,visitorName,studio=null,editor=false){
const document=studio?.doc || globalThis.document

const v=document.querySelector('canvas'),C=v.getContext('2d'),{sin,cos,floor:F,round:R,abs}=Math
let c=C,s=19,r=()=> (s=s*16807%2147483647)/2147483647,ri=n=>F(n*r()),co=k=>typeof k=='string'?'#'+k:k
function b(x,y,w,h,k){c.fillStyle=co(k);c.fillRect(R(x),R(y),R(w),R(h))}
function e(x,y,w,h,k){for(let i=-h;i<=h;i++){let a=R(w*Math.sqrt(1-i*i/h/h));b(x-a,y+i,a*2+1,1,k)}}
function l(x,y,X,Y,k,d=1){let n=Math.max(abs(X-x),abs(Y-y),1);for(let i=0;i<=n;i++)b(x+(X-x)*i/n,y+(Y-y)*i/n,d,d,k)}
function p(k,...a){let ys=a.filter((_,i)=>i%2);for(let y=Math.min(...ys);y<Math.max(...ys);y++){let m=[];for(let i=0,j=a.length-2;i<a.length;j=i,i+=2){let u=a[i+1],v=a[j+1];if((u>y)!=(v>y))m.push(R(a[i]+(y-u)*(a[j]-a[i])/(v-u)))}m.sort((a,b)=>a-b);for(let j=0;j<m.length;j+=2)b(m[j],y,m[j+1]-m[j],1,k)}}
function g(y,Y,...ks){let a=c.createLinearGradient(0,y,0,Y);ks.forEach((k,i)=>a.addColorStop(i/(ks.length-1),co(k)));return a}
function glow(x,y,w,k,a){let h=c.createRadialGradient(x,y,0,x,y,w);h.addColorStop(0,'#'+k);h.addColorStop(1,'#'+k+'00');c.save();c.globalCompositeOperation='lighter';c.globalAlpha=a;b(x-w,y-w,2*w,2*w,h);c.restore()}
function layer(fn){let a=document.createElement('canvas');a.width=320;a.height=200;c=a.getContext('2d');fn();c=C;return a}
function pine(x,y,h,k,snow){b(x,y-h,2,h,k);for(let i=3;i<h;i+=3){let w=R(i*.34),Y=y-h+i;p(k,x,Y-9,x-w,Y+2,x,Y,x+w,Y+2);if(snow)p(snow,x,Y-9,x-w,Y+1,x-1,Y-3,x+w,Y+1)}}
const D='241626',H='ffcd78',W='fff1cd',A='743735',B='bd6437',M='483047',G='296054',lights=[]
function box(x,y,w,h,k,hue=B){b(x,y,w,h,D);b(x+1,y+1,w-2,h-2,k);b(x+1,y+1,w-2,1,hue)}
function lamp(x,y){lights.push([x,y]);b(x-1,y,3,2,'ffaf39');b(x,y,1,1,W)}
function rope(x,y,w,h){for(let i=0;i<w;i++){let Y=y+R(h*sin(i*Math.PI/w));b(x+i,Y,1,3+ri(2),['173637','245144','41714a'][ri(3)]);if(i%8==4)lamp(x+i,Y+3)}}
function cross(x,y,k){b(x-2,y,5,1,k);b(x,y-2,1,5,k)}
let outside=layer(()=>{
b(0,0,320,200,g(0,144,'0d153a','334b86','878fd1'))
for(let i=0;i<180;i++)b(ri(320),ri(99),1,1,'abc6fc')
for(let j=0;j<3;j++)for(let i=0;i<22;i++)pine(ri(320),90+j*20,30+ri(52),'1c2d58','51669a')
b(0,124,320,76,'6377ae')
for(let i=0;i<44;i++)e(ri(320),128+ri(72),17,3,'8296c5')
for(let x of [6,315,26,292]){
let y=146+ri(40),h=77+ri(36);b(x-2,y-31,5,30,'17264d')
for(let j=0;j<7;j++){let w=j*4+5,Y=y-h+j*12;p('132850',x,Y,x-w,Y+23,x+w,Y+23);p('8099ce',x,Y,x-w,Y+18,x-3,Y+15,x,Y+17,x+w,Y+18);p('c4dfff',x,Y,x-w+4,Y+13,x,Y+10,x+w-4,Y+13)}
}
for(let x of [75,215]){b(x,45,40,47,g(45,90,'1b2c69','658fc5'));for(let i=0;i<6;i++)pine(x+ri(38),92,13+ri(21),'162952','6088aa');b(x,87,40,4,'b9d9ee')}
})
function present(x,y,k,w=12){box(x,y,w,11,k,H);b(x+1,y+3,w-2,1,D);b(x+F(w/2)-1,y,2,10,H);b(x+3,y-2,3,2,H);b(x+7,y-2,3,2,H)}
function pot(x,y){box(x-5,y,11,8,A,'e68c43');for(let i=0;i<12;i++){let X=x+ri(16)-8,Y=y-ri(10)-2;l(x,y,X,Y,'295342',2);b(X,Y,3,2,'7a9850')}}
let room=layer(()=>{
box(27,22,266,165,A)
for(let y=27;y<109;y+=8){box(32,y,256,9,'8c4533','b45e36');for(let i=0;i<70;i++)b(34+ri(246),y+2+ri(5),ri(7),1,'5e2b2e70')}
for(let y=108;y<180;y+=8){b(33,y,254,7,'ad5937');b(33,y,254,1,'cd7950');for(let x=35+ri(40);x<284;x+=42){b(x,y,1,7,'622d2c');b(x-2,y+2,1,1,A)}for(let i=0;i<58;i++)b(35+ri(244),y+2+ri(5),ri(6),1,'893c3188')}
for(let x of [29,285])box(x,23,7,161,'512535','9c4938')
box(28,178,264,8,'522535','a7553b')
for(let x of [73,213]){
box(x,45,40,50,A,H);c.clearRect(x+3,48,34,43)
b(x+18,47,3,45,D);b(x+3,68,34,3,D);b(x+3,68,34,1,B)
box(x-3,92,46,5,B,H)
for(let j of [0,1]){let X=x+j*39,S=j?-1:1;p('711d34',X,46,X+12*S,46,X+5*S,74,X+8*S,92,X,92);l(X+8*S,47,X+3*S,71,'cc3e38',2);b(X-j*4,72,6,2,H)}
rope(x-2,42,45,4)}
for(let x of [40,118,199,273]){b(x,34,2,23,D);box(x-4,54,10,14,A);b(x-2,56,6,9,'ffa230');b(x,57,2,7,W);lamp(x+1,62)}
box(132,23,56,89,A)
for(let y=25;y<110;y+=6)for(let x=133;x<187;x++){b(x,y,1,5,((x+F(y/6)*6)%12)?'aa5542':'592d33');if(x%12==4)b(x,y,4,1,'de8854')}
box(139,74,42,37,'2c1421','d87b4c');b(143,78,34,32,'231122')
box(126,66,68,7,A,'ffbf6c');box(128,108,64,6,'773b34','dd8852')
for(let x of [134,181]){box(x,73,6,13,'ac2337');b(x-3,82,7,4,'d73c38');b(x-1,73,8,3,W)}
e(160,50,12,12,'18372d');e(160,50,6,6,A)
for(let i=0;i<55;i++){let a=i*.58;e(160+9*cos(a),50+9*sin(a),2,2,['387249','246049','487943'][ri(3)]);if(i%9==0)lamp(R(160+10*cos(a)),R(50+10*sin(a)))}
b(154,58,13,4,'db3632');b(158,57,4,6,H)
for(let x of [131,136,183,188]){b(x,59,3,7,'f9bf75');lamp(x+1,57)}
for(let x of [34,97,160,223])rope(x,29,63,7)
box(23,17,274,13,'512634','b76746');b(22,16,276,6,'a0b8dc');b(22,15,276,4,'d8e6f2')
for(let x=23;x<298;x+=3)b(x,20,2,ri(6),'a0b8dc')
box(44,73,27,44,'4c2330','ef9952')
for(let y of [86,99,112]){for(let x=47;x<66;x+=4){let h=6+ri(5);b(x,y-h,3,h,['924334','37706a','b78a46','b43b32'][ri(4)]);b(x,y-3,3,1,H)}b(45,y,25,2,B)}
pot(55,65)
box(253,78,25,37,'763732','cf8049')
for(let y of [82,93,104]){box(255,y,21,10,'ac5533');b(264,y+4,3,2,H)}
pot(266,70)
box(215,117,59,47,'562936');box(216,110,57,39,'8d4133',H)
for(let x of [220,245])box(x,114,24,14,'f8cfa0',W)
box(216,126,57,32,'912037','fbaa5a')
for(let x=219;x<272;x+=6)b(x,128,2,28,'bc3840')
for(let y=130;y<157;y+=6)b(218,y,53,2,'ffad583f')
for(let x of [225,244,263])cross(x,141,W)
box(213,153,63,9,'703130','dc8a46')
for(let x of [214,269])box(x,149,6,16,A,H)
box(100,121,104,49,'702338','fdad63');box(104,124,96,43,'aa3733','f39e58');box(109,128,86,35,'912738','fa9756')
for(let x=110;x<198;x+=7)for(let y of [126,165])b(x,y,3,1,H)
for(let x of [99,204])for(let y=124;y<170;y+=3)b(x-1,y,3,1,'ecae69')
for(let x of [116,187])for(let y of [135,156])cross(x,y,H)
box(74,126,14,17,A)
for(let i=0;i<5;i++){let y=64+i*11,w=10+i*4;p('102632',81,y,80-w,y+23,82+w,y+23);p('195043',81,y,81-w,y+21,81+w,y+21)
for(let j=-w;j<w;j+=4){let Y=y+17+ri(5);p('286442',81+j,Y,85+j,Y,81+j,Y+4);if(ri(3)==0)e(81+j,Y,2,2,'c83134')}
for(let j=-w+4;j<w;j+=7)lamp(81+j,y+14-R(j*j/w*.32))}
cross(81,65,H);e(81,65,3,3,'ffbd37');cross(81,65,W);lamp(81,65)
present(48,140,'ae293c',15);present(67,145,'2c7267',14);present(83,139,'c33338')
box(39,164,24,11,A);for(let x=42;x<61;x+=5)e(x,168+ri(3),2,2,'da8651')
box(188,118,22,13,A,H);for(let x of [192,200]){b(x,115,6,6,'f8cc97');b(x+1,115,4,2,D);b(x+6,117,1,3,H)}
})
let flakes=Array.from({length:530},()=>[ri(320),ri(200),7+ri(14)]),hearts=[],last=0,start=performance.now()
const shelf=studio?.shelf || keepsake(v), petSpots=[]
const names=[]
if(!editor && !studio){
const tools=document.querySelector(".cabinTools")
const editNames=document.createElement("button")
editNames.textContent="称呼"
tools.append(editNames)
const nameBox=document.createElement("dialog")
nameBox.className="cabinBook"
nameBox.innerHTML='<form method="dialog" style="display:grid;gap:14px;padding:26px"><h2>怎么称呼你们？</h2><button value="save">保存称呼</button><button value="cancel">取消</button></form>'
document.body.append(nameBox)
const fields=["主角 1","主角 2",cast[2]?"宠物 1 · 送帽子":"送帽子的小宠物",...cast.slice(3).map((_,i)=>"宠物 "+(i+2))].map((text,i)=>{
 const label=document.createElement("label"), input=document.createElement("input")
 label.textContent=text+" "
 input.maxLength=16; input.placeholder="留空使用通用称呼";input.style="font-size:16px;padding:6px;width:55%;border:1px solid #ad774b;background:#fff6d8"
 label.append(input);nameBox.querySelector("button").before(label)
 return input
})
editNames.onclick=()=>{fields.forEach((el,i)=>el.value=names[i]);nameBox.returnValue="";nameBox.showModal()}
nameBox.querySelector("form").onsubmit=ev=>{if(ev.submitter?.value==="save")fields.forEach((el,i)=>names[i]=el.value.trim())}
}
let spots=[[81,102,'点亮彩灯'],[160,94,'添一根柴'],[232,68,'窗外的雪'],[244,142,'钻被窝'],[55,147,'红礼盒'],[74,151,'绿礼盒'],[90,144,'金缎带'],[150,139,'主角互动'],[199,120,'碰杯'],[53,81,'关于作者'],[160,49,'花环'],[94,57,'窗外的雪']]
let hint=false,mode=0,snow=1,bed=false,fire=-99,tea=-99,bell=-99,open=[false,false,false],page=0,time=()=> (performance.now()-start)/1000
let btn=document.querySelector('#guide'),note=document.querySelector('output'),timeout
function say(msg,d=2500){if(studio)return;note.textContent=msg;note.hidden=false;clearTimeout(timeout);timeout=setTimeout(()=>note.hidden=true,d)}
btn.onclick=()=>{hint=!hint;shelf.hint(hint);btn.textContent=hint?'隐藏提示':'可点哪里？';if(hint)say('点一点闪光的地方')}
function zone(x,y){
 if(y>=118&&y<133&&x>=45&&x<100){let id=x<65?4:x<83?5:6;if(open[id-4])return id}
 if(x>=40&&x<103&&y>=133&&y<166)return x<65?4:x<83?5:6
 if(x>=210&&x<=282&&y>103&&y<171)return 3
 if(x>182&&x<=213&&y>=105&&y<139)return 8
 if(x>=112&&x<184&&y>=114&&y<170)return 7
 if(x>126&&x<195&&y>=68&&y<115)return 1
 if(x>132&&x<188&&y>27&&y<68)return 10
 if(x>204&&x<258&&y>35&&y<=103)return 2
 if(x>70&&x<117&&y>36&&y<65)return 11
 if(x>=39&&x<66&&y>67&&y<121)return 9
 if(x>=58&&x<113&&y>=63&&y<133)return 0
 return -1
}
const width=480,height=350,ox=80,oy=105
const buttons=document.querySelectorAll('[data-mode]'),clearSnow=document.querySelector('#clear')
let cover=0,prints=[],lastLanding=""
let depth=0,lastTick=0,windTime=0,drift=0,shoot=[],melt=false
function reflectWeather(){
 for(const btn of buttons)btn.setAttribute('aria-pressed',Number(btn.dataset.mode)===snow)
 clearSnow.disabled=(depth===0&&cover===0)||melt
}
function weather(i){
 shelf.play()
 snow=i
 if(i===3){melt=false;if(depth>=.999){depth=0;cover=0}}
 reflectWeather()
 say(['雪停啦。', '细细的小雪。','下大雪啦！','留意屋顶和脚印，雪在慢慢堆起来。'][i],1500)
}
for(const button of buttons)button.onclick=()=>weather(Number(button.dataset.mode))
clearSnow.onclick=()=>{
 shelf.play()
 if(snow===3||snow===2)snow=0
 melt=true;reflectWeather();say('回家的脚印又露出来啦。',1300)
}
reflectWeather()
function canvasPoint(ev){let a=v.getBoundingClientRect();return [(ev.clientX-a.left)*width/a.width-ox,(ev.clientY-a.top)*height/a.height-oy]}
function hit(ev){
 let [x,y]=canvasPoint(ev)
 if(Math.hypot(x+ox-87,y+oy-54)<26)return 12
 return zone(x,y)
}
function wish(){
 let t=time();shoot=shoot.filter(f=>t-f[0]<3).slice(-9)
 for(let j=0;j<4;j++)shoot.push([t+j*.32, 225+ri(222),5+ri(23),108+ri(88),.85+r()*.6])
 shelf.fx?.trail(shoot.slice(-4))
}
spots.push([7,-51,'月亮 · 流星'])
function wide(fn){
 const u=document.createElement('canvas');u.width=width;u.height=height;c=u.getContext('2d');fn();c=C;return u
}
const trees=[[6,261,155],[69,257,119],[109,241,140],[366,243,158],[410,258,135],[462,269,186],[27,292,157],[445,293,116]]
const fence=[0,373],lamps=[86,394],ridge=x=>R(58+abs(x-240)*.455)
function fir(x,y,h,k,z,thick=0){
 b(x-3,y-34,6,35,'252039')
 for(let j=0;j<8;j++){
 let w=R((j+2)*h*.036),Y=R(y-h+j*h*.101),d=R(h*.25)
 p(k,x,Y,x-w,Y+d,x-5,Y+d-5,x,Y+d,x+5,Y+d-4,x+w,Y+d)
 for(let i=-w;i<=w;i++){
 let top=R(Y+abs(i)*(d-4)/w),fall=R((1-abs(i)/w)*4+sin(i*1.2)*1.5)
 b(x+i,top-1,1,Math.max(1,fall+1),z)
 if(thick>0){let add=R(thick*(3+2*cos(i*.63+j)+2*abs(i)/w));if(add>0){b(x+i,top-add,1,add+1,'a3c2e4');b(x+i,top-add,1,Math.min(2,add),'e6f4ff')}}
 }
 }
}
const night=wide(()=>{
 b(0,0,480,350,g(0,200,'090e29','162754','374b82','aa9cb6'))
 for(let i=0;i<650;i++){let x=ri(480),y=ri(180);b(x,y,1,1,'bfdafa77');if(i%36==0){cross(x,y,'9fbcf1');glow(x,y,6,'8599ef',.5)}}
 for(let j=0;j<3;j++)for(let x=0;x<480;x++){
 let y=122+j*21+16*sin(x*.036+j*2)+6*cos(x*.093)+3*sin(x*.21)+sin(x*.48)
 b(x,y,1,111,['344577','243764','192951'][j]);b(x,y,1,2,'7897c0')}
 for(let i=0;i<48;i++)pine(ri(480),205,23+ri(42),'162543','446393')
 b(0,201,480,149,g(201,350,'8ca9d1','859fca','637eae'))
 for(let i=0;i<200;i++)e(ri(480),201+ri(149),ri(24)+2,1+ri(2),'d3e3ff14')
 e(240,292,152,7,'374975')
})
function sky(t){
 c.drawImage(night,0,0)
 for(let i=0;i<17;i++){let x=22+(i*117%435),y=8+(i*91%87);c.globalAlpha=.5+.45*sin(t*2+i);cross(x,y,'d7e7ff')}
 c.globalAlpha=1;glow(87,54,46,'719aff',.42)
 e(87,54,17,17,'fff1c2');e(93,48,15,15,'1a2a54');glow(84,56,28,'ffcf7f',.22)
 if(hint&&!captures.length){cross(69,43+R(sin(3*t)),W);glow(69,43,8,'ffcd5c',.7)}
 for(let [start,x0,y0,dist,dur] of shoot){
 let a=(t-start)/dur;if(a<=0||a>=1)continue
 let x=x0-dist*a,y=y0+dist*.41*a
 c.save();c.globalAlpha=Math.sin(Math.PI*a)
 for(let i=1;i<57;i++){c.globalAlpha=(1-i/57)*Math.sin(Math.PI*a);b(x+i,y-i*.41,1,1,'d2ecff');if(i%7===0)b(x+i,y-i*.41+i*.1,1,1,'ffdf92')}
 c.globalAlpha=sin(Math.PI*a);cross(x,y,W);glow(x,y,10,'a8dcff',.87);c.restore()
 }
}
function cap(x,y,w,h,d){
 for(let i=0;i<w;i++){
 let a=1+R(d*(h+sin((x+i)*.39)+.8*cos(i*.95)))
 b(x+i,y-a,1,a+1,'9ebbe0');b(x+i,y-a,1,Math.min(2,a),'e9f7ff')
 }
}
function homeTracks(limit=350){
 c.save()
 for(let small of [0,1]){
  for(let i=0;i<=Math.ceil((limit-300)/5.5);i++){
   let y=303+i*(small?5.5:7.5)+small
   if(y>limit)break
   let j=y-303,side=i%2?1:-1
   let x=R(240+11*sin(j*.077)+.21*j+(small?9:-9)+side*(small?2:3))
   let shade=Math.max(0,1-cover*(1.14+.13*sin(i*7+small)))
   c.globalAlpha=shade*.78
   if(small){
    b(x-1,y+1,3,2,'b3caea');b(x-1,y,3,2,'425885')
    for(let toe=-1;toe<=1;toe++)b(x+toe*2,y-1-(toe===0?1:0),1,1,'384c77')
   }else{
    b(x-1,y+2,3,2,'afc9ea');b(x-2,y-1,5,2,'445a85')
    b(x-1,y-2,3,1,'364970');b(x-1,y+1,3,2,'526993')
   }
  }
 }
 c.restore()
}
function animalTracks(t){
 c.save()
 prints=prints.filter(mark=>t-mark.at<8 && mark.cover<1)
 for(let m of prints){
  c.globalAlpha=.6*(1-m.cover)*Math.min(1,(8-t+m.at)/3)
  for(let side of [-1,1]){
   let x=m.x+side*(m.kind?6:2),y=m.y+side
   b(x-1,y+1,3,1,'afc6e2');b(x-1,y,3,1,'3e5279')
   if(m.kind)b(x-1,y-1,1,1,'354975')
   else b(x-5*m.dir,y,1,1,'384f75')
  }
 }
 c.restore()
}
function stepsInSnow(d){
 for(let i=0;i<3;i++){
  let x=224-i*2,y=291+i*3,w=33+i*4
  b(x,y,w,4,'263048');b(x+1,y,w-2,2,'63738a');b(x+2,y,w-4,1,'b1c2cf')
  for(let j=0;j<w;j++)if(d>0&&Math.min(j,w-j)<d*(w*.6+2*sin(j+i)))b(x+j,y,1,2,'b0c5dd')
 }
 glow(240,294,27,'ff9137',.18)
}
function grounds(d){
 stepsInSnow(d)
 for(let [x,y,h] of trees)fir(x,y,h,'0b2039','416491',d)
 for(let x of fence){
 for(let y of [260,273]){box(x,y,107,6,'46233b','8c5149');cap(x,y,107,5,d)}
 for(let i=5;i<105;i+=20){box(x+i,252,7,33,'6d3841','a55843');cap(x+i-1,252,9,7,d)}
 }
 for(let x of [0,373])for(let i=0;i<107;i++){
 let amount=R(d*(8+sin(i/7)*2+cos(i/13)*2))
 if(amount){b(x+i,286-amount,1,amount+1,'97b4d6');b(x+i,286-amount,1,2,'cce2fa')}
 }
 for(let x of lamps){
 box(x-2,286,5,26,'47233b');box(x-7,273,15,17,'382132')
 b(x-5,275,11,12,'ffbc52');b(x-1,275,3,11,W);b(x-8,271,17,3,D);cap(x-9,271,19,7,d)
 glow(x,282,24,'ff9137',.66);glow(x,306,22,'ff9544',.4)
 }

}
function attic(d){
 box(303,50,25,56,'5f303e')
 for(let y=51;y<98;y+=6)for(let i=0;i<23;i++)b(304+i,y,1,5,(i+F(y/6)*6)%12?'a35247':'593241')
 box(299,45,33,9,'733040','cf7954');b(302,44,27,2,D)
 cap(299,45,9,6,d);cap(323,45,9,6,d)
 p(D,86,130,240,59,395,130)
 for(let y=65;y<=126;y+=6){
 let w=F((y-61)*2.09);b(240-w,y,2*w,5,'623342');b(240-w,y,2*w,1,'92463c')
 for(let j=0;j<5;j++)b(240-w+F((sin(y*9+j)+1)*.8*w),y+2,6,1,'492239')
 }
 for(let x=86;x<=394;x++){
 let top=ridge(x),h=R(d*(8+1.6*sin(x/6)+cos(x/3)+.7*sin(x)))
 b(x,top,1,14,'251733');b(x,top+5,1,5,'853f40');b(x,top+6,1,1,'ce7350')
 b(x,top-h,1,5+h,'adc7eb');b(x,top-h,1,3,'edf8ff')
 if(x%11===0)b(x,top+4,1,2+R(5*d*abs(sin(x))),'bdddf4')
 if(x%6===0&&x>100&&x<380&&top<112){let Y=top+14;b(x,Y-1,1,3,D);b(x-1,Y+2,3,2,'ffae46');b(x,Y+2,1,1,W);glow(x,Y+1,7,'ff8228',.56)}
 }
 e(240,101,17,17,D);e(240,101,15,15,'a4563c');e(240,101,13,13,'441d2c');e(240,101,11,11,g(90,112,'ff9832','ffe491'))
 b(239,89,3,24,'672c30');b(229,100,23,3,'672c30');glow(240,101,30,'ff7916',.45)
 b(97,124,286,8,'341933');b(98,124,284,2,'a25c48')
 cap(95,123,290,4,d)
}
let level=-1,land,nearPines
function yard(t){
 sky(t)
 let key=R(depth*48)
 if(level!==key){level=key;land=wide(()=>{grounds(key/48);attic(key/48)})
 nearPines=wide(()=>{for(const [x,y,h] of [[6,355,77],[30,357,55],[472,356,81],[450,356,54]])fir(x,y,h,'132747','344f77',key/100)})}
 c.drawImage(land,0,0)
 homeTracks(studio?.bottom);nightOwl(t)
 for(let i=0;i<14;i++){
 const age=(t*.28+i/14)%1
 let x=315+age*36+sin(age*9+t)*age*7,y=45-51*age
 c.globalAlpha=.22*(1-age);e(x,y,4+R(age*8),3+R(age*6),'c4cde0')
 }
 c.globalAlpha=1
}
function glimpses(t){
 animalTracks(t)
 const cycle=F(t/38),clock=t%38,ink='243558'
 // Full-size silhouettes. Pauses happen on the ground between strides.
 const passes=[[1.1,0,1,3.18,325],[9,1,-1,2.97,337],[19.5,0,-1,3.05,329],[31,1,1,3.12,338]]
 passes.forEach(([at,kind,side,seconds,line],i)=>{
  let u=clock-at
  const dir=cycle%2?-side:side,steps=kind?9:13
  const hold=(cycle*4+i)%3===0?(kind?.78:.59):0
  const stopAt=seconds*(kind?3:5)/steps
  if(u<0||u>=seconds+hold)return
  const resting=u>=stopAt&&u<stopAt+hold
  const run=u-Math.min(hold,Math.max(0,u-stopAt))
  const stride=run*steps/seconds,phase=stride-F(stride)
  const k=kind?phase:Math.min(1,Math.max(0,(phase-.06)/.88))
  const pos=(F(stride)+k)/steps
  const x=R(-32+544*pos),wave=resting?0:sin(k*Math.PI)
  const landing=cycle*100+i*20+F(stride)
  if(landing!==lastLanding){
   lastLanding=landing
   let px=R(-32+544*F(stride)/steps)
   if(px>0&&px<480)prints.push({at:t,cover:0,x:dir===1?px:480-px,y:line,kind,dir})
  }
  c.save();c.translate(dir===1?x:480-x,line);c.scale(dir,1)
  e(0,0,kind?16:9,1,'34476a')
  if(!kind){
   const hop=R(8*wave)
   c.translate(0,-hop)
   let tilt=R(4*wave+(resting?sin(15*u):0))
   for(let j of [3,7])l(j,-11,j-2-tilt,-21+R(2*wave),ink,3)
   e(-1,-6,8,6,ink);e(-8,-6,3,3,ink)
   l(-4,-3,-6-R(hop*.85),-2,ink,2);l(3,-4,6+R(hop*.6),-2,ink,2)
   e(6,-10,5,5,ink);e(8,-9,4,3,ink)
  }else{
   const bob=R(3*wave)
   for(let j=0;j<4;j++){
    const front=j<2,hip=front?8:-7,sign=front?1:-1
    const reach=resting?(j%2?2:-2):sign*(9*cos(2*Math.PI*k+(j%2?.52:0))+(j%2?1:-1))
    const lift=resting?0:Math.max(0,R(5*sin(2*Math.PI*k+(front?0:Math.PI)+j*.34)))
    const knee=hip+reach*.55+(front?2:-3)
    l(hip,-15-bob,knee,-8-lift-bob,ink,2)
    l(knee,-8-lift-bob,hip+reach,-2-lift-bob,ink,2)
   }
   c.translate(0,-bob)
   e(0,-18,13,7,ink);p(ink,-9,-22,-15,-26,-13,-19,-10,-16)
   const nod=resting?R(2*sin(7*u)):R(2*wave)
   p(ink,12,-14,18,-29+nod,14,-31+nod,4,-20)
   c.translate(17,-30+nod)
   l(-1,-3,-6,-8,ink,3);l(2,-3,5,-9,ink,2)
   e(0,0,5,5,ink);e(5,2,4,3,ink)
  }
  c.restore()
 })
}
let dust=Array.from({length:1640},()=>[ri(480),ri(350),10+ri(35),r()*6])
function falling(t){
 if(!snow)return
 let limit=[0,410,1640,1250][snow]
 for(let i=0;i<limit;i++){
 let [x,y,v,a]=dust[i],xx=R((x+480+drift+4*sin(a+t*.95))%480),yy=R((y+windTime*v)%350)
 if(xx>106&&xx<373&&yy>129&&yy<292)continue
 if(xx>=86&&xx<=394&&yy>ridge(xx)-depth*8&&yy<131)continue
 if(xx>=299&&xx<=331&&yy>44&&yy<98)continue
 let d=v>37?(snow===2?3:2):1;b(xx,yy,d,d,v>32?'edf7ffdd':'c5e5ff96')
 }
}
function tickWeather(ms){
 const dt=lastTick?Math.max(0,Math.min(.1,(ms-lastTick)/1000)):0;lastTick=ms
 if(melt){depth=Math.max(0,depth-dt*1.5);cover=Math.max(0,cover-dt*1.5);if(!depth&&!cover)melt=false}
 if(snow===3)depth=Math.min(1,depth+dt/12)
 if(!melt&&(snow===2||snow===3)){
  cover=Math.min(1,cover+dt/(snow===2?15:12))
  for(let m of prints)m.cover+=dt/4
 }
 if(snow){windTime+=dt*(snow===2?1.75:1);drift+=dt*(snow===2?19:3)}
 clearSnow.disabled=(depth===0&&cover===0)||melt
}

// A short visit each half minute. Keep the feet on the painted snow cap.
function nightOwl(t){
 if(t<2)return
 const visit=F((t-2)/32),u=(t-2)%32
 if(u>9)return
 const x=[240,441,240,48][visit%4],roof=x===240,d=level/48
 const y=roof?ridge(x)-R(d*(8+1.6*sin(x/6)+cos(x/3)+.7*sin(x))):251-R(d*(7+sin(x*.39)+.8*cos(4*.95)))
 const dir=visit%4<2?1:-1,ink='172746',wing='374d72',rim='809bbd'
 c.save()
 if(u<2.8||u>6.4){
  const arrive=u<2.8,a=arrive?(2.8-u)/2.8:(u-6.4)/2.6
  const facing=roof?dir:(arrive?-dir:dir)
  const edge=roof?(arrive?-dir:dir)*269:(x<240?-78:69)
  const xx=x+edge*a*(.52+.48*a)
  const yy=y-9-(roof?29:112)*a-(roof?12:21)*sin(Math.PI*a)+2*sin(8*u)
  c.translate(R(xx),R(yy));c.scale(facing,1)
  if(!editor || panorama)shelf.fx?.wing(visit*100+F((15*u+1.25)/(2*Math.PI)),xx,1-a)
  const beat=sin(15*u),tip=R(14*beat),joint=R(7*beat)-3
  p(wing,-2,1,5,-6,12,tip-3,9,tip+3,3,3)
  p(ink,-6,-2,-15,-4,-13,2,-5,3)
  e(-1,0,9,5,ink);e(6,-3,5,5,ink);b(5,-5,5,5,rim)
  b(8,-4,2,2,'ffdc94');b(10,-2,2,1,'e0ad62')
  p(ink,4,0,-3,joint-3,-17,tip,-14,tip+4,-8,tip+5,-3,joint+6,2,3)
  l(-14,tip,-4,joint-2,wing,2)
 }else{
  c.translate(x,y)
  const a=u-2.8,look=a<.52?dir:a<1.52?-1:a<1.85?0:a<2.95?1:-dir
  b(-5,-1,3,2,'c69665');b(3,-1,3,2,'c69665')
  e(0,-7,7,6,ink);e(0,-7,4,5,rim)
  for(let i of [-1,1]){e(i*5,-7,2,4,wing);b(i*2,-7,1,2,wing)}
  c.translate(look,R(sin(4*a)*.65))
  e(0,-14,8,6,ink);b(-7,-19,2,4,ink);b(6,-19,2,4,ink)
  for(let i of [-1,1]){
   let eye=i*3+look*2
   e(eye,-14,3,3,'90a7c2');b(eye-1,-15,3,3,ink)
   if(abs(a-1.65)>.11&&abs(a-3)>.09)b(eye+look-1,-15,2,2,'ffdb87')
  }
  b(2*look,-13,1,2,'e9b369')
 }
 c.restore()
}

v.onpointermove=ev=>{let i=hit(ev);v.title=i<0?'':spots[i][2];v.style.cursor=i<0?'default':'pointer'}
v.onclick=ev=>{
 let i=hit(ev),now=time()
 if(i!==7)menu.hidden=true
 const [px,py]=canvasPoint(ev)
 const pet=petSpots.find(p=>abs(px-p.x)<10&&abs(py-p.y)<11)
 if(pet){shelf.play();say((names[pet.i+2]||'小伙伴')+(cast[pet.i+2].type==='snake'?'游过来烤火啦！':'踩着小碎步跑来啦！'));return}
 if(i<0){hint=true;shelf.hint(true);btn.textContent='隐藏提示';say('找找金色的小星星，那里藏着小机关');return}
 hint=false;shelf.hint(false);if(i!==9)shelf.play();btn.textContent='可点哪里？'
 interact(i,now)
}
function interact(i,now){
 switch(i){
 case 0:mode=(mode+1)%4;say(['又亮起了蜂蜜色的小灯。',names[0]?'是'+names[0]+'挑的彩灯！':'彩灯亮起来了！','今晚把极光挂在树上。','一树小星星，跟着呼吸一闪一闪。'][mode]);break
 case 1:fire=now;shelf.fx?.stoke();say(names[1]?names[1]+'在炉边烤了两颗棉花糖。':'添根柴，顺便烤两颗棉花糖。');break
 case 2:case 11:weather((snow+1)%4);break
 case 12:wish();break
 case 3:action=-1;bed=!bed;say(bed?'往里挪挪，掖好被角……':'睡醒啦，再去烤一会儿火。');break
 case 4:case 5:case 6:let n=i-4;open[n]=!open[n];say(open[n]?['一只圆滚滚的红腹小鸟！','小雪人偷偷跟进屋了。','一枚金色的羽毛，送给你。'][n]:'悄悄把礼盒盖好。');break
 case 7:
   bed=false
   if(!studio){
     menu.hidden=!menu.hidden
     if(!menu.hidden){hearts.push(performance.now());note.hidden=true}
   }
   break
 case 8:tea=now;say('叮！敬我们第一次一起过的圣诞节。');break
 case 9:shelf.show();break
 case 10:bell=now;shelf.fx?.stars();say('从花环里抖落了一屋子星星。');break
 }
}
function heart(x,y){['0110110','1111111','1111111','0111110','0011100','0001000'].forEach((row,j)=>[...row].forEach((q,i)=>{if(+q)b(x+i,y+j,1,1,'ff9296')}))}
function magic(t){
 if(mode)for(let [x,y] of lights)if(y>=64&&y<135&&Math.abs(x-81)<28){let k=[[],['ff5577','59ffd6','ffd455','989aff'],['51ccff','aeb9ff','4fffee'],['fff3ad']][mode];let col=k[(x+y)%k.length];e(x,y,1,1,col);glow(x,y,8,col,.54+.4*sin((mode==3?0:x)+t*3))}
 if(t-fire<8){let u=t-fire;for(let j of [-1,1]){let y=97+R(2*sin(t*3+j));l(160+24*j,115,160+5*j,y,D,2);l(160+24*j,115,160+5*j,y,B);box(157+5*j,y-4,7,7,u<4?W:'ffc373',W)}}
 for(let i=0;i<3;i++)if(open[i]){
 let x=[55,74,90][i],y=[140,145,139][i],Y=y-6+R(sin(t*3+i))
 b(x-6,y,12,3,D);box(x-7,y-18,14,4,['aa2036','278a76','bc3835'][i],H);b(x-1,y-17,2,3,H)
 if(!i){e(x,Y+1,5,5,D);e(x,Y+2,4,4,'eb6041');e(x,Y-2,4,3,'674f43');b(x+1,Y-3,2,2,W);b(x+4,Y-1,3,1,H);b(x-6,Y+1,4,3,'916545')}
 if(i==1){e(x,Y+2,5,4,W);e(x,Y-3,4,4,W);b(x-2,Y-4,1,1,D);b(x+2,Y-4,1,1,D);b(x,Y-2,3,1,'ff7a21');b(x-4,Y,9,2,'ca3442');b(x-3,Y-9,7,3,D)}
 if(i==2){l(x-3,y,x+3,Y-6,H,3);l(x-2,y,x+4,Y-5,W);cross(x+5,Y-6,H);glow(x,Y,10,'ffab25',.7)}
 }
 let a=t-tea;if(a<3){let h=R(15*Math.min(1,a*3,(3-a)*3)),d=R(9-6*Math.sin(Math.PI*a/3));b(194,115,16,6,A);for(let j of [-1,1]){let x=199+d*j;box(x-3,114-h,7,8,W,H);b(x-2,115-h,5,2,A);b(x+(j>0?3:-5),117-h,2,3,H)}if(a>1.15&&a<2.1)cross(199,96,W)}
 if(bed){
 // The blanket begins at row 124. Keep the lower body behind it at every scale.
 c.save()
 c.beginPath();c.rect(0,0,320,124);c.clip()
 for(let j=0;j<2;j++){
   const y=124+R(scaled(j,20)*.3)+R(.6*sin(t*2))
   sprite(j,leadX(j,0,true),y,20)
 }
 c.restore()
 b(218,124,53,3,'ffe4b3');let Y=107-R(t*5%13);b(253,Y,5,1,W);l(257,Y,253,Y+4,W);b(253,Y+4,5,1,W)}
 if(t-bell<5)for(let i=0;i<55;i++){let a=t-bell-i%8*.1;if(a<0)continue;let x=160+sin(i*52)*Math.min(a*120,116),y=49+a*(25+i%17);if(y<177)cross(x,y,i%2?W:H)}
 if(hint&&!captures.length)for(let [x,y] of spots.slice(0,12)){let Y=y-5+R(1.4*sin(t*3+x));glow(x,Y,7,'ffb529',.8);cross(x,Y,D);cross(x,Y-1,W);b(x,Y-1,1,1,H)}
}

let sprites,petFrames,barePets,panorama=!editor
const delivered=[]
// The gecko reaches the rug at 6.6 seconds. Hats arrive in order.
const launch=[7.44,6.67,8.14,8.72,9.30],flight=.63
function updateHats(elapsed){
 cast.forEach((role,i)=>{
   const on=role.hat && elapsed>=launch[i]+flight
   if(delivered[i]===on)return
   delivered[i]=on
   if(editor)editor.onHat(i,on)
 })
}
function updateRoster(roster,visitor){
 cast=roster
 names.splice(0,names.length,...cast.map(role=>role.nickname||""))
 if(!cast[2])names.push(visitor||"")
 sprites=cast.map(portrait)
 petFrames=cast.slice(2).map((role,i)=>[sprites[i+2],petPortrait(role,true)])
 barePets=cast.slice(2).map((role,i)=>role.hat?[false,true].map(step=>petPortrait({...role,hat:false},step)):petFrames[i])
 delivered.length=0
 petSpots.length=0
}
updateRoster(cast,visitorName)
function scaled(i,size){return R(size*(cast[i].size||1))}
// Keep the two faces apart while aligning hats with the same moving centres.
function leadX(i,q,bedtime=false){
 const sum=scaled(0,bedtime?20:28)+scaled(1,bedtime?20:31)
 const extra=Math.max(0,R(sum*.18)-(bedtime?8:12))
 return (bedtime?234+i*17:142+i*24)+(i?1:-1)*(extra-q)
}
const leadHeads=[]
function sprite(i,x,y,size){
 const big=i===1 && size!==20
 size=scaled(i,size)
 c.save();c.imageSmoothingEnabled=false
 c.drawImage(sprites[i],R(x-size/2),R(y-size),size,size)
 const head=leadHeads[i]={x,y:y-R(size*.75),big,side:i?1:-1}
 if(delivered[i]){
   c.translate(head.x,head.y)
   const scale=size/(big?31:28)
   c.scale(scale,scale)
   hat(0,0,big,head.side)
 }
 c.restore()
}
const actions=["送礼物","拥抱","亲吻","碰杯","玩乐器"]
let action=-1,started=-10,lastBeat=-1,menu
function startAction(id,now){
 action=id;started=now;lastBeat=-1;bed=false
 const a=names[0]||"左边的小伙伴",d=names[1]||"右边的小伙伴"
 const together=names[0]&&names[1]?a+"和"+d:"两位小伙伴"
 say([names[0]&&names[1]?a+"给"+d+"准备了一份惊喜。":"有一份圣诞礼物，想亲手交给你。",together+"抱了个满怀。","啾！送你一个暖暖的吻。","叮！为这个雪夜干杯。",together+"一起敲起了小木琴。"][id],1800)
}
if(!studio){
 menu=document.createElement("div")
 menu.className="duet";menu.hidden=true
 menu.setAttribute("role","group");menu.setAttribute("aria-label","主角互动")
 actions.forEach((label,id)=>{
   const choice=document.createElement("button")
   choice.type="button";choice.textContent=label
   choice.onclick=()=>{
     menu.hidden=true;shelf.play();startAction(id,time())
     v.dispatchEvent(new CustomEvent("duet",{detail:id}))
   }
   menu.append(choice)
 })
 v.parentElement.append(menu)
 menu.onkeydown=ev=>{if(ev.key==="Escape")menu.hidden=true}
 v.parentElement.addEventListener("click",ev=>{
   if(ev.target!==v&&!menu.contains(ev.target))menu.hidden=true
 })
}
function pair(t,q){
 const age=t-started,duration=action===4?4:2.8
 const id=age>=0&&age<duration?action:-1
 const progress=Math.max(0,Math.min(1,age/.7,(duration-age)/.7))
 const ease=progress*progress*(3-2*progress)
 const beat=F(age*4)
 const span=leadX(1,0)-leadX(0,0)
 const widths=[scaled(0,28),scaled(1,31)]
 const close=id===1||id===2
 const shift=close?R(ease*(span-(widths[0]+widths[1])*(id===1 ? .26:.29))/2):q
 const mid=154,top=152-R(Math.max(...widths)*.83)
 const centers=[]
 for(let i=0;i<2;i++){
   const x=leadX(i,shift),dir=i?-1:1
   const bounce=id===4?R(2*Math.max(0,sin(age*Math.PI*4+i*Math.PI))*ease):0
   const y=152+R(.6*sin(2*t+i))-bounce
   centers.push(x)
   e(x,152,Math.max(13,R(11*cast[i].size)),3,'581b32')
   c.save()
   if(close){
     c.translate(x,y-10);c.rotate(dir*ease*(id===1 ? .11:.18));c.translate(-x,10-y)
   }
   sprite(i,x,y,i?31:28)
   c.restore()
 }
 if(id<0)return
 const left=centers[0],right=centers[1]
 function paw(x,y,i){
   e(x,y,3,2,D);e(x,y,2,1,cast[i].skin&&["boy","human"].includes(cast[i].type)?cast[i].skin:cast[i].coat)
 }
 if(id===0){
   const k=Math.min(1,Math.max(0,(age-.45)/1.2))
   const x=R(left+4+(right-left-8)*k),y=R(151-5*ease-4*sin(k*Math.PI))
   box(x-6,y-5,13,11,"bc3040","ff8272")
   b(x-1,y-5,3,10,H);b(x-5,y,11,1,H)
   const lid=y-7-R(5*Math.min(1,Math.max(0,(age-1.64)*5)))
   box(x-7,lid,15,4,"e94542",H);b(x-1,lid,3,4,W)
   for(const d of [-1,1])e(x+3*d,lid-1,2,1,H)
   paw(x-6,y+2,0);paw(x+6,y+2,1)
   if(age>1.65)for(let j=-1;j<=1;j++)cross(x+j*8,y-10-R((age-1.65)*16)+abs(j)*3,W)
 }else if(close){
   if(id===1){
     for(let i=0;i<2;i++){
       const d=i?-1:1,x=centers[i],end=R(x+(mid-x+d*6)*ease),y=143+i*4
       l(x,y+2,end,y,D,4);l(x,y+2,end,y,cast[i].shirt||cast[i].coat,2);paw(end,y+1,i)
     }
   }else if(age>.65&&age<2.1){
     heart(mid-3,150-R(Math.min(...widths)*.48))
     if(age<1.1)cross(mid+6,top-2,H)
   }
   if(age>.48)for(let j=0;j<3;j++){
     const a=age-.48-j*.38
     if(a>0&&a<1.6)heart(mid-3+(j-1)*8,top-R(a*14))
   }
 }else if(id===3){
   const dist=R(12-8*ease),y=R(150-14*ease)
   for(const d of [-1,1]){
     const x=mid+d*dist
     box(x-4,y,9,9,d<0?"ffce77":"9dd2c8",W)
     b(x-3,y+1,7,2,"773e36");b(x+4*d-1,y+3,3,4,H)
     paw(x+5*d,y+6,d<0?0:1)
     b(x,y-3-R(age*5%6),1,3,"fff7dd99")
   }
   if(age>.65&&age<1.15)cross(mid,y-4,W)
   if(age>.65&&lastBeat<0){lastBeat=0;shelf.fx?.chime(1174)}
 }else{
   const notes=[523,659,587,784,880,659,784,587,523,784,659,880,784,587,659,523]
   const bars=["dc514f","eb9341","ffda6a","63bb98","6aaddd"]
   const index=[0,2,1,3,4,2,3,1,0,3,2,4,3,1,2,0][beat]
   const y=R(151-5*ease)
   box(mid-14,y-1,29,8,"713c31",H)
   for(let j=0;j<5;j++)b(mid-12+j*5,y-3+F(j/2),4,10-F(j/2),j===index?W:bars[j])
   if(lastBeat!==beat && beat<notes.length){lastBeat=beat;shelf.fx?.chime(notes[beat])}
   for(let i=0;i<2;i++){
     const active=beat%2===i,x=active?mid-10+index*5:centers[i]
     const tip=active?y-3-R(6*(age*4-beat)):y-10
     l(centers[i],y,x,tip,H,1);e(x,tip,2,2,W)
   }
   for(let j=0;j<3;j++){
     const x=mid-13+j*13,y=top-R((age*12+j*9)%25)
     e(x,y,2,1,H);b(x+2,y-5,1,6,H);b(x+3,y-5,2,2,H)
   }
 }
}
function pets(t){
 petSpots.length=0
 cast.slice(2).forEach((role,i)=>{
  if(i===0)return // The first pet follows the hat delivery route.
  const a=(t+i*2)%18,f=Math.min(1,a/6,(18-a)/6)
  const x=R([70,203,253][i]+[41,-28,-44][i]*f),y=[173,175,170][i]
  const right=(i===0)===(a<12),frames=delivered[i+2]?petFrames[i]:barePets[i]
  const [cx,cy]=frames[0].crown,size=R(20*role.size)
  petSpots.push({x,y:y-9,i,headX:x+(right?-1:1)*(cx-12)*size/24,headY:y-(24-cy)*size/24})
  e(x,y,8,2,'381a2b99');drawPet(c,frames,role,x,y,a,right)
 })
}
function hat(X,Y,big,dir,wiggle=0){
 c.save();c.translate(R(X),R(Y));c.scale(dir,1)
 const a=big?8:6,h=big?11:9,k='8f1d33'
 p(D,-a-1,0,-a+1,-h+5,-3,-h,2,-h-1,a+1,-h+1,a+5,-3+wiggle,a+1,-4,a,0)
 p(k,-a,0,-a+2,-h+5,-3,-h+1,3,-h,a,-h+2,a+4,-3+wiggle,a-1,-5,a-1,0)
 p('ed2933',-a+1,-1,-a+3,-h+5,-2,-h+1,3,-h+1,a,-h+2,a+3,-3+wiggle,4,-h+4,2,-h+3,a-3,-1)
 b(-3,-h+3,3,2,'ff6946')
 b(-a-1,-1,2*a+2,4,D);b(-a,-1,a*2,3,'e5af93');b(-a, -1,a*2,2,'fff9db')
 e(a+4,-3+wiggle,2,2,'fff7d8');b(a+3,-2+wiggle,3,1,'eac09c')
 c.restore()
}
function visitor(sec,t,q,asleep=false){
 const clamp=x=>Math.max(0,Math.min(x,1)),ease=x=>{x=clamp(x);return x*x*(3-2*x)}
 let clock=Math.max(0,sec)%23
 let u=clock<6.6?clock/4:clock<8.05?clock-4.95:clock<10.05?3.1+(clock-8.05)*.3:clock<13.2?3.7+(clock-10.05)*1.58/3.15:clock<15?5.28+(clock-13.2)*.92/1.8:6.2+(clock-15)*1.8/8

 let path=[[0,145,175],[.5,145,162],[.55,145,162],[1.31,113,162],[1.37,113,162],[1.65,113,155],[3.1,113,155],[3.7,126,155],[5.28,126,155],[6.05,126,162],[6.2,126,162],[7.1,145,162],[7.19,145,162],[7.92,145,175],[8,145,175]]
 let idx=path.findIndex(a=>a[0]>u),[t0,x0,y0]=path[idx-1],[t1,x1,y1]=path[idx]
 const dx=Math.sign(x1-x0),dy=Math.sign(y1-y0)
 const count=Math.abs(x1-x0)+Math.abs(y1-y0)
 const phase=Math.min(1,1.1*(u-t0)/(t1-t0))*count
 const done=Math.floor(phase),step=phase-done>=.5?1:0
 const clearance=R(10*Math.max(0,(cast[2]?.size||1)-1)+8*Math.max(0,cast[0].size-1))
 const X=x0+dx*done-R(clearance*clamp((u-3.1)/.6)*clamp((6.05-u)/.77)),Y=y0+dy*done
 let lean=u>=3.7&&u<5.28,hand=cast.some((role,i)=>role.hat && sec>=launch[i] && sec<launch[i]+.35)
 e(X,Y,10,2,'30112588')
 const courier=cast[2],right=dx>=0
 const frames=delivered[2]?petFrames[0]:barePets[0]
 if(courier){
   drawPet(c,frames,courier,X,Y,done<count?t%6:6+t%6,right)
 }else{
 let orange='e47e50'
 c.save();c.translate(X,Y)
 // Orange gecko, with a curved tail and four small toes.
 for(let j=0;j<9;j++)e(-6-j,-6+R(3*sin(j*.5+t*2)),4-F(j/3),3-F(j/3),orange)
 e(-3,-7,8,5,orange);e(2,-10,9,6,'ef9551');e(2,-7,7,2,'ffd08a')
 for(let j=0;j<4;j++)e(-9+j*5+dx*((step+j)%2),j===3&&hand?-9:-2,2,1,'f9b967')
 for(let x of [-3,7]){
 e(x,-12,3,3,'ffb757');b(x-1,-13,2,lean?1:4,'362237')
 }
 for(let j=0;j<3;j++)b(-10+3*j,-8+j%2,2,2,'ab5032')
 if(sec>=10.1)hat(0,-15,false,-1,0)
 c.restore()
 }
 function gift(i,endX,endY,big,side){
   const age=sec-launch[i]
   if(!cast[i].hat || age<0)return
   const h=clamp(age/flight),k=ease(h)
   const x=X+11+(endX-X-11)*k,y=Y-10+(endY-Y+10)*k-(big?24:17)*sin(h*Math.PI)
   // Pet sprites include their own fitted hat after landing.
   if(h<1){
     c.save();c.translate(R(x),R(y))
     const scale=i>=2 ? .55*cast[i].size : (asleep?20/28:1)*cast[i].size
     c.scale(scale,scale)
     hat(0,0,big,side,h<1?R(2*sin(h*6)):0)
     c.restore()
   }
   if(age<1&&age>.57)cross(endX+(big?13:-11),endY-7-R(13*(age-.57)),W)
 }
 leadHeads.forEach(({x,y,big,side},i)=>gift(i,x,y,big,side))
 if(courier){
   const [cx,cy]=frames[0].crown,size=R(20*courier.size)
   gift(2,X+(right?1:-1)*(12-cx)*size/24,Y-(24-cy)*size/24,false,1)
 }
 petSpots.forEach(({headX,headY,i})=>gift(i+2,headX,headY,false,i?1:-1))
 if(lean){let dy=R((u-3.7)*9);b(X-3,128-dy,2,2,'ff7482');b(X,128-dy,2,2,'ff7482');b(X-2,130-dy,3,1,'ff7482');b(X-1,131-dy,1,1,'ff7482')}
 return [X,Y]
}

let crabXY=[218,173],clockStart=0
v.addEventListener("click",ev=>{
let a=v.getBoundingClientRect()
let [px,py]=canvasPoint(ev);if(abs(px-crabXY[0])<15 && abs(py-crabXY[1]+10)<16){
ev.stopImmediatePropagation();menu.hidden=true;clockStart=time();bed=false;shelf.play();say((names[2]||'小伙伴')+'又去拿圣诞帽啦！',1400)
}
},true)
const captures=[]
function draw(ms){if(!studio){requestAnimationFrame(draw);if(ms-last<32)return;}last=ms;let t=(ms-start)/1000
if(studio){windTime=t;drift=t*3;studio.background()}else tickWeather(ms);yard(t)
c.save();c.translate(ox,oy);c.beginPath();c.rect(27,26,266,161);c.clip()
c.drawImage(outside,0,0)
if(snow)for(let j=0;j<(snow===1?265:flakes.length);j++){
 let [x,y,z]=flakes[j];b((x+drift+2*sin(t+y)+320)%320,(y+windTime*z)%200,z>17&&snow!==1?2:1,1,'e6faff')
}
c.drawImage(room,0,0);shelf.spine(b,glow,t)
for(let [x,y] of lights)glow(x,y,6,'ff9b24',.46+.25*sin(t*2+x))
for(let x of [40,118,199,273])glow(x,61,20,'ff8c17',.5)
for(let x=147;x<177;x+=6){let h=R((t-fire<8?17:13)+5*sin(x+5*t)+3*cos(x*4+7*t));p('ff6021',x-4,105,x-3,98,x,103-h,x+5,105);p('ffdc50',x-3,105,x+1,106-h*.7|0,x+4,105)}
for(let i=0;i<9;i++)b(146+i*13%28,104-(t*10+i*3)%23,1,1,H)
b(145,105,30,3,A);b(146,105,28,1,'ff8328')
glow(160,100,38,'ff6916',.69+.12*sin(t*6));glow(160,126,48,'ff9b2c',.25)
if(t-tea>=3)for(let x of [195,203])for(let i=0;i<7;i++)b(x+sin(t*3+i),113-i,1,1,'ffffff80')
const elapsed=t-clockStart;updateHats(elapsed)
if(!bed)pair(t,hearts.length?R(sin(Math.min(1,(ms-hearts.at(-1))/1350)*Math.PI)):0)
for(let i=hearts.length-1;i>=0;i--){let a=(ms-hearts[i])/1000;if(a>2.5){hearts.splice(i,1);continue}let x=135+sin(a*4)*2,y=126-a*12;c.globalAlpha=Math.min(1,2.5-a);['0110110','1111111','1111111','0111110','0011100','0001000'].forEach((row,j)=>[...row].forEach((q,i)=>{if(+q)b(x+i,y+j,1,1,'ff9890')}));c.globalAlpha=1}
magic(t);pets(t)
crabXY=visitor(elapsed,t,hearts.length?R(sin(Math.min(1,(ms-hearts.at(-1))/1350)*Math.PI)):0,bed)
let shade=c.createRadialGradient(154,108,70,154,108,189);shade.addColorStop(0,'#19083d00');shade.addColorStop(1,'#10083699');b(0,0,320,200,shade)
c.restore()
glimpses(t)
if(studio?.portrait){
 // Keep the original two pairs of pines at the edges of the taller snowfield.
 c.drawImage(nearPines,0,260,80,90,60,studio.bottom-90,80,90)
 c.drawImage(nearPines,400,260,80,90,340,studio.bottom-90,80,90)
}else c.drawImage(nearPines,0,0)
falling(t)
if(studio){studio.foreground(t);return}
let edge=c.createRadialGradient(240,187,132,240,187,310);edge.addColorStop(0,'#0c0b2900');edge.addColorStop(1,'#06072688');b(0,0,480,350,edge)
for(const capture of captures.splice(0))capture(v)
}
if(studio){
 studio.duet=id=>startAction(id,(last-start)/1000)
 studio.tap=(x,y)=>{
   const i=zone(x,y)
   if(i>=0 && i!==9)interact(i,(last-start)/1000)
 }
 depth=.43
 shoot=[[2.92,385,6,116,1.1],[3.35,342,4,128,1.36],[6.55,244,7,152,1.35]]
 studio.prepare({b,e,glow,g,fir,cross,depth})
 return seconds=>{
   clockStart=seconds+1.6-(seconds<3?5.55+seconds*.91:8.28+(seconds-3)*1.42)
   draw(start+1000*(seconds+1.6))
 }
}
requestAnimationFrame(draw)
if(editor)return {updateRoster, capture(fn){captures.push(fn)}, setPanorama(on){panorama=on;menu.hidden=true}}
}
const weatherCSS=`
.duet:not([hidden]){position:absolute;z-index:4;top:35%;left:50%;transform:translate(-50%,-50%) scale(.5);display:flex;gap:3px;background:#281929f5;border:1px solid #ffce83;padding:5px;border-radius:10px;box-shadow:0 4px 15px #140d2499;max-width:96%}
.duet button{position:static;white-space:nowrap;cursor:pointer;min-height:36px;font:600 clamp(12px,2.7vw,15px)/1.2 system-ui;padding:4px clamp(5px,1.5vw,12px);border:1px solid #936044;color:#ffe0a1;background:#553037;border-radius:6px}
.duet button:hover,.duet button:focus-visible{color:#37202c;background:#ffdc96}
#controls{position:absolute;inset:auto 2% 2%;display:flex;justify-content:space-between;align-items:end;pointer-events:none;--slot:min(8.2vw,11.2vh,54px);--line:clamp(1px,.23vw,2px)}
#weather,#guide{pointer-events:auto;display:flex;background:#743e32;border:var(--line) solid #432431;border-radius:5px;box-shadow:0 2px #271931ab,inset 0 2px #ffe39e,inset 0 -2px #9f5030,inset 2px 0 #e59a54,inset -2px 0 #ce7435;padding:calc(2 * var(--line));background-color:#d9914b}
#controls button{position:relative;top:auto;right:auto;font:bold clamp(10px,min(2.75vw,3.8vh),14px)/1.1 sans-serif;color:#4a2730;white-space:nowrap;cursor:pointer;touch-action:manipulation}
#weather button,#guide:before{border:var(--line) solid #804331;border-radius:2px;box-shadow:inset 0 2px #c9884d,inset 2px 0 #e6a963,inset -2px -2px #ffe9a5;background:#f5c47c}
#weather button{padding:0;width:var(--slot);height:max(33px,var(--slot));display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px}
#weather button:before,#guide:after{content:"";display:block;background:center/contain no-repeat var(--art);image-rendering:pixelated;width:52%;height:52%;max-height:26px}
#weather button[aria-pressed=true]{z-index:1;background:#ffedaa;outline:2px solid #a43b26;outline-offset:-1px;box-shadow:inset 0 0 0 2px #ff9944}
#weather button:disabled{cursor:default;color:#805745}
#weather button:disabled:before{opacity:.6}
#controls button:active:not(:disabled){transform:translateY(1px)}
#guide{height:calc(max(33px,var(--slot)) + 6 * var(--line));align-items:center;justify-content:center;padding-inline:9px;background:#efb563}
#guide:before{display:none}
#guide:after{display:none}
output{bottom:18%;z-index:2}
#weather [data-mode="1"]{--art:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' shape-rendering='crispEdges'%3E%3Cpath stroke='%23436898' stroke-width='3' d='M8 0V16M1 4L15 12M1 12L15 4'/%3E%3Cpath stroke='%23e5ffff' stroke-width='1.5' d='M8 1V15M2 5L14 11M2 11L14 5M5 2L8 5L11 2M5 14L8 11L11 14'/%3E%3C/svg%3E")}
#weather [data-mode="2"]{--art:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' shape-rendering='crispEdges'%3E%3Cpath fill='%23bddbf5' stroke='%23384f7e' d='M1 8V5H3V3H6V1H11V3H13V5H15V9H1Z'/%3E%3Cpath stroke='%23507eb0' stroke-width='3' d='M3 11v3M8 12v4M13 11v3'/%3E%3Cpath stroke='white' d='M3 11v2M8 12v3M13 11v2'/%3E%3C/svg%3E")}
#weather [data-mode="3"]{--art:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' shape-rendering='crispEdges'%3E%3Cpath fill='%2382acd8' stroke='%23384f7e' d='M1 14V9H3V7H5V4H10V6H12V9H15V14Z'/%3E%3Cpath fill='white' d='M2 10H4V8H6V5H10V7H12V9H8V11H2Z'/%3E%3C/svg%3E")}
#weather [data-mode="0"]{--art:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' shape-rendering='crispEdges'%3E%3Cpath fill='%23fffaad' stroke='%23875035' d='M8 1H5V3H3V5H1V11H3V13H5V15H11V13H13V11H15V9H10V7H8Z'/%3E%3Cpath stroke='%23556b9e' d='M13 1V6M11 3H16'/%3E%3C/svg%3E")}
#clear{--art:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' shape-rendering='crispEdges'%3E%3Cpath stroke='%23643528' stroke-width='3' d='M7 9L14 2'/%3E%3Cpath fill='%23a4c6da' stroke='%23344561' d='M1 10L6 5L11 10L6 15H2Z'/%3E%3Cpath stroke='white' d='M3 11L6 8'/%3E%3C/svg%3E")}
`
const weatherControls=`<div id=controls><div id=weather role=group aria-label="雪景"><button data-mode=1>飘雪</button><button data-mode=2>大雪</button><button data-mode=3>积雪</button><button data-mode=0>停雪</button><button id=clear disabled>清雪</button></div><button id=guide>可点哪里？</button></div>`
function fullPage(cast,visitorName){
 const data=JSON.stringify([cast,cast[2]?"":visitorName]).replace(/</g,"\\u003c")
 return `<!doctype html><html lang="zh"><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1,viewport-fit=cover"><title>雪夜小屋 · 月下初雪</title><style>*{margin:0}body{background:#100d1c;display:grid;place-items:center;height:100dvh;overflow:hidden}canvas{width:min(100vw,137.142857dvh);image-rendering:pixelated;touch-action:manipulation;cursor:pointer}</style><style>body{height:100vh;height:100dvh}main{position:relative;width:min(100vw,137.142857vh);width:min(100vw,137.142857dvh)}canvas{display:block;width:100%}button,output{position:absolute;border:1px solid #ffcb7c88;border-radius:12px;background:#241527e8;color:#fff1cd;font:clamp(11px,2.8vw,15px)/1.5 sans-serif;padding:3px 10px}button{right:1%;top:1%;cursor:pointer}output{bottom:1%;left:50%;transform:translateX(-50%);width:max-content;max-width:89%;text-align:center;pointer-events:none}</style><style>
${weatherCSS}
</style><main>${weatherControls}<output hidden></output><canvas id=view width=480 height=350 aria-label="圣诞夜，轻点送出一颗心。"></canvas></main><script>`+[keepsake,portrait,petPortrait,drawPet,fullScene].map(fn=>fn.toString()).join("\n")+"\nfullScene(..."+data+")</script></html>"
}
