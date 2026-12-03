/* 推しメン診断 — データは公式サイトのプロフィールページ掲載の情報です（2026-12 時点）。
   d（メンバー紹介文）は空欄です。公式サイト等で確認できた内容だけを書き足してください。 */
var M={
 n:{name:'松元寧音',kana:'MATSUMOTO NENE',c:'#ff8fb8',e:'🩷',p:'nene',u:'https://straight-angeli.com/profile/item-33/',
    nick:'ねねちゃん、ねねつん',color:'ミルキーピンク',bd:'2005.08.08',star:'しし座',pref:'徳島県',
    d:''},
 h:{name:'織田ひまり',kana:'ORITA HIMARI',c:'#4fb8f5',e:'💙',p:'himari',u:'https://straight-angeli.com/profile/item-31/',
    nick:'ひまり',color:'アクアブルー',bd:'2006.06.08',star:'ふたご座',pref:'大阪府',
    d:''},
 s:{name:'相羽星良',kana:'AIBA SEIRA',c:'#ff9d3d',e:'🧡',p:'seira',u:'https://straight-angeli.com/profile/item-37/',
    nick:'せいら、星ちゃん',color:'アプリコットオレンジ',bd:'2006.08.19',star:'しし座',pref:'東京都',
    d:''},
 a:{name:'吉田有梨沙',kana:'YOSHIDA ARISA',c:'#4fc994',e:'💚',p:'arisa',u:'https://straight-angeli.com/profile/item-34/',
    nick:'ありさ',color:'ミントグリーン',bd:'2006.06.09',star:'ふたご座',pref:'大阪府',
    d:''},
 k:{name:'高嶋杏',kana:'TAKASHIMA AN',c:'#f5b800',e:'💛',p:'an',u:'https://straight-angeli.com/profile/item-36/',
    nick:'あんちゃん',color:'ハニーイエロー',bd:'2007.08.04',star:'しし座',pref:'東京都',
    d:''},
 o:{name:'大山蒼生',kana:'OYAMA AOI',c:'#e5566d',e:'❤️',p:'aoi',u:'https://straight-angeli.com/profile/item-35/',
    nick:'あおい',color:'ローズレッド',bd:'2006.10.31',star:'さそり座',pref:'大阪府',
    d:''}
};
/* おすすめ楽曲：公式チャンネルのMV。追加する場合は {t:'曲名',id:'YouTubeの動画ID'} を足してください */
var MV=[
 {t:'魔法のアンブレラ',id:'Vh3LgAijkss'},
 {t:'STARlighT',id:'-4-k0PvgjLk'},
 {t:'僕ら羽ばたいた日',id:'TIgxLqTXUxQ'}
];
var order=['n','h','s','a','k','o'];
var Q=[
 ['推しに一番求めるものは？',[['一緒にいると元気になれる明るさ','n'],['ステージで輝く圧倒的なパフォーマンス','h'],['見ているだけで癒やされる雰囲気','s'],['努力を続ける真っすぐな姿勢','a'],['思わず笑ってしまう親しみやすさ','k'],['自分の世界観をしっかり持っている個性','o']]],
 ['ライブでいちばん見たい瞬間は？',[['一曲目のイントロが流れた瞬間','o'],['ファンみんなで盛り上がるコールの場面','k'],['しっとり聴かせるバラード','h'],['メンバーが楽しそうに話すMC','n'],['ステージいっぱいに動き回るダンス','a'],['最後の挨拶で見せる表情','s']]],
 ['どんなギャップにときめく？',[['普段は控えめなのにステージでは大胆','s'],['おしゃべり好きなのにダンスはクール','o'],['ふんわりしているのに芯が強い','n'],['しっかり者なのにときどき天然','h'],['クールに見えて実は甘えん坊','k'],['元気いっぱいなのに涙もろい','a']]],
 ['ファンサでいちばん嬉しいのは？',[['目が合ってにっこり笑ってくれる','k'],['指さしやハートをもらえる','s'],['手を振って名前を呼んでくれる','a'],['ひとことで返事をしてくれる','o'],['ウインクやポーズをしてくれる','n'],['丁寧にお辞儀で感謝を伝えてくれる','h']]],
 ['惹かれるパフォーマンスは？',[['透明感のある歌声','a'],['力強く伸びる歌声','n'],['やさしく包み込む歌声','k'],['表現力のある歌い方','h'],['キレのあるダンス','o'],['表情豊かな見せ方','s']]],
 ['推しにやってほしい活動は？',[['バラエティ番組での活躍','h'],['ドラマや映画への出演','a'],['ファッション誌のモデル','o'],['ソロでの歌のリリース','s'],['SNSでの日常の発信','n'],['ライブ配信でのファン交流','k']]],
 ['推しと一緒に過ごすなら？',[['おいしいものを食べに行く','n'],['ショッピングを楽しむ','k'],['のんびりおしゃべりする','o'],['遊園地ではしゃぐ','a'],['映画を一緒に見る','s'],['旅行に出かける','h']]]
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
  app.innerHTML='<div class="card load"><div class="wing">🪽</div><h1 style="font-size:20px">あなたの推しを診断しています…</h1></div>';
  setTimeout(result,1400);
}
function row(l,v){return '<dt>'+l+'</dt><dd>'+v+'</dd>'}
function result(){
  var r=order.map(function(k){return {k:k,s:st.sc[k]+Math.random()*.5}}).sort(function(a,b){return b.s-a.s});
  var top=r[0].k,m=M[top],pct=Math.min(99,Math.round(70+29*Math.min(1,st.sc[top]/7)));
  var v=MV[Math.floor(Math.random()*MV.length)];
  var txt='そんな私は「'+m.name+'」推し'+m.e+'（推し度'+pct+'%）でした！\n#推しメン診断 #ストアン #StraightAngeli';
  app.innerHTML='<div class="card res" style="--c:'+m.c+'"><div class="lead2">そんなあなたは…</div>'+
  '<div class="hero"><img data-base="img/members/'+m.p+'" alt="'+m.name+'"></div>'+
  '<div class="name">'+m.name+'<span>推し！</span></div><div class="kana">'+m.kana+'</div>'+
  '<div class="pct"><span>推し度</span><div><b id="bar"></b></div><em>'+pct+'%</em></div>'+
  '<div class="desc">'+m.color+'のエンジェルカラーを持つ'+m.name+'さんが、あなたにぴったりの推しメンです。</div>'+
  '<div class="prof"><h3>PROFILE</h3><dl>'+row('ニックネーム',m.nick)+row('エンジェルカラー','<i class="cdot"></i>'+m.color)+
  row('生年月日',m.bd+'（'+age(m.bd)+'歳）')+row('星座',m.star)+row('出身地',m.pref)+'</dl></div>'+
  (m.d?'<div class="desc"><b>メンバー紹介</b><br>'+m.d+'</div>':'')+
  '<div class="mv"><h3>おすすめ楽曲はこちら</h3><div class="mvbox"><iframe src="https://www.youtube.com/embed/'+v.id+'" title="'+v.t+'" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div><div class="mvt">'+v.t+' / Music Video</div></div>'+
  '<a class="btn ghost linkbtn" href="'+m.u+'" target="_blank" rel="noopener">公式プロフィールを見る</a>'+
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
