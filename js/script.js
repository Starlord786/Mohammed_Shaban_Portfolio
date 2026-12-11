(function(){
  var reduce=matchMedia("(prefers-reduced-motion:reduce)").matches,$=function(s){return document.querySelector(s)};
  // typing
  var words=["Java Full Stack Developer","Spring Boot and React","AI-minded builder"],w=0,c=0,del=false,el=$("#typed");
  function tick(){var t=words[w];el.textContent=t.slice(0,c);
    if(!del&&c===t.length){del=true;return setTimeout(tick,1500)}
    if(del&&c===0){del=false;w=(w+1)%words.length}
    c+=del?-1:1;setTimeout(tick,del?35:70)}
  if(reduce){el.textContent=words[0]}else{setTimeout(tick,900)}
  // name typing
  (function(){
    var sp=[].slice.call(document.querySelectorAll("h1 .l span")),full=sp.map(function(e){return e.textContent});
    document.querySelector("h1").setAttribute("aria-label",full.join(" "));
    if(reduce)return;
    sp.forEach(function(e){e.textContent=""});
    var li=0,ci=0;
    function step(){
      if(li>=sp.length)return;
      sp.forEach(function(e,k){e.classList.toggle("cur",k===li)});
      ci++;sp[li].textContent=full[li].slice(0,ci);
      if(ci>=full[li].length){li++;ci=0;if(li>=sp.length)return setTimeout(function(){},0);return setTimeout(step,260)}
      setTimeout(step,110);
    }
    sp[0].classList.add("cur");setTimeout(step,500);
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
