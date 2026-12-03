/* 픽셀 장면 그리기 — 이미지 창고용 원본 그림 (사진 대신 직접 그린 16비트풍 장면)
   draw(name, canvas) : 64×40 격자에 그린 뒤 캔버스 크기로 키운다. */
(function(){
  var W=64,H=40;
  function px(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}
  function sky(g,top,bot){for(var y=0;y<H;y++){var t=y/H;g.fillStyle=mix(top,bot,t);g.fillRect(0,y,W,1);}}
  function mix(a,b,t){var A=hex(a),B=hex(b);return 'rgb('+[0,1,2].map(function(i){return Math.round(A[i]+(B[i]-A[i])*t);}).join(',')+')';}
  function hex(h){h=h.replace('#','');return [0,2,4].map(function(i){return parseInt(h.substr(i,2),16);});}
  function rnd(seed){return function(){seed=(seed*1103515245+12345)&0x7fffffff;return seed/0x7fffffff;};}
  var S={
    stock:function(g){px(g,0,0,W,H,'#0f1b2d');for(var x=0;x<W;x+=8)px(g,x,0,1,H,'#16263d');for(var y=0;y<H;y+=8)px(g,0,y,W,1,'#16263d');
      var r=rnd(7),v=28;for(var i=0;i<12;i++){var o=v,c=v+Math.round((r()-.35)*8);c=Math.max(6,Math.min(34,c));var up=c<o;
        px(g,3+i*5,Math.min(o,c)-1,1,Math.abs(o-c)+3,'#9fb3c8');px(g,2+i*5,Math.min(o,c),3,Math.max(2,Math.abs(o-c)),up?'#2ecc71':'#ff5a5a');v=c;}
      for(var k=0;k<60;k++){px(g,2+k,30-Math.round(k*0.35+Math.sin(k/3)*2),1,1,'#ffd54a');}},
    virus:function(g){px(g,0,0,W,H,'#eaf4fb');px(g,6,8,22,26,'#ffffff');px(g,6,8,22,3,'#c9d6e3');for(var y=14;y<32;y+=6)for(var x=9;x<26;x+=6)px(g,x,y,3,3,'#9cc3e6');
      px(g,14,2,6,8,'#ffffff');px(g,16,3,2,6,'#e53935');px(g,15,5,4,2,'#e53935');
      var cx=44,cy=20;for(var a=0;a<12;a++){var t=a/12*Math.PI*2;px(g,Math.round(cx+Math.cos(t)*11),Math.round(cy+Math.sin(t)*11),2,2,'#c62828');}
      for(var y2=-8;y2<=8;y2++)for(var x2=-8;x2<=8;x2++)if(x2*x2+y2*y2<=64)px(g,cx+x2,cy+y2,1,1,(x2+y2)%5===0?'#ef9a9a':'#e57373');},
    heat:function(g){sky(g,'#ff8a3d','#ffd27a');for(var y=-6;y<=6;y++)for(var x=-6;x<=6;x++)if(x*x+y*y<=36)px(g,48+x,10+y,1,1,'#fff3b0');
      for(var k=0;k<6;k++)for(var x3=0;x3<W;x3+=1)px(g,x3,24+k*2+Math.round(Math.sin((x3+k*5)/4)),1,1,'rgba(255,255,255,.35)');px(g,0,34,W,6,'#b5652b');
      px(g,10,22,4,12,'#7a7a7a');px(g,11,18,2,4,'#e53935');},
    rain:function(g){px(g,0,0,W,H,'#55657a');for(var i=0;i<5;i++){px(g,4+i*12,4,14,5,'#8696ab');px(g,6+i*12,2,9,3,'#8696ab');}
      var r=rnd(3);for(var k=0;k<70;k++){var x=Math.floor(r()*W),y=10+Math.floor(r()*26);px(g,x,y,1,3,'#b8d4f0');}
      px(g,26,22,14,3,'#e53935');px(g,28,20,10,2,'#e53935');px(g,32,25,1,9,'#333');px(g,0,36,W,4,'#3c4756');},
    baseball:function(g){sky(g,'#5aa7ff','#bfe0ff');px(g,0,18,W,22,'#2f8f3a');for(var y=18;y<H;y+=4)px(g,0,y,W,2,'#38a046');
      px(g,22,26,20,10,'#c9935a');px(g,31,25,2,2,'#fff');px(g,24,34,2,2,'#fff');px(g,38,34,2,2,'#fff');px(g,31,37,2,2,'#fff');
      px(g,0,12,W,6,'#6b7b8c');for(var x=2;x<W;x+=4)px(g,x,13,2,3,'#d0d7df');for(var y2=-2;y2<=2;y2++)for(var x2=-2;x2<=2;x2++)if(x2*x2+y2*y2<=4)px(g,48+x2,8+y2,1,1,'#ffffff');px(g,47,8,3,1,'#e53935');},
    chip:function(g){px(g,0,0,W,H,'#0b3d2e');for(var x=0;x<W;x+=4)px(g,x,0,1,H,'#0f4d3a');px(g,20,8,24,24,'#1c1f24');px(g,22,10,20,20,'#2b3038');
      for(var i=0;i<6;i++){px(g,22+i*4,4,2,4,'#d4af37');px(g,22+i*4,32,2,4,'#d4af37');px(g,16,10+i*4,4,2,'#d4af37');px(g,44,10+i*4,4,2,'#d4af37');}
      px(g,28,16,8,8,'#4fc3f7');px(g,30,18,4,4,'#b3e5fc');},
    apart:function(g){sky(g,'#8ec5ff','#e3f1ff');var xs=[2,16,30,44];xs.forEach(function(x,i){var h=18+i%2*8;px(g,x,H-h-4,12,h,i%2?'#d7dde5':'#c3ccd8');
      for(var y=H-h-2;y<H-6;y+=4)for(var xx=x+2;xx<x+11;xx+=3)px(g,xx,y,2,2,'#5e7ea3');});px(g,0,H-4,W,4,'#7c8a96');px(g,58,24,4,12,'#3d8b3d');px(g,57,20,6,6,'#4caf50');},
    school:function(g){sky(g,'#9fd3ff','#eaf6ff');px(g,8,14,48,22,'#f2e2c4');px(g,8,12,48,3,'#b7432f');px(g,28,6,8,8,'#f2e2c4');px(g,30,8,4,4,'#ffffff');px(g,31,9,2,2,'#333');
      for(var x=11;x<54;x+=6)if(x<27||x>35){px(g,x,18,4,4,'#5e8fc6');px(g,x,26,4,4,'#5e8fc6');}px(g,29,26,6,10,'#7a4a2a');px(g,0,36,W,4,'#6aa84f');},
    solar:function(g){sky(g,'#62b5ff','#d8efff');for(var y=-4;y<=4;y++)for(var x=-4;x<=4;x++)if(x*x+y*y<=16)px(g,54+x,7+y,1,1,'#ffe066');
      for(var i=0;i<3;i++){var x0=4+i*20,y0=18;for(var k=0;k<10;k++)px(g,x0+k,y0+10-k,14,1,'#24476b');for(var j=0;j<4;j++)px(g,x0+3*j+2,y0+2,1,10,'#4a7bb0');px(g,x0+6,y0+10,2,6,'#888');}
      px(g,0,34,W,6,'#7cb342');},
    traffic:function(g){sky(g,'#a8d8ff','#e9f5ff');px(g,0,22,W,18,'#4b4f55');for(var x=0;x<W;x+=10)px(g,x,30,6,1,'#ffd54a');
      [[6,24,'#e53935'],[30,32,'#1e88e5'],[46,24,'#fbc02d']].forEach(function(c){px(g,c[0],c[1],12,5,c[2]);px(g,c[0]+2,c[1]-3,8,3,c[2]);px(g,c[0]+3,c[1]-2,6,2,'#cfe8ff');px(g,c[0]+2,c[1]+5,2,2,'#111');px(g,c[0]+8,c[1]+5,2,2,'#111');});},
    farm:function(g){sky(g,'#9ed0ff','#f0f8ff');px(g,0,16,W,24,'#8d6e4c');for(var y=18;y<H;y+=4)for(var x=2;x<W;x+=5){px(g,x,y,3,2,'#4caf50');px(g,x+1,y-1,1,1,'#81c784');}
      px(g,40,4,18,10,'#fff');px(g,42,6,6,2,'#e53935');px(g,42,9,12,1,'#555');px(g,42,11,9,1,'#555');px(g,49,6,6,2,'#555');},
    stage:function(g){px(g,0,0,W,H,'#14101f');px(g,0,26,W,14,'#3b2a1e');px(g,0,26,W,2,'#6d4c33');
      g.fillStyle='rgba(255,240,170,.35)';for(var i=0;i<3;i++){g.beginPath();g.moveTo(10+i*22,0);g.lineTo(2+i*22,26);g.lineTo(22+i*22,26);g.fill();}
      px(g,30,16,4,10,'#e0e0e0');px(g,30,13,4,3,'#f5c08a');px(g,26,18,3,1,'#e0e0e0');px(g,34,18,4,1,'#e0e0e0');
      for(var x=2;x<W;x+=4)px(g,x,36,3,4,'#000');},
    bank:function(g){sky(g,'#c9e4ff','#f3f9ff');px(g,8,12,48,4,'#d9d2c3');px(g,6,8,52,4,'#cfc6b4');px(g,20,4,24,4,'#cfc6b4');
      for(var x=10;x<56;x+=8)px(g,x,16,4,16,'#e8e1d2');px(g,6,32,52,4,'#bdb4a2');px(g,0,36,W,4,'#9aa5b1');
      [[50,30],[54,28],[58,26]].forEach(function(c){px(g,c[0],c[1],4,2,'#f4c430');});},
    plane:function(g){sky(g,'#2d8cf0','#bfe3ff');px(g,4,30,14,3,'#fff');px(g,40,8,16,3,'#fff');
      px(g,18,18,30,5,'#f5f7fa');px(g,46,19,4,3,'#f5f7fa');px(g,20,14,4,4,'#e53935');px(g,28,22,10,6,'#dfe6ee');px(g,28,12,8,6,'#dfe6ee');for(var x=24;x<46;x+=3)px(g,x,19,1,1,'#3a6ea5');},
    ship:function(g){sky(g,'#7fc4ff','#d8efff');px(g,0,28,W,12,'#1f5fa8');for(var x=0;x<W;x+=6)px(g,x,30,3,1,'#5fa0e0');
      px(g,8,24,46,6,'#2b2f36');px(g,10,30,42,2,'#2b2f36');var cs=['#e53935','#1e88e5','#43a047','#fb8c00','#8e24aa'];
      for(var i=0;i<7;i++)for(var j=0;j<2;j++)px(g,12+i*5,16+j*4,4,3,cs[(i+j*2)%5]);px(g,46,12,6,12,'#f5f5f5');},
    chain:function(g){px(g,0,0,W,H,'#151a2e');for(var i=0;i<4;i++){var x=4+i*15,y=12+(i%2)*6;px(g,x,y,11,11,'#3949ab');px(g,x+1,y+1,9,9,'#5c6bc0');px(g,x+3,y+3,5,5,'#ffd54a');
      if(i<3){px(g,x+11,y+5,4,1,'#9fa8da');}}for(var k=0;k<20;k++){var r=rnd(k+9);px(g,Math.floor(r()*W),Math.floor(r()*8),1,1,'#7986cb');}},
    tree:function(g){sky(g,'#9fd8ff','#f2fbff');px(g,0,32,W,8,'#a1887f');for(var i=0;i<4;i++){var x=4+i*16;px(g,x+5,18,3,14,'#6d4c41');
      for(var y=-7;y<=7;y++)for(var xx=-7;xx<=7;xx++)if(xx*xx+y*y<=49)px(g,x+6+xx,12+y,1,1,(xx+y+i)%3?'#f9c74f':'#f9a825');}
      for(var k=0;k<25;k++){var r=rnd(k+31);px(g,Math.floor(r()*W),33+Math.floor(r()*6),1,1,'#ffd54a');}},
    desert:function(g){sky(g,'#9ed8ff','#ffe9c7');for(var x=0;x<W;x++){var h=22+Math.round(Math.sin(x/9)*4+Math.sin(x/4)*1.5);px(g,x,h,1,H-h,'#e0b07c');px(g,x,h,1,1,'#efc896');}},
    table:function(g){px(g,0,0,W,H,'#c8946a');for(var y=0;y<H;y+=5)px(g,0,y,W,1,'#b07d55');for(var k=0;k<14;k++){var r=rnd(k+5);px(g,Math.floor(r()*W),Math.floor(r()*H),6,1,'#d9a57a');}
      px(g,22,12,20,16,'#f2d0a9');px(g,24,14,16,12,'#e9b98a');},
    bread:function(g){px(g,0,0,W,H,'#fff6e8');for(var i=0;i<3;i++){var x=6+i*19;px(g,x,14,16,14,'#d9a066');px(g,x+1,12,14,4,'#c98a4f');px(g,x+3,17,10,8,'#f3cf9b');}
      px(g,0,30,W,10,'#e7d3b1');},
    night:function(g){px(g,0,0,W,H,'#0b1026');var r=rnd(11);for(var k=0;k<30;k++)px(g,Math.floor(r()*W),Math.floor(r()*14),1,1,'#ffffff');
      for(var i=0;i<8;i++){var h=10+Math.floor(r()*18),x=i*8;px(g,x,H-h,7,h,'#1c2541');for(var y=H-h+2;y<H-2;y+=3)for(var xx=x+1;xx<x+6;xx+=2)if(r()>.45)px(g,xx,y,1,1,'#ffd166');}},
    flower:function(g){sky(g,'#b3e5fc','#e8f5e9');px(g,0,22,W,18,'#66bb6a');var cs=['#e91e63','#ffeb3b','#ff7043','#ab47bc','#ffffff'];var r=rnd(21);
      for(var k=0;k<40;k++){var x=Math.floor(r()*W),y=24+Math.floor(r()*14);px(g,x,y,2,2,cs[k%5]);px(g,x,y+2,1,2,'#2e7d32');}},
    beach:function(g){sky(g,'#4fc3f7','#e1f5fe');px(g,0,18,W,8,'#0288d1');for(var x=0;x<W;x+=5)px(g,x,24,3,1,'#b3e5fc');px(g,0,26,W,14,'#f3d9a4');
      px(g,46,20,1,12,'#6d4c41');px(g,40,18,13,3,'#ef5350');px(g,42,16,9,2,'#ffffff');},
    factory:function(g){sky(g,'#b0bec5','#eceff1');px(g,4,18,40,18,'#78909c');for(var i=0;i<4;i++){px(g,4+i*10,14,10,4,'#90a4ae');}px(g,48,6,6,30,'#607d8b');
      px(g,47,2,8,4,'#cfd8dc');px(g,50,0,10,2,'#eceff1');for(var x=8;x<42;x+=6)px(g,x,24,3,4,'#ffe082');px(g,0,36,W,4,'#546e7a');}
  };
  function draw(name,cv){var g0=document.createElement('canvas');g0.width=W;g0.height=H;var g=g0.getContext('2d');(S[name]||S.night)(g);
    var g2=cv.getContext('2d');g2.imageSmoothingEnabled=false;g2.drawImage(g0,0,0,cv.width,cv.height);return cv;}
  window.PixelScenes={draw:draw,names:Object.keys(S)};
})();
