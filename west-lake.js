const languageParams=new URLSearchParams(location.search);
languageParams.set('view','west-lake-desktop');
if(!languageParams.has('lang'))languageParams.set('lang','en');
let savedLanguage;
try{savedLanguage=localStorage.getItem('stillwater-language');}catch{}
const requestedLanguage=languageParams.get('lang')??savedLanguage;
const locale=requestedLanguage==='en'?'en':'zh-CN';
const chinese=locale==='zh-CN';
const zh={
 "still.water — Four Seasons": "stillwater · 四季",
 "A changing mountain lake with a pagoda and moon bridge": "四季流转的西湖，湖畔有宝塔和月桥",
 "Mirrored camera preview": "镜像摄像头预览",
 "Mirrored live camera thumbnail": "实时镜像摄像头画面",
 "Open widgets": "已打开的小组件",
 "Timer & alarm": "计时器与闹钟",
 "Ready": "就绪",
 "Calendar": "日历",
 "Music": "音乐",
 "Add a Spotify link": "添加 Spotify 链接",
 "Spotify player": "Spotify 播放器",
 "Journal": "日记",
 "Poetry": "诗集",
 "Reading": "阅读记录",
 "Watchlist": "待看清单",
 "← locations": "← 返回景点",
 "Change season": "切换季节",
 "play spring film": "播放春季短片",
 "turn on the night lights": "点亮夜景",
 "tap the gate to light it up · swipe to change seasons": "轻点天门洞点亮夜景 · 滑动切换四季",
 "play seasonal film": "播放当季短片",
 "tap the gate to play the film · swipe to change seasons": "轻点天门洞播放短片 · 滑动切换四季",
 "Heaven’s Gate seasonal film": "天门洞四季短片",
 "night mode on?": "开启夜景？",
 "day mode?": "切回白天？",
 "Great Wall construction animation": "长城建造史动画",
 "see how it was built": "看看长城是怎么建成的",
 "West Lake animations": "西湖互动",
 "boat & flowers": "小船与荷花",
 "moon bridge": "月桥",
 "light pagoda": "点亮宝塔",
 "undo": "撤销",
 "⌂ Home": "⌂ 首页",
 "Timer": "计时器",
 "I’m reading a book": "我的阅读记录",
 "Scenery": "景点",
 "West Lake": "西湖",
 "Great Wall": "长城",
 "Heaven’s Gate": "天门洞",
 "Avatar Mountains": "张家界（阿凡达群山）",
 "Allow camera": "允许使用摄像头",
 "allow camera": "开启摄像头",
 "Air writing": "隔空书写",
 "air write": "隔空书写",
 "Undo last stroke": "撤销上一笔",
 "Clear writing": "清空笔迹",
 "clear": "清空",
 "Seasons": "四季",
 "← →  drag or use arrow keys": "← → 拖动或按方向键切换季节",
 "Close timer": "关闭计时器",
 "Mode": "模式",
 "Countdown": "倒计时",
 "Alarm": "闹钟",
 "Minutes": "分钟",
 "Alarm time": "响铃时间",
 "Save & start": "保存并开始",
 "Cancel": "取消",
 "Calendar & to-dos": "日历与待办",
 "Close calendar": "关闭日历",
 "Previous month": "上个月",
 "Next month": "下个月",
 "New task": "新待办",
 "Add a to-do": "添加待办事项",
 "Add": "添加",
 "Close music": "关闭音乐",
 "Spotify track, album, or playlist link": "Spotify 歌曲、专辑或歌单链接",
 "Load player": "加载播放器",
 "Find music on Spotify ↗": "在 Spotify 查找音乐 ↗",
 "Close writing": "关闭写作",
 "Saved entries": "已保存的条目",
 "+ New entry": "＋ 新建",
 "Paper": "纸张",
 "Ivory": "象牙白",
 "Vintage": "复古",
 "Rose": "玫瑰粉",
 "Sage": "鼠尾草绿",
 "Lilac": "丁香紫",
 "Save": "保存",
 "Title": "标题",
 "Writing": "正文",
 "Begin here…": "从这里开始写…",
 "Close reading": "关闭阅读记录",
 "+ New book": "＋ 添加书籍",
 "Book title": "书名",
 "Current page": "当前页码",
 "Save progress": "保存进度",
 "Close watchlist": "关闭待看清单",
 "Film or show title": "电影或剧集名称",
 "← home": "← 首页",
 "where do you want to go?": "想去哪里？",
 "west lake": "西湖",
 "great wall of china": "万里长城",
 "heaven’s gate": "天门洞",
 "avatar mountains": "张家界（阿凡达群山）",
 "Start using": "开启旅程",
 "spring": "春",
 "summer": "夏",
 "autumn": "秋",
 "winter": "冬",
 "The Great Wall of China winding over mountains in four seasons": "四季中的长城蜿蜒穿过群山",
 "Tianmen Mountain’s natural arch and staircase in four seasons": "四季中的天门洞与通天阶梯",
 "Zhangjiajie’s sandstone pillars rising through mist in four seasons": "四季中的张家界石峰从云雾中拔地而起",
 "Enter fullscreen": "进入全屏",
 "Exit fullscreen": "退出全屏",
 "Waiting for Chrome’s camera…": "正在等待 Chrome 摄像头连接…",
 "Chrome camera disconnected. Keep the Chrome camera tab open.": "Chrome 摄像头已断开，请保持摄像头页面打开。",
 "Chrome camera connected.": "Chrome 摄像头已连接。",
 "Chrome camera connected. Show your hand.": "Chrome 摄像头已连接，请将手伸入画面。",
 "Aim the ring’s center, then pinch to write. You can also drag with your trackpad.": "将圆圈中心移到要写的位置，捏合手指开始书写。也可以用触控板拖动书写。",
 "Drag on the scene to write with your mouse, trackpad, or touch.": "用鼠标、触控板或手指在画面上拖动书写。",
 "Swipe right to left once, then pause.": "从右向左滑动一次，然后停一下。",
 "season swipe": "滑动切换季节",
 "Switch to season swipes": "切换到季节滑动模式",
 "Hand out of view. Hold your hand inside the camera window.": "手已离开画面，请将手移回摄像头画面内。",
 "Hand tracked. Aim with the ring.": "已识别到手，请用圆圈定位。",
 "Hand tracking stopped. Enable the camera to retry.": "手势识别已停止，请重新开启摄像头。",
 "This browser view cannot use the camera. Open still.water in regular Chrome.": "当前预览无法使用摄像头，请在 Chrome 中直接打开 stillwater。",
 "Allow camera access in the browser prompt.": "请在浏览器弹窗中允许访问摄像头。",
 "Camera disconnected.": "摄像头已断开。",
 "camera: on": "摄像头已开启",
 "Turn off camera": "关闭摄像头",
 "Starting camera preview…": "正在启动摄像头预览…",
 "Camera connected. Loading hand tracking…": "摄像头已连接，正在加载手势识别…",
 "Show your index finger in the preview.": "请将食指伸入预览画面。",
 "This preview blocked direct camera access. In Air Writing mode, drag on the scene to write.": "此预览无法直接访问摄像头。可在隔空书写模式下拖动画面书写。",
 "Chrome could not find a camera. Connect a camera and try again.": "Chrome 未找到摄像头，请连接摄像头后重试。",
 "Chrome could not start the camera. Close other apps using it and try again.": "Chrome 无法启动摄像头，请关闭其他占用摄像头的应用后重试。",
 "The camera is on, but hand tracking failed to load. Reopen the local Chrome link and try again.": "摄像头已开启，但手势识别加载失败。请在 Chrome 中重新打开本地链接后重试。",
 "The camera could not start in this browser. Try Chrome.": "当前浏览器无法启动摄像头，请尝试使用 Chrome。",
 "chrome camera": "Chrome 摄像头",
 "Disconnect Chrome camera": "断开 Chrome 摄像头",
 "Enlarge widget": "放大小组件",
 "Shrink widget": "缩小小组件",
 "Time’s up": "时间到了",
 "No to-dos this week": "本周暂无待办",
 "Su": "日",
 "Mo": "一",
 "Tu": "二",
 "We": "三",
 "Th": "四",
 "Fr": "五",
 "Sa": "六",
 "Paste a Spotify track, album, or playlist link.": "请粘贴 Spotify 歌曲、专辑或歌单链接。",
 "Untitled": "无标题",
 "New entry": "新建条目",
 "Browser storage is unavailable. Keep this window open to preserve your draft.": "浏览器存储不可用，请保持此窗口开启，以免丢失草稿。",
 "hide boat & flowers": "隐藏小船和荷花",
 "hide moon bridge": "隐藏月桥",
 "turn off lights": "熄灭宝塔灯光",
 "trace the wave to reveal the boat & flowers": "沿波浪线滑动，唤出小船和荷花",
 "trace the arc to reveal the bridge & mountains": "沿弧线滑动，唤出月桥和远山",
 "tap the pagoda to light its roofs": "轻点宝塔，点亮屋檐",
 "tap the water to ripple · swipe to change seasons": "轻点湖面泛起涟漪 · 滑动切换四季",
 "trace the straight line for cable cars": "沿直线滑动，唤出缆车",
 "tap the marked spots to send avatars flying": "轻点标记，让飞行角色出发",
 "swipe to see seasons": "左右滑动，观赏四季",
 "trace the short line · swipe across for seasons": "沿短线滑动，观看长城建造史 · 横滑切换四季",
 "show cable cars": "唤出缆车",
 "hide cable cars": "隐藏缆车",
 "show flying avatars": "唤出飞行角色",
 "hide avatars": "隐藏飞行角色",
 "video couldn’t play · try again": "视频无法播放，请重试"
};
const tr=text=>chinese?(zh[text]??text):text;
document.documentElement.lang=locale;
document.title=tr(document.title);

