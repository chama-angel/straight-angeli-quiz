var M={
 n:{name:'松元寧音',kana:'MATSUMOTO NENE',c:'#ff8fb8',e:'🩷',type:'ときめき全開♡ハッピーガール',desc:'かわいいものと「好き」の気持ちに素直なあなた。みんなを笑顔にするあったかい空気をまとっていて、そばにいるだけで周りがぱっと華やぎます。推しの笑顔でごはん3杯いけちゃうタイプ！'},
 h:{name:'織田ひまり',kana:'ORITA HIMARI',c:'#6ab4ff',e:'💙',type:'まっすぐ透明感キラキラ系',desc:'曇りのない素直さと、芯の強さをあわせ持つあなた。努力する姿や、まっすぐな想いにぐっときがち。静かに燃える情熱で、ずっと推しを応援し続けられる人です。'},
 s:{name:'相羽星良',kana:'AIBA SEIRA',c:'#ffa94d',e:'🧡',type:'元気をくばるムードメーカー',desc:'ノリがよくて、ひとの輪の中心にいるあなた。楽しいことを見つける天才で、ライブでも現場でも全力エンジョイ！明るさで周りをぐいぐい引っぱるパワフルさが魅力です。'},
 a:{name:'吉田有梨沙',kana:'YOSHIDA ARISA',c:'#5fcf9a',e:'💚',type:'ふんわり癒やしのやさしい人',desc:'ゆったりした空気感で、まわりをほっとさせるあなた。やさしさと上品さがあって、「一緒にいると落ち着く」とよく言われるはず。マイペースに推しを愛でる時間が大好きです。'},
 k:{name:'高嶋杏',kana:'TAKASHIMA AN',c:'#ffcb3d',e:'💛',type:'自由でひらめきいっぱいガール',desc:'好奇心いっぱいで、ちょっぴり天然なあなた。発想がユニークで、まわりを思わずくすっとさせる愛されキャラです。「なにそれ楽しそう！」を大切に、毎日をキラキラ過ごしています。'},
 o:{name:'大山蒼生',kana:'OYAMA AOI',c:'#ff6b6b',e:'❤️',type:'情熱まっすぐ頑張り屋さん',desc:'やると決めたら全力投球のあなた。ロックでカッコいい一面と、乙女な一面のギャップが魅力。熱い気持ちで、推しにも自分にも真剣に向き合える人です。'}
};
var Q=[
 ['お休みの日、いちばん楽しみなのは？',[['友だちとカフェ巡り☕','na'],['ライブや推し活で全力！','os'],['おうちでまったり🛋','ah'],['思いつきでふらっとお出かけ','ks']]],
 ['好きなファッションは？',[['ふりふりピンクのガーリー🎀','nk'],['清楚なワンピース','ah'],['ロック×カワイイのMIX🖤','os'],['動きやすいストリート系','sh']]],
 ['友だちによく言われるのは？',[['「なんか癒やされる〜」','an'],['「元気もらえる！」','sk'],['「しっかりしてるよね」','ho'],['「天然だよね（笑）」','kn']]],
 ['ライブでいちばんグッとくる瞬間は？',[['目が合ったときの笑顔🥹','ns'],['全力のパフォーマンス🔥','oh'],['しっとり歌い上げるバラード','ah'],['MCのわちゃわちゃ掛け合い','ks']]],
 ['好きな季節を選ぶなら？',[['お花が咲く春🌸','na'],['キラキラ眩しい夏🌻','sk'],['ほっこり落ち着く秋🍂','ha'],['イルミが綺麗な冬❄️','ho']]],
 ['推しに求めるものは？',[['守りたくなる笑顔','na'],['がんばる努力の姿','oh'],['一緒にいて楽しい空気','sk'],['吸い込まれる透明感','ha']]],
 ['いま食べたいスイーツは？',[['いちごたっぷりショート🍓','no'],['ふわふわパンケーキ🥞','ak'],['ひんやりアイス🍨','sh'],['カラフルマカロン','kn']]],
 ['落ち込んだとき、どうする？',[['好きな曲をひたすらリピート🎧','ho'],['友だちに話してスッキリ','sn'],['ぐっすり寝てリセット😴','ak'],['甘いものでご褒美🍰','nk']]]
];
var P={n:'nene',h:'himari',s:'seira',a:'arisa',k:'an',o:'aoi'};
var EXT=['jpg','jpeg','png','webp','JPG','JPEG','PNG','WEBP','svg'];
function loadImg(img,fb){if(!img)return;var base=img.dataset.base,i=0;img.onerror=function(){i++;if(i<EXT.length){img.src=base+'.'+EXT[i]}else{fb(img)}};img.src=base+'.'+EXT[0]}
var order=['n','h','s','a','k','o'],st,app=document.getElementById('app');
function dots(){return '<div class="dots">'+order.map(function(k){return '<i style="background:'+M[k].c+'"></i>'}).join('')+'</div>'}
function start(){
  st={i:0,sc:{n:0,h:0,s:0,a:0,k:0,o:0}};
  app.innerHTML='<div class="card"><div class="logo-wrap"><img class="logo-img" data-base="img/logo" alt="Straight Angeli"></div><h1>あなたの運命の<br>推しメン診断</h1>'+dots()+
  '<p class="lead">8つの質問に答えるだけ♡<br>6人の中から、あなたにぴったりの<br>“運命の推し”を見つけちゃおう！</p><button class="btn" id="go">診断スタート ✦</button></div>';
  loadImg(app.querySelector('.logo-img'),function(el){el.replaceWith(Object.assign(document.createElement('div'),{className:'wing',textContent:'🪽'}))});
  document.getElementById('go').onclick=ask;
}
function ask(){
  var q=Q[st.i],pc=Math.round(st.i/Q.length*100);
  app.innerHTML='<div class="card"><div class="prog"><b style="width:'+pc+'%"></b></div><div class="qn">Q'+(st.i+1)+' / '+Q.length+'</div>'+
  '<div class="q">'+q[0]+'</div>'+q[1].map(function(o,j){return '<button class="opt" data-j="'+j+'">'+o[0]+'</button>'}).join('')+'</div>';
  Array.prototype.forEach.call(app.querySelectorAll('.opt'),function(b){
    b.onclick=function(){
      b.classList.add('on');
      q[1][+b.dataset.j][1].split('').forEach(function(k){st.sc[k]++});
      setTimeout(function(){st.i++;st.i<Q.length?ask():wait()},220);
    };
  });
}
function wait(){
  app.innerHTML='<div class="card load"><div class="wing">🪽</div><h1 style="font-size:20px">天使が推しを探しています…</h1></div>';
  setTimeout(result,1500);
}
function result(){
  var r=order.map(function(k,ix){return {k:k,s:st.sc[k]+Math.random()*.5,ix:ix}}).sort(function(a,b){return b.s-a.s});
  var top=r[0].k,m=M[top],mx=Math.max.apply(null,order.map(function(k){return st.sc[k]}));
  var pct=Math.min(99,Math.round(72+27*Math.min(1,st.sc[top]/9)));
  var sub=r.slice(1,3).map(function(x){return '<span>'+M[x.k].e+' '+M[x.k].name+'</span>'}).join('');
  var txt='私の運命の推しメンは「'+m.name+'」'+m.e+'（相性'+pct+'%）でした！\n'+m.type+'\n#推しメン診断 #ストアン #StraightAngeli';
  app.innerHTML='<div class="card res" style="--c:'+m.c+'"><span class="badge">YOUR OSHI ✦ 運命の推し</span><div class="hero"><img data-base="img/members/'+P[top]+'" alt="'+m.name+'"></div>'+
  '<div class="name">'+m.name+'</div><div class="kana">'+m.kana+'</div><div class="type">'+m.type+'</div>'+
  '<div class="pct"><span>相性</span><div><b id="bar"></b></div><em>'+pct+'%</em></div><div class="desc">'+m.desc+'</div>'+
  '<div style="font-size:12px;color:var(--sub);font-weight:700">気になる次点の推し♡</div><div class="rank">'+sub+'</div>'+
  '<button class="btn" id="sh">結果をシェアする 💌</button><button class="btn ghost" id="re">もう一度診断する</button></div>';
  loadImg(app.querySelector('.hero img'),function(el){el.replaceWith(document.createTextNode(m.e))});
  setTimeout(function(){var b=document.getElementById('bar');if(b)b.style.width=pct+'%'},50);
  document.getElementById('re').onclick=start;
  document.getElementById('sh').onclick=function(){
    if(navigator.share){navigator.share({title:'推しメン診断',text:txt}).catch(function(){})}
    else{try{navigator.clipboard.writeText(txt).then(function(){toast('結果をコピーしました♡')},function(){toast('コピーできませんでした')})}catch(e){toast('コピーできませんでした')}}
  };
  window.scrollTo(0,0);
}
function toast(t){var e=document.getElementById('toast');e.textContent=t;e.classList.add('show');setTimeout(function(){e.classList.remove('show')},1800)}
start();
