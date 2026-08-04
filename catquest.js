var Z=0,S=20,pos=0,hl=[];
var st={f:0,g:0,h:5,vs:{}};
try{var sv=JSON.parse(localStorage.getItem('cq'));if(sv){st.f=sv.f||0;st.g=sv.g||0;st.h=sv.h||5;st.vs=sv.vs||{};pos=sv.pos||0;Z=sv.z||0;}}catch(e){}
function save(){st.pos=pos;st.z=Z;localStorage.setItem('cq',JSON.stringify(st))}

var EM=['-','-','-','-','-','-','-','-','-','-','-','-','-','-','-','-','-','-','-','-','-','-','-'];
var CL=[];for(var i=0;i<30;i++)CL.push('-');
EM[0]='-';EM[1]='-';EM[2]='-';EM[3]='-';EM[4]='-';EM[5]='-';EM[6]='-';EM[7]='-';EM[8]='-';EM[9]='-';EM[10]='-';EM[11]='-';
EM[0]='🌿';EM[1]='🌊';EM[2]='⛰️';EM[3]='🛤️';EM[4]='🏪';EM[5]='🏰';EM[6]='🏠';EM[7]='🌳';EM[8]='🚜';EM[9]='🌉';EM[10]='⛲';EM[11]='🛕';
EM[12]='🟫';EM[13]='🧱';EM[14]='👑';EM[15]='⚔️';EM[16]='💎';EM[17]='⬛';EM[18]='🪨';EM[19]='👹';EM[20]='🐀';EM[21]='🚪';EM[22]='🚪';
CL[0]='g';CL[1]='w';CL[2]='m';CL[3]='r';CL[4]='mk';CL[5]='c';CL[6]='g';CL[7]='g';CL[8]='g';CL[9]='r';CL[10]='c';CL[11]='c';
CL[12]='g';CL[13]='m';CL[14]='c';CL[15]='c';CL[16]='c';CL[17]='g';CL[18]='m';CL[19]='c';CL[20]='c';CL[21]='c';CL[22]='c';
var T=[];

function gw(){S=20;T=[];for(var i=0;i<400;i++){var r=Math.random();T.push(r<.35?0:r<.43?7:r<.50?1:r<.55?2:r<.57?3:r<.59?6:r<.60?4:r<.61?5:r<.62?8:0)}T[0]=6;T[19]=5;T[399]=11;T[190]=4;T[95]=5;T[285]=10;T[148]=9;T[337]=4}
function gcs(){S=6;T=[];for(var i=0;i<36;i++)T.push(Math.random()<.2?13:12);T[0]=21;T[5]=15;T[30]=14;T[35]=16;T[15]=15;for(var r=0;r<6;r++){T[r*6]=13;T[r*6+5]=13}T[0]=21}
function gdg(){S=8;T=[];for(var i=0;i<64;i++)T.push(Math.random()<.25?18:17);T[0]=22;T[63]=20;T[27]=16;T[45]=16;T[18]=19;for(var r=0;r<8;r++){T[r*8]=18;T[r*8+7]=18}T[0]=22}
gw();

function getEmoji(t){if(t<0||t>=EM.length)return'?';return EM[t]}
function getCls(t){if(t<0||t>=CL.length)return'g';return CL[t]}
function vk(){return Z+'-'+pos}
function gm(p){var r=Math.floor(p/S),c=p%S,m=[];if(r>0)m.push(p-S);if(r<S-1)m.push(p+S);if(c>0)m.push(p-1);if(c<S-1)m.push(p+1);return m}

function rd(){
  var g=document.getElementById('mg'),m=gm(pos);hl=m;
  g.style.gridTemplateColumns='repeat('+S+',48px)';g.style.gridTemplateRows='repeat('+S+',48px)';
  g.style.width=(S*48)+'px';g.style.height=(S*48)+'px';
  var h='';
  for(var i=0;i<T.length;i++){
    var t=T[i],c='tile '+getCls(t);
    if(i===pos)c='tile cur';else if(m.indexOf(i)>=0)c='tile hl';else if(st.vs[vk()])c='tile vis';
    h+='<div class="'+c+'" onclick="mv2('+i+')">'+(i===pos?'🐱':getEmoji(t))+'</div>';
  }
  g.innerHTML=h;
  var r=Math.floor(pos/S),c2=pos%S,ts=49;
  var mc=document.getElementById('mc');
  mc.scrollTo({left:c2*ts-mc.clientWidth/2+ts/2,top:r*ts-mc.clientHeight/2+ts/2,behavior:'smooth'});
  document.getElementById('fv').textContent='Fish:'+st.f;
  document.getElementById('gv').textContent='Gems:'+st.g;
  document.getElementById('hv').textContent='HP:'+st.h;
  document.getElementById('lv').textContent=Z===0?'Overworld':Z===1?'Castle':'Dungeon';
}