const languagePicker=document.querySelector('#language-picker');
const languageBubble=languagePicker.querySelector('.language-bubble');
languagePicker.style.setProperty('--language-position',chinese?'0':'1');
let switchingLanguage=false;
for(const button of languagePicker.querySelectorAll('button')){
 const language=button.dataset.language;
 button.setAttribute('aria-pressed',String(language===locale));
 button.onclick=async()=>{
  if(language===locale||switchingLanguage)return;
  switchingLanguage=true;
  for(const option of languagePicker.querySelectorAll('button')){
   option.setAttribute('aria-pressed',String(option===button));
  }
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&languageBubble.animate){
   const start=chinese?0:100,end=100-start,direction=chinese?1:-1;
   const animation=languageBubble.animate([
    {transform:`translateX(${start}%) scale(1)`},
    {transform:`translateX(${start+direction*40}%) scale(1.36,.86)`,offset:.43},
    {transform:`translateX(${end+direction*3}%) scale(.96,1.04)`,offset:.83},
    {transform:`translateX(${end}%) scale(1)`}
   ],{duration:420,easing:'cubic-bezier(.33,.04,.2,1)',fill:'forwards'});
   await animation.finished.catch(()=>{});
  }
  try{localStorage.setItem('stillwater-language',language);}catch{}
  const url=new URL(location.href);
  url.searchParams.set('lang',language);
  location.replace(url.href);
 };
}
if(chinese){
 for(const root of document.querySelectorAll('main,.pond-intro')){
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
  while(walker.nextNode()){
   const node=walker.currentNode,key=node.data.trim();
   if(Object.hasOwn(zh,key))node.data=node.data.replace(key,zh[key]);
  }
  for(const node of root.querySelectorAll('[aria-label],[placeholder],[alt],[title]')){
   for(const attr of ['aria-label','placeholder','alt','title']){
    if(node.hasAttribute(attr))node.setAttribute(attr,tr(node.getAttribute(attr)));
   }
  }
 }
 const tagline=document.querySelector('.pond-title p');
 const swipe=document.createElement('em');
 swipe.textContent='滑动';
 tagline.replaceChildren('准备好',swipe,'探索中国了吗？');
}
const canvas=document.querySelector('canvas'), ctx=canvas.getContext('2d');
const names=['Spring','Summer','Autumn','Winter'];
const palettes=[
 ['494468','e7b8bf','77939a','233c52','fff1d9','63547e','ec8eaf','ffe1e1'],
 ['10657d','c3e6b9','278377','063644','fff4af','25634b','77c360','daf58b'],
 ['581a38','ef985b','a35c49','3b2132','ffe0a0','753d43','f18436','ffe17a'],
 ['090f29','8eacd2','456180','14263e','e4f6ff','394768','9abbd9','f4fcff']
];
const nav=document.querySelector('nav'), readout=document.querySelector('#readout');
const wrap=n=>((n%4)+4)%4;
let season=0,target=0,drag=null, shown=-1,w,h,dpr;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const buttons=names.map((name,i)=>{
 const b=document.createElement('button');
 b.textContent=tr(name.toLowerCase());
 b.onclick=()=>{settleAirSwipe();const current=Math.round(season);target=current+wrap(i-current+2)-2;};
 nav.append(b);return b;
});
function resize(){
 w=canvas.clientWidth;h=canvas.clientHeight;
 const photographic=document.querySelector('#scenery').value!=='stillwater';
 dpr=photographic?Math.min(.29,460/Math.max(w,1)):Math.min(devicePixelRatio||1,1672/Math.max(w,1),941/Math.max(h,1));
 canvas.width=Math.max(1,Math.ceil(w*dpr));canvas.height=Math.max(1,Math.ceil(h*dpr));
}
new ResizeObserver(resize).observe(canvas);resize();
canvas.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0)return;
 settleAirSwipe();
 canvas.setPointerCapture(e.pointerId);
 drag={id:e.pointerId,x:e.clientX,start:season,base:Math.round(target)};
 target=season;
};
canvas.onpointermove=e=>{
 if(drag?.id===e.pointerId) target=drag.start+(drag.x-e.clientX)/Math.max(110,w*.28);
};
function finish(e,cancel=false){
 if(drag?.id!==e.pointerId)return;
 const dx=drag.x-e.clientX;
 target=cancel||Math.abs(dx)<22?drag.base:drag.base+Math.sign(dx)*Math.max(1,Math.round(Math.abs(dx)/Math.max(110,w*.28)));
 drag=null;
}
canvas.onpointerup=e=>finish(e);
canvas.onpointercancel=e=>finish(e,true);
canvas.onlostpointercapture=e=>finish(e,true);
addEventListener('keydown',e=>{
 if(e.target instanceof HTMLSelectElement)return;
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
 e.preventDefault();
  if(visitorMode&&!stage.hidden)visitNextSeason(e.key==='ArrowRight'?1:-1);
  else target=Math.round(target)+(e.key==='ArrowRight'?1:-1);
 }
});
const rnd=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const lerp=(a,b,t)=>a+(b-a)*t;
function colors(s){
 const n=Math.floor(s), t=s-n;
 return palettes[wrap(n)].map((a,i)=>{
 const b=palettes[wrap(n+1)][i];
 return '#'+[0,2,4].map(p=>Math.round(lerp(parseInt(a.slice(p,p+2),16),parseInt(b.slice(p,p+2),16),t)).toString(16).padStart(2,'0')).join('');
 });
}
const TAU=2*Math.PI;
function path(d,fill,stroke,width=1){
 const p=new Path2D(d);
 if(fill){ctx.fillStyle=fill;ctx.fill(p)}
 if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke(p)}
}
function oval(x,y,rx,ry,color){
 ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,TAU);ctx.fillStyle=color;ctx.fill();
}
function gradient(y1,y2,a,b){
 const g=ctx.createLinearGradient(0,y1,0,y2);g.addColorStop(0,a);g.addColorStop(1,b);return g;
}
function haze(x,y,rx,ry,color,alpha){
 ctx.save();ctx.translate(x,y);ctx.scale(rx,ry);ctx.globalAlpha=alpha;
 const g=ctx.createRadialGradient(0,0,0,0,0,1);
 g.addColorStop(0,color);g.addColorStop(1,color+'00');oval(0,0,1,1,g);ctx.restore();
}
const cliffs=[
 [[-550,110,170],[-290,120,125],[-30,98,158],[235,135,178],[475,105,135]],
 [[-455,160,110],[-205,64,142],[28,86,99],[350,125,167]],
 [[-425,124,150],[-307,92,227],[-244,62,170],[68,78,126],[304,93,243],[389,117,182],[541,135,215]]
];
function mountains(left,right,p,t,snow,visibility){
 if(!visibility)return;
 for(let layer=0;layer<cliffs.length;layer++){
  const peaks=cliffs[layer], base=535-layer*7;
  for(const [x,width,height] of peaks){
   if(x+width<left||x-width>right)continue;
   const y=base-height;
   const shape=`M${x-width} ${base} l${width*.19} ${-height*.16} l${width*.09} ${-height*.28}
    l${width*.18} ${-height*.26} l${width*.16} ${-height*.15} l${width*.21} ${-height*.13}
    l${width*.20} ${-height*.02} l${width*.17} ${height*.08} l${width*.19} ${height*.26}
    l${width*.13} ${height*.38} l${width*.35} ${height*.28}Z`;
   const rock=new Path2D(shape);
   ctx.save();ctx.clip(rock);
   ctx.fillStyle=gradient(y,base,layer===2?p[3]:p[5],p[1]);
   ctx.globalAlpha=visibility*(.48+layer*.17);
   ctx.fillRect(x-width,y,width*2.2,height+7);
   for(let j=0;j<120;j++){
    const r=j+x*17, px=x-width+rnd(r)*width*2, py=y+rnd(r+85)*height;
    ctx.fillStyle=j%3===0?p[4]:j%3===1?p[0]:p[1];
    ctx.globalAlpha=visibility*(.12+rnd(r+5)*.24);
    ctx.fillRect(px,py,1+rnd(r+10)*3,3+rnd(r+20)*28);
   }
   if(snow>0){
    ctx.globalAlpha=visibility*snow*.72;
    ctx.fillStyle=p[7];
    ctx.fillRect(x-width,y,width*2,7);
    for(let j=0;j<40;j++)ctx.fillRect(x-width+rnd(x+j)*width*2,y+rnd(j+x+88)*37,3+rnd(j)*10,1.8);
   }
   ctx.restore();
  }
  for(let j=0;j<4;j++)haze(lerp(left,right,j/3)+Math.sin(t*.12+j)*35,base-21-layer*6,(right-left)*.37,38,p[1],.32*visibility);
 }
}
function seasonalWeight(s,i){return Math.max(0,1-Math.min(wrap(s-i),wrap(i-s)))}
function framing(left,right,top,bottom,p,s,snow){
 for(const side of [-1,1]){
  const root=side<0?left-12:right+12;
  ctx.save();ctx.translate(root,bottom+27);ctx.scale(-side,1);
  path('M-55 5L-34 -87L-13 -99L27 -87L65 -71L116 -48L174 5Z',p[3]);
  for(let j=0;j<70;j++){
   const x=rnd(j+side*9)*175-20, y=-90+x*.46+rnd(j+123)*35;
   if(y<0){
    ctx.fillStyle=p[j%4===0?6:5];
    ctx.fillRect(x,y,3+rnd(j)*24,1+rnd(j+111)*4);
    if(snow>.02){ctx.globalAlpha=snow;ctx.fillStyle=p[7];ctx.fillRect(x,y-2,2+rnd(j)*19,2);ctx.globalAlpha=1}
   }
  }
  ctx.restore();
 }
 const spring=seasonalWeight(s,0), summer=seasonalWeight(s,1), autumn=seasonalWeight(s,2);
 const trunkX=left+Math.min(29,(right-left)*.05);
 const bust=top+(bottom-top)*.34;
 ctx.save();ctx.translate(trunkX,bust);
 path('M-59 227L-44 111L-31 45L-20 -10L-10 -86L-9 -172L9 -175L9 -78L3 -22L-8 40L-21 96L-39 183L-43 227Z',p[3]);
 path('M-12 -30L30 -76L82 -106L108 -146M-2 -56L-24 -99L-46 -117M1 -84L29 -117L53 -132M24 -70L71 -77L105 -98M57 -91L81 -122L86 -145',null,p[3],6);
 if(snow){ctx.globalAlpha=snow*.85;path('M-7 -33L32 -78L82 -109L106 -145M27 -73L70 -80L105 -100',null,p[7],2.8);ctx.globalAlpha=1}
 const clusters=[[33,-115,56,22],[83,-120,48,25],[108,-142,43,23],[64,-83,39,14],[-9,-111,45,23],[-19,-148,57,28]];
 for(const [cx,cy,rx,ry] of clusters){
  for(let j=0;j<110;j++){
   const seed=j+cx*98, a=rnd(seed)*TAU,r=Math.sqrt(rnd(seed+13));
   if(rnd(seed+16)<snow*.87)continue;
   const x=cx+Math.cos(a)*r*rx, y=cy+Math.sin(a)*r*ry;
   ctx.fillStyle=p[j%7===0?7:j%3===0?5:6];
   ctx.globalAlpha=.4+rnd(seed+91)*.58;
   const size=2+rnd(seed+47)*6;
   ctx.fillRect(x,y,size,size*(summer>.5?.48:.63));
  }
 }
 ctx.restore();
 const depth=bottom-560;
 for(let i=0;i<34;i++){
  const x=lerp(left,right,rnd(i+85)), y=560+depth*(.25+rnd(i+11)*.66);
  if(spring+summer>0){
   ctx.globalAlpha=(spring+summer)*.86;
   const size=3+(y-560)/depth*12;
   oval(x,y,size,size*.32,p[5]);
   ctx.fillStyle=p[6];ctx.fillRect(x-size*.48,y-1,size*1.1,1.7);
   if(i%4===0){path(`M${x} ${y}v-7`,null,p[6],1.3);oval(x,y-7,2.8,2.3,p[7]);}
  }
  if(autumn>0){
   ctx.globalAlpha=autumn*.75;ctx.fillStyle=p[i%3===0?7:6];ctx.fillRect(x,y,3+rnd(i)*6,2.2);
  }
  if(snow>0){
   ctx.globalAlpha=snow*.46;ctx.fillStyle=p[7];ctx.fillRect(x,y,8+rnd(i)*18,1.6);
  }
 }
 ctx.globalAlpha=1;
}
function seasonDetails(left,right,bottom,t,summer,autumn,winter){
 const span=right-left, depth=bottom-560;
 ctx.save();
 if(summer>0){
  ctx.globalAlpha=summer;
  for(let j=0;j<31;j++){
   const x=left+span*(.018+.22*rnd(j+27));
   const y=560+depth*(.12+.73*rnd(j+14));
   const tip=x+Math.sin(t*1.4+j)*4;
   const height=12+rnd(j+90)*32;
   path(`M${x} ${y}Q${x-4} ${y-height*.65} ${tip} ${y-height}`,null,j%3?'#527d46':'#a8c167',1.9);
   if(j%5===0)oval(tip,y-height+2,2,5,'#82734b');
  }
  for(let j=0;j<22;j++){
   const x=left+span*rnd(j+125)+Math.sin(t*.61+j)*17;
   const y=550+depth*.57*rnd(j+224)+Math.cos(t*.78+j)*12;
   const pulse=.26+.72*Math.pow(.5+.5*Math.sin(t*2+j),2);
   haze(x,y,15,12,'#dfef8a',summer*pulse*.48);
   ctx.globalAlpha=summer*pulse;
   ctx.fillStyle='#f5ff9d';ctx.fillRect(x,y,3,3);
  }
 }
 if(autumn>0){
  for(let j=0;j<43;j++){
   const progress=(rnd(j+80)+t*(.03+.03*rnd(j)))%1;
   const x=left+span*progress;
   const y=395+rnd(j+93)*depth+Math.sin(progress*TAU+j)*34;
   const size=3+rnd(j+42)*7;
   ctx.globalAlpha=autumn*Math.min(1,progress*9,(1-progress)*9)*(.6+rnd(j+26)*.4);
   ctx.save();ctx.translate(x,y);ctx.rotate(t*.9+j);
   path(`M${-size} 0L0 ${-size*.47}L${size} 0L0 ${size*.43}Z`,['#f7a742','#cb5035','#fadd79'][j%3]);
   ctx.restore();
  }
 }
 if(winter>0){
  for(const side of [-1,1]){
   ctx.save();ctx.translate(side<0?left:right,bottom);ctx.scale(-side,1);
   const crust=`M0 ${-depth*.49}l${span*.055} 7 ${span*.064} 29 ${span*.11} 13 ${span*.12} 47 ${span*.12} ${depth*.4}H0Z`;
   ctx.globalAlpha=winter*.88;
   path(crust,gradient(-depth*.49,0,'#c7deeb','#7397b8'),'#d4eafa',1.6);
   ctx.clip(new Path2D(crust));
   for(let j=0;j<46;j++){
    const x=rnd(j+73)*span*.43,y=-rnd(j+52)*depth*.49;
    ctx.globalAlpha=winter*(.18+rnd(j+19)*.32);
    path(`M${x} ${y}l${5+rnd(j)*35} ${rnd(j+6)*3}l10 -2`,null,j%2?'#edfaff':'#4f769e',1.5);
   }
   ctx.restore();
  }
 }
 ctx.restore();
}
function pagoda(p,snow,isReflection){
 ctx.save();ctx.translate(153,534);
 const lanternLight=visitorMode?pagodaLightAt(performance.now()):0;
 if(visitorMode&&!isReflection){
  pagodaTransform=ctx.getTransform();
  if(!lakeTraces[2].hasAttribute("hidden")){
   const point=pagodaTransform.transformPoint(new DOMPoint(0,-125));
   lakeTraces[2].style.left=point.x/canvas.width*100+'%';
   lakeTraces[2].style.top=point.y/canvas.height*100+'%';
  }
 }
 path('M-88 0L-76 -11H76L93 0Z',p[3],p[1]+'80');
 path('M-63 -12V-22H63V-12Z','#292933',p[1]+'a0');
 for(let i=0;i<4;i++){
  const z=1-i*.17, y=-24-i*42;
  ctx.save();ctx.translate(0,y);ctx.scale(z,1);
  path('M-48 0V-29H48V0Z','#533b3e','#2a2932',2);
  for(let j=-4;j<=4;j++){
   const x=j*10;
   path(`M${x-3} -22h6v17h-6Z`,j%2?p[4]:'#a66f59','#342b33',1.3);
  }
  path('M-51 0H51M-63 -3H63',null,p[4]+'ad',1);
  const roof='M-78 -42Q-55 -28 -25 -47Q-9 -53 0 -69Q10 -53 25 -47Q55 -28 78 -42Q70 -24 48 -24H-48Q-70 -25 -78 -42Z';
  path(roof,gradient(-65,-23,p[5],p[3]),p[1],1.15);
  for(let j=-7;j<=7;j++)path(`M${j*2} ${-65+Math.abs(j)*2}Q${j*5} -43 ${j*9} -28`,null,p[1]+'56',.75);
  const rim='M-76 -40Q-59 -18 0 -25Q59 -18 76 -40';
  path(rim,null,snow>.03?p[7]:p[4]+'9a',1.1+snow*2.5);
  if(lanternLight>0){
   ctx.save();
   ctx.globalAlpha*=lanternLight;
   ctx.lineCap='round';
   path(rim,null,'#ff9b2925',12);
   path(rim,null,'#ffad465c',6);
   path(rim,null,'#ffc467',2.8);
   path(rim,null,'#fff1bb',1.25);
   ctx.restore();
  }
  ctx.restore();
 }
 path('M0 -215V-237M-6 -221H6M-3 -228H3',null,p[4],1.4);
 oval(0,-234,2.6,3.8,p[4]);
 ctx.restore();
}
const pondBlooms=[
 {light:'#ffe2e9',petal:'#ff99be',shade:'#a64473',center:'#ffdd81',pad:'#608c73',leaves:'#304f50',count:7},
 {light:'#c2fbff',petal:'#73bffc',shade:'#3e56a5',center:'#f4f692',pad:'#68b879',leaves:'#266853',count:9},
 {light:'#fff2ad',petal:'#ffc14d',shade:'#cc642b',center:'#c96138',pad:'#b09857',leaves:'#65623d',count:5},
 {light:'#ffffff',petal:'#c5e1fb',shade:'#799abd',center:'#b5d99a',pad:'#b5c9d8',leaves:'#54768f',count:6}
];
function pondFlowers(left,right,top,bottom,t,weights){
 const span=right-left, spread=Math.min(span*.28,348), height=bottom-top;
 const clusters=[[-.69,.83,19],[.71,.77,15],[-.53,.72,11],[.68,.92,26],[-.72,.95,27],[.52,.69,9],[-.21,.88,14]];
 for(let kind=0;kind<pondBlooms.length;kind++){
  const weight=weights[kind];
  if(weight===0)continue;
  const style=pondBlooms[kind];
  for(let j=0;j<clusters.length;j++){
   const [u,v,size]=clusters[j];
   const baseX=u*spread+Math.sin(t*.65+j)*2.2,baseY=top+height*v;
   const [push,bob]=visitRippleMotion(baseX,baseY);
   const x=baseX+push,y=baseY+bob;
   const lift=size*(kind===0?.73:kind===3?.62:.48);
   const bloomY=y-lift+Math.cos(t*.82+j)*1.2;
   const tiltFromWave=visitRippleTilt(baseX,baseY,size*.35,.10);
   ctx.save();ctx.globalAlpha=weight;
   if(tiltFromWave){ctx.translate(x,y);ctx.rotate(tiltFromWave);ctx.translate(-x,-y);}
   oval(x+size*.22,y+size*.18,size*1.13,size*.32,'#172d43');
   oval(x,y,size*1.12,size*.28,style.leaves);
   path(`M${x-size} ${y}Q${x-size*.66} ${y-size*.37} ${x+size*.88} ${y-size*.17}L${x+size*.2} ${y}L${x+size*.94} ${y+size*.12}Q${x-size*.37} ${y+size*.37} ${x-size} ${y}Z`,style.pad);
   path(`M${x} ${y}Q${x-size*.17} ${y-lift*.47} ${x} ${bloomY}`,null,style.leaves,Math.max(1.5,size*.15));
   const tilt=t*.14+j*.71;
   for(let k=0;k<style.count;k++){
    const a=TAU*k/style.count+Math.sin(tilt)*.12;
    const px=x+Math.cos(a)*size*(kind===0?.47:.60);
    const py=bloomY+Math.sin(a)*size*(kind===0?.35:.41);
    const tip=kind===0||kind===1?.34:.23;
    path(`M${x} ${bloomY}Q${px-size*tip} ${py-size*.14} ${px} ${py-size*.23}Q${px+size*tip} ${py-size*.02} ${x} ${bloomY}Z`,k%2?style.petal:style.light,style.shade,1.5);
   }
   oval(x,bloomY,size*.18,size*.13,style.center);
   ctx.fillStyle=style.light;
   ctx.fillRect(x-size*.09,bloomY-size*.13,Math.max(1,size*.08),Math.max(1,size*.08));
   ctx.restore();
  }
 }
}
function bridge(left,right,top,bottom,p,snow,t,visibility,walkTime){
 const span=right-left, height=bottom-top, foot=lerp(top,bottom,.83);
 const radius=Math.min(span*.28,348), rise=height*.54;
 const outer=radius+Math.min(span*.065,58), crown=rise+Math.min(height*.065,64);
 const deckY=foot-crown;
 const end=Math.max(right+12,outer+40);
 const edge=`M${-end} ${foot-20}C${-outer*1.34} ${foot-22} ${-outer*.95} ${deckY} 0 ${deckY} S${outer*1.34} ${foot-22} ${end} ${foot-20}`;
 const arch=`M${-radius} ${foot}C${-radius} ${foot-rise*.55} ${-radius*.55} ${foot-rise} 0 ${foot-rise} S${radius} ${foot-rise*.55} ${radius} ${foot}`;
 const stone=new Path2D(edge+`L${end} ${foot}H${-end}Z`+arch+'Z');
 if(visitorMode)updateLakeMask(visibility>0?stone:null);
 if(!visibility)return;
 ctx.save();
 ctx.globalAlpha=visibility;

 // Fade the near reflection out into the foreground ripples.
 ctx.save();
 ctx.beginPath();ctx.rect(left,foot,span,bottom-foot);ctx.clip();
 ctx.translate(Math.sin(t*.6)*1.4,foot*1.56);ctx.scale(1,-.56);
 ctx.globalAlpha=visibility*(.46);
 ctx.fillStyle=p[3];ctx.fill(stone,'evenodd');
 path(arch,null,p[1],2);
 ctx.restore();
 for(let j=0;j<90;j++){
  const x=lerp(left,right,rnd(j+969)), y=lerp(foot,bottom,rnd(j+774));
  ctx.globalAlpha=visibility*(.15+rnd(j+50)*.12);
  ctx.fillStyle=p[1];ctx.fillRect(x+Math.sin(j+t)*4,y,5+rnd(j+610)*28,1.3);
 }
 ctx.globalAlpha=visibility*(1);

 ctx.save();ctx.clip(stone,'evenodd');
 ctx.fillStyle=gradient(deckY,foot,p[5],p[3]);
 ctx.fillRect(-end,deckY,end*2,foot-deckY);
 const course=Math.max(8,height*.014), block=course*2.65;
 for(let row=0,y=deckY;y<foot;y+=course,row++){
  for(let col=0,x=-end-(row%2)*block/2;x<end;x+=block,col++){
   const seed=row*91+col;
   ctx.globalAlpha=visibility*(.10+rnd(seed+11)*.19);
   ctx.fillStyle=seed%4===0?p[1]:seed%3===0?p[4]:p[3];
   ctx.fillRect(x+1,y+1,block-2,course-2);
   ctx.globalAlpha=visibility*(.30);
   ctx.fillStyle=p[3];ctx.fillRect(x,y,block,1.2);ctx.fillRect(x,y,1,course);
  }
 }
 ctx.restore();

 path(arch,null,p[3],13);
 path(arch,null,p[1]+'bd',4);
 path(edge,null,p[3],6);
 path(edge,null,p[1],2);
 const rail=Math.max(12,height*.024);
 ctx.save();ctx.translate(0,-rail);
 path(edge,null,p[3],4.2);
 path(edge,null,p[1]+'cc',1.5);
 ctx.translate(0,rail*.38);
 path(edge,null,p[1]+'76',1.3);
 ctx.restore();

 const points=[[-end,foot-20],[-outer*1.34,foot-22],[-outer*.95,deckY],[0,deckY],[outer*.95,deckY],[outer*1.34,foot-22],[end,foot-20]];
 function deckPoint(side,q){
  const r=1-q,a=side*3;
  return [0,1].map(d=>r*r*r*points[a][d]+3*r*r*q*points[a+1][d]+3*r*q*q*points[a+2][d]+q*q*q*points[a+3][d]);
 }
 for(let side=0;side<2;side++){
  for(let i=0;i<=15;i++){
   const [x,y]=deckPoint(side,i/15);
   path(`M${x} ${y+2}v${-rail-6}`,null,p[3],4.5);
   path(`M${x-1} ${y}v${-rail-4}`,null,p[1],1.25);
  }
 }
 if(snow>0){
  ctx.save();
  ctx.globalAlpha=visibility*(snow);
  ctx.lineJoin='round';
  ctx.translate(0,3);
  path(edge,null,'#7698ba',13);
  ctx.translate(0,-4);
  path(edge,null,'#bacfe4',9);
  ctx.translate(0,-3);
  path(edge,null,'#f1f9ff',5);
  ctx.translate(0,4-rail);
  ctx.globalAlpha=visibility*(snow*.83);
  path(edge,null,'#dceef9',2.6);
  ctx.restore();
 }
 if(walkTime!==null){
  const coats=['#f8bb79','#eaa6bb','#9bdac8'];
  for(let i=0;i<coats.length;i++){
   const phase=(walkTime/64+i/3)%1;
   const progress=reduced.matches?.34+i*.13:.13+.74*(1-Math.abs(phase*2-1));
   const segment=progress*2,side=segment<1?0:1;
   const [x,y]=deckPoint(side,segment-side);
   const stride=reduced.matches?0:Math.sin(walkTime*6+i*2)*2;
   ctx.save();ctx.translate(x,y+1);
   ctx.fillStyle='#25303e';ctx.fillRect(-4,-4,3,4+stride);ctx.fillRect(1,-4,3,4-stride);
   ctx.fillStyle=coats[i];ctx.fillRect(-4,-14,8,10);ctx.fillRect(-6,-12,2,6);
   ctx.fillStyle='#fae2bf';ctx.fillRect(-2,-19,5,5);
   ctx.fillStyle='#3f3445';ctx.fillRect(-3,-21,7,3);
   ctx.restore();
  }
 }
 ctx.restore();
}
function lanternBoat(top,bottom,t,snow,visibility){
 const x=Math.sin(t*.24)*31, y=lerp(top,bottom,.79)+Math.sin(t*1.3)*2;
 const [push,bob]=visitRippleMotion(x,y);
 ctx.save();ctx.translate(x+push,y+bob);ctx.rotate(visitRippleTilt(x,y,22,.05));ctx.scale(1.7,1.7);
 ctx.globalAlpha=visibility;
 haze(0,10,42,14,'#f2b971',.32);
 for(let j=0;j<14;j++){
  const dy=4+j*1.5, dx=Math.sin(j+t*2)*5;
  ctx.globalAlpha=visibility*(.31-j*.017);
  ctx.fillStyle=j%3?'#eab573':'#fff0ac';
  ctx.fillRect(dx-j*.52,dy,3+j*.55,1.2);
 }
 ctx.globalAlpha=visibility;
 path('M-49 6Q-26 1 -10 6M11 6Q30 5 46 8M-32 11Q-14 8 4 11M8 13Q18 10 33 12',null,'#c6dee58c',1.25);
 path('M-32 -5Q-8 0 32 -7Q23 8 11 8H-16Q-25 6 -32 -5Z','#574047','#171f2d',2.1);
 path('M-30 -5Q-8 0 31 -7M-22 3Q-2 6 23 1',null,'#eac49c',1.65);
 path('M-12 -2V-18M13 -3V-18',null,'#44363d',2);
 haze(1,-13,24,18,'#ffbd65',.48);
 path('M-6 -17Q1 -21 8 -17L6 -9H-4Z','#ffc869','#924c43',1.05);
 path('M-3 -17H5V-10H-3Z','#fff5c7');
 path('M-18 -17Q-11 -26 0 -27Q10 -26 19 -18Q10 -17 1 -18Q-8 -17 -18 -17Z','#78555b','#352e3a',1.15);
 path('M-17 -18Q-8 -25 0 -25Q9 -25 18 -18',null,'#d29a79',1.6);
 if(snow>0){
  ctx.globalAlpha=visibility*snow;
  path('M-16 -20Q-8 -28 0 -27Q10 -27 17 -20',null,'#e9f6ff',3.1);
 }
 ctx.restore();
}
function tree(x,y,size,seed,p,snow){
 ctx.save();ctx.translate(x,y);ctx.scale(size,size);
 path('M0 0Q-8 -26 1 -55Q4 -68 -3 -88M-3 -34Q-23 -50 -34 -57M-1 -45Q15 -53 28 -71M0 -63L-24 -80',null,p[3],3.1);
 const opacity=ctx.globalAlpha;
 for(let i=0;i<102;i++){
  const q=seed+i, a=rnd(q)*TAU,r=Math.sqrt(rnd(q+821)), px=Math.cos(a)*43*r, py=-74+Math.sin(a)*24*r-Math.abs(px)*.045;
  if(snow>.1&&rnd(q+13)<snow*.63)continue;
  const color=[p[5],p[6],p[7]][Math.floor(rnd(q+231)*3)];
  ctx.globalAlpha=opacity*(.36+rnd(q+65)*.53);
  oval(px,py,1+rnd(q+33)*5,.65+rnd(q+71)*2,color);
 }
 ctx.restore();
}
function structures(p,snow,isReflection=false){
 ctx.save();ctx.translate(-123,112);ctx.scale(.80,.80);
 path('M-3 555Q35 536 71 532Q116 511 162 524Q209 515 247 539Q281 549 300 560Z',gradient(520,560,p[5],p[3]),p[1]+'90');
 for(let j=0;j<105;j++){
  const x=25+rnd(j+410)*252,y=546+Math.abs(x-153)*.063+rnd(j+671)*6;
  if(y<560)path(`M${x} ${y}l${2+rnd(j)*8} -1`,null,p[j%2?5:1]+'8c',.7);
 }
 for(const [x,y,size,seed] of [
  [35,550,.61,720],[66,536,1.12,910],[92,544,.73,1240],[112,532,.62,1520],
  [200,536,.82,1790],[224,540,1.26,1040],[247,547,.92,1420],[276,553,.67,1660],
  [12,554,.43,1900],[291,556,.47,2100]
 ]){
  tree(x,y,size,seed,p,snow);
 }
 pagoda(p,snow,isReflection);
 ctx.restore();
}
function characterTexture(left,right,top,bottom,t,p){
 const glyphs=['.','·',':','-','=','≋','+','*'];
 ctx.font='9px monospace';
 for(let row=0,y=564;y<bottom;y+=10,row++){
  const depth=(y-560)/(bottom-560);
  for(let col=0,x=left+3;x<right;x+=11,col++){
   const seed=col+row*283;
   if(rnd(seed+321)>.32+depth*.27)continue;
   const wave=Math.sin(col*.41+row*.8+t*1.1);
   ctx.globalAlpha=(.12+depth*.12)*(.7+wave*.3);
   ctx.fillStyle=p[1];
   ctx.fillText(glyphs[Math.floor(rnd(seed+93)*6)],x+wave*2,y);
  }
 }
 for(let j=0;j<100;j++){
  const x=lerp(left,right,rnd(j+523)), y=lerp(top,546,rnd(j+835));
  ctx.globalAlpha=.12+rnd(j+63)*.18;
  ctx.fillStyle=p[4];
  ctx.fillText(glyphs[j%3===0?6:j%7===0?7:j%3],x,y);
 }
 ctx.globalAlpha=1;
}
const scenePicker=document.querySelector('#scenery');
const sceneLabel=document.querySelector('#scene-label');
const sceneViewport=document.querySelector('.viewport');
const fullscreenButton=document.querySelector('#fullscreen-toggle');
const stage=document.querySelector('main');
fullscreenButton.hidden=!document.fullscreenEnabled;
fullscreenButton.setAttribute('aria-label',tr('Enter fullscreen'));
fullscreenButton.onclick=async()=>{
 try{
  if(document.fullscreenElement)await document.exitFullscreen();
  else await stage.requestFullscreen();
 }catch(error){
  console.warn('Fullscreen unavailable in this browser view.',error);
 }
};
document.addEventListener('fullscreenchange',()=>{
 const active=document.fullscreenElement===stage;
 fullscreenButton.setAttribute('aria-label',active?tr('Exit fullscreen'):tr('Enter fullscreen'));
 fullscreenButton.setAttribute('aria-pressed',String(active));
});
const landscape=canvas.getAttribute('aria-label');
const photoScenes={
 'great-wall':{title:'Great Wall',description:'The Great Wall of China winding over mountains in four seasons',file:'Great Wall Seasons.png'},
 'heavens-gate':{title:'Heaven’s Gate',description:'Tianmen Mountain’s natural arch and staircase in four seasons',file:'Heavens Gate Seasons.png'},
 'avatar-mountains':{title:'Avatar Mountains',description:'Zhangjiajie’s sandstone pillars rising through mist in four seasons',file:'Avatar Mountains Seasons.png'}
};
for(const photo of Object.values(photoScenes)){
 photo.atlas=new Image();
 if(new URLSearchParams(location.search).get('visit')!=='1')photo.atlas.src=encodeURIComponent(photo.file);
}
scenePicker.onchange=()=>{
 const key=scenePicker.value;
 const photo=photoScenes[key];
 if(photo&&!photo.atlas.getAttribute('src'))photo.atlas.src=encodeURIComponent(photo.file);
 sceneLabel.textContent=chinese?tr(photo?.title??'West Lake'):'> '+(key==='stillwater'?'west-lake':key)+'.js';
 sceneViewport.dataset.scene=key;
 canvas.setAttribute('aria-label',tr(photoScenes[key]?.description ?? landscape));
 resize();
};
scenePicker.onchange();

