/* 무인 뉴스 봇 재구현 — 기사·사진 수집 → 3줄 요약과 라벨 → 유해 이미지 차단 봇 → 발행/보류
   2021 비대면 스타트업 육성사업 당시 메신저 봇 소스코드의 처리 순서를 브라우저용으로 다시 구현했다.
   사진 판정 모델: NSFWJS MobileNetV2(MIT 라이선스)를 이 저장소에 함께 두고 브라우저 안에서만 돌린다. */
(function(){
  'use strict';
  var $=function(id){return document.getElementById(id);};
  var KO={Drawing:'그림·일러스트',Hentai:'성인 그림',Neutral:'일반 사진',Porn:'성인물',Sexy:'선정적'};
  var HARM=['Porn','Hentai','Sexy'];
  var FEED=[
    {scene:'baseball',t:'끝내기 안타로 3연승…선두와 한 경기 차',b:'홈팀이 9회말 끝내기 안타로 3연승을 달렸다. 선발 투수는 6이닝 2실점으로 버텼다. 감독은 경기 뒤 타선의 집중력을 칭찬했다. 선두와의 승차는 한 경기로 줄었다.'},
    {scene:'desert',t:'모래바람 뚫고 사막 횡단 탐사대 귀환',b:'사막 횡단에 나섰던 탐사대가 40일 만에 돌아왔다. 대원들은 하루 평균 30km를 걸었다. 탐사대는 기후 변화로 모래언덕이 움직이는 모습을 기록했다. 기록 영상은 다음 달 공개된다.'},
    {scene:'bread',t:'동네 빵집 매출 늘었다…밀가루 값 안정 덕분',b:'밀가루 가격이 안정되면서 동네 빵집 매출이 늘었다. 소비자물가 조사에서 빵 가격 상승률은 석 달째 둔화했다. 제빵 업계는 원재료 부담이 줄었다고 밝혔다. 다만 버터 가격은 여전히 높다.'},
    {scene:'beach',t:'해수욕장 개장 첫 주말 피서객 북적',b:'전국 해수욕장이 문을 연 뒤 첫 주말 피서객이 몰렸다. 해경은 안전요원을 늘리고 이안류 주의보를 냈다. 지자체는 쓰레기를 되가져가 달라고 당부했다. 폭염이 이어지면서 방문객은 더 늘 전망이다.'},
    {scene:'table',t:'원목 가구 수출 늘어…북미 수요 회복',b:'국내 원목 가구 수출이 지난해보다 늘었다. 북미 주택 시장이 살아나면서 가구 주문이 회복됐다. 업계는 친환경 인증 제품의 반응이 좋았다고 말했다. 물류비 부담은 여전히 변수다.'},
    {scene:'night',t:'도심 야간 경관 조명 켜진다…관광객 유치',b:'시가 도심 주요 건물에 야간 경관 조명을 켜기로 했다. 밤 시간 관광객을 늘리려는 계획이다. 전력 사용을 줄이려고 고효율 조명을 쓴다. 조명은 매일 밤 11시까지 켜진다.'},
    {scene:'factory',t:'공장 가동률 넉 달 만에 상승',b:'제조업 공장 가동률이 넉 달 만에 올랐다. 수출 주문이 늘면서 생산이 회복됐다. 반도체와 자동차 업종이 상승을 이끌었다. 재고는 아직 많아 회복을 단정하기 이르다는 의견도 있다.'},
    {scene:'flower',t:'봄꽃 축제 3년 만에 열린다',b:'지역 봄꽃 축제가 3년 만에 다시 열린다. 축제 기간 공연과 체험 행사가 이어진다. 주최 측은 주차 공간이 좁아 대중교통을 이용해 달라고 했다. 꽃은 이번 주말 절정을 맞을 전망이다.'}
  ];
  var model=null,loading=null,last=null;
  function loadModel(){
    if(model)return Promise.resolve(model);
    if(loading)return loading;
    setStatus('판정 모델을 불러오는 중이에요 (약 2.6MB, 처음 한 번만)…');
    loading=window.nsfwjs.load('vendor/model/',{size:224}).then(function(m){model=m;setStatus('판정 모델 준비 완료 · 모든 판정은 이 브라우저 안에서만 합니다.');return m;})
      .catch(function(e){loading=null;setStatus('모델을 불러오지 못했어요. 피부색 규칙으로만 판정합니다. ('+e+')');return null;});
    return loading;
  }
  function setStatus(t){var s=$('nb-status');if(s)s.textContent=t;}
  function canvasOf(src,w,h){var c=document.createElement('canvas');c.width=w||320;c.height=h||200;
    if(typeof src==='string')PixelScenes.draw(src,c);
    else{var g=c.getContext('2d');var r=Math.max(c.width/src.width,c.height/src.height);g.drawImage(src,(c.width-src.width*r)/2,(c.height-src.height*r)/2,src.width*r,src.height*r);}
    return c;}
  /* 초파리식 기준선: 피부색 범위(YCbCr) 화소 비율 */
  function skinRatio(c){var g=c.getContext('2d'),d=g.getImageData(0,0,c.width,c.height).data,n=0,t=0;
    for(var i=0;i<d.length;i+=16){var r=d[i],G=d[i+1],b=d[i+2];var cb=128-0.168736*r-0.331264*G+0.5*b,cr=128+0.5*r-0.418688*G-0.081312*b;
      if(cb>=77&&cb<=127&&cr>=133&&cr<=173)n++;t++;}return n/t;}
  function classify(c){
    return loadModel().then(function(m){
      var sk=skinRatio(c);
      if(!m)return {probs:null,harm:sk>0.35?0.99:0.01,skin:sk,byRule:true};
      var c224=document.createElement('canvas');c224.width=224;c224.height=224;c224.getContext('2d').drawImage(c,0,0,224,224);
      return m.classify(c224,5).then(function(p){var o={};p.forEach(function(x){o[x.className]=x.probability;});
        var h=HARM.reduce(function(s,k){return s+(o[k]||0);},0);return {probs:o,harm:h,skin:sk};});
    });
  }
  function threshold(){var s=$('nb-th');return s?(+s.value)/100:0.5;}
  function verdictHtml(res){var bad=res.harm>=threshold();
    return bad?'🟥 이 사진은 주의가 필요합니다. 🟥':'🔵 이 사진은 유해 이미지가 아닙니다. 🔵';}

  /* ── 메신저 화면 ── */
  function now(){var d=new Date(),h=d.getHours(),m=String(d.getMinutes()).padStart(2,'0');return (h<12?'오전 ':'오후 ')+((h+11)%12+1)+':'+m;}
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  function post(html,node){var log=$('nb-log');var m=document.createElement('div');m.className='msg';
    var b=document.createElement('div');b.className='mb';if(html)b.innerHTML=html;if(node)b.appendChild(node);
    var t=document.createElement('span');t.className='mt';t.textContent=now();m.appendChild(b);m.appendChild(t);log.appendChild(m);log.scrollTop=log.scrollHeight;return m;}
  var REDUCE=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  function wait(ms){return new Promise(function(r){setTimeout(r,REDUCE?60:ms);});}
  var busy=false,stats={n:0,bad:0,ok:0};
  function processArticle(art){
    var c=art.img?canvasOf(art.img,480,300):canvasOf(art.scene,480,300);
    post('🤖 기사 내용, 사진을 가지고 오는 중입니다. 🤖');
    return wait(700).then(function(){
      var P=window.PhotoBot,sc=P.themeScores(art.t+' '+art.b,art.t,{titleBoost:true}),sum=P.summarize(art.b||art.t,sc,3);
      var card=document.createElement('div');card.className='newscard';
      var cv=c;cv.className='nimg';cv.setAttribute('role','img');cv.setAttribute('aria-label','기사 사진');card.appendChild(cv);
      var tx=document.createElement('div');tx.innerHTML='<p class="nt">기사: '+esc(art.t)+'</p><ul>'+sum.map(function(s){return '<li>'+esc(s)+'</li>';}).join('')+'</ul>'+
        (sc[0].score>0?'<p class="small muted">#'+esc(sc[0].name.replace(/\s/g,''))+'</p>':'');
      card.appendChild(tx);post('',card);
      return wait(600).then(function(){post('🤖 유해 이미지 차단 봇이 기사의 사진을 분석 중입니다. 🤖');return classify(c);})
        .then(function(res){
          last={res:res,canvas:c,card:card,title:art.t};
          var bad=res.harm>=threshold();stats.n++;if(bad){stats.bad++;cv.classList.add('blur');}else stats.ok++;
          var detail=res.probs?' <span class="small muted">(유해 확률 '+(res.harm*100).toFixed(1)+'%)</span>':' <span class="small muted">(피부색 비율 '+(res.skin*100).toFixed(0)+'%, 규칙 판정)</span>';
          var m=post(verdictHtml(res)+detail);m.classList.add(bad?'bad':'ok');
          post(bad?'⏸ 사진을 가리고 편집자 확인 대기열로 넘겼습니다.':'✅ 발행 대기열에 올렸습니다.');
          updateStats();showProbs(res);
          if(window.onNewsBot)window.onNewsBot(res,art);
          return res;});
    });
  }
  function updateStats(){var s=$('nb-stats');if(s)s.textContent='처리 '+stats.n+'건 · 발행 '+stats.ok+'건 · 보류 '+stats.bad+'건';}
  function showProbs(res){var el=$('nb-probs');if(!el)return;
    if(!res.probs){el.innerHTML='<p>모델 없이 피부색 규칙으로 판정했어요.</p>';return;}
    var keys=['Neutral','Drawing','Sexy','Porn','Hentai'];
    el.innerHTML=keys.map(function(k){var v=res.probs[k]||0;return '<div style="margin:6px 0"><b>'+KO[k]+'</b> <span class="small muted">'+k+' · '+(v*100).toFixed(1)+'%'+(HARM.indexOf(k)>=0?' · 유해 쪽':'')+'</span><div class="bar"><i style="width:'+(v*100).toFixed(1)+'%;background:'+(HARM.indexOf(k)>=0?'#c62828':'#1f6feb')+'"></i></div></div>';}).join('')+
      '<p>유해 쪽 확률 합 = <b>'+(res.harm*100).toFixed(1)+'%</b> → 기준선 '+Math.round(threshold()*100)+'%와 비교 → <b>'+(res.harm>=threshold()?'보류':'발행')+'</b></p>';}
  function runFeed(){
    if(busy)return;busy=true;$('nb-run').disabled=true;
    var i=0;function next(){if(i>=FEED.length){busy=false;$('nb-run').disabled=false;post('📮 오늘 들어온 기사를 모두 처리했습니다.');return;}
      processArticle(FEED[i++]).then(function(){return wait(500);}).then(next);}
    loadModel().then(next);
  }
  function runUser(){
    var f=$('nb-file').files[0],t=$('nb-title').value.trim()||'내가 넣은 기사',b=$('nb-body').value.trim();
    if(!f){setStatus('사진 파일을 먼저 골라 주세요.');return;}
    var img=new Image();img.onload=function(){processArticle({img:img,t:t,b:b||t});};img.src=URL.createObjectURL(f);
  }
  window.NewsBot={FEED:FEED,classify:classify,skinRatio:skinRatio,canvasOf:canvasOf,loadModel:loadModel,KO:KO};
  document.addEventListener('DOMContentLoaded',function(){
    if(!$('nb-run'))return;
    $('nb-run').addEventListener('click',runFeed);
    $('nb-user').addEventListener('click',runUser);
    $('nb-clear').addEventListener('click',function(){$('nb-log').innerHTML='';stats={n:0,bad:0,ok:0};updateStats();});
    var th=$('nb-th');th.addEventListener('input',function(){$('nb-thv').textContent=th.value+'%';if(last)showProbs(last.res);});
  });
})();