function mv2(i){if(hl.indexOf(i)<0||document.querySelector('.popup-overlay'))return;pos=i;st.vs[vk()]=true;save();rd();enc()}
function mvdir(dir){if(document.querySelector('.popup-overlay'))return;var r=Math.floor(pos/S),c2=pos%S,np=pos;if(dir==='up'&&r>0)np-=S;else if(dir==='down'&&r<S-1)np+=S;else if(dir==='left'&&c2>0)np-=1;else if(dir==='right'&&c2<S-1)np+=1;else return;pos=np;st.vs[vk()]=true;save();rd();enc()}

function rll(ch,winFn,loseFn,label){
  var o=document.querySelector('.popup-overlay .popup');
  if(!o)return;var opts=o.querySelector('.po'),ic=o.querySelector('.pi');
  if(ic)ic.textContent='🎲';
  opts.innerHTML='<div style="font-size:18px;color:var(--text-dim);padding:12px">Rolling... '+label+'</div>';
  setTimeout(function(){
    var w=Math.random()*100<ch;
    if(w){opts.innerHTML='<div style="color:#7ee787;font-size:20px;margin:8px 0">You WON!</div><div style="color:var(--gold);font-size:14px">'+label+' succeeded!</div><button class="pb gd" onclick="this.closest(\'.popup-overlay\').remove();save();rd()">Continue</button>';if(winFn)winFn()}
    else{opts.innerHTML='<div style="color:#f85149;font-size:20px;margin:8px 0">You LOST!</div><div style="color:var(--text-dim);font-size:14px">'+label+' failed.</div><button class="pb" onclick="this.closest(\'.popup-overlay\').remove();save();rd()">Continue</button>';if(loseFn)loseFn()}
    save();rd();if(st.h<=0)go();
  },700);
}

function enc(){
  if(document.querySelector('.popup-overlay'))return;
  var t=T[pos];
  if(Z===0){
    if(t===5)pop('Castle Gate','Enter the castle?','Fight (60%)',function(){rll(60,function(){if(!st.op)st.op=pos;Z=1;pos=0;gcs()},function(){st.h=Math.max(0,st.h-1)},'Fight')},'Pay 1 gem',function(){if(st.g<1){pop('No Gems','Need a gem. Explore more!')}else{st.g--;if(!st.op)st.op=pos;Z=1;pos=0;gcs()}},'Pass');
    else if(t===11)pop('Temple','Dark energy. Enter?','Explore (50%)',function(){rll(50,function(){if(!st.op)st.op=pos;Z=2;pos=0;gdg()},function(){st.h=Math.max(0,st.h-1)},'Explore')},'Pass');
    else if(t===4)pop('Market','Buy and sell!','Buy gem (5 fish)',function(){if(st.f>=5){st.f-=5;st.g++}else pop('Need 5 fish!','Keep exploring!')},'Sell gem (3 fish)',function(){if(st.g>=1){st.g--;st.f+=3}else pop('No gems!','Explore to find gems!')},'Browse');
    else if(t===10)pop('Fountain','Drink the water?','Drink (50%)',function(){rll(50,function(){st.h=Math.min(5,st.h+3)},function(){st.h=Math.max(0,st.h-2)},'Drink')},'Pass');
    else if(Math.random()<0.35)renc();
  }
  else if(Z===1){
    if(t===15)pop('Guard','A guard blocks you!','Fight (55%)',function(){rll(55,function(){st.g+=2},function(){st.h=Math.max(0,st.h-1)},'Fight')},'Flee');
    else if(t===14)pop('Throne Room','The Cat King!','Accept (+3 gems)',function(){st.g+=3},'Leave',function(){Z=0;pos=st.op||0;gw()});
    else if(t===16)pop('Treasure!','Gold everywhere!','Take (+3 gems +3 fish)',function(){st.g+=3;st.f+=3});
    else if(t===21){Z=0;pos=st.op||0;gw();save();rd();return}
    else if(Math.random()<0.2)renc();
  }
  else if(Z===2){
    if(t===19)pop('Monster!','A creature attacks!','Fight (45%)',function(){rll(45,function(){st.g+=2},function(){st.h=Math.max(0,st.h-2)},'Fight')},'Flee',function(){pos=Math.max(0,pos-8)});
    else if(t===20)pop('RAT KING!','The boss!','Fight (35%)',function(){rll(35,function(){st.g+=5;st.f+=5},function(){st.h=Math.max(0,st.h-3)},'Fight')},'Flee',function(){pos=Math.max(0,pos-16)});
    else if(t===16)pop('Treasure!','Hidden stash!','Take (+2 gems +2 fish)',function(){st.g+=2;st.f+=2});
    else if(t===22){Z=0;pos=st.op||0;gw();save();rd();return}
    else if(Math.random()<0.25)renc();
  }
  save();rd();if(st.h<=0)go();
}