const gateOpenings=Object.fromEntries(['Spring','Summer','Autumn','Winter'].map(name=>{
 const image=new Image();
 image.src=encodeURI('Heavens Gate '+name+' Opening.jpg')+(name==='Autumn'?'?v=2':'');
 return [name.toLowerCase(),image];
}));
function drawPhotoScene(key,s,t,p){
 const {atlas,title}=photoScenes[key];
 const cw=canvas.width,ch=canvas.height;
 ctx.setTransform(1,0,0,1,0,0);
 if(!atlas.complete||!atlas.naturalWidth){
  ctx.fillStyle=p[0];ctx.fillRect(0,0,cw,ch);
  ctx.fillStyle=p[4];ctx.font='13px monospace';ctx.textAlign='center';
  ctx.fillText(chinese?(atlas.complete?tr(title)+'画面加载失败': '正在加载'+tr(title)+'…'):(atlas.complete?title+' artwork could not load.':'Loading '+title+'…'),cw/2,ch/2);
  ctx.textAlign='start';
  return;
 }

 const tileWidth=Math.floor(atlas.naturalWidth/2);
 const tileHeight=Math.floor(atlas.naturalHeight/2);
 const first=wrap(Math.floor(s)), second=wrap(first+1), blend=s-Math.floor(s);
 const drawTile=(index,x,y,width,height)=>{
  const gateOpening=visitorMode&&key==='heavens-gate'?gateOpenings[names[index].toLowerCase()]:null;
  if(gateOpening?.naturalWidth){
   ctx.drawImage(gateOpening,0,0,cw,ch);
   return;
  }
  const sx=(index%2)*tileWidth+1, sy=Math.floor(index/2)*tileHeight+1;
  ctx.drawImage(atlas,sx,sy,tileWidth-2,tileHeight-2,x,y,width,height);
 };
 const drawBlend=(x,y,width,height)=>{
  drawTile(first,x,y,width,height);
  if(blend>0){
   ctx.globalAlpha=blend;
   drawTile(second,x,y,width,height);
   ctx.globalAlpha=1;
  }
 };

 const sourceRatio=tileWidth/tileHeight;
 const viewportRatio=cw/ch;
 // A slight horizontal expansion keeps more of the stairs in wide layouts.
 const displayRatio=Math.min(viewportRatio,sourceRatio*1.24);
 const ratio=Math.max(sourceRatio,displayRatio);
 const portraitWall=key==='great-wall'&&viewportRatio<sourceRatio;
 const photoHeight=Math.max(ch,cw/ratio);
 const photoWidth=Math.max(cw,photoHeight*ratio);
 ctx.save();
 // Sample the photo into a small raster; CSS scales it back up without blending pixels.
 ctx.imageSmoothingEnabled=true;
 const photoX=(cw-photoWidth)*(portraitWall?.98:.5),photoY=(ch-photoHeight)*.21;
 drawBlend(photoX,photoY,photoWidth,photoHeight);
 if(key==='great-wall'){
  if(visitorMode)positionWallTrace(photoX,photoY,photoWidth,photoHeight,cw,ch);
  wallSun(cw,ch,seasonalWeight(s,1));
  wallLandscape(photoX,photoY,photoWidth,photoHeight,s,t);
  wallDrift(cw,ch,s,t);
 }else if(key==='heavens-gate'){
  gateMotion(photoX,photoY,photoWidth,photoHeight,s,t);
  if(visitorMode){
  if(gateOpenings[selectedGateSeason()]?.naturalWidth)drawVisitNight(0,0,cw,ch);
  else drawVisitNight(photoX,photoY,photoWidth,photoHeight);
 }
 }else{
  avatarMotion(photoX,photoY,photoWidth,photoHeight,s,t);
 }
 ctx.restore();
}
function wallSun(cw,ch,summer){
 if(summer===0)return;
 const glow=summer*.94;
 const x=cw*.17,y=ch*.095,r=Math.max(5,Math.min(cw,ch)*.044);
 haze(x,y,r*4.3,r*3.6,'#ffd383',glow*.68);
 haze(x,y,r*2,r*1.6,'#fff1ad',glow*.72);
 ctx.globalAlpha=glow;
 oval(x,y,r,r,'#fff0a3');
 oval(x,y,r*.79,r*.79,'#fff9d3');
 ctx.globalAlpha=summer*.14;
 ctx.fillStyle=gradient(0,ch,'#ffdf85','#ffce7500');
 ctx.fillRect(0,0,cw,ch);
 ctx.globalAlpha=1;
}
const wallGarden=[
 ['#364b2e','#617447','#af6179','#e192ad','#ffd5d7'],
 ['#213e29','#376631','#579046','#7ca64e','#b5ce7a'],
 ['#463b24','#794427','#b96325','#d98d3c','#edbe6d'],
 ['#343c47','#607287','#8fa6bb','#b9cada','#edf6ff']
];
const wallPlantings=[
 [.025,.684,.036],[.095,.662,.024],[.15,.622,.022],[.19,.688,.027],
 [.245,.623,.039],[.3,.662,.034],[.355,.632,.025],[.387,.686,.041],
 [.45,.669,.026],[.475,.718,.034],[.53,.692,.024],[.61,.693,.021],
 [.97,.699,.018],[.976,.751,.026],[.039,.509,.021],[.18,.494,.018]
];
function wallLandscape(left,top,width,height,s,t){
 const base=Math.floor(s), blend=s-base;
 const palette=wallGarden[wrap(base)].map((from,i)=>{
  const to=wallGarden[wrap(base+1)][i];
  return 'rgb('+[1,3,5].map(j=>Math.round(lerp(parseInt(from.slice(j,j+2),16),parseInt(to.slice(j,j+2),16),blend))).join(',')+')';
 });
 const winter=seasonalWeight(s,3), autumn=seasonalWeight(s,2);
 const autumnCycle=(t*.035)%1;
 const shedding=autumn*(.32+.58*Math.sin(autumnCycle*Math.PI)**2);
 for(let i=0;i<wallPlantings.length;i++){
  const [u,v,r]=wallPlantings[i], x=left+u*width,y=top+v*height, size=Math.max(3,r*width);
  const tall=i%3===1, lean=(Math.sin(i*2.7)*.2+Math.sin(t*.9+i)*.09)*size;
  const crown=y-size*(tall?1.05:.56);
  ctx.globalAlpha=1;
  ctx.fillStyle=palette[0];
  ctx.fillRect(Math.round(x),Math.round(crown),Math.max(1,size*.12),y-crown);
  if(autumn+winter>0){
   ctx.globalAlpha=Math.min(1,autumn+winter);
   const twig=palette[0], tip=x+lean;
   path(`M${x} ${y}Q${x} ${crown} ${tip} ${crown-size*.71}M${x} ${crown+size*.25}L${tip-size*.58} ${crown-size*.32}M${x} ${crown+size*.11}L${tip+size*.62} ${crown-size*.42}`,null,twig,Math.max(1,size*.12));
   ctx.globalAlpha=1;
  }
  for(let j=0;j<75;j++){
   const seed=i*114+j, angle=rnd(seed+11)*TAU,d=Math.sqrt(rnd(seed+62));
   const xx=x+lean+Math.cos(angle)*size*d, yy=crown+Math.sin(angle)*size*d*(tall?.71:.51);
   const pixel=Math.max(1,Math.round(size*(.09+rnd(seed+7)*.24)));
   const highlight=rnd(seed+38)+(crown-yy)/size*.43;
   if(rnd(seed+958)<winter*(tall?.48:.19)&&highlight<.58)continue;
   if(tall&&rnd(seed+812)<shedding*.78)continue;
   const ink=Math.min(4,Math.floor(Math.max(0,highlight)*4.2));
   ctx.globalAlpha=.54+rnd(seed+5)*.36;
   ctx.fillStyle=palette[ink];
   ctx.fillRect(Math.round(xx),Math.round(yy),pixel,Math.max(1,Math.round(pixel*.75)));
  }
  if(autumn>0){
   ctx.fillStyle=palette[3];
   for(let j=0;j<4;j++){
    const phase=(t*(.16+j*.018)+rnd(i*43+j))%1;
    const drift=Math.sin(t*1.37+i+j)*size*.45+phase*size*.8;
    ctx.globalAlpha=autumn*Math.sin(phase*Math.PI)*.73;
    ctx.fillRect(Math.round(x+lean+drift),Math.round(crown+phase*size*2.2),1+Math.floor(size*.13),1);
   }
  }
 }
 ctx.globalAlpha=1;
 const route=[[.53,.879],[.61,.877],[.68,.846],[.74,.806],[.81,.75],[.89,.686],[.98,.625]];
 for(const [i,offset,coat] of [
  [0,.07,'#a63f45'],[1,.24,'#3c6c80'],[2,.32,'#b98548'],
  [3,.49,'#638660'],[4,.64,'#895f8d'],[5,.80,'#b8684d'],[6,.92,'#35545d']
 ]){
  const progress=(offset+t*(.025+i%3*.003))%1;
  const v=lerp(.98,.53,progress);
  const section=route.findIndex((point,j)=>j>0&&v<=point[0]);
  const [startY,startX]=route[section-1], [endY,endX]=route[section];
  const u=lerp(startX,endX,(v-startY)/(endY-startY))+(i%3-1)*.015;
  const px=left+width*u, py=top+height*v;
  const pixel=Math.max(1,width*(.0032+v*.0024));
  drawHiker(px,py,pixel,t,i,coat,progress);
 }
}
function drawHiker(px,py,pixel,t,i,coat,progress){
 const stride=Math.sin(t*7+i*2)*pixel*.8;
 ctx.save();ctx.translate(Math.round(px),Math.round(py+Math.abs(stride)*.25));
 ctx.globalAlpha=Math.min(1,progress*16,(1-progress)*16);
 oval(0,0,pixel*2,pixel*.66,'#18192275');
 ctx.fillStyle='#262630';
 ctx.fillRect(-pixel*1.18+stride,-pixel*2.3,pixel*.75,pixel*2.3);
 ctx.fillRect(pixel*.4-stride,-pixel*2.6,pixel*.75,pixel*2.4);
 ctx.fillStyle=coat;ctx.fillRect(-pixel*1.3,-pixel*5.1,pixel*2.6,pixel*3.25);
 ctx.fillStyle='#33262c';ctx.fillRect(-pixel*.95,-pixel*7,pixel*1.9,pixel*.9);
 ctx.fillStyle='#ddb091';ctx.fillRect(-pixel*.79,-pixel*6.2,pixel*1.58,pixel*1.1);
 ctx.restore();
}
function gateMotion(left,top,width,height,s,t){
 const spring=seasonalWeight(s,0), autumn=seasonalWeight(s,2), winter=seasonalWeight(s,3);
 const walkingColors=['#a63742','#526784','#b37b3c','#625688','#45736c'];
 for(let i=0;i<walkingColors.length;i++){
  const progress=(i*.19+.03+t*(.018+i%2*.004))%1;
  const v=lerp(.99,.49,progress), u=lerp(.48,.52,progress)+(i%3-1)*(.010+v*.015);
  const size=Math.max(.8,width*(.002+.004*Math.pow((v-.48)/.51,1.35)));
  drawHiker(left+u*width,top+v*height,size,t,i,walkingColors[i],progress);
 }
 // A few distant birds cross the sunlit opening; most of the motion stays on the steps.
 for(let i=0;i<5;i++){
  const q=(rnd(i+41)+t*.045)%1;
  const x=left+width*(.478+.078*q), y=top+height*(.342+rnd(i+87)*.085)+Math.sin(q*TAU+i)*2;
  const flap=Math.sin(t*6+i*1.9), wing=Math.max(1,width*.007);
  ctx.globalAlpha=Math.min(1,q*9,(1-q)*9)*(.77-winter*.50);
  path(`M${x-wing} ${y+flap*wing*.60}l${wing*.68} ${-flap*wing*.51}l${wing*.32} ${-flap*wing*.09}l${wing*.32} ${flap*wing*.09}l${wing*.68} ${flap*wing*.51}`,null,'#433b44',1);
 }
 ctx.globalAlpha=1;
 for(const [strength,count,rate,colors] of [
  [spring,56,.047,['#f17eac','#ffe3ee']],
  [autumn,73,.078,['#a8422e','#ffb654']],
  [winter,115,.054,['#b7d5eb','#fbfdff']]
 ]){
  if(strength===0)continue;
  const seed=count*13;
  for(let i=0;i<count;i++){
   const depth=rnd(i+seed+953);
   const q=(rnd(i+seed+518)+t*rate*(.55+depth*.85))%1;
   const wind=(rnd(i+seed+927)+t*rate*.24)%1;
   const x=Math.round(left+width*(wind+Math.sin(t*(.65+depth)+i)*(.012+depth*.026)));
   const y=Math.round(top+height*q);
   const size=Math.max(1,Math.round(Math.min(width,height)*(.003+depth*.008)));
   ctx.globalAlpha=strength*Math.min(1,q*10,(1-q)*10)*(.50+depth*.43);
   ctx.fillStyle=colors[1];
   ctx.fillRect(x,y,size,size);
   if(depth>.57){
    const lean=Math.sin(t*2+i)<0?-1:1;
    ctx.fillStyle=colors[0];
    ctx.fillRect(x+lean*size,y+1,size,Math.max(1,size-1));
    if(colors[1]==='#fbfdff')ctx.fillRect(x,y-1,1,size+2);
   }
  }
 }
 ctx.globalAlpha=1;
}
const avatarColors=[
 ['#875377','#ed96bd','#a45b93','#ffd0e5'],
 ['#226776','#64bba6','#26859b','#9ee8cf'],
 ['#a15546','#eba056','#af6e52','#ffce88'],
 ['#3f648e','#a2ccf0','#608ac3','#d7f1ff']
];
function avatarPalette(season){
 const base=Math.floor(season), blend=season-base;
 return avatarColors[wrap(base)].map((from,i)=>{
  const to=avatarColors[wrap(base+1)][i];
  return 'rgb('+[1,3,5].map(j=>Math.round(lerp(parseInt(from.slice(j,j+2),16),parseInt(to.slice(j,j+2),16),blend))).join(',')+')';
 });
}
function avatarMotion(left,top,width,height,s,t){
 const spring=seasonalWeight(s,0),summer=seasonalWeight(s,1);
 const autumn=seasonalWeight(s,2),winter=seasonalWeight(s,3);
 const cw=canvas.width,ch=canvas.height;
 if(summer>0){
  haze(cw*.78,ch*.12,cw*.49,ch*.55,'#ffe698',summer*.36);
  haze(cw*.78,ch*.12,cw*.20,ch*.27,'#fff1ae',summer*.32);
 }
 if(autumn>0)haze(cw*.23,ch*.21,cw*.46,ch*.57,'#ffad6e',autumn*.21);
 for(let i=0;i<6;i++){
  const x=left+width*(.25+i*.13+Math.sin(t*.18+i)*.10);
  const y=top+height*(.38+i*.09+Math.sin(t*.24+i)*.018);
  haze(x,y,width*(.12+i*.008),height*.028,'#d8e8f0',.13+winter*.23);
 }
 for(const [strength,count,ink,fall] of [
  [spring,53,'#ffc2dd',.042],[autumn,63,'#ffb15f',.057],[winter,123,'#eef8ff',.067]
 ]){
  if(strength===0)continue;
  for(let i=0;i<count;i++){
   const seed=i+count*29,d=rnd(seed+211);
   const q=(rnd(seed+57)+t*fall*(.5+d*.75))%1;
   const x=Math.round(cw*((rnd(seed+29)+t*.015)%1)+Math.sin(t*.7+i)*cw*.028);
   const y=Math.round(q*ch);
   const size=Math.max(1,Math.round(Math.min(cw,ch)*(.003+d*.008)));
   ctx.globalAlpha=strength*(.39+d*.47)*Math.min(1,q*9,(1-q)*9);
   ctx.fillStyle=ink;
   ctx.fillRect(x,y,size,size);
   if(d>.68){
    ctx.fillRect(x+(i%2?-1:1)*size,y+1,Math.max(1,size-1),1);
    if(count===123)ctx.fillRect(x,y-1,1,size+2);
   }
  }
 }
 ctx.globalAlpha=1;

 if(!visitorMode||visitEffects.cableAt!==null){
  const cableTime=visitorMode?(reduced.matches?0:(performance.now()-visitEffects.cableAt)/1000):t;
  drawAvatarCableLines(cw,ch,cableTime,winter);
 }
 if(visitorMode&&visitEffects.flyersAt===null)return;
 if(visitorMode)t=reduced.matches?0:(performance.now()-visitEffects.flyersAt)/1000;

 const flyers=[
  {lane:.43,phase:.18,rate:.059,size:.85},
  {lane:.57,phase:.49,rate:.066,size:1.22},
  {lane:.36,phase:.74,rate:.052,size:.60},
  {lane:.67,phase:.82,rate:.061,size:1.08}
 ];
 const colors=avatarPalette(s);
 for(let i=0;i<flyers.length;i++){
  const launch=visitorMode?visitEffects.avatarLaunches[i]:null;
  if(visitorMode&&!launch)continue;
  const age=launch?(performance.now()-launch.at)/1000:t;
  const flightTime=reduced.matches?0:age;
  const {lane,phase,rate,size}=flyers[i];
  const q=(phase+flightTime*rate)%1,direction=i%2?-1:1,u=i%2?1-q:q;
  const x=cw*(-.055+u*1.11);
  const y=ch*(lane+Math.sin(u*TAU+i)*.069+Math.sin(t*1.5+i)*.009);
  const scale=Math.max(.37,Math.min(1.14,Math.min(cw,ch)/220))*size;
  const launchProgress=launch?Math.min(1,flightTime/2.4):1;
  const blend=launchProgress*launchProgress*(3-2*launchProgress);
  drawAvatarFlyer(launch?lerp(launch.x*cw,x,blend):x,launch?lerp(launch.y*ch,y,blend):y,
   scale,direction,flightTime,i,colors,lerp(1,Math.min(1,q*13,(1-q)*13),blend));
 }
}
function drawAvatarCableLines(width,height,t,winter){
 const cable=u=>height*(.55+u*.22+u*(1-u)*.044);
 const spacing=Math.max(9,height*.052);
 const size=Math.max(.60,Math.min(1.16,Math.min(width,height)/160));
 for(let line=0;line<2;line++){
  const offset=(line-.5)*spacing;
  path(`M0 ${cable(0)+offset}Q${width*.5} ${cable(.5)+height*.011+offset} ${width} ${cable(1)+offset}`,null,'#24313bd0',1.15);
  const count=line===0?3:2;
  for(let i=0;i<count;i++){
   const progress=(t*.041+i/count+line*.17+.09)%1;
   const u=line?1-progress:progress;
   const opacity=Math.min(1,progress*14,(1-progress)*14);
   const paint=line?['#426f74','#80b5ad','#b5d3ca']:['#984e49','#db896d','#e7a276'];
   drawAvatarCableCar(width*u,cable(u)+offset,size*(line?1:.83),t+i*.88,winter,opacity,paint);
  }
 }
}
function drawAvatarCableCar(x,y,size,t,winter,opacity,[body,roof,trim]){
 ctx.save();ctx.translate(Math.round(x),Math.round(y));ctx.scale(size,size);
 ctx.globalAlpha=opacity;
 path('M-4 0h8M0 0v5',null,'#2a313b',1.7);
 ctx.translate(0,5);
 ctx.rotate(.12+Math.sin(t*1.85)*.045);
 path('M0 0v5',null,'#293640',1.5);
 path('M-12 9L-8 5H10L14 9V22L10 26H-9L-13 22Z',body,'#2d2b3a',1.2);
 path('M-12 10L-8 6H10L13 10Z',roof);
 path('M-11 11H11V19H-11Z','#2f414c','#ffe2ae',1);
 path('M-10 11H10V13H-10Z','#738b91');
 for(const [side,coat] of [[-1,'#8bbcb7'],[1,'#deb36e']]){
  const px=side*5.3, nod=Math.sin(t*1.6+side)*.35;
  path(`M${px-2.5} 19v-2l2.5 -1.8l2.5 1.8v2Z`,coat);
  oval(px,14.8+nod,1.75,2.05,'#f0bc98');
  path(`M${px-1.5} ${14+nod}h2.5`,null,'#3b302f',1.2);
  ctx.fillStyle='#51424a';ctx.fillRect(px+.4,14.7+nod,.65,.7);
 }
 path('M0 10v10M-10 22H10',null,trim,1.05);
 if(winter>0){
  ctx.globalAlpha=winter*opacity;
  path('M-10 8L-8 5.5H10L12 8',null,'#eaf6ff',1.6);
 }
 ctx.restore();
}
function drawAvatarFlyer(x,y,scale,direction,t,i,[body,wing,rider,highlight],opacity){
 const flap=Math.sin(t*4.4+i*1.2), farTip=-10+flap*7, nearTip=9+flap*9;
 ctx.save();ctx.translate(Math.round(x),Math.round(y));ctx.scale(direction*scale,scale);
 ctx.globalAlpha=opacity;
 path(`M3 -1L-2 ${farTip*.60}L-12 ${farTip}L-21 ${farTip+4}L-11 ${farTip+5}L-3 2Z`,wing,'#26364c',.85);
 path('M-7 0L-15 2L-25 1L-33 -3L-27 3L-16 5L-4 3Z',body,'#253548',.6);
 path('M-12 0Q0 -4 9 -2L16 -4L21 -2L16 0L10 0Q2 5 -10 3Z',body,'#253548',.9);
 path(`M3 0L-4 ${nearTip*.55}L-13 ${nearTip}L-22 ${nearTip-2}L-13 ${nearTip-5}L-7 0Z`,wing,'#26364c',.9);
 path(`M0 1L-11 ${nearTip-3}L-18 ${nearTip-2}`,null,'#d0d3e69a',.9);
 path('M0 -3L1 -9L5 -8L6 -5L9 -4M2 -4L0 0',null,'#23446c',2.1);
 path('M1 -8L5 -6L8 -5M2 -4L0 -1',null,rider,1.4);
 ctx.fillStyle=highlight;ctx.fillRect(1,-11,3,3);
 ctx.fillStyle='#223046';ctx.fillRect(0,-11.4,2.3,1.5);
 ctx.fillStyle='#f9dfa4';ctx.fillRect(16,-2.9,1,1);
 ctx.restore();
}
function wallDrift(width,height,s,t){
 const spring=seasonalWeight(s,0), summer=seasonalWeight(s,1);
 const autumn=seasonalWeight(s,2), winter=seasonalWeight(s,3);
 const size=Math.max(1,Math.round(Math.min(width,height)/230));
 for(const [strength,count,ink,fall] of [
  [spring,20,'#ffd1df',.048],[summer,12,'#f6df96',.011],
  [autumn,35,'#e9a24c',.065],[winter,64,'#f5faff',.064]
 ]){
  if(strength===0)continue;
  ctx.fillStyle=ink;
  for(let j=0;j<count;j++){
   const z=rnd(j+185), phase=(rnd(j+281)+t*fall*(.58+z*.74))%1;
   const x=((rnd(j+985)+t*(.007+z*.008))%1)*width+Math.sin(t*.9+j)*height*.015;
   const y=phase*height;
   const dot=j%9===0?size*1.6:size;
   ctx.globalAlpha=strength*(.27+z*.49)*Math.min(1,phase*12,(1-phase)*12);
   ctx.fillRect(Math.round(x),Math.round(y),Math.round(dot),size);
  }
 }
 ctx.globalAlpha=1;
}
function animate(ms){
 if(stage.hidden)return;
 const t=reduced.matches?0:ms/1000;
 season=lerp(season,target,reduced.matches ? 1 : drag ? .48 : .095);
 if(!drag&&Math.abs(season-target)<.001)season=target;
 const active=wrap(Math.round(season));
 if(shown!==active){
  shown=active;readout.textContent=(chinese?'季节 = ':'season = ')+tr(names[active].toLowerCase())+';';
  buttons.forEach((b,i)=>b.setAttribute('aria-pressed',i===active));
 }
 const p=colors(season), snow=seasonalWeight(season,3), spring=seasonalWeight(season,0), summer=seasonalWeight(season,1), autumn=seasonalWeight(season,2);
 const scale=Math.min(w/600,h/810);
 const horizon=h*.635, left=-w/(2*scale),right=-left, top=560-horizon/scale,bottom=top+h/scale;
 ctx.setTransform(dpr*scale,0,0,dpr*scale,w*dpr/2,(horizon-560*scale)*dpr);
 sceneViewport.toggleAttribute('data-pointillist',scenePicker.value==='stillwater'&&pointillistLake.naturalWidth>0);
 if(scenePicker.value!=='stillwater'){
  drawPhotoScene(scenePicker.value,season,t,p);
  requestAnimationFrame(animate);
  return;
 }
 if(pointillistLake.naturalWidth){
  drawPointillistLake(spring,summer,autumn,snow,t);
  if(visitorMode)drawVisitRipples(ms);
  requestAnimationFrame(animate);
  return;
 }
 ctx.fillStyle=gradient(top,560,p[0],p[1]);ctx.fillRect(left,top,right-left,560-top);
 const my=lerp(top,bottom,.405)+autumn*17-summer*13, mx=-68+summer*9+autumn*8+snow*3;
 if(snow>0){
  ctx.fillStyle='#e1efff';
  for(let j=0;j<55;j++){
   const x=left+(right-left)*rnd(j+644), y=lerp(top,360,rnd(j+581));
   ctx.globalAlpha=snow*(.17+rnd(j+36)*.52);
   ctx.fillRect(x,y,j%10===0?3:1.6,j%10===0?3:1.6);
  }
  ctx.globalAlpha=1;
 }
 haze(mx,my,124,124,p[4],.24);haze(mx,my,66,66,p[4],.24);
 const sunRadius=28+autumn*14+summer*6-snow*7;
 oval(mx,my,sunRadius,sunRadius,p[4]);
 ctx.save();ctx.beginPath();ctx.arc(mx,my,sunRadius,0,TAU);ctx.clip();
 for(let j=-sunRadius;j<sunRadius;j+=3)path(`M${mx-sunRadius} ${my+j}h${sunRadius*2}`,null,p[0]+'47',.7);
 ctx.restore();
 for(let j=0;j<5;j++){
  const x=lerp(left,right,rnd(600+j)), y=lerp(top,560,.32+j*.055);
  haze(x+Math.sin(t*.08+j)*25,y,82+j*16,9+j*1.5,p[4],.05+summer*.08+autumn*.04);
 }
 const bridgeTime=visitorMode&&visitEffects.bridgeAt!==null?(performance.now()-visitEffects.bridgeAt)/1000:null;
 const reveal=visitorMode?(bridgeTime===null?0:reduced.matches?1:Math.min(1,bridgeTime/1.25)):1;
 mountains(left,right,p,t,snow,reveal*reveal*(3-2*reveal));
 ctx.fillStyle=gradient(560,bottom,p[2],p[3]);ctx.fillRect(left,560,right-left,bottom-560);
 haze(-120,574,230,46,p[1],.62);
 for(let j=0;j<90;j++){
  const depth=rnd(j+593), y=560+depth*(bottom-560), spread=12+depth*82;
  const x=mx+(rnd(j+122)*2-1)*spread+Math.sin(t*2+j)*4;
  ctx.globalAlpha=(1-depth)*(.16+summer*.14+autumn*.17);
  ctx.fillStyle=p[4];ctx.fillRect(x,y,2+rnd(j)*8,1.25+depth*.7);
 }
 ctx.globalAlpha=1;
 ctx.save();ctx.beginPath();ctx.rect(left,560,right-left,bottom-560);ctx.clip();
 ctx.translate(Math.sin(t*.75)*2,560*1.64);ctx.scale(1,-.64);
 ctx.globalAlpha=.3;structures(p,snow,true);ctx.restore();
 for(let j=0;j<550;j++){
  const depth=rnd(j+501), y=560+depth*(bottom-560), x=left+rnd(j+192)*(right-left)+Math.sin(t*.7+j)*5*depth;
  path(`M${x} ${y}h${(3+depth*45)*rnd(j+1)}`,null,p[j%5===0?4:1]+(j%5===0?'47':'29'),.6+depth*.65);
 }
 characterTexture(left,right,top,bottom,t,p);
 structures(p,snow);
 for(let j=0;j<5;j++){
  const x=(j-2)*(right-left)*.25+Math.sin(t*.23+j)*75;
  haze(x,550+j*6,(right-left)*.39,17+j*3,p[1],.18);
 }
 framing(left,right,top,bottom,p,season,snow);
 if(!visitorMode||visitEffects.pondAt!==null)seasonDetails(left,right,bottom,t,summer,autumn,snow);
 bridge(left,right,top,bottom,p,snow,t,reveal*reveal*(3-2*reveal),bridgeTime);
 const pondVisibility=visitorMode?lakeRevealAt(visitEffects.pondAt,900):1;
 if(pondVisibility>0){
  pondFlowers(left,right,top,bottom,t,[spring,summer,autumn,snow].map(weight=>weight*pondVisibility));
  lanternBoat(top,bottom,t,snow,pondVisibility);
 }
 for(let j=0;j<110;j++){
  const depth=rnd(j+12), span=right-left;
  const x=left+((rnd(j+88)+t*(.011+depth*.017))%1)*span;
  const y=top+((rnd(j+102)+t*(.017+depth*.027))%1)*(bottom-top);
  ctx.globalAlpha=.25+depth*.56;
  const px=x+Math.sin(t+j)*8;
  const opacity=ctx.globalAlpha;
  if(snow>0){
   ctx.globalAlpha=opacity*snow;
   ctx.fillStyle=p[7];ctx.fillRect(px,y,1+depth*2,1+depth*2);
  }
  if(summer>0 && j%3===0){
   haze(px,y,8,8,p[7],summer*(.1+depth*.15));
  }
  ctx.globalAlpha=opacity*(1-snow);
  if(j%3===0){
   ctx.font=(5+depth*5)+'px monospace';
   ctx.fillStyle=p[j%2?6:7];
   ctx.fillText('+',px,y);
  }else{
   oval(px,y,(.55+depth*1.9)*(1.7-snow*.7),.65+depth*.85,p[j%2?6:7]);
  }
 }
 ctx.globalAlpha=1;
 if(visitorMode)drawVisitRipples(ms);
 requestAnimationFrame(animate);
}
const pointillistLake=new Image();
pointillistLake.src=languageParams.get('view')==='west-lake-desktop'
 ? 'west-lake-panorama.png'
 : 'West%20Lake%20Pointillist.png';
