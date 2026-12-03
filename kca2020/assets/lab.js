/* AHNBOAT 연구실 공용 도우미 — 캐릭터 말풍선, 진행 막대, 확인 퀴즈 */
(function(){
  var BASE=(document.querySelector('script[src$="lab.js"]')||{}).src||'';
  BASE=BASE.replace(/lab\.js.*$/,'sprites/');
  var NAMES={doc:'박사',asst:'조수 하루',fly:'초파리 연구원',robo:'주판봇',sia:'인턴 시아',moa:'인턴 모아'};
  var ALIAS={doc_front:'doc_e08',doc_board:'doc_e07',doc_judge:'doc_e10',doc_verdict:'doc_e18',doc_think:'doc_e09',doc_magic:'doc_e16',
    asst_smile:'asst_e13',asst_firm:'asst_e12',asst_report:'asst_e07',asst_spark:'asst_e01',asst_shock:'asst_e24',asst_sigh:'asst_e02',asst_proud:'asst_e16',
    fly_clip:'fly_e10',fly_point:'fly_e08',fly_arms:'fly_e16',fly_coffee:'fly_e13',fly_cry:'fly_e21',fly_magnify:'fly_e07',
    robo_smile:'robo_e13',robo_coin:'robo_e16',robo_happy:'robo_e12',robo_sigh:'robo_e20',robo_meh:'robo_e18',robo_wow:'robo_e04',robo_calc:'robo_e09',robo_chart:'robo_e07',robo_blush:'robo_e14',
    sia_smile:'sia_e13',sia_doze:'sia_e17',sia_signal:'sia_e10',moa_smile:'moa_e13',moa_cheer:'moa_e12',moa_tea:'moa_e01'};
  var BASIC={doc:'doc_e08',asst:'asst_e13',fly:'fly_e10',robo:'robo_e13',sia:'sia_e13',moa:'moa_e13'};
  function src(key,size){var k=ALIAS[key]||key;return BASE+k+'_'+(size||96)+'.webp';}
  window.LabSprite={src:src,names:NAMES,set:function(img,key,size){var who=(key||'').split('_')[0];
    img.onerror=function(){img.onerror=null;img.src=src(BASIC[who]||'doc_e08',size);};img.src=src(key,size);}};
  function build(el){
    if(el.dataset.built)return;el.dataset.built=1;
    var who=el.dataset.who,face=el.dataset.face||BASIC[who];
    var img=document.createElement('img');img.className='face';img.alt=NAMES[who]||'';img.width=64;img.height=64;img.loading='lazy';
    LabSprite.set(img,face,96);
    var bub=document.createElement('div');bub.className='bub';
    var nm=document.createElement('span');nm.className='nm';nm.textContent=el.dataset.name||NAMES[who]||'';
    while(el.firstChild)bub.appendChild(el.firstChild);
    bub.insertBefore(nm,bub.firstChild);el.appendChild(img);el.appendChild(bub);
  }
  window.LabSay=function(el,face,html){var img=el.querySelector('img.face');if(img&&face)LabSprite.set(img,face,96);
    if(html!=null){var b=el.querySelector('.bub');var nm=b.querySelector('.nm');b.innerHTML='';b.appendChild(nm);var s=document.createElement('span');s.innerHTML=html;b.appendChild(s);}};
  window.LabBuild=function(root){(root||document).querySelectorAll('.say').forEach(build);};
  function quiz(q){
    var ans=q.dataset.answer,fb=q.querySelector('.fb');
    q.querySelectorAll('.opts button').forEach(function(b){b.addEventListener('click',function(){
      q.querySelectorAll('.opts button').forEach(function(x){x.classList.remove('ok','no');});
      var right=b.dataset.k===ans;b.classList.add(right?'ok':'no');
      fb.innerHTML=right?(q.dataset.ok||'맞아요.'):(q.dataset.no||'다시 한 번 생각해 볼까요?');});});
  }
  document.addEventListener('DOMContentLoaded',function(){
    document.querySelectorAll('.say').forEach(build);
    document.querySelectorAll('.quiz').forEach(quiz);
    document.querySelectorAll('img[data-sprite]').forEach(function(i){LabSprite.set(i,i.dataset.sprite,+i.dataset.size||192);});
    var bar=document.getElementById('progress');
    if(bar){var f=function(){var h=document.documentElement;var p=h.scrollTop/Math.max(1,h.scrollHeight-h.clientHeight);bar.style.width=(p*100).toFixed(1)+'%';};
      addEventListener('scroll',f,{passive:true});f();}
    var exp=document.getElementById('export-json');
    if(exp){var btn=document.getElementById('export-dl');if(btn)btn.addEventListener('click',function(){
      var blob=new Blob([exp.textContent],{type:'application/json'});var a=document.createElement('a');a.href=URL.createObjectURL(blob);
      a.download=btn.dataset.file||'bundle.json';a.click();setTimeout(function(){URL.revokeObjectURL(a.href);},2000);});}
  });
})();
