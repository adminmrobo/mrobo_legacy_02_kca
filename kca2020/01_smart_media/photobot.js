/* Photo+BoT 재구현 — 기사 맥락 분석 → 테마 라벨 → 라벨 기반 이미지 추천 → 카드뉴스 자동 제작
   2020 스마트미디어 상용화 지원사업 당시 소스코드의 처리 순서를 브라우저용으로 다시 구현했다.
   모든 계산은 이 브라우저 안에서만 하며, 넣은 글과 사진은 어디에도 보내지 않는다. */
(function(){
  'use strict';
  /* 1. 테마 사전: 테마 이름 → 대표 단어(가중치) */
  var THEMES=[
    {id:'stock',name:'증시·주식',kw:{'주가':3,'증시':3,'코스피':3,'코스닥':3,'주식':3,'상장':2,'시가총액':2,'거래량':2,'투자자':2,'외국인':1,'기관':1,'매수':2,'매도':2,'종목':2,'실적':1,'배당':2,'공시':2}},
    {id:'health',name:'의료·감염병',kw:{'코로나':3,'확진':3,'확진자':3,'백신':3,'방역':3,'감염':3,'병원':2,'의료':2,'환자':2,'마스크':2,'접종':3,'질병관리청':3,'바이러스':3,'격리':2,'치료제':2}},
    {id:'heat',name:'폭염·더위',kw:{'폭염':3,'더위':3,'열대야':3,'기온':2,'무더위':3,'온열질환':3,'여름':1,'냉방':2,'열사병':3}},
    {id:'rain',name:'비·태풍',kw:{'태풍':3,'장마':3,'호우':3,'폭우':3,'강수':2,'비':1,'침수':3,'홍수':3,'우산':2,'강풍':2,'기상청':2}},
    {id:'sports',name:'야구·스포츠',kw:{'야구':3,'투수':3,'타자':3,'홈런':3,'경기':2,'선수':2,'감독':2,'리그':2,'구단':2,'시즌':2,'우승':2,'축구':2,'득점':2,'마운드':3,'이닝':3}},
    {id:'chip',name:'반도체·IT',kw:{'반도체':3,'메모리':3,'칩':3,'파운드리':3,'인공지능':2,'데이터센터':2,'서버':2,'소프트웨어':2,'스마트폰':2,'디스플레이':2,'웨이퍼':3,'D램':3}},
    {id:'house',name:'부동산·주거',kw:{'아파트':3,'부동산':3,'집값':3,'전세':3,'월세':3,'분양':3,'청약':3,'매매':2,'재건축':3,'주택':2,'임대':2,'보증금':2}},
    {id:'edu',name:'교육·학교',kw:{'학교':3,'학생':3,'교사':3,'수업':2,'수능':3,'입시':3,'대학':2,'교육':2,'원격수업':3,'개학':3,'교실':2,'학부모':2}},
    {id:'energy',name:'에너지·태양광',kw:{'태양광':3,'에너지':3,'전력':3,'발전':2,'신재생':3,'풍력':3,'탄소':2,'전기요금':3,'원전':3,'배터리':2,'충전':2}},
    {id:'traffic',name:'교통·자동차',kw:{'자동차':3,'교통':3,'도로':2,'고속도로':3,'차량':2,'운전':2,'정체':2,'전기차':3,'신차':3,'귀성':3,'버스':2,'지하철':2}},
    {id:'farm',name:'농업·물가',kw:{'농산물':3,'채소':3,'배추':3,'물가':3,'가격':1,'농가':3,'수확':3,'작황':3,'과일':2,'장바구니':3,'소비자물가':3,'한우':2}},
    {id:'culture',name:'문화·공연',kw:{'공연':3,'콘서트':3,'뮤지컬':3,'무대':3,'관객':3,'영화':2,'전시':2,'축제':2,'배우':2,'가수':2,'연극':3,'개막':2}},
    {id:'bank',name:'금융·은행',kw:{'은행':3,'금리':3,'대출':3,'예금':3,'한국은행':3,'기준금리':3,'이자':2,'금융':2,'적금':3,'카드':1,'환율':2}},
    {id:'air',name:'항공·여행',kw:{'항공':3,'여행':3,'공항':3,'항공편':3,'여객':2,'관광':2,'해외여행':3,'항공사':3,'노선':2,'비행기':3,'휴가':2}},
    {id:'trade',name:'수출·무역',kw:{'수출':3,'수입':2,'무역':3,'항만':3,'컨테이너':3,'선박':3,'해운':3,'관세':3,'물동량':3,'무역수지':3}},
    {id:'chain',name:'블록체인·가상자산',kw:{'블록체인':3,'비트코인':3,'가상자산':3,'암호화폐':3,'코인':2,'거래소':2,'이더리움':3,'채굴':3,'지갑':2,'토큰':2}}
  ];
  var TH={};THEMES.forEach(function(t){TH[t.id]=t;});

  /* 2. 이미지 창고: 그림마다 라벨(테마)을 붙여 둔다 = 라벨링 */
  var LIB=[
    {id:'P01',scene:'stock',title:'시세 화면과 상승선',labels:['stock','chain']},
    {id:'P02',scene:'virus',title:'병원과 바이러스 모형',labels:['health']},
    {id:'P03',scene:'heat',title:'한낮 해와 아지랑이',labels:['heat','energy']},
    {id:'P04',scene:'rain',title:'빗줄기와 우산',labels:['rain']},
    {id:'P05',scene:'baseball',title:'야구장 내야',labels:['sports']},
    {id:'P06',scene:'chip',title:'반도체 칩',labels:['chip']},
    {id:'P07',scene:'apart',title:'아파트 단지',labels:['house']},
    {id:'P08',scene:'school',title:'학교 건물',labels:['edu']},
    {id:'P09',scene:'solar',title:'태양광 패널',labels:['energy','heat']},
    {id:'P10',scene:'traffic',title:'도로 위 자동차',labels:['traffic']},
    {id:'P11',scene:'farm',title:'밭과 가격표',labels:['farm']},
    {id:'P12',scene:'stage',title:'공연 무대 조명',labels:['culture']},
    {id:'P13',scene:'bank',title:'은행 건물과 동전',labels:['bank','stock']},
    {id:'P14',scene:'plane',title:'하늘의 여객기',labels:['air']},
    {id:'P15',scene:'ship',title:'컨테이너선',labels:['trade']},
    {id:'P16',scene:'chain',title:'이어진 블록',labels:['chain']},
    {id:'P17',scene:'tree',title:'노란 가로수 길',labels:[]},
    {id:'P18',scene:'factory',title:'공장 굴뚝',labels:['trade','energy']}
  ];

  /* 3. 견본 기사 (교육용으로 새로 쓴 가상 기사) */
  var SAMPLES=[
    {t:'코로나19 신규 확진자 이틀째 감소…방역 당국 "접종 서둘러야"',b:'질병관리청은 오늘 0시 기준 신규 확진자가 이틀 연속 줄었다고 밝혔다. 방역 당국은 감소세가 이어지려면 고령층 백신 접종이 더 빨라져야 한다고 강조했다. 병원 현장에서는 중증 환자 병상이 여전히 빠듯하다는 목소리가 나온다. 전문가들은 실내 마스크 착용과 환기를 계속 지켜 달라고 당부했다.'},
    {t:'반도체 수출 석 달 만에 반등…메모리 가격 회복',b:'지난달 반도체 수출이 석 달 만에 늘어난 것으로 집계됐다. 데이터센터 서버 투자가 다시 늘면서 메모리 반도체 가격이 회복된 덕분이다. 업계는 하반기 파운드리 주문도 늘 것으로 본다. 다만 스마트폰 수요가 약해 회복 속도는 지켜봐야 한다는 의견도 있다.'},
    {t:'9회말 끝내기 홈런…선두 경쟁 다시 안갯속',b:'프로야구 경기에서 9회말 끝내기 홈런이 터지며 선두 경쟁이 다시 치열해졌다. 선발 투수는 7이닝 동안 마운드를 지키며 1점만 내줬다. 감독은 경기 뒤 선수들의 집중력을 칭찬했다. 두 구단의 승차는 반 경기로 줄었다.'},
    {t:'기준금리 동결…대출 금리 부담은 여전',b:'한국은행이 기준금리를 동결했다. 시장은 동결을 예상했지만 은행 대출 금리는 여전히 높은 수준이다. 예금 금리는 조금씩 내려가고 있어 이자 차이가 커졌다는 지적이 나온다. 전문가들은 환율 움직임이 다음 결정에 영향을 줄 것으로 본다.'},
    {t:'은행나무 길 단풍 절정…주말 나들이객 몰려',b:'도심 은행나무 길에 노란 단풍이 절정을 이뤘다. 주말을 맞아 가족 단위 나들이객이 몰리며 산책로가 붐볐다. 구청은 낙엽 청소 인력을 늘리고 주변 도로 주차를 제한했다. 단풍은 다음 주까지 이어질 전망이다.'},
    {t:'폭염 특보 확대…열대야에 온열질환자 늘어',b:'기상청이 폭염 특보를 전국으로 넓혔다. 밤에도 기온이 25도 아래로 내려가지 않는 열대야가 이어지면서 온열질환자가 늘고 있다. 냉방 수요가 몰려 전력 사용량도 올여름 최고치를 기록했다. 당국은 한낮 야외 활동을 줄여 달라고 당부했다.'}
  ];

  /* ── 단어 나누기 ── */
  var JOSA=['에서는','으로는','에게서','까지는','부터는','이라고','라고','에서','으로','에게','까지','부터','처럼','보다','하고','이며','이다','했다','한다','된다','됐다','하는','하며','하게','으며','에는','과는','와는','은','는','이','가','을','를','에','의','와','과','도','로','만','께','고','며'];
  function tokens(text){
    var raw=(text||'').replace(/[^0-9A-Za-z가-힣\s]/g,' ').split(/\s+/).filter(Boolean),out=[];
    raw.forEach(function(w){var s=w;for(var i=0;i<JOSA.length;i++){var j=JOSA[i];if(s.length>j.length+1&&s.slice(-j.length)===j){s=s.slice(0,-j.length);break;}}
      if(s.length>=2||/^[A-Za-z0-9]{2,}$/.test(s))out.push(s);});
    return out;
  }
  /* 단어 하나가 테마 대표 단어와 맞는지 (앞부분이 같으면 맞다고 본다 — 이 단순함이 함정이 된다) */
  function hit(tok,kw){return tok===kw||(kw.length>=2&&tok.indexOf(kw)===0);}

  /* ── 테마 점수 (단어 빈도 × 테마 가중치, 코사인으로 0~1) ── */
  function themeScores(text,titleText,opt){
    opt=opt||{};var tk=tokens(text),tf={},titleSet={};
    tokens(titleText||'').forEach(function(t){titleSet[t]=1;});
    tk.forEach(function(t){tf[t]=(tf[t]||0)+1;});
    var res=THEMES.map(function(th){
      var dot=0,matched={},n2=0,k2=0;
      Object.keys(th.kw).forEach(function(k){k2+=th.kw[k]*th.kw[k];});
      Object.keys(tf).forEach(function(t){var w=tf[t]*(titleSet[t]&&opt.titleBoost?2:1);n2+=w*w;
        Object.keys(th.kw).forEach(function(k){if(hit(t,k)){dot+=w*th.kw[k];matched[t]=(matched[t]||0)+tf[t];}});});
      var cos=(n2&&k2)?dot/(Math.sqrt(n2)*Math.sqrt(k2)):0;
      return {id:th.id,name:th.name,score:cos,dot:dot,matched:matched};
    });
    res.sort(function(a,b){return b.score-a.score;});
    return res;
  }
  /* ── 라벨 기반 이미지 추천 ── */
  function recommend(scores,lib){
    var m={};scores.forEach(function(s){m[s.id]=s.score;});
    var top=scores[0]&&scores[0].score||1;
    return lib.map(function(p){var s=0,why=[];p.labels.forEach(function(l,i){var v=(m[l]||0)*(i===0?1:0.6);if(v>0){s+=v;why.push(TH[l]?TH[l].name:l);}});
      return {p:p,score:s,pct:Math.round(Math.min(1,s/(top||1))*100),why:why};})
      .filter(function(r){return r.score>0;}).sort(function(a,b){return b.score-a.score;});
  }
  /* ── 요약: 테마 단어가 많고 앞에 있는 문장일수록 점수가 높다 ── */
  function sentences(b){return (b||'').split(/(?<=[.!?。])\s+|\n+/).map(function(s){return s.trim();}).filter(function(s){return s.length>6;});}
  function summarize(body,scores,n){
    var ss=sentences(body),topIds=scores.slice(0,2).map(function(s){return s.id;});
    var sc=ss.map(function(s,i){var t=tokens(s),v=0;t.forEach(function(w){topIds.forEach(function(id){Object.keys(TH[id].kw).forEach(function(k){if(hit(w,k))v+=TH[id].kw[k];});});});
      return {s:s,i:i,v:v/(1+t.length*0.08)+(i===0?2:0)};});
    return sc.slice().sort(function(a,b){return b.v-a.v;}).slice(0,n||3).sort(function(a,b){return a.i-b.i;}).map(function(x){return x.s;});
  }

  window.PhotoBot={THEMES:THEMES,TH:TH,LIB:LIB,SAMPLES:SAMPLES,tokens:tokens,themeScores:themeScores,recommend:recommend,summarize:summarize,sentences:sentences};

  /* ───────── 화면 ───────── */
  var $=function(id){return document.getElementById(id);};
  var USER=[];  /* 내가 올린 사진 */
  var state={};
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  function thumb(p,w,h){var c=document.createElement('canvas');c.width=w;c.height=h;
    if(p.img){var g=c.getContext('2d');var r=Math.max(w/p.img.width,h/p.img.height);g.drawImage(p.img,(w-p.img.width*r)/2,(h-p.img.height*r)/2,p.img.width*r,p.img.height*r);}
    else PixelScenes.draw(p.scene,c);
    c.setAttribute('role','img');c.setAttribute('aria-label',p.title);return c;}

  function run(){
    var title=$('pb-title').value.trim(),body=$('pb-body').value.trim();
    if(!title&&!body){$('pb-msg').textContent='제목이나 본문을 넣어 주세요.';return;}
    $('pb-msg').textContent='';
    var all=title+' '+body,tk=tokens(all),sc=themeScores(all,title,{titleBoost:true});
    var lib=LIB.concat(USER),rec=recommend(sc,lib),sum=summarize(body||title,sc,3);
    state={title:title,body:body,tk:tk,sc:sc,rec:rec,sum:sum};
    /* 1단계: 단어 */
    var tf={};tk.forEach(function(t){tf[t]=(tf[t]||0)+1;});
    var hot={};sc.slice(0,3).forEach(function(s){Object.keys(s.matched).forEach(function(k){hot[k]=1;});});
    $('pb-tokens').innerHTML='<div class="chips">'+Object.keys(tf).sort(function(a,b){return tf[b]-tf[a];}).slice(0,40).map(function(t){
      return '<span class="chip'+(hot[t]?' hot':'')+'">'+esc(t)+(tf[t]>1?' ×'+tf[t]:'')+'</span>';}).join('')+'</div>'+
      '<p class="small muted">단어 '+tk.length+'개, 서로 다른 단어 '+Object.keys(tf).length+'개. 분홍 단어가 테마 사전과 맞은 단어예요.</p>';
    /* 2단계: 테마 라벨 */
    var mx=sc[0].score||1;
    $('pb-themes').innerHTML=sc.slice(0,6).map(function(s,i){return '<div style="margin:8px 0"><b>'+(i+1)+'. '+esc(s.name)+'</b> <span class="muted small">점수 '+s.score.toFixed(3)+
      (Object.keys(s.matched).length?' · 근거 단어: '+Object.keys(s.matched).map(esc).join(', '):' · 근거 단어 없음')+'</span><div class="bar"><i style="width:'+(s.score/mx*100).toFixed(0)+'%"></i></div></div>';}).join('')+
      '<p class="small">자동으로 붙인 라벨: <b>#'+esc(sc[0].name.replace(/\s/g,''))+'</b>'+(sc[1].score>0.5*sc[0].score&&sc[1].score>0?' <b>#'+esc(sc[1].name.replace(/\s/g,''))+'</b>':'')+'</p>';
    /* 3단계: 추천 */
    var box=$('pb-rec');box.innerHTML='';
    if(!rec.length){box.innerHTML='<p>맞는 라벨의 사진이 없어요. 사전에 없는 주제이거나 글이 너무 짧습니다. 사람이 직접 고르는 편이 낫습니다.</p>';}
    rec.slice(0,3).forEach(function(r,i){var d=document.createElement('div');d.className='box';d.style.margin='0';
      d.appendChild(thumb(r.p,320,200));d.firstChild.style.width='100%';d.firstChild.style.height='auto';d.firstChild.style.borderRadius='10px';
      var p=document.createElement('p');p.innerHTML='<b>'+(i+1)+'순위 · '+esc(r.p.title)+'</b>'+(r.p.user?' <span class="chip">내 사진</span>':'')+'<br><span class="small muted">맞음 정도 '+r.pct+'% · 맞은 라벨: '+r.why.map(esc).join(', ')+'</span>';
      d.appendChild(p);box.appendChild(d);});
    /* 4단계: 요약 */
    $('pb-sum').innerHTML='<ol>'+sum.map(function(s){return '<li>'+esc(s)+'</li>';}).join('')+'</ol>';
    drawCards();
    if(window.onPhotoBot)window.onPhotoBot(state);
  }

  /* 카드뉴스 (1080×1080) */
  function wrap(g,text,x,y,maxW,lh){var line='',lines=[];text.split('').forEach(function(ch){var t=line+ch;if(g.measureText(t).width>maxW&&line){lines.push(line);line=ch;}else line=t;});if(line)lines.push(line);
    lines.forEach(function(l,i){g.fillText(l,x,y+i*lh);});return lines.length;}
  var FONT='"Pretendard","Noto Sans KR","Apple SD Gothic Neo","Malgun Gothic",sans-serif';
  function drawCards(){
    var wrapEl=$('pb-cards');wrapEl.innerHTML='';if(!state.sc)return;
    var main=state.rec[0]?state.rec[0].p:null,second=state.rec[1]?state.rec[1].p:main;
    var pages=[{k:'cover'}].concat(state.sum.map(function(s,i){return {k:'body',s:s,i:i};})).concat([{k:'end'}]);
    pages.forEach(function(pg,n){
      var c=document.createElement('canvas');c.width=1080;c.height=1080;var g=c.getContext('2d');
      g.fillStyle='#ffffff';g.fillRect(0,0,1080,1080);
      if(pg.k==='cover'){
        if(main){var im=thumb(main,1080,680);g.drawImage(im,0,0);}else{g.fillStyle='#e9edf2';g.fillRect(0,0,1080,680);}
        g.fillStyle='#111827';g.fillRect(0,680,1080,400);
        g.fillStyle='#ffd54a';g.font='800 34px '+FONT;g.fillText('#'+(state.sc[0].name||'').replace(/\s/g,''),64,750);
        g.fillStyle='#ffffff';g.font='800 58px '+FONT;wrap(g,state.title||state.sum[0]||'',64,840,952,76);
      }else if(pg.k==='body'){
        var pic=(pg.i%2===0?second:main);if(pic){var im2=thumb(pic,1080,420);g.globalAlpha=.9;g.drawImage(im2,0,0);g.globalAlpha=1;}
        g.fillStyle='#1d2330';g.font='900 120px '+FONT;g.fillText(String(pg.i+1).padStart(2,'0'),64,580);
        g.font='600 50px '+FONT;wrap(g,pg.s,64,680,952,74);
      }else{
        g.fillStyle='#f3f5f8';g.fillRect(0,0,1080,1080);g.fillStyle='#1d2330';g.font='800 56px '+FONT;g.fillText('정리',64,180);
        g.font='500 40px '+FONT;var y=270;state.sum.forEach(function(s){y+=wrap(g,'· '+s,64,y,952,58)*58+24;});
        g.fillStyle='#5d6676';g.font='500 30px '+FONT;g.fillText('Photo+BoT 재구현 데모 · 그림은 연구실이 직접 그린 픽셀 장면',64,1010);
      }
      g.fillStyle='rgba(0,0,0,.55)';g.font='700 28px '+FONT;if(pg.k!=='cover'){g.fillText((n+1)+' / '+pages.length,940,1040);}
      c.style.width='100%';c.style.height='auto';c.style.borderRadius='12px';c.style.border='1px solid #dfe3ea';c.setAttribute('role','img');c.setAttribute('aria-label','카드뉴스 '+(n+1)+'장');
      var fig=document.createElement('figure');fig.style.margin='0';fig.appendChild(c);
      var a=document.createElement('button');a.className='ghost';a.textContent=(n+1)+'장 내려받기';a.style.marginTop='6px';
      a.addEventListener('click',function(){var l=document.createElement('a');l.href=c.toDataURL('image/png');l.download='cardnews_'+(n+1)+'.png';l.click();});
      fig.appendChild(a);wrapEl.appendChild(fig);
    });
  }

  function addUser(file){
    var tags=[].slice.call(document.querySelectorAll('#pb-tags input:checked')).map(function(i){return i.value;});
    if(!tags.length){$('pb-upmsg').textContent='이 사진에 맞는 라벨을 하나 이상 골라 주세요. 라벨이 있어야 추천에 들어갑니다.';return;}
    var url=URL.createObjectURL(file),img=new Image();
    img.onload=function(){USER.push({id:'U'+(USER.length+1),img:img,title:file.name.slice(0,24),labels:tags,user:true});
      $('pb-upmsg').textContent='창고에 넣었어요: '+file.name.slice(0,30)+' → '+tags.map(function(t){return TH[t].name;}).join(', ')+'. 다시 분석하면 추천에 들어갑니다.';
      renderLib();if(state.sc)run();};
    img.src=url;
  }
  function renderLib(){var el=$('pb-lib');if(!el)return;el.innerHTML='';LIB.concat(USER).forEach(function(p){var f=document.createElement('figure');f.style.margin='0';
    var c=thumb(p,160,100);c.style.width='100%';c.style.height='auto';c.style.borderRadius='8px';f.appendChild(c);
    var cap=document.createElement('figcaption');cap.className='small';cap.innerHTML=esc(p.id+' '+p.title)+'<br><span class="muted">'+(p.labels.length?p.labels.map(function(l){return '#'+TH[l].name.replace(/\s/g,'');}).join(' '):'라벨 없음')+'</span>';
    f.appendChild(cap);el.appendChild(f);});}

  document.addEventListener('DOMContentLoaded',function(){
    if(!$('pb-run'))return;
    var sel=$('pb-sample');SAMPLES.forEach(function(s,i){var o=document.createElement('option');o.value=i;o.textContent=(i+1)+'. '+s.t;sel.appendChild(o);});
    function load(i){$('pb-title').value=SAMPLES[i].t;$('pb-body').value=SAMPLES[i].b;}
    sel.addEventListener('change',function(){load(+sel.value);run();});
    $('pb-run').addEventListener('click',run);
    $('pb-clear').addEventListener('click',function(){$('pb-title').value='';$('pb-body').value='';$('pb-title').focus();});
    var tg=$('pb-tags');THEMES.forEach(function(t){var l=document.createElement('label');l.className='chip';l.innerHTML='<input type="checkbox" value="'+t.id+'"> '+esc(t.name);tg.appendChild(l);});
    $('pb-file').addEventListener('change',function(e){var f=e.target.files[0];if(f)addUser(f);e.target.value='';});
    renderLib();load(0);run();
  });
})();