const westLakeWinterArt=new Image();
if(languageParams.get('view')==='west-lake-desktop'){
 westLakeWinterArt.src='west-lake-winter.png';
}
// Waterline and foreground boat traced against the painting's normalized coordinates.
const pointillistWater=new Path2D('M0 .634 L.15 .605 .29 .596 .44 .585 .47 .567 .615 .573 .635 .588 .84 .577 1 .567 V1 H0 Z M.095 .857 L.152 .766 .17 .687 .23 .631 .32 .629 .35 .653 .346 .728 .38 .731 .37 .784 .29 .808 .142 .825 .108 .86 Z');
const panoramaWater=new Path2D('M0 .63 L.115 .56 .169 .638 .29 .609 .48 .588 .51 .57 .57 .58 .67 .59 .79 .565 .82 .607 1 .615 V1 H0 Z M.307 .816 L.337 .718 .357 .655 .416 .639 .438 .659 .432 .727 .452 .736 .444 .781 .392 .81 Z');
const panoramaIce='M.39 .532 Q.449 .519 .482 .464 Q.53 .388 .578 .45 Q.615 .503 .664 .546 M.45 .198 Q.468 .213 .494 .197 M.446 .238 Q.467 .253 .497 .235 M.444 .278 Q.47 .292 .502 .276 M.448 .315 Q.476 .334 .504 .315 M.874 .319 Q.899 .338 .928 .318 M.867 .377 Q.902 .402 .937 .376';
let pointillistSeasonLayers;
function buildPointillistSeasonLayers(){
 const width=pointillistLake.naturalWidth,height=pointillistLake.naturalHeight;
 return ['summer','autumn','winter'].map(name=>{
  const layer=document.createElement('canvas');
  layer.width=width;layer.height=height;
  const brush=layer.getContext('2d');
  brush.drawImage(pointillistLake,0,0);
  if(name==='winter'){
   const sunX=(westLakeDesktop?.670:.799)*width,sunY=(westLakeDesktop?.345:.315)*height;
   const radius=height*.034;
   const patch=document.createElement('canvas');
   patch.width=patch.height=Math.ceil(radius*2);
   const paint=patch.getContext('2d');
   paint.drawImage(pointillistLake,sunX-radius*4.1,sunY-radius,radius*2,radius*2,0,0,patch.width,patch.height);
   const edge=paint.createRadialGradient(radius,radius,radius*.68,radius,radius,radius);
   edge.addColorStop(0,'#fff');
   edge.addColorStop(1,'#fff0');
   paint.globalCompositeOperation='destination-in';
   paint.fillStyle=edge;
   paint.fillRect(0,0,patch.width,patch.height);
   brush.drawImage(patch,sunX-radius,sunY-radius);
  }
  const image=brush.getImageData(0,0,width,height);
  const pixels=image.data;
  for(let y=0;y<height;y++){
   const v=y/height;
   for(let x=0;x<width;x++){
    const u=x/width,i=(y*width+x)*4;
    const r=pixels[i],g=pixels[i+1],b=pixels[i+2];
    const foliage=westLakeDesktop?((v>.28||u<.38||u>.76)&&v<.63):(u<.37||u>.82||v>.31)&&v<.62;
    const overhang=(u<.24&&v<.45)||(u>.83&&v<.42);
    const onBridge=u>.30&&u<.80&&v>.40&&v<.59;
    const isPink=r>g+26&&b>g+8&&r>b*.98;
    const isGreen=g>b*1.32&&g>r*.89;
    const isPlant=(foliage||overhang)&&((isPink&&!onBridge)||isGreen);
    const light=.25*r+.55*g+.2*b;
    if(name==='summer'){
     const gold=isPlant?.79:v>.59?.30:.49;
     const red=r*(1-gold)+(light*1.13+55)*gold;
     const green=g*(1-gold)+(light*.96+30)*gold;
     const blue=b*(1-gold)+(light*.52+10)*gold;
     const luminance=.25*red+.55*green+.20*blue;
     const saturation=1.16;
     pixels[i]=luminance+(red-luminance)*saturation;
     pixels[i+1]=luminance+(green-luminance)*saturation;
     pixels[i+2]=luminance+(blue-luminance)*saturation;
    }else if(name==='autumn'&&isPlant){
     const redLeaf=rnd(i+71)<.46;
     pixels[i]=light*1.16+32;pixels[i+1]=light*(redLeaf?.40:.72)+9;pixels[i+2]=light*.22+9;
    }else if(name==='winter'){
     const frost=isPlant?.64:.28;
     pixels[i]=r*(1-frost)+(light*.79+29)*frost;
     pixels[i+1]=g*(1-frost)+(light*.91+45)*frost;
     pixels[i+2]=b*(1-frost)+(light*.96+64)*frost;
    }
   }
  }
  brush.putImageData(image,0,0);
  return layer;
 });
}
const pointillistIce='M.294 .539 Q.378 .526 .439 .435 Q.505 .371 .58 .417 Q.667 .479 .791 .539 M.366 .139 Q.417 .139 .464 .139 M.368 .174 Q.416 .173 .467 .171 M.369 .218 Q.415 .215 .473 .215 M.374 .267 Q.423 .259 .479 .263';
const westLakeBrushwork=new WeakMap();
function impressionistLayer(source){
 const cached=westLakeBrushwork.get(source);
 if(cached)return cached;
 const width=source.naturalWidth||source.width,height=source.naturalHeight||source.height;
 const painting=document.createElement('canvas');
 painting.width=width;
 painting.height=height;
 const brush=painting.getContext('2d');
 brush.drawImage(source,0,0);
 const pixels=brush.getImageData(0,0,width,height).data;
 // Some browsers report image dimensions before the first decoded frame can be drawn.
 if(pixels[(Math.floor(height/2)*width+Math.floor(width/2))*4+3]===0)return source;
 const spacing=width/207;
 for(let row=0;row*spacing<height;row++){
  const water=row*spacing/height>.60;
  for(let column=0;column*spacing<width;column++){
   const seed=row*191+column;
   const x=(column+.17+rnd(seed+79)*.78)*spacing;
   const y=(row+.09+rnd(seed+249)*.85)*spacing;
   const sx=Math.min(width-1,Math.floor(x));
   const sy=Math.min(height-1,Math.floor(y));
   const sample=(sy*width+sx)*4;
   const r=pixels[sample],g=pixels[sample+1],b=pixels[sample+2];
   const tone=(rnd(seed+901)-.5)*42;
   const weight=.59+rnd(seed+813)*.32;
   const angle=water?(rnd(seed+63)-.5)*.22:(rnd(seed+63)-.5)*2.2;
   brush.save();
   brush.translate(x,y);
   brush.rotate(angle);
   brush.globalAlpha=weight;
   brush.fillStyle=`rgb(${Math.round(r+tone*1.18)},${Math.round(g+tone*.81)},${Math.round(b+tone*.75)})`;
   const length=spacing*(.42+rnd(seed+791)*.56)*(water?1.7:1);
   const breadth=spacing*(.18+rnd(seed+187)*.24);
   brush.beginPath();
   brush.moveTo(-length,-breadth*.46);
   brush.quadraticCurveTo(-length*.21,-breadth*1.29,length*.87,-breadth*.55);
   brush.quadraticCurveTo(length*1.07,0,length*.7,breadth*.52);
   brush.quadraticCurveTo(-length*.27,breadth*.93,-length,breadth*.35);
   brush.closePath();
   brush.fill();
   if(rnd(seed+593)>.55){
    brush.globalAlpha=.2;
    brush.fillStyle='#fff2d2';
    brush.fillRect(-length*.55,-breadth*.63,length*.8,Math.max(1,breadth*.20));
   }
   brush.globalAlpha=.48;
   brush.fillStyle=tone>0?'#ffdbb0':'#394b8d';
   brush.fillRect(length*.25,breadth*.88,Math.max(1,spacing*.15),Math.max(1,breadth*.62));
   brush.restore();
  }
 }
 westLakeBrushwork.set(source,painting);
 return painting;
}
function drawPointillistLake(spring,summer,autumn,winter,t){
 const {width,height}=canvas;
 const scale=Math.max(width/pointillistLake.naturalWidth,height/pointillistLake.naturalHeight);
 const imageWidth=pointillistLake.naturalWidth*scale,imageHeight=pointillistLake.naturalHeight*scale;
 const x=(width-imageWidth)*(westLakeDesktop?.5:.4),y=(height-imageHeight)*(westLakeDesktop?.29:.5);
 ctx.save();
 ctx.setTransform(1,0,0,1,0,0);
 ctx.fillStyle='#090e17';
 ctx.fillRect(0,0,width,height);
 ctx.drawImage(westLakeDesktop?impressionistLayer(pointillistLake):pointillistLake,x,y,imageWidth,imageHeight);
 if(summer||autumn||winter){
  pointillistSeasonLayers??=buildPointillistSeasonLayers();
  [summer,autumn,winter].forEach((weight,index)=>{
   if(!weight)return;
   ctx.globalAlpha=weight;
   const layer=index===2&&westLakeWinterArt.naturalWidth?westLakeWinterArt:pointillistSeasonLayers[index];
   ctx.drawImage(westLakeDesktop?impressionistLayer(layer):layer,x,y,imageWidth,imageHeight);
  });
 }
 ctx.globalAlpha=1;
 driftPaintedBoat(x,y,imageWidth,imageHeight,t,summer+autumn*2+winter*3);
 ctx.setTransform(imageWidth,0,0,imageHeight,x,y);
 if(summer||autumn||spring){
  ctx.save();
  ctx.translate(westLakeDesktop?.670:.799,westLakeDesktop?.345:.315);
  ctx.scale(1,imageWidth/imageHeight);
  const sun=ctx.createRadialGradient(0,0,0,0,0,.125);
  const glow=summer>=Math.max(autumn,spring)?['#fffde2','#ffef9c','#ffd1538c']
   : autumn>=spring?['#ffb765','#ff893b','#ff5a327d']:['#ffe9ed','#ffb9d5','#ff78bc66'];
  sun.addColorStop(0,glow[0]);
  sun.addColorStop(.11,glow[1]);
  sun.addColorStop(.23,glow[2]);
  sun.addColorStop(1,'#ffad3700');
  ctx.globalAlpha=Math.max(summer,autumn*.91,spring*.67);
  ctx.globalCompositeOperation='screen';
  ctx.fillStyle=sun;
  ctx.fillRect(-.125,-.125,.25,.25);
  ctx.restore();
 }
 if(winter&&!westLakeWinterArt.naturalWidth)drawPointillistFrost(winter);
 drawPointillistLotuses(spring,summer,autumn,t);
 if(!reduced.matches){
  for(const [weight,count,pigments] of [
   [spring,90,['#ff95b6','#ffc4dc','#ffe0ed']],
   [summer,30,['#ff91ae','#ffd2dd','#ffeedf']],
   [winter,69,['#bedff8','#f4faff','#e0eafa']],
   [autumn,172,['#dc3c20','#f07127','#feb13a']]
  ]){
   if(!weight)continue;
   ctx.globalAlpha=weight*.92;
   for(let i=0;i<count;i++){
    const depth=rnd(i+919);
    const phase=(rnd(i+82)+t*(.042+depth*.095))%1;
    const wind=Math.sin(t*(.62+depth*.74)+i)*(.009+depth*.056);
    const flakeX=(rnd(i+54)+wind+t*depth*.007+1)%1;
    const flakeY=-.02+phase*1.03;
    const flutter=.48+.52*Math.abs(Math.sin(t*2+i));
    const diameter=pigments[0]==='#bedff8'?.00065+depth*.00155:.0012+depth*.0026;
    const color=pigments[i%3];
    oval(flakeX,flakeY,diameter*flutter,diameter*(westLakeDesktop?2.2:1.5),color);
    if(pigments[0]==='#bedff8'&&depth>.74){
     oval(flakeX,flakeY,diameter*1.45,diameter*.40,color);
     oval(flakeX,flakeY,diameter*.38,diameter*3.15,color);
    }

   }
  }
 }
 ctx.restore();
 if(visitorMode)updatePointillistMask(x,y,imageWidth,imageHeight);
}
let frostDots;
function drawPointillistFrost(weight){
 if(!frostDots){
  const path=document.createElementNS('http://www.w3.org/2000/svg','path');
  path.setAttribute('d',westLakeDesktop?panoramaIce:pointillistIce);
  const length=path.getTotalLength();
  frostDots=Array.from({length:Math.ceil(length*590)},(_,index)=>{
   const point=path.getPointAtLength(Math.min(length,(index+rnd(index+8))/590));
   return [point.x+(rnd(index+71)-.5)*.005,point.y+(rnd(index+89)-.5)*.009];
  });
 }
 const ice=['#8dcff4','#bce7ff','#e7f6fc','#fbfcf6'];
 ctx.globalAlpha=weight*.95;
 frostDots.forEach(([x,y],index)=>{
  const size=.0008+rnd(index+83)*.0014;
  oval(x,y,size,size*(westLakeDesktop?2.3:1.42),ice[index%ice.length]);
 });
}
// Match the painted silhouette, including the rower and the oar.
const panoramaBoat=new Path2D('M.305 .820 L.335 .733 .333 .711 .336 .687 .331 .681 .343 .660 .352 .678 .348 .690 .351 .706 .358 .711 .358 .677 .348 .675 .354 .658 .367 .643 .416 .635 .429 .649 .435 .668 .432 .673 .430 .727 .450 .732 .455 .741 .449 .764 .433 .782 .402 .794 .344 .800 .322 .784 .315 .765 .327 .759 .339 .759 .341 .725 .331 .752 .309 .824 Z');
const lakeBoat=new Path2D('M.095 .841 L.155 .736 .153 .707 .163 .678 .158 .683 .171 .659 .184 .681 .176 .690 .180 .710 .191 .718 .192 .679 .183 .677 .204 .647 .235 .635 .321 .631 .343 .649 .342 .668 .337 .672 .339 .742 .372 .731 .382 .739 .368 .775 .345 .800 .303 .813 .167 .826 .137 .815 .121 .792 Z');
const boatSprite=document.createElement('canvas');
const boatSpriteBrush=boatSprite.getContext('2d');
const boatWater=document.createElement('canvas');
const boatWaterBrush=boatWater.getContext('2d');
let boatPosition=0,boatLastTime=null;
function driftPaintedBoat(x,y,width,height,time,seasonPosition){
 const elapsed=boatLastTime===null?0:Math.max(0,Math.min(.05,time-boatLastTime));
 boatLastTime=time;
 boatPosition=reduced.matches?seasonPosition:lerp(boatPosition,seasonPosition,1-Math.exp(-elapsed/1.65));
 const [left,top,right,bottom]=westLakeDesktop?[.294,.618,.468,.837]:[.082,.612,.397,.858];
 const px=Math.round(x+left*width),py=Math.round(y+top*height);
 const span=Math.min(canvas.width-px,Math.ceil((right-left)*width));
 const depth=Math.min(canvas.height-py,Math.ceil((bottom-top)*height));
 if(px<0||py<0||span<=0||depth<=0)return;
 const shiftX=(boatPosition*.15-.025+Math.sin(time*.18)*.010)*width;
 const shiftY=Math.sin(time*.51)*height*.0015;
 const silhouette=westLakeDesktop?panoramaBoat:lakeBoat;
 const localPath=new Path2D();
 localPath.addPath(silhouette,new DOMMatrix([width,0,0,height,x-px,y-py]));
 if(boatSprite.width!==span||boatSprite.height!==depth){
  boatSprite.width=boatWater.width=span;
  boatSprite.height=boatWater.height=depth;
 }
 boatSpriteBrush.clearRect(0,0,span,depth);
 boatSpriteBrush.save();
 boatSpriteBrush.clip(localPath);
 boatSpriteBrush.drawImage(canvas,px,py,span,depth,0,0,span,depth);
 boatSpriteBrush.restore();

 // Fill just the silhouette with nearby open water. Feather its edge before moving the sprite.
 let waterX=px+span+Math.ceil(width*.016);
 if(waterX+span>canvas.width)waterX=px-span-Math.ceil(width*.016);
 if(waterX<0)return;
 boatWaterBrush.globalCompositeOperation='copy';
 boatWaterBrush.drawImage(canvas,waterX,py,span,depth,0,0,span,depth);
 boatWaterBrush.globalCompositeOperation='destination-in';
 boatWaterBrush.save();
 boatWaterBrush.filter='blur(1.6px)';
 boatWaterBrush.fillStyle='#fff';
 boatWaterBrush.fill(localPath);
 boatWaterBrush.restore();
 ctx.drawImage(boatWater,px,py);
 ctx.drawImage(boatSprite,px+shiftX,py+shiftY);
}
function drawPointillistLotuses(spring,summer,autumn,t){
 const pads=[[.12,.69],[.43,.78],[.51,.91],[.58,.81],[.66,.72],[.72,.91],[.76,.83],[.89,.72],[.93,.91],[.35,.94],[.62,.95],[.84,.87]];
 const extraPads=[[.032,.64],[.067,.81],[.095,.71],[.125,.77],[.153,.65],[.197,.79],[.24,.72],[.32,.80],[.46,.68],[.48,.80],[.52,.74],[.57,.66],[.60,.77],[.70,.68],[.75,.80],[.79,.66],[.86,.74],[.90,.80],[.96,.72],[.045,.69],[.08,.75],[.17,.74],[.22,.70],[.27,.77],[.29,.68],[.47,.75],[.50,.69],[.55,.79],[.58,.72],[.63,.65],[.685,.77],[.74,.67],[.78,.74],[.83,.77],[.87,.69],[.93,.76],[.97,.67]];
 for(const [index,[x,baseY]] of [...pads,...extraPads].entries()){
  const extra=index>=pads.length;
  const opacity=extra?Math.max(summer,spring*.82):Math.max(spring,summer,autumn*.48);
  if(!opacity)continue;
  const driftX=x+Math.sin(t*.58+index)*.004;
  const y=baseY+Math.sin(t*.9+index)*.004;
  const radius=.004+(baseY-.66)*.019;
  ctx.globalAlpha=opacity;
  oval(driftX,y+radius*.69,radius*1.75,radius*.49,summer>spring?'#a38637':'#397c4f');
  for(let petal=0;petal<7;petal++){
   const angle=petal*Math.PI*2/7;
   const color=spring>summer?(petal%2?'#e8619f':'#ffd0e7'):(petal%2?'#ef8e74':'#fff0c8');
   oval(driftX+Math.cos(angle)*radius*.52,y+Math.sin(angle)*radius*.61,radius*.37,radius*.63,color);
  }
  oval(driftX,y,radius*.36,radius*.44,'#ffde7a');
 }
}
function updatePointillistMask(x,y,imageWidth,imageHeight){
 const size='painting '+[canvas.width,canvas.height,x,y,imageWidth,imageHeight].join(' ');
 if(lakeMaskSize===size)return;
 lakeMask??=document.createElement('canvas');
 lakeMaskContext??=lakeMask.getContext('2d',{willReadFrequently:true});
 lakeMask.width=canvas.width;
 lakeMask.height=canvas.height;
 lakeMaskContext.setTransform(imageWidth,0,0,imageHeight,x,y);
 lakeMaskContext.fillStyle='#fff';
 lakeMaskContext.fill(westLakeDesktop?panoramaWater:pointillistWater,'evenodd');
 if(westLakeDesktop){
  panoramaRippleClip=new Path2D();
  panoramaRippleClip.addPath(panoramaWater,new DOMMatrix([imageWidth,0,0,imageHeight,x,y]));
 }
 lakeMaskSize=size;
}
const video=document.querySelector('video');
const cameraView=document.querySelector('.camera-view');
const fingerDot=document.querySelector('.finger');
const cameraButton=document.querySelector('#camera-toggle');
const cameraStatus=document.querySelector('#camera-status');
const hint=document.querySelector('.hint');
let cameraStream=null, detector=null, cameraFrame=0, lastInference=0, lastVideoTime=-1;
let airSwipe=null, cameraAttempt=0;
const SWIPE_SPAN=.17,SWIPE_PAUSE_MS=240;

