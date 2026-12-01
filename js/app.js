/* 推しメン診断 — データは公式サイトのプロフィールページ掲載の情報です（2026-12 時点）。
   d（メンバー紹介文）は空欄です。公式サイト等で確認できた内容だけを書き足してください。 */
var M={
 n:{name:'松元寧音',kana:'MATSUMOTO NENE',c:'#ff8fb8',e:'🩷',p:'nene',u:'https://straight-angeli.com/profile/item-33/',
    nick:'ねねちゃん、ねねつん',color:'ミルキーピンク',bd:'2005.08.08',star:'しし座',pref:'徳島県',
    v:'ふんわり甘くて、やさしいピンクの世界が好きなあなた。かわいいものにときめく気持ちを大切にしています。',d:''},
 h:{name:'織田ひまり',kana:'ORITA HIMARI',c:'#4fb8f5',e:'💙',p:'himari',u:'https://straight-angeli.com/profile/item-31/',
    nick:'ひまり',color:'アクアブルー',bd:'2006.06.08',star:'ふたご座',pref:'大阪府',
    v:'透きとおる青や、すっきり澄んだ空気に惹かれるあなた。まっすぐで清らかなものを選ぶ目を持っています。',d:''},
 s:{name:'相羽星良',kana:'AIBA SEIRA',c:'#ff9d3d',e:'🧡',p:'seira',u:'https://straight-angeli.com/profile/item-37/',
    nick:'せいら、星ちゃん',color:'アプリコットオレンジ',bd:'2006.08.19',star:'しし座',pref:'東京都',
    v:'あたたかくて元気の出る色が好きなあなた。見ているだけで気分が上がる、明るいものに惹かれます。',d:''},
 a:{name:'吉田有梨沙',kana:'YOSHIDA ARISA',c:'#4fc994',e:'💚',p:'arisa',u:'https://straight-angeli.com/profile/item-34/',
    nick:'ありさ',color:'ミントグリーン',bd:'2006.06.09',star:'ふたご座',pref:'大阪府',
    v:'爽やかで、ほっと落ち着くものが好きなあなた。自然体で心地いい空気感を大切にしています。',d:''},
 k:{name:'高嶋杏',kana:'TAKASHIMA AN',c:'#f5b800',e:'💛',p:'an',u:'https://straight-angeli.com/profile/item-36/',
    nick:'あんちゃん',color:'ハニーイエロー',bd:'2007.08.04',star:'しし座',pref:'東京都',
    v:'ぽかぽかと幸せな気持ちになれるものが好きなあなた。ハッピーな空気に自然と引き寄せられます。',d:''},
 o:{name:'大山蒼生',kana:'OYAMA AOI',c:'#e5566d',e:'❤️',p:'aoi',u:'https://straight-angeli.com/profile/item-35/',
    nick:'あおい',color:'ローズレッド',bd:'2006.10.31',star:'さそり座',pref:'大阪府',
    v:'凛としていて、ちょっぴり大人っぽい雰囲気に惹かれるあなた。深みのある華やかさが好きです。',d:''}
};
var order=['n','h','s','a','k','o'];
var Q=[
 ['好きな色の雰囲気はどれ？',[['ふんわりミルキーなピンク🩷','n'],['透きとおるアクアブルー💙','h'],['元気が出るオレンジ🧡','s'],['すっきりミントグリーン💚','a'],['しあわせなハニーイエロー💛','k'],['凛とした深いローズレッド❤️','o']]],
 ['食べたいスイーツは？',[['いちごミルクのババロア🍓','n'],['ラムネ味のソーダゼリー🫧','h'],['あんずとオレンジのタルト🍊','s'],['ミントチョコアイス🍃','a'],['はちみつたっぷりパンケーキ🍯','k'],['ローズジャムのマカロン🌹','o']]],
 ['飲むならどれ？',[['ミルクティー','n'],['クリームソーダ','h'],['しぼりたてオレンジジュース','s'],['フレッシュミントティー','a'],['ハニーレモン','k'],['ローズヒップティー','o']]],
 ['好きな季節・風景は？',[['お花が咲く春🌸','n'],['青空と海の夏🌊','h'],['夕焼けがきれいな初秋🌇','s'],['緑がきらめく新緑の季節🌿','a'],['ぽかぽかの陽だまり☀️','k'],['紅葉と夜が深まる秋🍁','o']]],
 ['いちばん好きな時間帯は？',[['午後のおやつタイム','n'],['空気が澄んだ朝','h'],['空がオレンジに染まる夕方','s'],['木漏れ日の昼下がり','a'],['お日さまが高いお昼','k'],['静かで落ち着く夜','o']]],
 ['惹かれるお花・植物は？',[['桜🌸','n'],['あじさい・ネモフィラ','h'],['オレンジのガーベラ','s'],['ミントやハーブ🌿','a'],['ひまわり・ミモザ🌼','k'],['バラ🌹','o']]],
 ['ついお店で手に取っちゃうのは？',[['ふわふわのリボン🎀','n'],['キラキラのビーズアクセ','h'],['ビタミンカラーのバッグ','s'],['ナチュラルなハンカチ','a'],['ぷにっとしたぬいぐるみ🧸','k'],['ちょっぴり大人なレースの小物','o']]]
];
var EXT=['jpg','jpeg','png','webp','JPG','JPEG','PNG','WEBP','svg'];
function loadImg(img,fb){if(!img)return;var base=img.dataset.base,i=0;img.onerror=function(){i++;if(i<EXT.length){img.src=base+'.'+EXT[i]}else{fb(img)}};img.src=base+'.'+EXT[0]}
var st,app=document.getElementById('app');
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
function age(bd){var p=bd.split('.'),n=new Date(),a=n.getFullYear()-(+p[0]),m=n.getMonth()+1;if(m<+p[1]||(m==+p[1]&&n.getDate()<+p[2]))a--;return a}
function dots(){return '<div class="dots">'+order.map(function(k){return '<i style="background:'+M[k].c+'"></i>'}).join('')+'</div>'}
function start(){
  st={i:0,sc:{n:0,h:0,s:0,a:0,k:0,o:0}};
  app.innerHTML='<div class="card"><div class="logo-wrap"><img class="logo-img" data-base="img/logo" alt="Straight Angeli"></div><h1>あなたの運命の<br>推しメン診断</h1>'+dots()+
  '<p class="lead">好きなものを選んでいくだけ♡<br>7つの質問で、あなたにぴったりの<br>推しメンが見つかります！</p><button class="btn" id="go">診断スタート ✦</button></div>';
  loadImg(app.querySelector('.logo-img'),function(el){el.replaceWith(Object.assign(document.createElement('div'),{className:'wing',textContent:'🪽'}))});
  document.getElementById('go').onclick=ask;
}
function ask(){
  var q=Q[st.i],pc=Math.round(st.i/Q.length*100),opts=shuffle(q[1]);
  app.innerHTML='<div class="card"><div class="prog"><b style="width:'+pc+'%"></b></div><div class="qn">Q'+(st.i+1)+' / '+Q.length+'</div>'+
  '<div class="q">'+q[0]+'</div>'+opts.map(function(o,j){return '<button class="opt" data-j="'+j+'">'+o[0]+'</button>'}).join('')+'</div>';
  Array.prototype.forEach.call(app.querySelectorAll('.opt'),function(b){
    b.onclick=function(){
      b.classList.add('on');
      st.sc[opts[+b.dataset.j][1]]++;
      setTimeout(function(){st.i++;st.i<Q.length?ask():wait()},220);
    };
  });
}
function wait(){
  app.innerHTML='<div class="card load"><div class="wing">🪽</div><h1 style="font-size:20px">天使が推しを探しています…</h1></div>';
  setTimeout(result,1400);
}
function row(l,v){return '<dt>'+l+'</dt><dd>'+v+'</dd>'}
function result(){
  var r=order.map(function(k){return {k:k,s:st.sc[k]+Math.random()*.5}}).sort(function(a,b){return b.s-a.s});
  var top=r[0].k,m=M[top],pct=Math.min(99,Math.round(70+29*Math.min(1,st.sc[top]/7)));
  var sub=r.slice(1,3).map(function(x){return '<span>'+M[x.k].e+' '+M[x.k].name+'</span>'}).join('');
  var txt='そんな私は「'+m.name+'」推し'+m.e+'（推し度'+pct+'%）でした！\n#推しメン診断 #ストアン #StraightAngeli';
  app.innerHTML='<div class="card res" style="--c:'+m.c+'"><div class="lead2">そんなあなたは…</div>'+
  '<div class="hero"><img data-base="img/members/'+m.p+'" alt="'+m.name+'"></div>'+
  '<div class="name">'+m.name+'<span>推し！</span></div><div class="kana">'+m.kana+'</div>'+
  '<div class="pct"><span>推し度</span><div><b id="bar"></b></div><em>'+pct+'%</em></div>'+
  '<div class="desc">'+m.v+'</div>'+
  '<div class="prof"><h3>PROFILE</h3><dl>'+row('ニックネーム',m.nick)+row('エンジェルカラー','<i class="cdot"></i>'+m.color)+
  row('生年月日',m.bd+'（'+age(m.bd)+'歳）')+row('星座',m.star)+row('出身地',m.pref)+'</dl></div>'+
  (m.d?'<div class="desc"><b>メンバー紹介</b><br>'+m.d+'</div>':'')+
  '<a class="btn ghost linkbtn" href="'+m.u+'" target="_blank" rel="noopener">公式プロフィールを見る</a>'+
  '<div style="font-size:12px;color:var(--sub);font-weight:700;margin-top:18px">気になる次点の推し♡</div><div class="rank">'+sub+'</div>'+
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