function renc(){
  var pool=[
    {icon:'🐟',title:'Fishing!',text:'Try your luck?',a:'Fish (70%)',af:function(){rll(70,function(){st.f+=3},null,'Fish')},b:'Pass'},
    {icon:'🐭',title:'Mouse!',text:'A mouse darts past!',a:'Pounce (50%)',af:function(){rll(50,function(){st.f+=1},null,'Pounce')},b:'Pass'},
    {icon:'🐈',title:'Kitten',text:'Help a stuck kitten?',a:'Help (+2 gems)',af:function(){st.g+=2},b:'Pass'},
    {icon:'🍖',title:'Treat!',text:'Free food!',a:'Accept (+2 fish)',af:function(){st.f+=2},b:'Pass'},
    {icon:'💤',title:'Nap Time',text:'Warm stone. Rest?',a:'Nap (+2HP)',af:function(){st.h=Math.min(5,st.h+2)},b:'Pass'},
    {icon:'🎁',title:'Treasure!',text:'A chest!',a:'Open (40%)',af:function(){rll(40,function(){st.g+=3;st.f+=2},function(){st.h=Math.max(0,st.h-1)},'Open')},b:'Pass'},
  ];
  var e=pool[Math.floor(Math.random()*pool.length)];
  pop(e.title,e.text,e.a,e.af,e.b,e.bf);
}

function pop(title,text,a,af,b,bf,c,cf){
  if(document.querySelector('.popup-overlay'))return;
  var o=document.createElement('div');o.className='popup-overlay';
  var h='<div class="popup" style="position:relative"><button class="pc" onclick="this.closest(\'.popup-overlay\').remove();save();rd()">x</button>';
  h+='<span class="pi">?</span><div class="pt">'+title+'</div><div class="px">'+text+'</div><div class="po">';
  if(a)h+='<button class="pb gd" onclick="this.closest(\'.popup-overlay\').remove();(\n'+af.toString()+'\n)();setTimeout(function(){save();rd()},100)">'+a+'</button>';
  if(b)h+='<button class="pb" onclick="this.closest(\'.popup-overlay\').remove();'+(bf?'(\n'+bf.toString()+'\n)();':'')+'setTimeout(function(){save();rd()},100)">'+b+'</button>';
  if(c)h+='<button class="pb" onclick="this.closest(\'.popup-overlay\').remove();'+(cf?'(\n'+cf.toString()+'\n)();':'')+'setTimeout(function(){save();rd()},100)">'+c+'</button>';
  if(!a&&!b&&!c)h+='<button class="pb" onclick="this.closest(\'.popup-overlay\').remove();save();rd()">OK</button>';
  h+='</div></div>';
  o.innerHTML=h;document.body.appendChild(o);
  o.addEventListener('click',function(e){if(e.target===o){o.remove();save();rd()}});
}

function go(){
  document.getElementById('mg').innerHTML='<div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;background:rgba(0,0,0,.85);z-index:100;color:#f85149"><div style="font-size:64px">Game Over!</div><div style="font-size:20px;margin:12px 0">Gems:'+st.g+' | Fish:'+st.f+'</div><button class="pb" onclick="rst()" style="margin-top:16px;color:var(--text);cursor:pointer">New Adventure</button></div>';
}
function rst(){st={f:0,g:0,h:5,vs:{}};pos=0;Z=0;st.op=null;gw();save();rd()}

document.addEventListener('keydown',function(e){if(document.querySelector('.popup-overlay'))return;if(e.key.startsWith('Arrow')){e.preventDefault();var d={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right'};mvdir(d[e.key])}});
var mc=document.getElementById('mc'),dn=false,sx,sy,sl2,st2;
mc.addEventListener('mousedown',function(e){if(e.target.closest('.tile'))return;dn=true;sx=e.pageX-mc.offsetLeft;sy=e.pageY-mc.offsetTop;sl2=mc.scrollLeft;st2=mc.scrollTop});
mc.addEventListener('mouseleave',function(){dn=false});mc.addEventListener('mouseup',function(){dn=false});
mc.addEventListener('mousemove',function(e){if(!dn)return;e.preventDefault();mc.scrollLeft=sl2-(e.pageX-mc.offsetLeft-sx);mc.scrollTop=st2-(e.pageY-mc.offsetTop-sy)});
rd();