function settleAirSwipe(){
 if(!airSwipe)return;
 if(!airSwipe.committed)target=airSwipe.base+(airSwipe.delta>=.10?1:0);
 airSwipe=null;
}

function followFinger(x,y,now){
 if(drag)return;
 if(!airSwipe){
  airSwipe={x,y,filteredX:x,filteredY:y,lastX:x,lastY:y,lastMotion:now,base:Math.round(target),delta:0,committed:false};
  return;
 }
 const g=airSwipe;
 g.filteredX=lerp(g.filteredX,x,.60);
 g.filteredY=lerp(g.filteredY,y,.60);
 if(Math.hypot(g.filteredX-g.lastX,g.filteredY-g.lastY)>.009){
  g.lastMotion=now;
  g.lastX=g.filteredX;g.lastY=g.filteredY;
 }
 if(!g.committed){
  // Moving right resets the starting point without changing seasons.
  if(g.filteredX>g.x||Math.abs(g.filteredY-g.y)>.12){
   g.x=g.filteredX;g.y=g.filteredY;
  }
  const leftward=g.x-g.filteredX, vertical=Math.abs(g.y-g.filteredY);
  g.delta=leftward>Math.max(.035,vertical*1.35)?leftward:0;
  target=g.base+Math.min(1,g.delta/SWIPE_SPAN);
  if(g.delta>=SWIPE_SPAN){
   g.committed=true;
   target=g.base+1;
  }
 }
 if(now-g.lastMotion>=SWIPE_PAUSE_MS)settleAirSwipe();
}

const airMode=document.querySelector('#air-mode');
const inkCanvas=document.querySelector('#air-ink'),ink=inkCanvas.getContext('2d');
const penCursor=document.querySelector('#pen-cursor');
const inkControls=document.querySelector('.ink-controls');
const undoInk=document.querySelector('#undo-ink'),clearInk=document.querySelector('#clear-ink');
const inkStrokes=[];
const cameraMode=new URLSearchParams(location.search).get('camera');
const relaySource=cameraMode==='relay';
const thumbnail=document.querySelector('#relay-thumbnail');
const capture=relaySource?document.createElement('canvas'):null;
const captureContext=capture?.getContext('2d',{alpha:false});
if(capture){capture.width=176;capture.height=132;}
let lastThumbnail=0,uploadingThumbnail=false,thumbnailWatch=0;
function sendThumbnail(now){
 if(!captureContext||uploadingThumbnail||now-lastThumbnail<115)return;
 lastThumbnail=now;uploadingThumbnail=true;
 captureContext.drawImage(video,0,0,capture.width,capture.height);
 capture.toBlob(blob=>{
  if(!blob||!cameraStream){uploadingThumbnail=false;return;}
  fetch('/camera-thumbnail',{method:'POST',body:blob})
   .catch(console.error).finally(()=>{uploadingThumbnail=false;});
 },'image/jpeg',.60);
}
function hideThumbnail(){
 clearTimeout(thumbnailWatch);
 thumbnail.hidden=true;thumbnail.removeAttribute('src');
 if(!cameraStream)cameraView.hidden=true;
}

let relayFeed=null,relayTimer=0,relayWatch=0,sendingGesture=false;
function sendGesture(sample){
 if(!relaySource||sendingGesture)return;
 sendingGesture=true;
 fetch('/camera-gestures',{
  method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(sample)
 }).catch(console.error).finally(()=>{sendingGesture=false;});
}
function connectRelay(){
 if(relayFeed)return;
 relayFeed=new EventSource('/camera-gestures');
 cameraStatus.textContent=tr('Waiting for Chrome’s camera…');
 relayFeed.onmessage=e=>{
  const sample=JSON.parse(e.data);
  clearTimeout(relayWatch);
  relayWatch=setTimeout(()=>{
   cameraStatus.textContent=tr('Chrome camera disconnected. Keep the Chrome camera tab open.');
   if(pointerInk===null)liftPen(true);
   settleAirSwipe();
  },1300);
  const label=sample?tr('Chrome camera connected.'):tr('Chrome camera connected. Show your hand.');
  if(cameraStatus.textContent!==label)cameraStatus.textContent=label;
  updateCameraHint();
  if(!thumbnail.hidden){
   fingerDot.hidden=!sample;
   if(sample){
    fingerDot.style.left=(1-sample[0])*100+'%';
    fingerDot.style.top=sample[1]*100+'%';
   }
  }
  if(sample)applyGesture(sample,performance.now());
  else if(pointerInk===null){
   if(writing){if(pinchOrigin)pinchBlocked=true;showLostHand();}
   else settleAirSwipe();
  }
 };
 relayFeed.addEventListener('thumbnail',e=>{
  thumbnail.src='data:image/jpeg;base64,'+e.data;
  thumbnail.hidden=false;video.hidden=true;cameraView.hidden=false;
  clearTimeout(thumbnailWatch);
  thumbnailWatch=setTimeout(hideThumbnail,1600);
 });
 relayFeed.onerror=()=>{
  hideThumbnail();
  cameraStatus.textContent=tr('Waiting for Chrome’s camera…');
  if(pointerInk===null)liftPen(true);
  settleAirSwipe();
 };
}
function disconnectRelay(){
 relayFeed?.close();relayFeed=null;clearTimeout(relayWatch);hideThumbnail();
}
function applyGesture(sample,now){
 if(writing)followWritingGesture(sample);
 else followFinger(1-sample[0],sample[1],now);
}
let writing=false,penPoint=null,penStroke=null,inkWidth=1,inkHeight=1,pointerInk=null;
let pinchOrigin=null,pinchBlocked=false,handSeenAt=0;
function brushOutline(points){
 const outline=new Path2D();
 const px=points.map(({x,y})=>({x:x*inkWidth,y:y*inkHeight}));
 if(px.length===1){
  outline.arc(px[0].x,px[0].y,1.55,0,TAU);
  return outline;
 }
 const centers=px.map((point,i)=>{
  if(i===0||i===px.length-1)return point;
  const a=px[i-1],b=px[i+1];
  return {x:(a.x+point.x*3+b.x)/5,y:(a.y+point.y*3+b.y)/5};
 });
 const left=[],right=[];
 let radius=1.15;
 for(let i=0;i<centers.length;i++){
  const point=centers[i], before=centers[i-1]??point, after=centers[i+1]??point;
  const dx=after.x-before.x,dy=after.y-before.y,step=Math.max(.01,Math.hypot(dx,dy));
  const tilt=Math.abs((dx-dy)/(Math.SQRT2*step));
  radius=lerp(radius,1.15+tilt*1.18+1.1/(1+step*.095),.45);
  const taper=Math.min(1,.30+i*.27,.27+(centers.length-1-i)*.23);
  const nx=-dy/step*radius*taper,ny=dx/step*radius*taper;
  left.push([point.x+nx,point.y+ny]);
  right.push([point.x-nx,point.y-ny]);
 }
 const edge=left.concat(right.reverse());
 const last=edge.at(-1);
 outline.moveTo((last[0]+edge[0][0])/2,(last[1]+edge[0][1])/2);
 for(let i=0;i<edge.length;i++){
  const [x,y]=edge[i],[xx,yy]=edge[(i+1)%edge.length];
  outline.quadraticCurveTo(x,y,(x+xx)/2,(y+yy)/2);
 }
 outline.closePath();
 return outline;
}
function redrawInk(){
 ink.clearRect(0,0,inkWidth,inkHeight);
 ink.lineJoin='round';
 for(const stroke of inkStrokes){
  const brush=brushOutline(stroke);
  ink.strokeStyle='#2c203ba8';
  ink.lineWidth=2.45;
  ink.stroke(brush);
  ink.fillStyle='#fff0c5';
  ink.fill(brush);
 }
 undoInk.disabled=clearInk.disabled=inkStrokes.length===0;
}
function resizeInk(){
 inkWidth=Math.max(1,inkCanvas.clientWidth);inkHeight=Math.max(1,inkCanvas.clientHeight);
 const ratio=Math.min(2,window.devicePixelRatio||1);
 inkCanvas.width=Math.ceil(inkWidth*ratio);inkCanvas.height=Math.ceil(inkHeight*ratio);
 ink.setTransform(ratio,0,0,ratio,0,0);
 redrawInk();
}
new ResizeObserver(resizeInk).observe(inkCanvas);
resizeInk();
function liftPen(hide=false){
 if(hide&&pinchOrigin)pinchBlocked=true;
 penStroke=null;pinchOrigin=null;
 penCursor.dataset.drawing='false';
 if(hide){penPoint=null;penCursor.hidden=true;}
}
function updateCameraHint(){
 const hasTracker=Boolean(detector||relayFeed);
 inkCanvas.dataset.pointerInk=String(writing);
 hint.textContent=writing
  ?(hasTracker?tr('Aim the ring’s center, then pinch to write. You can also drag with your trackpad.'):tr('Drag on the scene to write with your mouse, trackpad, or touch.'))
  :((detector||relayFeed)?tr('Swipe right to left once, then pause.'):tr('← →  drag or use arrow keys'));
}
airMode.onclick=()=>{
 settleAirSwipe();
 writing=!writing;
 pointerInk=null;
 liftPen(true);
 airMode.setAttribute('aria-pressed',String(writing));
 airMode.textContent=writing?tr('season swipe'):tr('air write');
 airMode.setAttribute('aria-label',writing?tr('Switch to season swipes'):tr('Air writing'));
 inkControls.hidden=!writing;
 updateCameraHint();
 if(writing&&!cameraStream&&!relayFeed&&!cameraButton.disabled)cameraButton.click();
};
undoInk.onclick=()=>{liftPen();inkStrokes.pop();redrawInk();};
clearInk.onclick=()=>{liftPen();inkStrokes.length=0;redrawInk();};

function addInkPoint(point){
 if(!penStroke){
  penStroke=[point];
  inkStrokes.push(penStroke);
 }else{
  const previous=penStroke.at(-1);
  if(Math.hypot((point.x-previous.x)*inkWidth,(point.y-previous.y)*inkHeight)<1.1)return;
  penStroke.push(point);
 }
 redrawInk();
}
function pointerInkPoint(event){
 const bounds=inkCanvas.getBoundingClientRect();
 return {
  x:Math.max(0,Math.min(1,(event.clientX-bounds.left)/inkWidth)),
  y:Math.max(0,Math.min(1,(event.clientY-bounds.top)/inkHeight))
 };
}
inkCanvas.onpointerdown=event=>{
 if(inkCanvas.dataset.pointerInk!=='true'||!event.isPrimary||event.button!==0)return;
 liftPen(true);
 pinchBlocked=true;
 pointerInk=event.pointerId;
 inkCanvas.setPointerCapture(pointerInk);
 addInkPoint(pointerInkPoint(event));
};
inkCanvas.onpointermove=event=>{
 if(event.pointerId===pointerInk)addInkPoint(pointerInkPoint(event));
};
inkCanvas.onpointerup=inkCanvas.onpointercancel=inkCanvas.onlostpointercapture=event=>{
 if(event.pointerId===pointerInk){pointerInk=null;liftPen();}
};

function gestureSample(hand){
 const tip=hand[8], thumb=hand[4], wrist=hand[0], middleBase=hand[9];
 const aspect=video.videoWidth/Math.max(1,video.videoHeight)||1;
 const distance=(a,b)=>Math.hypot((a.x-b.x)*aspect,a.y-b.y);
 const pinch=distance(tip,thumb)/Math.max(.024,distance(wrist,middleBase));
 return [tip.x,tip.y,lerp(tip.x,thumb.x,.1),lerp(tip.y,thumb.y,.1),Math.min(8,pinch)];
}
function followWritingHand(hand){
 followWritingGesture(gestureSample(hand));
}
function showLostHand(){
 liftPen();
 penPoint=null;
 penCursor.dataset.lost='true';
 if(!penCursor.style.left){
  penCursor.style.left='50%';
  penCursor.style.top='50%';
 }
 penCursor.hidden=false;
 if(performance.now()-handSeenAt>400&&cameraStatus.textContent!==tr('Hand out of view. Hold your hand inside the camera window.')){
  cameraStatus.textContent=tr('Hand out of view. Hold your hand inside the camera window.');
 }
}
function followWritingGesture([x,y,pinchX,pinchY,pinch]){
 if(pointerInk!==null)return;
 handSeenAt=performance.now();
 if(penCursor.dataset.lost==='true'){
  penCursor.dataset.lost='false';
  cameraStatus.textContent=tr('Hand tracked. Aim with the ring.');
 }
 const openThreshold=.34;
 if(pinch>=openThreshold)pinchBlocked=false;
 let down=!pinchBlocked&&pinch<(pinchOrigin ? .295 : .235);
 if(!down&&pinchOrigin&&pinch<openThreshold)pinchBlocked=true;
 const clamp=n=>Math.max(.004,Math.min(.996,n));
 const hover={x:clamp((.89-x)/.78),y:clamp((y-.11)/.78)};
 const tip={x:1-pinchX,y:pinchY};
 if(down&&pinchOrigin){
  const previous=pinchOrigin.last;
  if(Math.hypot(tip.x-previous.x,tip.y-previous.y)>.105){
   down=false;pinchBlocked=true;
  }
 }
 let point=hover;
 if(down){
  if(!pinchOrigin)pinchOrigin={tip,anchor:penPoint??hover,last:tip};
  const aspect=video.videoWidth/Math.max(1,video.videoHeight)||4/3;
  const scale=Math.min(inkHeight,inkWidth/aspect)*.31;
  point={
   x:clamp(pinchOrigin.anchor.x+(tip.x-pinchOrigin.tip.x)*scale*aspect/inkWidth),
   y:clamp(pinchOrigin.anchor.y+(tip.y-pinchOrigin.tip.y)*scale/inkHeight)
  };
  pinchOrigin.last=tip;
  if(penPoint){
   const distance=Math.hypot((point.x-penPoint.x)*inkWidth,(point.y-penPoint.y)*inkHeight);
   const response=distance<1.25?0:Math.min(.91,.40+distance*.11);
   point={x:lerp(penPoint.x,point.x,response),y:lerp(penPoint.y,point.y,response)};
  }
 }else{
  liftPen();
  if(penPoint)point={x:lerp(penPoint.x,hover.x,.7),y:lerp(penPoint.y,hover.y,.7)};
 }
 penPoint=point;
 penCursor.hidden=false;
 penCursor.style.left=point.x*100+'%';
 penCursor.style.top=point.y*100+'%';
 penCursor.dataset.drawing=String(down);
 if(down)addInkPoint(point);
}

