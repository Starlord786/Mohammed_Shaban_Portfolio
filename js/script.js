(function(){
  var reduce=matchMedia("(prefers-reduced-motion:reduce)").matches,$=function(s){return document.querySelector(s)};
  // typing
  var words=["Java Full Stack Developer","Spring Boot and React","AI-minded builder"],w=0,c=0,del=false,el=$("#typed");
  function tick(){var t=words[w];el.textContent=t.slice(0,c);
    if(!del&&c===t.length){del=true;return setTimeout(tick,1500)}
    if(del&&c===0){del=false;w=(w+1)%words.length}
    c+=del?-1:1;setTimeout(tick,del?35:70)}
  if(reduce){el.textContent=words[0]}else{setTimeout(tick,900)}
  // kinetic eccentric hero name
  (function(){
    var h1=$("#hero-name"),home=$("#home");
    if(!h1)return;
    var words=[].slice.call(h1.querySelectorAll("span[data-word]"));
    var fullWords=words.map(function(w){return w.getAttribute("data-word")||w.textContent});
    h1.setAttribute("aria-label",fullWords.join(" "));
    var chars=[];
    words.forEach(function(w,wi){
      var txt=fullWords[wi];
      w.innerHTML=txt.split("").map(function(ch){
        return '<span class="ch" data-ch="'+ch+'">'+ch+"</span>";
      }).join("");
      [].slice.call(w.querySelectorAll(".ch")).forEach(function(el){
        chars.push({el:el,ch:el.getAttribute("data-ch"),cp:0,tp:0,dx:0,tdx:0});
      });
    });
    if(reduce)return;

    var glyphs="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#*+%@";
    var busy=false,hovering=false,homeVisible=true;
    function scrambleSet(list,stagger){
      if(busy)return;
      busy=true;
      var done=0,total=list.length;
      list.forEach(function(item,idx){
        var el=item.el,orig=item.ch;
        var frames=0,maxFrames=7+Math.round(idx*(stagger||1.5));
        el.classList.add("sc");
        var iv=setInterval(function(){
          frames++;
          if(frames<maxFrames){
            el.textContent=glyphs[Math.floor(Math.random()*glyphs.length)];
          }else{
            clearInterval(iv);
            el.textContent=orig;
            el.classList.remove("sc");
            el.classList.add("fx");
            setTimeout(function(){el.classList.remove("fx")},220);
            done++;
            if(done>=total)busy=false;
          }
        },38);
      });
    }
    setTimeout(function(){scrambleSet(chars,1.6)},140);
    h1.addEventListener("click",function(){scrambleSet(chars,1.2)});

    // ambient subtle electric pulse for idle showcase
    setInterval(function(){
      if(busy||hovering||!homeVisible||document.hidden)return;
      var start=Math.floor(Math.random()*Math.max(1,chars.length-2));
      var slice=chars.slice(start,start+2);
      slice.forEach(function(item,k){
        setTimeout(function(){
          if(busy)return;
          item.el.classList.add("sc");
          item.el.textContent=glyphs[Math.floor(Math.random()*glyphs.length)];
          setTimeout(function(){
            item.el.textContent=item.ch;
            item.el.classList.remove("sc");
            item.el.classList.add("fx");
            setTimeout(function(){item.el.classList.remove("fx")},240);
          },130);
        },k*70);
      });
    },4200);

    // cursor proximity wave & variable-weight morph
    var px=-9999,py=-9999,rafId=0;
    function updateTargets(){
      if(!hovering){
        chars.forEach(function(c){c.tp=0;c.tdx=0});
        return;
      }
      var R=Math.max(140,Math.min(260,innerWidth*.17));
      chars.forEach(function(c){
        var r=c.el.getBoundingClientRect();
        var cx=r.left+r.width*.5,cy=r.top+r.height*.5;
        var dist=Math.hypot(px-cx,py-cy);
        var raw=Math.max(0,1-dist/R);
        c.tp=raw*raw*(3-2*raw);
        c.tdx=((cx-px)/R)*c.tp;
      });
    }
    function tickChars(){
      updateTargets();
      var moving=false;
      chars.forEach(function(c){
        c.cp+=(c.tp-c.cp)*.2;
        c.dx+=(c.tdx-c.dx)*.2;
        if(Math.abs(c.tp-c.cp)>.002||Math.abs(c.tdx-c.dx)>.002)moving=true;
        var p=c.cp;
        c.el.style.setProperty("--p",p.toFixed(3));
        c.el.style.setProperty("--dy",(-p*18).toFixed(2)+"px");
        c.el.style.setProperty("--rot",(c.dx*-12).toFixed(2)+"deg");
        c.el.style.setProperty("--sc",(1+p*.09).toFixed(3));
        c.el.style.setProperty("--w",String(Math.round(900-p*320)));
      });
      if(hovering||moving){rafId=requestAnimationFrame(tickChars)}else{rafId=0}
    }
    function wakeChars(){if(!rafId)rafId=requestAnimationFrame(tickChars)}
    home.addEventListener("pointermove",function(e){
      if(e.pointerType==="touch")return;
      px=e.clientX;py=e.clientY;hovering=true;wakeChars();
    });
    home.addEventListener("pointerleave",function(){hovering=false;wakeChars()});

    // hero ambient magnetic particle field
    var cv=$("#hero-canvas");
    if(cv&&cv.getContext){
      var ctx=cv.getContext("2d"),dpr=Math.min(devicePixelRatio||1,2),W=0,H=0,pts=[],cRaf=0;
      function resizeCv(){
        var rect=cv.getBoundingClientRect();
        W=rect.width||innerWidth;H=rect.height||innerHeight;
        cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);
        ctx.setTransform(dpr,0,0,dpr,0,0);
        var count=W<700?24:46;
        if(pts.length!==count){
          pts=[];
          for(var i=0;i<count;i++){
            pts.push({
              x:Math.random()*W,y:Math.random()*H,
              vx:(Math.random()-.5)*.38,vy:(Math.random()-.5)*.38,
              r:1+Math.random()*1.6,mint:i%4===0
            });
          }
        }
      }
      resizeCv();addEventListener("resize",resizeCv);
      function drawCv(){
        if(!homeVisible){cRaf=0;return}
        ctx.clearRect(0,0,W,H);
        var cRect=cv.getBoundingClientRect();
        var mx=px-cRect.left,my=py-cRect.top,active=hovering&&px>-1000;
        for(var i=0;i<pts.length;i++){
          var a=pts[i];
          a.x+=a.vx;a.y+=a.vy;
          if(a.x<0||a.x>W)a.vx*=-1;
          if(a.y<0||a.y>H)a.vy*=-1;
          if(active){
            var dx=a.x-mx,dy=a.y-my,d=Math.hypot(dx,dy);
            if(d>1&&d<160){
              var f=(1-d/160)*1.3;
              a.x+=(dx/d)*f;a.y+=(dy/d)*f;
            }
          }
          ctx.beginPath();
          ctx.arc(a.x,a.y,a.r,0,Math.PI*2);
          ctx.fillStyle=a.mint?"rgba(124,255,178,.52)":"rgba(255,255,255,.32)";
          ctx.fill();
          for(var j=i+1;j<pts.length;j++){
            var b=pts[j],dd=Math.hypot(a.x-b.x,a.y-b.y);
            if(dd<135){
              var al=(1-dd/135)*.14;
              ctx.strokeStyle=(a.mint||b.mint)?"rgba(124,255,178,"+(al*1.4)+")":"rgba(255,255,255,"+al+")";
              ctx.lineWidth=1;
              ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();
            }
          }
          if(active){
            var md=Math.hypot(a.x-mx,a.y-my);
            if(md<175){
              ctx.strokeStyle="rgba(124,255,178,"+((1-md/175)*.28)+")";
              ctx.lineWidth=1;
              ctx.beginPath();ctx.moveTo(mx,my);ctx.lineTo(a.x,a.y);ctx.stroke();
            }
          }
        }
        cRaf=requestAnimationFrame(drawCv);
      }
      var hIo=new IntersectionObserver(function(es){
        homeVisible=es[0].isIntersecting;
        if(homeVisible&&!cRaf)cRaf=requestAnimationFrame(drawCv);
      },{threshold:.02});
      hIo.observe(home);
      cRaf=requestAnimationFrame(drawCv);
    }

    // magnetic CTA & contact buttons
    document.querySelectorAll(".mag").forEach(function(btn){
      btn.addEventListener("pointermove",function(e){
        if(e.pointerType==="touch")return;
        var r=btn.getBoundingClientRect();
        var dx=(e.clientX-(r.left+r.width*.5))*.22;
        var dy=(e.clientY-(r.top+r.height*.5))*.28;
        btn.style.transform="translate3d("+dx.toFixed(1)+"px,"+(dy-2).toFixed(1)+"px,0)";
      });
      btn.addEventListener("pointerleave",function(){btn.style.transform=""});
    });

    // mechanical slot-reel digit counter (non-serial)
    var rolls=[].slice.call(document.querySelectorAll(".roll[data-val]"));
    rolls.forEach(function(el){
      var val=el.getAttribute("data-val")||el.textContent;
      el.setAttribute("aria-label",val);
      var di=0,html="";
      val.split("").forEach(function(ch){
        if(/\d/.test(ch)){
          var up=di%2===1,seq=[],i;
          for(i=0;i<9;i++)seq.push((Number(ch)+i+1+di*3)%10);
          if(up){seq.unshift(ch)}else{seq.push(ch)}
          html+='<span class="d-win" aria-hidden="true"><span class="d-col" style="--sy:'+(up?"-90%":"0%")+";--ty:"+(up?"0%":"-90%")+";--dl:"+(di*95)+'ms">'
            +seq.map(function(n){return '<span class="d-num">'+n+"</span>"}).join("")
            +"</span></span>";
          di++;
        }else{
          html+='<span class="d-sep" aria-hidden="true">'+ch+"</span>";
        }
      });
      el.innerHTML=html;
      el._dc=di;
    });
    var rIo=new IntersectionObserver(function(es){
      es.forEach(function(e){
        if(!e.isIntersecting)return;
        var el=e.target;
        rIo.unobserve(el);
        el.classList.add("rolling");
        requestAnimationFrame(function(){
          requestAnimationFrame(function(){el.classList.add("rolled")});
        });
        setTimeout(function(){el.classList.remove("rolling")},1200+(el._dc||1)*95);
      });
    },{threshold:.15});
    rolls.forEach(function(el){rIo.observe(el)});
  })();
  // marquee
  var items=["Java","Spring Boot","React","PostgreSQL","Python","Next.js","REST APIs","JWT","FastAPI","Tailwind"],h="";
  for(var r=0;r<2;r++)items.forEach(function(t){h+="<span>"+t+"</span>"});
  $("#mt").innerHTML=h;
  // reveal
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.1});
  document.querySelectorAll(".rv").forEach(function(n){io.observe(n)});
  // glow
  addEventListener("pointermove",function(e){var g=$("#glow");g.style.setProperty("--x",e.clientX+"px");g.style.setProperty("--y",e.clientY+"px")});
  // menu
  var b=document.body,mb=$("#mb");
  function toggle(f){var o=typeof f==="boolean"?f:!b.classList.contains("menu-open");b.classList.toggle("menu-open",o);b.classList.toggle("lock",o);mb.setAttribute("aria-expanded",String(o));$("#mbt").textContent=o?"Close":"Menu"}
  mb.addEventListener("click",function(){toggle()});
  document.querySelectorAll("#ov a").forEach(function(a){a.addEventListener("click",function(){toggle(false)})});
  addEventListener("keydown",function(e){if(e.key==="Escape")toggle(false)});
  // projects accordion
  document.querySelectorAll(".pj").forEach(function(p){
    p.querySelector(".ph").addEventListener("click",function(){
      var o=!p.classList.contains("open");
      document.querySelectorAll(".pj").forEach(function(q){q.classList.remove("open");q.querySelector(".ph").setAttribute("aria-expanded","false")});
      if(o){p.classList.add("open");p.querySelector(".ph").setAttribute("aria-expanded","true")}
    });
  });
  // word scrub
  var big=$("#big"),ws=big.textContent.split(" ");
  big.innerHTML=ws.map(function(t){return '<span class="w">'+t+"</span>"}).join(" ");
  var wEls=[].slice.call(big.querySelectorAll(".w"));
  // clock + copy
  function clk(){try{$("#clock").textContent=new Intl.DateTimeFormat("en-IN",{hour:"2-digit",minute:"2-digit",timeZone:"Asia/Kolkata"}).format(new Date())}catch(e){}}
  clk();setInterval(clk,30000);
  $("#cp").addEventListener("click",function(){
    var btn=this,m="imshabanoffl@gmail.com";
    function ok(){btn.textContent="Copied \u2713";setTimeout(function(){btn.textContent="Copy email"},2000)}
    function fb(){var t=document.createElement("textarea");t.value=m;t.style.position="fixed";t.style.opacity="0";document.body.appendChild(t);t.select();try{document.execCommand("copy");ok()}catch(e){btn.textContent=m}document.body.removeChild(t)}
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(m).then(ok,fb)}else{fb()}
  });
  // scrollspy + progress
  var links=[].slice.call(document.querySelectorAll("#ov a")),secs=links.map(function(a){return $(a.getAttribute("href"))}),cur=-1,names=["Home","About","Skills","Projects","Experience","Education","Contact"];
  function onScroll(){
    var y=scrollY+innerHeight*.4,idx=0;
    secs.forEach(function(s,i){if(s.offsetTop<=y)idx=i});
    if(idx!==cur){cur=idx;links.forEach(function(l,i){l.classList.toggle("on",i===idx)});}
    var hh=document.documentElement.scrollHeight-innerHeight;
    $("#pg").style.transform="scaleX("+(hh>0?scrollY/hh:0)+")";
    var r=big.getBoundingClientRect(),p=Math.min(1,Math.max(0,(innerHeight*.85-r.top)/(r.height+innerHeight*.35)));
    var n=Math.round(p*wEls.length*1.05);
    wEls.forEach(function(e,i){e.classList.toggle("on",i<n)});
  }
  addEventListener("scroll",onScroll,{passive:true});addEventListener("resize",onScroll);onScroll();
})();