function trackCamera(now){
 if(!relaySource)cameraFrame=requestAnimationFrame(trackCamera);
 if(now-lastInference<(writing?15:38)||video.readyState<2||video.currentTime===lastVideoTime)return;
 lastInference=now;lastVideoTime=video.currentTime;
 try{
  sendThumbnail(now);
  const hand=detector.detectForVideo(video,now).landmarks[0];
  const finger=hand?.[8];
  fingerDot.hidden=!finger;
  if(finger){
   const x=1-finger.x;
   fingerDot.style.left=x*100+'%';
   fingerDot.style.top=finger.y*100+'%';
   sendGesture(gestureSample(hand));
   if(writing)followWritingHand(hand);
   else followFinger(x,finger.y,now);
  }else{
   sendGesture(null);
   if(writing&&pointerInk===null){
    if(pinchOrigin)pinchBlocked=true;
    showLostHand();
   }
   else if(airSwipe&&now-airSwipe.lastMotion>200)settleAirSwipe();
  }
 }catch(error){
  stopCamera(tr('Hand tracking stopped. Enable the camera to retry.'));
  console.error(error);
 }
}

function stopCamera(message=''){
 cameraAttempt++;cameraButton.disabled=false;
 cancelAnimationFrame(cameraFrame);clearInterval(relayTimer);disconnectRelay();
 cameraStream?.getTracks().forEach(track=>track.stop());
 cameraStream=null;
 video.srcObject=null;
 detector?.close();
 detector=null;
 cameraView.hidden=true;fingerDot.hidden=true;
 cameraButton.textContent=tr('allow camera');
 cameraButton.setAttribute('aria-label',tr('Allow camera'));
 cameraButton.setAttribute('aria-pressed','false');
 cameraStatus.textContent=message;
 updateCameraHint();
 liftPen(true);
 settleAirSwipe();
}

cameraButton.onclick=async()=>{
 if(cameraStream||relayFeed){stopCamera();return;}
 if(!navigator.mediaDevices?.getUserMedia){
  cameraStatus.textContent=tr('This browser view cannot use the camera. Open still.water in regular Chrome.');
  return;
 }
 const attempt=++cameraAttempt;
 let phase='camera';
 cameraButton.disabled=true;
 cameraStatus.textContent=tr('Allow camera access in the browser prompt.');
 try{
  const stream=await navigator.mediaDevices.getUserMedia({audio:false,video:true});
  if(attempt!==cameraAttempt){stream.getTracks().forEach(track=>track.stop());return;}
  cameraStream=stream;
  stream.getVideoTracks()[0].addEventListener('ended',()=>stopCamera(tr('Camera disconnected.')),{once:true});
  video.srcObject=stream;
  video.hidden=false;
  cameraView.hidden=false;
  cameraButton.disabled=false;
  cameraButton.textContent=tr('camera: on');
  cameraButton.setAttribute('aria-label',tr('Turn off camera'));
  cameraButton.setAttribute('aria-pressed','true');
  cameraStatus.textContent=tr('Starting camera preview…');
  await video.play();
  if(attempt!==cameraAttempt)return;
  phase='tracker';
  cameraStatus.textContent=tr('Camera connected. Loading hand tracking…');
  const local=['127.0.0.1','localhost'].includes(location.hostname);
  const base=local?'./hand-tracking':'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.21';
  const model=local?base+'/hand_landmarker.task':'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task';
  const loadTracker=async(runtime,modelPath)=>{
   const {FilesetResolver,HandLandmarker}=await import(runtime+'/vision_bundle.mjs');
   const vision=await FilesetResolver.forVisionTasks(new URL(runtime+'/wasm',location.href).href);
   return HandLandmarker.createFromOptions(vision,{
    baseOptions:{modelAssetPath:new URL(modelPath,location.href).href},runningMode:'VIDEO',numHands:1
   });
  };
  let tracker;
  try{tracker=await loadTracker(base,model);}
  catch(error){
   if(!local||attempt!==cameraAttempt)throw error;
   tracker=await loadTracker('https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.21','https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task');
  }
  if(attempt!==cameraAttempt){tracker.close();return;}
  detector=tracker;
  lastInference=0;lastVideoTime=-1;
  cameraStatus.textContent=tr('Show your index finger in the preview.');
  updateCameraHint();
  if(relaySource)relayTimer=setInterval(()=>trackCamera(performance.now()),28);
  else cameraFrame=requestAnimationFrame(trackCamera);
 }catch(error){
  if(attempt!==cameraAttempt)return;
  const messages={
   NotAllowedError:tr('This preview blocked direct camera access. In Air Writing mode, drag on the scene to write.'),
   NotFoundError:tr('Chrome could not find a camera. Connect a camera and try again.'),
   NotReadableError:tr('Chrome could not start the camera. Close other apps using it and try again.')
  };
  if(phase==='tracker'){
   cameraStatus.textContent=tr('The camera is on, but hand tracking failed to load. Reopen the local Chrome link and try again.');
  }else{
   stopCamera(messages[error.name]||tr('The camera could not start in this browser. Try Chrome.'));
  }
  console.error(error);
 }finally{if(attempt===cameraAttempt)cameraButton.disabled=false;}
};
function startPreviewCamera(){
 connectRelay();
 cameraButton.textContent=tr('chrome camera');
 cameraButton.setAttribute('aria-label',tr('Disconnect Chrome camera'));
 cameraButton.setAttribute('aria-pressed','true');
 updateCameraHint();
}
if(cameraMode==='preview'){
 writing=true;
 airMode.textContent=tr('season swipe');
 airMode.setAttribute('aria-label',tr('Switch to season swipes'));
 airMode.setAttribute('aria-pressed','true');
 inkControls.hidden=false;
 startPreviewCamera();
}
addEventListener('pagehide',()=>stopCamera());
const pondIntro=document.querySelector('.pond-intro');
function setupPondTools(){
 const get=id=>document.getElementById(id);
 for(const button of document.querySelectorAll('[data-panel]')){
  button.onclick=()=>{
   const id=button.dataset.panel;
   get(id.replace('-panel','-widget')).hidden=false;
   get(id).showModal();
  };
 }

 for(const widget of document.querySelectorAll('.widget-dock article')){
  const tool=widget.firstElementChild;
  const dismiss=document.createElement('button');
  dismiss.className='widget-dismiss';
  dismiss.type='button';dismiss.textContent='×';
  dismiss.setAttribute('aria-label',chinese?'隐藏'+tool.textContent+'小组件':'Hide '+tool.textContent+' widget');
  dismiss.onclick=()=>{
   widget.hidden=true;
   const selector=tool.dataset.writing
    ? 'footer [data-writing="'+tool.dataset.writing+'"]'
    : 'footer [data-panel="'+tool.dataset.panel+'"]';
   document.querySelector(selector)?.focus();
  };
  widget.append(dismiss);
  const controls=document.createElement('div');controls.className='glass-row';
  for(const [label,delta] of [['−',-24],['+',24]]){
   const button=document.createElement('button');button.type='button';button.textContent=label;
   button.setAttribute('aria-label',delta>0?tr('Enlarge widget'):tr('Shrink widget'));
   button.onclick=()=>{
    const next=Math.max(155,Math.min(stage.clientWidth-30,widget.offsetWidth+delta));
    widget.style.width=next+'px';
   };
   controls.append(button);
  }
  widget.append(controls);
 }
 const clockMode=get('clock-mode'), minutes=get('clock-minutes'), alarm=get('clock-alarm');
 const clockWidget=get('clock-widget-value');
 let deadline=0, ticker, sound;
 clockMode.onchange=()=>{
  const isAlarm=clockMode.value==='alarm';
  get('minutes-field').hidden=minutes.disabled=isAlarm;
  get('alarm-field').hidden=alarm.disabled=!isAlarm;
 };
 function ring(){
  if(!sound||sound.state!=='running')return;
  for(let i=0;i<3;i++){
   const oscillator=sound.createOscillator(),gain=sound.createGain(),start=sound.currentTime+i*.25;
   oscillator.frequency.value=660+i*110;
   gain.gain.setValueAtTime(.14,start);gain.gain.exponentialRampToValueAtTime(.001,start+.22);
   oscillator.connect(gain).connect(sound.destination);oscillator.start(start);oscillator.stop(start+.23);
  }
 }
 function tick(){
  const remaining=Math.max(0,Math.ceil((deadline-Date.now())/1000));
  if(!remaining){
   clearInterval(ticker);deadline=0;
   clockWidget.textContent=tr('Time’s up');
   ring();return;
  }
  const result=Math.floor(remaining/60)+':'+String(remaining%60).padStart(2,'0');
  clockWidget.textContent=result;
 }
 get('clock-form').onsubmit=event=>{
  event.preventDefault();
  const Context=window.AudioContext||window.webkitAudioContext;
  if(Context){try{sound??=new Context();sound.resume().catch(()=>{});}catch{}}
  if(clockMode.value==='alarm'){
   const [hours,min]=alarm.value.split(':').map(Number);
   const when=new Date();when.setHours(hours,min,0,0);
   if(when.getTime()<=Date.now())when.setDate(when.getDate()+1);
   deadline=when.getTime();
  }else deadline=Date.now()+minutes.valueAsNumber*60000;
  clearInterval(ticker);ticker=setInterval(tick,250);tick();get('clock-panel').close();
 };
 get('stop-clock').onclick=()=>{
  clearInterval(ticker);deadline=0;clockWidget.textContent=tr('Ready');
 };

 const dateKey=date=>[date.getFullYear(),date.getMonth()+1,date.getDate()].map(value=>String(value).padStart(2,'0')).join('-');
 let selected=new Date(),month=new Date(selected.getFullYear(),selected.getMonth(),1);
 const days=get('calendar-days'), taskList=get('task-list'), taskForm=get('task-form');
 let tasks={};
 try{tasks=JSON.parse(localStorage.getItem('stillwater-tasks')||'{}')||{};}catch{}
 function save(){
  try{localStorage.setItem('stillwater-tasks',JSON.stringify(tasks));}catch{}
 }
 function renderCalendar(){
  get('month-name').textContent=month.toLocaleDateString(locale,{month:'long',year:'numeric'});
  get('calendar-widget-date').textContent=get('task-date').textContent=selected.toLocaleDateString(locale,{weekday:'short',month:'short',day:'numeric'});
  const week=new Date(selected);
  week.setDate(week.getDate()-(week.getDay()+6)%7);
  const end=new Date(week);end.setDate(end.getDate()+6);
  const short=date=>date.toLocaleDateString(locale,{month:'short',day:'numeric'});
  get('calendar-widget-date').textContent=short(week)+' – '+short(end);
  const weeklyList=get('calendar-widget-value');weeklyList.replaceChildren();
  for(let i=0;i<7;i++){
   const date=new Date(week);date.setDate(date.getDate()+i);
   for(const task of tasks[dateKey(date)]||[]){
    const item=document.createElement('li');
    item.textContent=date.toLocaleDateString(locale,{weekday:'short'})+' · '+task.text;
    if(task.done)item.classList.add('task-done');
    weeklyList.append(item);
   }
  }
  if(!weeklyList.children.length){
   const item=document.createElement('li');item.textContent=tr('No to-dos this week');weeklyList.append(item);
  }
  days.replaceChildren();taskList.replaceChildren();
  for(const day of ['Su','Mo','Tu','We','Th','Fr','Sa']){
   const label=document.createElement('span');label.textContent=tr(day);days.append(label);
  }
  for(let i=0;i<month.getDay();i++)days.append(document.createElement('span'));
  const count=new Date(month.getFullYear(),month.getMonth()+1,0).getDate();
  for(let i=1;i<=count;i++){
   const date=new Date(month.getFullYear(),month.getMonth(),i),key=dateKey(date);
   const button=document.createElement('button');button.textContent=String(i);
   button.setAttribute('aria-label',date.toLocaleDateString(locale));
   button.setAttribute('aria-pressed',String(key===dateKey(selected)));
   if(tasks[key]?.length)button.classList.add('has-tasks');
   button.onclick=()=>{selected=date;renderCalendar();days.querySelector('[aria-pressed="true"]')?.focus();};
   days.append(button);
  }
  const key=dateKey(selected);
  for(const [index,task] of (tasks[key]||[]).entries()){
   const row=document.createElement('li'),label=document.createElement('label'),check=document.createElement('input'),remove=document.createElement('button');
   check.type='checkbox';check.checked=task.done;
   check.onchange=()=>{task.done=check.checked;save();renderCalendar();};
   label.append(check,document.createTextNode(task.text));
   remove.textContent='×';remove.setAttribute('aria-label',(chinese?'删除：':'Delete ')+task.text);
   remove.onclick=()=>{tasks[key].splice(index,1);save();renderCalendar();};
   row.append(label,remove);taskList.append(row);
  }
 }
 function changeMonth(offset){
  month=new Date(month.getFullYear(),month.getMonth()+offset,1);selected=new Date(month);renderCalendar();
 }
 get('previous-month').onclick=()=>changeMonth(-1);
 get('next-month').onclick=()=>changeMonth(1);
 taskForm.onsubmit=event=>{
  event.preventDefault();
  const input=taskForm.querySelector('input'),text=input.value.trim();
  if(!text)return;
  (tasks[dateKey(selected)]??=[]).push({text,done:false});
  input.value='';save();renderCalendar();input.focus();
 };
 renderCalendar();

 get('music-form').onsubmit=event=>{
  event.preventDefault();
  const input=event.currentTarget.querySelector('input'),status=get('music-status');
  const match=input.value.trim().match(/^https:\/\/open\.spotify\.com\/(?:intl-[\w-]+\/)?(track|album|playlist)\/([a-zA-Z0-9]{22})(?:[/?#]|$)/);
  if(!match){status.textContent=tr('Paste a Spotify track, album, or playlist link.');return;}
  const player=get('music-player');
  player.src='https://open.spotify.com/embed/'+match[1]+'/'+match[2];
  player.hidden=false;get('music-widget-hint').hidden=true;status.textContent='';
  get('music-panel').close();
 };
 const writingPanel=get('writing-panel'), writingForm=get('writing-form');
 const writingTitle=get('writing-title'), writingBody=get('writing-body'), writingPaper=get('writing-paper');
 const writingSheet=get('writing-sheet'), writingEntries=get('writing-entries');
 const bookTitle=get('book-title'),bookPage=get('book-page'),bookEntries=get('book-entries');
 const blank={journal:{title:'',body:'',paper:'ivory'},poetry:{title:'',body:'',paper:'vintage'},reading:{title:'',page:''}};
 const records={},selectedEntry={journal:-1,poetry:-1,reading:-1};
 const storageKey=kind=>kind==='reading'?'stillwater-reading':'stillwater-writing-'+kind;
 for(const kind of Object.keys(blank)){
  try{
   const saved=JSON.parse(localStorage.getItem(storageKey(kind))||'null');
   records[kind]=Array.isArray(saved)?saved:saved&&(saved.title||saved.body)?[saved]:[];
  }catch{records[kind]=[];}
  selectedEntry[kind]=records[kind].length-1;
 }
 let activeWriting='journal';
 function entryFor(kind){return records[kind][selectedEntry[kind]]||blank[kind];}
 function renderEntries(kind,select){
  select.replaceChildren();
  for(const [index,entry] of records[kind].entries()){
   const option=document.createElement('option');
   option.value=String(index);option.textContent=entry.title||tr('Untitled');
   select.append(option);
  }
  const add=document.createElement('option');
  add.value='-1';add.textContent=tr('New entry');select.append(add);
  select.value=String(selectedEntry[kind]);
 }
 function saveEntry(kind,entry){
  const index=selectedEntry[kind]===-1?records[kind].length:selectedEntry[kind];
  const next=records[kind].slice();
  next[index]=entry;
  localStorage.setItem(storageKey(kind),JSON.stringify(next));
  records[kind]=next;
  selectedEntry[kind]=index;
 }
 function renderWriting(kind){
  const list=get(kind+'-widget-entries');
  list.replaceChildren();
  for(const [index,entry] of records[kind].entries()){
   const title=document.createElement('button');
   title.type='button';title.textContent=entry.title||tr('Untitled');
   title.onclick=()=>{selectedEntry[kind]=index;openWriting(kind);};
   if(kind==='journal'){list.append(title);continue;}
   const page=document.createElement('div'),body=document.createElement('div');
   page.className='writing-sheet poetry-mini';page.dataset.paper=entry.paper;
   body.textContent=entry.body;
   const lines=entry.body.split('\n').reduce((count,line)=>count+Math.max(1,Math.ceil(line.length/36)),0);
   body.style.fontSize=Math.max(6,Math.min(15,175/lines))+'px';
   page.append(title,body);list.append(page);
  }
 }
 function loadWriting(){
  const entry=entryFor(activeWriting);
  renderEntries(activeWriting,writingEntries);
  writingTitle.value=entry.title;writingBody.value=entry.body;writingPaper.value=entry.paper;
  writingSheet.dataset.paper=entry.paper;
  get('writing-status').textContent='';
 }
 function openWriting(kind){
  activeWriting=kind;
  get('writing-heading').textContent=kind==='poetry'?tr('Poetry'):tr('Journal');
  writingPanel.dataset.kind=kind;
  loadWriting();
  get(kind+'-widget').hidden=false;
  writingPanel.showModal();
 }
 for(const button of document.querySelectorAll('[data-writing]')){
  button.onclick=()=>openWriting(button.dataset.writing);
 }
 writingEntries.onchange=()=>{selectedEntry[activeWriting]=Number(writingEntries.value);loadWriting();};
 get('new-writing').onclick=()=>{selectedEntry[activeWriting]=-1;loadWriting();writingTitle.focus();};
 writingPaper.onchange=()=>{writingSheet.dataset.paper=writingPaper.value;};
 writingForm.onsubmit=event=>{
  event.preventDefault();
  if(!writingTitle.value.trim()&&!writingBody.value.trim())return;
  try{
   saveEntry(activeWriting,{title:writingTitle.value.trim(),body:writingBody.value,paper:writingPaper.value});
   renderWriting(activeWriting);
   writingPanel.close();
  }catch{get('writing-status').textContent=tr('Browser storage is unavailable. Keep this window open to preserve your draft.');}
 };
 for(const kind of ['journal','poetry']){
  if(records[kind].length){get(kind+'-widget').hidden=false;renderWriting(kind);}
 }

 function loadBook(){
  const entry=entryFor('reading');
  renderEntries('reading',bookEntries);
  bookTitle.value=entry.title;bookPage.value=entry.page||'';
  get('reading-status').textContent='';
 }
 function renderBook(){
  const list=get('reading-widget-entries');
  list.replaceChildren();
  for(const [index,entry] of records.reading.entries()){
   const button=document.createElement('button');
   button.type='button';
   button.textContent=entry.title+(entry.page?(chinese?' · 第 '+entry.page+' 页':' · Page '+entry.page):'');
   button.onclick=()=>{selectedEntry.reading=index;loadBook();get('reading-panel').showModal();};
   list.append(button);
  }
 }
 bookEntries.onchange=()=>{selectedEntry.reading=Number(bookEntries.value);loadBook();};
 get('new-book').onclick=()=>{selectedEntry.reading=-1;loadBook();bookTitle.focus();};
 if(records.reading.length)get('reading-widget').hidden=false;
 loadBook();renderBook();
 get('reading-form').onsubmit=event=>{
  event.preventDefault();
  if(!bookTitle.value.trim())return;
  try{
   saveEntry('reading',{title:bookTitle.value.trim(),page:bookPage.value});
   renderBook();get('reading-panel').close();
  }catch{get('reading-status').textContent=tr('Browser storage is unavailable. Keep this window open to preserve your draft.');}
 };
 let watchlist=[];
 try{
  const saved=JSON.parse(localStorage.getItem('stillwater-watchlist')||'[]');
  if(Array.isArray(saved))watchlist=saved;
 }catch{}
 function saveWatchlist(){
  try{localStorage.setItem('stillwater-watchlist',JSON.stringify(watchlist));}catch{}
  renderWatchlist();
 }
 function renderWatchlist(){
  const list=get('watch-items'),widget=get('watch-widget-list');
  list.replaceChildren();widget.replaceChildren();
  for(const [index,item] of watchlist.entries()){
   const row=document.createElement('li'),label=document.createElement('label');
   const check=document.createElement('input'),remove=document.createElement('button');
   check.type='checkbox';check.checked=item.done;
   check.onchange=()=>{item.done=check.checked;saveWatchlist();};
   label.append(check,document.createTextNode(item.title));
   remove.type='button';remove.textContent='×';remove.setAttribute('aria-label',(chinese?'移除：':'Remove ')+item.title);
   remove.onclick=()=>{watchlist.splice(index,1);saveWatchlist();};
   row.append(label,remove);list.append(row);
   const summary=document.createElement('li');summary.textContent=item.title;
   if(item.done)summary.classList.add('task-done');
   widget.append(summary);
  }
 }
 get('watch-form').onsubmit=event=>{
  event.preventDefault();
  const input=get('watch-form').querySelector('input'),title=input.value.trim();
  if(!title)return;
  watchlist.push({title,done:false});input.value='';saveWatchlist();
 };
 if(watchlist.length)get('watch-widget').hidden=false;
 renderWatchlist();
}


const westLakeDesktop=languageParams.get('view')==='west-lake-desktop';
const visitorMode=westLakeDesktop||languageParams.get('visit')==='1';
document.body.classList.toggle('west-lake-desktop',westLakeDesktop);
document.body.classList.toggle('visitor',visitorMode);
const visitMenu=document.querySelector('#visit-menu'),visitTitle=document.querySelector('#visit-title');
const visitInstruction=document.querySelector('#visit-instruction'),visitAction=document.querySelector('#visit-action');
const visitGate=document.querySelector('#visit-gate');
const wallTrace=document.querySelector('#visit-wall-trace');
const visitFilm=document.querySelector('#visit-film');
const visitVideo=visitFilm.querySelector('video');
let visitFilmFrame=0;
const wallButton=document.querySelector('#visit-wall-button');
const gateFilms={
 spring:'Heavens Gate Spring.mp4?v=2',
 summer:'Heavens Gate Summer.mp4?v=2',
 autumn:'Heavens Gate Autumn.mp4',
 winter:'Heavens Gate Winter.mp4?v=2'
};
const selectedGateSeason=()=>names[wrap(Math.round(target))].toLowerCase();
function activateGate(){
 const file=gateFilms[selectedGateSeason()];
 if(file)playVisitFilm(file,'Heaven’s Gate seasonal film',selectedGateSeason());
 else visitToggle('nightAt');
}
// Short, easy-to-reach segment on the foreground steps.
const wallRoute=[[199,311],[218,287],[237,262],[247,246]].map(([x,y])=>[x/292,y/375]);
let wallTraceLayout='',wallTracePoints=[],visitClipStatus='';
function positionWallTrace(x,y,width,height,canvasWidth,canvasHeight){
 const layout=[x,y,width,height,canvasWidth,canvasHeight].join();
 if(layout===wallTraceLayout)return;
 wallTraceLayout=layout;
 wallTracePoints=wallRoute.map(([u,v])=>[(x+u*width)/canvasWidth,(y+v*height)/canvasHeight]);
 wallTrace.setAttribute('viewBox','0 0 '+canvasWidth+' '+canvasHeight);
 wallTrace.setAttribute('preserveAspectRatio','none');
 wallTrace.querySelector('path').setAttribute('d',wallTracePoints.map(([u,v],i)=>(i?'L':'M')+u*canvasWidth+' '+v*canvasHeight).join(' '));
}
function followsWallTrace(start,end){
 if(!wallTracePoints.length)return false;
 const bounds=canvas.getBoundingClientRect();
 const route=wallTracePoints.map(([x,y])=>[x*bounds.width,y*bounds.height]);
 const samples=[start,...start.points,end];
 let matched=0,first=null,last=null;
 for(const sample of samples){
  const x=sample.x-bounds.left,y=sample.y-bounds.top;
  let distance=Infinity,progress=0,length=0;
  for(let i=1;i<route.length;i++){
   const [ax,ay]=route[i-1],[bx,by]=route[i],dx=bx-ax,dy=by-ay;
   const span=Math.hypot(dx,dy);
   const along=Math.max(0,Math.min(1,((x-ax)*dx+(y-ay)*dy)/(span*span)));
   const gap=Math.hypot(x-ax-along*dx,y-ay-along*dy);
   if(gap<distance){distance=gap;progress=length+along*span;}
   length+=span;
  }
  if(distance>25)continue;
  first??=progress;
  last=progress;
  matched++;
 }
 return matched>=2&&matched>=samples.length*.65&&Math.abs(last-first)>=Math.min(38,bounds.height*.064);
}
function closeVisitFilm(restoreFocus=true){
 if(visitFilm.hidden)return;
 visitFilm.hidden=true;
 visitFilm.removeAttribute('data-playing');
 cancelAnimationFrame(visitFilmFrame);
 visitVideo.pause();
 visitFilm.inert=true;
 if(restoreFocus){
  const trigger=scenePicker.value==='heavens-gate'?visitGate:wallButton;
  trigger.focus({preventScroll:true});
 }
}
function watchVisitFilm(){
 if(visitFilm.hidden)return;
 const remaining=visitVideo.duration-visitVideo.currentTime;
 if(visitVideo.ended||remaining<=.045){
  closeVisitFilm();
  return;
 }
 visitFilmFrame=requestAnimationFrame(watchVisitFilm);
}
function playWallFilm(){
 playVisitFilm('Great Wall Construction.mp4','Great Wall construction animation');
}
function playVisitFilm(file,label,gateSeason=null){
 visitFilm.toggleAttribute('data-inline-gate',Boolean(gateSeason));
 visitFilm.toggleAttribute('data-gate-lighting',Boolean(gateOpenings[gateSeason]));
 visitClipStatus='';
 updateVisitPrompt();
 visitVideo.setAttribute('aria-label',tr(label));
 const source=encodeURI(file);
 if(visitVideo.getAttribute('src')!==source)visitVideo.src=source;
 visitVideo.currentTime=0;
 visitVideo.playbackRate=(gateSeason==='summer'||gateSeason==='winter')?1.6:1;
 visitFilm.hidden=false;
 visitFilm.inert=false;
 visitFilm.focus({preventScroll:true});
 cancelAnimationFrame(visitFilmFrame);
 visitFilmFrame=requestAnimationFrame(watchVisitFilm);
 visitVideo.play().catch(error=>{
  if(visitFilm.hidden||error.name==='AbortError')return;
  visitClipStatus=tr('video couldn’t play · try again');
  closeVisitFilm();
  updateVisitPrompt();
 });
}
const cableTrace=document.querySelector('#visit-cable-trace');
const avatarSpots=[...document.querySelectorAll('.avatar-spot')].map(marker=>({
 marker,x:parseFloat(marker.style.left)/100,y:parseFloat(marker.style.top)/100
}));
const lakeControls=document.querySelector('#visit-lake-controls');
const lakeButtons=lakeControls.querySelectorAll('[data-lake-step]');
const lakeUndo=document.querySelector('#visit-lake-undo');
const lakeTraces=['wave','arc','tap'].map(shape=>document.querySelector('#visit-'+shape+'-trace'));
const lakeLabels=['boat & flowers','moon bridge','light pagoda'];
const lakeUndoLabels=['hide boat & flowers','hide moon bridge','turn off lights'];
const lakePrompts=['trace the wave to reveal the boat & flowers','trace the arc to reveal the bridge & mountains','tap the pagoda to light its roofs'];
const visitEffects={swipes:0,lakeHistory:[],pondAt:null,bridgeAt:null,ripple:null,nightAt:null,cableAt:null,flyersAt:null,pagodaLit:false,pagodaStartLight:0,pagodaChangedAt:0,avatarLaunches:[]};
let gateHit=null,pagodaTransform=null,visitPointer=null;
const sceneNames={'stillwater':'west lake','great-wall':'great wall of china','heavens-gate':'heaven’s gate','avatar-mountains':'avatar mountains'};

function updateVisitPrompt(){
 const key=scenePicker.value;
 visitTitle.textContent=tr(sceneNames[key]);
 const seasonName=names[wrap(Math.round(target))].toLowerCase();
 document.querySelector('#visit-season').textContent=tr(seasonName);
 const isLake=key==='stillwater', step=nextLakeEffect();
 visitInstruction.textContent=isLake
  ? tr('tap the water to ripple · swipe to change seasons')
  : key==='avatar-mountains'?(visitEffects.cableAt===null?tr('trace the straight line for cable cars'):visitEffects.avatarLaunches.filter(Boolean).length<avatarSpots.length?tr('tap the marked spots to send avatars flying'):tr('swipe to see seasons')):tr('swipe to see seasons');
 lakeControls.hidden=true;
 lakeUndo.disabled=!visitEffects.lakeHistory.length;
 for(const [index,button] of lakeButtons.entries()){
  const active=visitEffects.lakeHistory.includes(index);
  button.disabled=!active&&index!==step;
  button.textContent=tr(active?lakeUndoLabels[index]:lakeLabels[index]);
  button.setAttribute('aria-pressed',String(active));
  if(index===step)button.setAttribute('aria-current','step');
  else button.removeAttribute('aria-current');
  lakeTraces[index].toggleAttribute("hidden",true);
 }
 const isWall=key==='great-wall';
 wallTrace.toggleAttribute('hidden',!isWall);
 wallButton.hidden=!isWall;
 if(isWall)visitInstruction.textContent=visitClipStatus||tr('trace the short line · swipe across for seasons');
 visitGate.hidden=key!=='heavens-gate';
 const gateSeason=selectedGateSeason();
 if(key==='heavens-gate'&&gateFilms[gateSeason]){
  const lightsInPlace=Boolean(gateOpenings[gateSeason]);
  visitInstruction.textContent=visitClipStatus||tr(lightsInPlace?'tap the gate to light it up · swipe to change seasons':'tap the gate to play the film · swipe to change seasons');
  visitGate.textContent='';
  visitGate.classList.add('gate-marker');
  visitGate.setAttribute('aria-label',tr(lightsInPlace?'turn on the night lights':'play seasonal film'));
  visitGate.removeAttribute('aria-pressed');
 }else{
  visitGate.classList.remove('gate-marker');
  visitGate.removeAttribute('aria-label');
  visitGate.textContent=visitEffects.nightAt===null?tr('night mode on?'):tr('day mode?');
  visitGate.setAttribute('aria-pressed',String(visitEffects.nightAt!==null));
 }
 visitAction.hidden=key!=='avatar-mountains';
 const cable=visitAction.querySelector('[data-effect="cableAt"]'),flyers=visitAction.querySelector('[data-effect="flyersAt"]');
 cableTrace.toggleAttribute('hidden',key!=='avatar-mountains'||visitEffects.cableAt!==null);
 avatarSpots.forEach(({marker},index)=>marker.toggleAttribute('hidden',key!=='avatar-mountains'||visitEffects.cableAt===null||Boolean(visitEffects.avatarLaunches[index])));
 cable.textContent=visitEffects.cableAt===null?tr('show cable cars'):tr('hide cable cars');
 flyers.textContent=visitEffects.flyersAt===null?tr('show flying avatars'):tr('hide avatars');
 cable.setAttribute('aria-pressed',String(visitEffects.cableAt!==null));
 flyers.setAttribute('aria-pressed',String(visitEffects.flyersAt!==null));
}
function visitToggle(effect){
 visitEffects[effect]=visitEffects[effect]===null?performance.now():null;
 if(effect==='flyersAt')visitEffects.avatarLaunches=visitEffects.flyersAt===null?[]:avatarSpots.map(({x,y})=>({x,y,at:visitEffects.flyersAt}));
 updateVisitPrompt();
}
function pagodaLightAt(now){
 const elapsed=reduced.matches?1:Math.min(1,Math.max(0,(now-visitEffects.pagodaChangedAt)/580));
 return lerp(visitEffects.pagodaStartLight,Number(visitEffects.pagodaLit),elapsed*elapsed*(3-2*elapsed));
}
function lakeRevealAt(start,duration){
 if(start===null)return 0;
 const progress=reduced.matches?1:Math.min(1,Math.max(0,(performance.now()-start)/duration));
 return progress*progress*(3-2*progress);
}
function nextLakeEffect(){
 return lakeLabels.findIndex((_,index)=>!visitEffects.lakeHistory.includes(index));
}
function toggleLakeEffect(index,now=performance.now()){
 const history=visitEffects.lakeHistory;
 const position=history.indexOf(index), active=position<0;
 if(active&&index!==nextLakeEffect())return;
 if(active)history.push(index);
 else history.splice(position,1);
 if(index===0)visitEffects.pondAt=active?now:null;
 if(index===1)visitEffects.bridgeAt=active?now:null;
 if(index===2){
  visitEffects.pagodaStartLight=pagodaLightAt(now);
  visitEffects.pagodaLit=active;
  visitEffects.pagodaChangedAt=now;
 }
 updateVisitPrompt();
}
function visitTap(x,y,now){
 const key=scenePicker.value;
 if(key==='stillwater'){
  if(pagodaTransform){
   const point=pagodaTransform.inverse().transformPoint(new DOMPoint(x*canvas.width,y*canvas.height));
   const tier=Math.min(3,Math.max(0,Math.floor((-point.y-12)/42)));
   if((nextLakeEffect()===2||visitEffects.pagodaLit)&&point.y>=-244&&point.y<=-10&&Math.abs(point.x)<=84*(1-tier*.17)){
    toggleLakeEffect(2,now);
    return;
   }
  }
  startVisitRipple(x,y,now);
 }else if(key==='heavens-gate'&&gateHit&&Math.abs(x-gateHit.x)<gateHit.rx&&Math.abs(y-gateHit.y)<gateHit.ry){
  activateGate();
 }else if(key==='avatar-mountains'){
  const index=avatarSpots.findIndex(spot=>Math.hypot((spot.x-x)*w,(spot.y-y)*h)<=32);
  if(visitEffects.cableAt===null||index<0||visitEffects.avatarLaunches[index])return;
  visitEffects.flyersAt??=now;
  visitEffects.avatarLaunches[index]={x,y,at:now};
  updateVisitPrompt();
 }
}
function visitNextSeason(direction){
 visitClipStatus='';
 target=Math.round(target)+direction;
 visitEffects.swipes++;
 updateVisitPrompt();
}
function isMoonSwipe(start,end,points){
 const span=end.x-start.x;
 if(Math.abs(span)<Math.max(65,Math.min(125,w*.2)))return false;
 if(Math.abs(end.y-start.y)>Math.abs(span)*.45)return false;
 const minimumRise=Math.max(24,Math.abs(span)*.19);
 let left=false,middle=false,right=false,lastProgress=0;
 for(const point of points){
  const progress=(point.x-start.x)/span;
  if(progress<lastProgress-.17||progress>1.18)return false;
  lastProgress=Math.max(lastProgress,progress);
  const rise=lerp(start.y,end.y,progress)-point.y;
  if(progress>=.12&&progress<=.43&&rise>minimumRise*.45)left=true;
  if(progress>=.35&&progress<=.65&&rise>minimumRise)middle=true;
  if(progress>=.57&&progress<=.88&&rise>minimumRise*.45)right=true;
 }
 return left&&middle&&right;
}
function isWaveSwipe(start,end,points){
 const span=end.x-start.x;
 if(Math.abs(span)<Math.max(65,Math.min(125,w*.2)))return false;
 if(Math.abs(end.y-start.y)>Math.abs(span)*.45)return false;
 const amplitude=Math.max(13,Math.abs(span)*.085);
 let first=0,lastProgress=0;
 for(const point of points){
  const progress=(point.x-start.x)/span;
  if(progress<lastProgress-.17||progress>1.18)return false;
  lastProgress=Math.max(lastProgress,progress);
  const rise=lerp(start.y,end.y,progress)-point.y;
  if(progress>=.1&&progress<=.48&&Math.abs(rise)>=amplitude)first=Math.sign(rise);
  if(progress>=.52&&progress<=.93&&first&&rise*first<=-amplitude)return true;
 }
 return false;
}
function followsCableTrace(start,end){
 if(visitEffects.cableAt!==null)return false;
 const bounds=canvas.getBoundingClientRect();
 const position=point=>({x:(point.x-bounds.left)/bounds.width,y:(point.y-bounds.top)/bounds.height});
 const a=position(start),b=position(end);
 if(Math.min(a.x,b.x)>.37||Math.max(a.x,b.x)<.63)return false;
 return [start,...start.points,end].every(point=>{
  const {x,y}=position(point);
  return Math.abs(y-(.58+(x-.2)*.13/.6))*bounds.height<36;
 });
}
function setupVisitor(){
 wallButton.onclick=playWallFilm;
 visitVideo.onplaying=()=>{if(!visitFilm.hidden)visitFilm.setAttribute('data-playing','');};
 document.querySelector('#visit-film-undo').onclick=()=>closeVisitFilm();
 visitVideo.onended=()=>closeVisitFilm();
 visitVideo.ontimeupdate=()=>{
  if(!visitFilm.hidden&&visitVideo.duration-visitVideo.currentTime<=.045)closeVisitFilm();
 };
 document.addEventListener('keydown',event=>{
  if(event.key==='Escape'&&!visitFilm.hidden){event.stopPropagation();closeVisitFilm();}
 });
 for(const button of lakeButtons)button.onclick=()=>toggleLakeEffect(Number(button.dataset.lakeStep)-1);
 lakeUndo.onclick=()=>{
  if(visitEffects.lakeHistory.length)toggleLakeEffect(visitEffects.lakeHistory.at(-1));
 };
 let wheelDistance=0,lastWheel=0,wheelLocked=false;
 canvas.addEventListener('wheel',event=>{
  if(stage.hidden||!visitFilm.hidden||Math.abs(event.deltaX)<=Math.abs(event.deltaY))return;
  event.preventDefault();
  const now=performance.now();
  if(now-lastWheel>180){wheelLocked=false;wheelDistance=0;}
  lastWheel=now;
  if(wheelLocked)return;
  wheelDistance+=event.deltaX;
  if(Math.abs(wheelDistance)>=26){wheelLocked=true;visitNextSeason(Math.sign(wheelDistance));}
 },{passive:false});
 document.querySelector('#visit-season').onclick=()=>visitNextSeason(1);

 canvas.onpointerdown=e=>{
  if(!visitFilm.hidden||!e.isPrimary||e.button!==0)return;
  visitPointer={id:e.pointerId,x:e.clientX,y:e.clientY,points:[],travel:0};
  canvas.setPointerCapture(e.pointerId);
 };
 canvas.onpointermove=e=>{
  if(visitPointer?.id!==e.pointerId)return;
  const last=visitPointer.points.at(-1)??visitPointer;
  if(Math.hypot(e.clientX-last.x,e.clientY-last.y)<4)return;
  visitPointer.points.push({x:e.clientX,y:e.clientY});
  visitPointer.travel=Math.max(visitPointer.travel,Math.hypot(e.clientX-visitPointer.x,e.clientY-visitPointer.y));
 };
 canvas.onpointerup=e=>{
  if(visitPointer?.id!==e.pointerId)return;
  const start=visitPointer;
  const dx=e.clientX-start.x,dy=e.clientY-start.y;
  visitPointer=null;
  const end={x:e.clientX,y:e.clientY},step=nextLakeEffect();
  if(scenePicker.value==='stillwater'&&!pointillistLake.naturalWidth&&step===0&&isWaveSwipe(start,end,start.points)){
   toggleLakeEffect(0);
  }else if(scenePicker.value==='stillwater'&&!pointillistLake.naturalWidth&&step===1&&isMoonSwipe(start,end,start.points)){
   toggleLakeEffect(1);
  }else if(scenePicker.value==='great-wall'&&followsWallTrace(start,end)){
   playWallFilm();
  }else if(scenePicker.value==='avatar-mountains'&&followsCableTrace(start,end)){
   visitToggle('cableAt');
  }else if(Math.abs(dx)>=35&&Math.abs(dx)>Math.abs(dy)*1.2){
   if(scenePicker.value==='stillwater'){
    const bounds=canvas.getBoundingClientRect();
    startVisitRipple((start.x-bounds.left)/bounds.width,(start.y-bounds.top)/bounds.height);
   }
   visitNextSeason(dx<0?1:-1);
  }else if(Math.max(start.travel,Math.hypot(dx,dy))<18){
   const bounds=canvas.getBoundingClientRect();
   visitTap((e.clientX-bounds.left)/bounds.width,(e.clientY-bounds.top)/bounds.height,performance.now());
  }
 };
 canvas.onpointercancel=canvas.onlostpointercapture=()=>{visitPointer=null;};
 visitGate.onclick=activateGate;
 for(const button of visitAction.querySelectorAll('button'))button.onclick=()=>visitToggle(button.dataset.effect);
 for(const button of visitMenu.querySelectorAll('[data-location]')){
  button.onclick=()=>{
   Object.assign(visitEffects,{swipes:0,lakeHistory:[],pondAt:null,bridgeAt:null,ripple:null,nightAt:null,cableAt:null,flyersAt:null,pagodaLit:false,pagodaStartLight:0,pagodaChangedAt:0,avatarLaunches:[]});
   closeVisitFilm(false);visitClipStatus='';
   gateHit=null;pagodaTransform=null;season=target=0;
   scenePicker.value=button.dataset.location;scenePicker.onchange();
   stopPondIntro();
   pondIntro.hidden=true;stage.hidden=false;resize();
   updateVisitPrompt();requestAnimationFrame(animate);
   document.querySelector(westLakeDesktop?'#visit-season':'#visit-back').focus();
  };
 }
 document.querySelector('#visit-back').onclick=()=>{
  closeVisitFilm(false);
  visitEffects.ripple=null;visitPointer=null;
  if(rippleRenderer)rippleRenderer.surface.hidden=true;
  stage.hidden=true;pondIntro.hidden=false;
  startPondIntro(true);
  visitMenu.querySelector('button').focus();
 };
}
const rippleDuration=1150;
const rippleReach=.22, rippleDepth=.55;
let lakeMask,lakeMaskContext,lakeMaskSize='',panoramaRippleClip;
function updateLakeMask(stone){
 const width=canvas.width,height=canvas.height;
 const size=width+'x'+height+(stone?' bridge':' open');
 if(lakeMaskSize===size)return;
 lakeMask??=document.createElement('canvas');
 lakeMaskContext??=lakeMask.getContext('2d',{willReadFrequently:true});
 lakeMask.width=width;lakeMask.height=height;
 lakeMaskContext.fillStyle='#fff';
 lakeMaskContext.fillRect(0,Math.ceil(height*.635),width,height);
 lakeMaskContext.save();
 lakeMaskContext.setTransform(ctx.getTransform());
 lakeMaskContext.globalCompositeOperation='destination-out';
 if(stone){
  lakeMaskContext.fill(stone,'evenodd');
  lakeMaskContext.lineWidth=8;
  lakeMaskContext.stroke(stone);
 }
 lakeMaskContext.restore();
 lakeMaskSize=size;
}
function lakeWave(x,y){
 if(!visitorMode||!visitEffects.ripple||reduced.matches)return 0;
 const {x:originX,y:originY,now}=visitEffects.ripple;
 const age=(performance.now()-now)/rippleDuration;
 if(age<0||age>=1)return 0;
 const transform=ctx.getTransform(),unit=Math.min(canvas.width,canvas.height);
 const dx=(x*transform.a+transform.e-originX*canvas.width)/unit;
 const dy=(y*transform.d+transform.f-originY*canvas.height)/unit/rippleDepth;
 const distance=Math.hypot(dx,dy)/rippleReach;
 const lag=age-distance;
 if(distance>=1||lag<=0||lag>=.48)return 0;
 return Math.sin(lag*Math.PI*10)*Math.sin(lag*Math.PI/.48)
  *(1-distance)**2*(1-age)*Math.min(1,age/.09);
}
function visitRippleMotion(x,y){const wave=lakeWave(x,y);return [wave*3.4,-wave*19];}
function visitRippleTilt(x,y,span,limit){
 return Math.max(-limit,Math.min(limit,(lakeWave(x+span,y)-lakeWave(x-span,y))*limit*1.65));
}
let rippleRenderer;
function startVisitRipple(x,y,now=performance.now()){
 if(!lakeMaskContext||x<0||x>=1||y<0||y>=1)return;
 const alpha=lakeMaskContext.getImageData(Math.floor(x*canvas.width),Math.floor(y*canvas.height),1,1).data[3];
 if(alpha<230)return;
 visitEffects.ripple={x,y,now};
}
function createRippleRenderer(){
 const surface=document.createElement('canvas');
 surface.className='visit-refraction';
 surface.hidden=true;surface.setAttribute('aria-hidden','true');
 const gl=surface.getContext('webgl',{alpha:false,antialias:false,depth:false});
 if(!gl)return null;
 const vertex=`
 attribute vec2 position;
 varying vec2 vUv;
 void main(){
  vUv=position*.5+.5;
  gl_Position=vec4(position,0.0,1.0);
 }`;
 const fragment=`
 precision mediump float;
 uniform sampler2D uScene;
 uniform sampler2D uWaterMask;
 uniform vec2 uOrigin;
 uniform float uProgress;
 uniform float uAspect;
 uniform float uReach;
 varying vec2 vUv;

 float wave(float d){
  return sin(d*105.0)*exp(-d*d*2400.0);
 }
 void main(){
  vec2 aspect=vec2(uAspect,1.0/0.55);
  vec2 delta=(vUv-uOrigin)*aspect;
  float distanceFromTouch=length(delta);
  vec2 direction=delta/max(distanceFromTouch,0.001);
  float radius=uReach*uProgress;
  float edge=distanceFromTouch-radius;
  float localEdge=edge/uReach;
  float waves=wave(localEdge*.55)+0.52*wave(localEdge*.55+0.050)+0.24*wave(localEdge*.55+0.100);
  float fade=smoothstep(0.0,0.075,uProgress)*(1.0-smoothstep(0.48,1.0,uProgress));
  float localFade=1.0-smoothstep(uReach*0.68,uReach,distanceFromTouch);
  float bend=waves*fade*localFade*0.019*smoothstep(0.0,0.018,distanceFromTouch);
  vec2 warped=clamp(vUv+direction*bend/aspect,0.0,1.0);
  float water=step(.89,texture2D(uWaterMask,vUv).a);
  water*=step(.89,texture2D(uWaterMask,warped).a);
  vec4 color=texture2D(uScene,mix(vUv,warped,water));
  float lightDirection=.25+.75*max(0.0,dot(direction,vec2(-.76,.65)));
  float crest=max(0.0,waves)*fade*localFade*water*lightDirection;
  float trough=max(0.0,-waves)*fade*localFade*water;
  color.rgb=color.rgb*(1.0-.22*trough)+vec3(.22,.31,.34)*crest;
  gl_FragColor=color;
 }`;
 const compile=(kind,source)=>{
  const shader=gl.createShader(kind);
  gl.shaderSource(shader,source);gl.compileShader(shader);
  if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader));
  return shader;
 };
 try{
  const program=gl.createProgram();
  gl.attachShader(program,compile(gl.VERTEX_SHADER,vertex));
  gl.attachShader(program,compile(gl.FRAGMENT_SHADER,fragment));gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
  const position=gl.getAttribLocation(program,'position');
  gl.enableVertexAttribArray(position);gl.vertexAttribPointer(position,2,gl.FLOAT,false,0,0);
  const texture=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,texture);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);
  gl.uniform1i(gl.getUniformLocation(program,'uScene'),0);
  const maskTexture=gl.createTexture();
  gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,maskTexture);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  gl.uniform1i(gl.getUniformLocation(program,'uWaterMask'),1);
  let uploadedMaskSize='';
  const origin=gl.getUniformLocation(program,'uOrigin'),progress=gl.getUniformLocation(program,'uProgress');
  const aspect=gl.getUniformLocation(program,'uAspect'),reach=gl.getUniformLocation(program,'uReach');
  surface.addEventListener('webglcontextlost',event=>{
   event.preventDefault();surface.hidden=true;
  });
  surface.addEventListener('webglcontextrestored',()=>{
   surface.remove();rippleRenderer=undefined;
  });
  canvas.after(surface);
  return {
   surface,
   draw(ripple,elapsed){
    if(gl.isContextLost())return;
    if(surface.width!==canvas.width||surface.height!==canvas.height){
     surface.width=canvas.width;surface.height=canvas.height;
    }
    gl.viewport(0,0,surface.width,surface.height);
    if(uploadedMaskSize!==lakeMaskSize){
     gl.activeTexture(gl.TEXTURE1);
     gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,lakeMask);
     uploadedMaskSize=lakeMaskSize;
    }
    gl.activeTexture(gl.TEXTURE0);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,canvas);
    gl.uniform2f(origin,ripple.x,1-ripple.y);
    gl.uniform1f(progress,elapsed/rippleDuration);
    gl.uniform1f(aspect,surface.width/surface.height);
    gl.uniform1f(reach,rippleReach*Math.min(1,surface.width/surface.height));
    gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
    surface.hidden=false;
   }
  };
 }catch(error){console.warn('Stillwater ripple unavailable:',error);return null;}
}
function drawVisitRipples(ms){
 const ripple=visitEffects.ripple;
 const elapsed=ripple?Math.max(0,ms-ripple.now):rippleDuration;
 if(scenePicker.value!=='stillwater'||!ripple||elapsed>=rippleDuration||reduced.matches){
  visitEffects.ripple=null;
  if(rippleRenderer)rippleRenderer.surface.hidden=true;
  return;
 }
 if(westLakeDesktop&&panoramaRippleClip){
  const progress=elapsed/rippleDuration;
  ctx.save();
  ctx.setTransform(1,0,0,1,0,0);
  ctx.clip(panoramaRippleClip,'evenodd');
  for(let index=0;index<3;index++){
   const phase=progress-index*.13;
   if(phase<=0)continue;
   const radius=canvas.height*(.025+phase*.26);
   ctx.globalAlpha=(1-progress)*(1-index*.22)*.8;
   ctx.lineWidth=Math.max(1,canvas.height*.004);
   ctx.strokeStyle=index%2?'#72cef9':'#fff4be';
   ctx.beginPath();
   ctx.ellipse(ripple.x*canvas.width,ripple.y*canvas.height,radius,radius*.38,0,0,Math.PI*2);
   ctx.stroke();
  }
  ctx.restore();
  return;
 }
 if(rippleRenderer===undefined)rippleRenderer=createRippleRenderer();
 rippleRenderer?.draw(ripple,elapsed);
}
function drawVisitNight(left,top,width,height){
 const cw=canvas.width,ch=canvas.height;
 const entryX=left+width*.52,entryY=top+height*.36;
 const hit={x:entryX/cw,y:entryY/ch,rx:width*.072/cw,ry:height*.13/ch};
 if(!gateHit||hit.x!==gateHit.x||hit.y!==gateHit.y){
  visitGate.style.left=hit.x*100+'%';visitGate.style.top=hit.y*100+'%';
 }
 gateHit=hit;
 if(visitEffects.nightAt===null||gateFilms[selectedGateSeason()])return;
 const time=reduced.matches?7:(performance.now()-visitEffects.nightAt)/1000;
 const darkness=Math.min(.49,time*.33);
 ctx.fillStyle='rgba(10,18,48,'+darkness+')';ctx.fillRect(0,0,cw,ch);
 const rails=[
  [[.22,.997],[.34,.87],[.42,.79],[.46,.66],[.49,.49]],
  [[.82,.997],[.69,.87],[.61,.79],[.57,.66],[.54,.49]]
 ];
 for(const rail of rails){
  for(let segment=0;segment<rail.length-1;segment++){
   const [x0,y0]=rail[segment],[x1,y1]=rail[segment+1];
   for(let lamp=0;lamp<6;lamp++){
    const u=lamp/6,progress=(segment+u)/4;
    const lit=Math.max(0,Math.min(1,(time-.65-progress*3.25)*3));
    if(!lit)continue;
    const x=left+width*lerp(x0,x1,u),y=top+height*lerp(y0,y1,u);
    const size=Math.max(1,width*.006*(1-progress*.65));
    haze(x,y,size*3.4,size*4.1,'#ffb15b',lit*.65);
    oval(x,y,Math.max(.5,size*.47),Math.max(.5,size*.33),'rgba(255,228,176,'+lit*.9+')');
   }
  }
 }
 const glow=Math.max(0,Math.min(1,(time-3.4)/1.6));
 if(glow){
  ctx.save();ctx.globalCompositeOperation='screen';
  for(const [u,v,rx,ry,color] of [[.46,.70,.19,.29,'#aa763d'],[.59,.69,.17,.26,'#9972b5'],[.45,.34,.044,.16,'#b795fb'],[.58,.36,.039,.15,'#a994fa']]){
   haze(left+u*width,top+v*height,rx*width,ry*height,color,glow*.39);
  }
  const opening=[[.467,.464],[.468,.371],[.482,.298],[.498,.267],[.532,.253],[.553,.275],[.568,.331],[.578,.409],[.565,.458],[.535,.482],[.484,.477]];
  ctx.beginPath();
  opening.forEach(([u,v],i)=>ctx[i?'lineTo':'moveTo'](left+u*width,top+v*height));
  ctx.closePath();ctx.clip();
  haze(entryX,entryY+height*.067,width*.105,height*.146,'#a08de5',glow*.53);
  haze(entryX,entryY+height*.103,width*.068,height*.060,'#ffd2a5',glow*.57);
  ctx.restore();
 }
}

const visitHome=document.querySelector('#visit-home');
function setPondLocations(showLocations){
 pondIntro.querySelector('.pond-title').hidden=showLocations;
 visitMenu.hidden=!showLocations;
 visitHome.hidden=!showLocations;
 languagePicker.hidden=showLocations;
}
visitHome.onclick=()=>{
 setPondLocations(false);
 document.querySelector('#enter-pond').focus({preventScroll:true});
};
let pondGlisten;

let stopPondIntro=()=>{};
if(visitorMode)setupVisitor();
else setupPondTools();
document.querySelector('#pond-home').onclick=()=>{
 stage.hidden=true;
 pondIntro.hidden=false;
 startPondIntro();
 document.querySelector('#enter-pond').focus({preventScroll:true});
};
if(westLakeDesktop){
 document.querySelector('[data-location=stillwater]').click();
}else if(!visitorMode&&(cameraMode==='relay'||cameraMode==='preview')){
 pondIntro.hidden=true;
 stage.hidden=false;
 resize();
 requestAnimationFrame(animate);
}else{
 startPondIntro();
}

function createPondGlisten(surface){
 const gl=surface.getContext('webgl',{alpha:true,premultipliedAlpha:false,antialias:false,depth:false});
 if(!gl)return null;

 const vertex=`
 attribute vec2 position;
 varying vec2 screenUV;
 void main(){
  screenUV=vec2(position.x*.5+.5,.5-position.y*.5);
  gl_Position=vec4(position,0.,1.);
 }`;
 const fragment=`
 precision highp float;
 varying vec2 screenUV;
 uniform sampler2D waterMask;

 uniform vec4 copyBounds;
 uniform vec2 screenSize;
 uniform float time;

 float crestPhase(vec2 p,float t){
  return dot(p,vec2(34.,157.))+2.4*sin(p.x*13.+p.y*5.+t*.31)-t*2.3;
 }
 vec2 glint(vec2 p,vec2 pixelScale,vec2 anchor,float period,float offset,float strength,float specular){
  float clock=time/period+offset;
  float cycle=floor(clock), phase=fract(clock);
  float jitter=sin(cycle*2.399+offset*17.);
  anchor.x+=jitter*.012+(phase-.5)*.012;
  anchor.y+=.024*sin(cycle*1.73+offset*31.);
  vec2 delta=(p-anchor)*pixelScale;
  if(abs(delta.x)>10.||abs(p.y-anchor.y)>.065)return vec2(0.);

  float born=(cycle-offset)*period;
  float seeded=crestPhase(anchor,born);
  const float tau=6.2831853;
  float crest=3.64+.72*sin(offset*39.);
  float ridge=crest+tau*floor((seeded-crest)/tau+.5);
  float across=(crestPhase(p,time)-ridge)*pixelScale.y/157.;
  float pulse=smoothstep(.04,.31,phase)*(1.-smoothstep(.39,.86,phase));
  float size=mix(1.15,3.05,pulse)*(.92+.17*jitter);
  vec2 d=vec2(delta.x,across*.98)/size;
  float shape=dot(d,d);
  float rim=exp(-shape*1.1)*.84+exp(-shape*.29)*.17;
  float core=exp(-shape*2.4)*1.24;
  return vec2(rim,core)*(.8+.2*specular)*pulse*strength;
 }
 float scatter(float seed){
  return fract(sin(seed)*4375.854);
 }
 void main(){
  vec2 p=screenUV;
  vec2 pixelScale=screenSize;
  float water=texture2D(waterMask,p).r;
  vec2 pixel=screenUV*screenSize;
  vec2 outside=max(max(copyBounds.xy-pixel,pixel-copyBounds.zw),vec2(0.));
  float awayFromCopy=smoothstep(6.,27.,length(outside));
  float area=water*awayFromCopy;
  if(area<.002){gl_FragColor=vec4(0.);return;}

  // Analytic slopes of three shallow waves. The first wave curves across the pond.
  float curl=p.x*13.+p.y*5.+time*.31;
  float first=crestPhase(p,time);
  float second=dot(p,vec2(-47.,104.))+time*1.40;
  float third=dot(p,vec2(67.,210.))-time*1.78;
  vec2 slope=.0020*cos(first)*(vec2(34.,157.)+2.4*cos(curl)*vec2(13.,5.))
            +.00125*cos(second)*vec2(-47.,104.)
            +.00049*cos(third)*vec2(67.,210.);
  vec3 normal=normalize(vec3(-slope,1.));
  vec3 light=normalize(vec3(.30,.40,.86));
  vec3 halfway=normalize(light+vec3(0.,0.,1.));
  float specular=pow(max(dot(normal,halfway),0.),50.);
  vec2 glints=vec2(0.);
  for(int i=0;i<190;i++){
   float seed=float(i)+1.;
   vec2 anchor=vec2(.26+.52*scatter(seed*15.91),
                    .015+.97*scatter(seed*43.17));
   if(abs(p.x-anchor.x)>.018+10./pixelScale.x||abs(p.y-anchor.y)>.089)continue;
   float period=1.2+2.3*scatter(seed*9.72);
   float offset=scatter(seed*61.38);
   float strength=.75+.35*scatter(seed*29.63);
   glints+=glint(p,pixelScale,anchor,period,offset,strength,specular);
  }
  float ivory=clamp(glints.y,0.,1.);
  vec3 gold=mix(vec3(1.,.79,.47),vec3(1.,.995,.93),smoothstep(.05,.61,ivory));
  gl_FragColor=vec4(gold,clamp(area*(glints.x+ivory),0.,.98));
 }`;

 const program=gl.createProgram();
 for(const [type,source] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]){
  const shader=gl.createShader(type);
  gl.shaderSource(shader,source);gl.compileShader(shader);
  if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))return null;
  gl.attachShader(program,shader);gl.deleteShader(shader);
 }
 gl.linkProgram(program);
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))return null;
 gl.useProgram(program);
 const buffer=gl.createBuffer();
 gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
 gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
 const position=gl.getAttribLocation(program,'position');
 gl.enableVertexAttribArray(position);
 gl.vertexAttribPointer(position,2,gl.FLOAT,false,0,0);
 const uniforms=Object.fromEntries(['waterMask','copyBounds','screenSize','time'].map(name=>[name,gl.getUniformLocation(program,name)]));

 // Trace the open channel on the 382 × 680 portrait reference.
 const mask=document.createElement('canvas');
 mask.width=382;mask.height=680;
 const maskBrush=mask.getContext('2d');
 maskBrush.fillStyle='#000';maskBrush.fillRect(0,0,382,680);
 maskBrush.fillStyle='#fff';
 maskBrush.fill(new Path2D('M143 0H230L226 42 225 85 233 119 241 150 237 186 237 217 249 239 276 249 293 266 275 279 246 296 233 317 230 343 229 373 227 403 234 436 234 464 226 490 220 518 230 550 231 586 226 616 219 650 217 680H143L152 649 151 623 147 591 142 556 151 522 157 493 152 466 144 442 135 421 139 391 133 363 137 336 133 307 126 285 111 271 106 249 117 226 133 209 143 185 141 152 140 126 146 102 145 72Z'));
 const texture=gl.createTexture();
 gl.bindTexture(gl.TEXTURE_2D,texture);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,mask);
 gl.uniform1i(uniforms.waterMask,0);
 return {gl,uniforms};
}

function startPondIntro(showLocations=false){
 const title=pondIntro.querySelector('.pond-title');
 setPondLocations(showLocations);
 const water=document.querySelector('#intro-water');
 let frame=0, stopped=false, startTime=null;
 function draw(now){
  if(stopped||reduced.matches)return;
  pondGlisten??=createPondGlisten(water)||false;
  if(!pondGlisten||pondGlisten.gl.isContextLost())return;
  const {gl,uniforms}=pondGlisten;
  const viewport=water.getBoundingClientRect();
  const {width,height}=viewport;
  if(!width||!height)return;
  const ratio=Math.min(devicePixelRatio||1,1.5,1500/Math.max(width,height));
  const renderWidth=Math.round(width*ratio),renderHeight=Math.round(height*ratio);
  if(water.width!==renderWidth||water.height!==renderHeight){
   water.width=renderWidth;water.height=renderHeight;
  }
  const copy=title.hidden?visitMenu:title;
  const bounds=copy.getBoundingClientRect();
  gl.viewport(0,0,renderWidth,renderHeight);
  gl.uniform4f(uniforms.copyBounds,bounds.left-viewport.left,bounds.top-viewport.top,bounds.right-viewport.left,bounds.bottom-viewport.top);
  gl.uniform2f(uniforms.screenSize,width,height);
  startTime??=now;
  gl.uniform1f(uniforms.time,(now-startTime)/1000);
  gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
  frame=requestAnimationFrame(draw);
 }
 function syncMotion(){
  cancelAnimationFrame(frame);
  water.hidden=reduced.matches;
  if(!reduced.matches&&!stopped)frame=requestAnimationFrame(draw);
 }
 reduced.addEventListener('change',syncMotion);
 syncMotion();
 stopPondIntro=()=>{
  stopped=true;
  cancelAnimationFrame(frame);
  reduced.removeEventListener('change',syncMotion);
 };
 document.querySelector('#enter-pond').onclick=()=>{
  if(visitorMode){
   setPondLocations(true);
   visitMenu.querySelector('button').focus();return;
  }
  stopPondIntro();
  pondIntro.hidden=true;stage.hidden=false;
  resize();resizeInk();
  requestAnimationFrame(animate);
  scenePicker.focus({preventScroll:true});
 };
}
