// Basic copy/download deterrents. A visitor can still view a public page's source; this stops casual copying.
(function(){
  // Don't let other sites show this page inside a frame (clickjacking / passing it off as theirs).
  if(window.top!==window.self){try{window.top.location=window.self.location}catch(e){document.documentElement.style.display="none"}}

  var block=function(e){e.preventDefault();return false};
  ["contextmenu","copy","cut","dragstart","selectstart"].forEach(function(t){document.addEventListener(t,block)});

  document.addEventListener("keydown",function(e){
    var k=(e.key||"").toLowerCase(), mod=e.ctrlKey||e.metaKey;
    if(k==="f12") return block(e);
    if(mod&&["s","u","p","c","x","a"].indexOf(k)>-1) return block(e);
    if(mod&&e.shiftKey&&["i","j","c"].indexOf(k)>-1) return block(e);
    if(e.metaKey&&e.altKey&&["i","j","c","u"].indexOf(k)>-1) return block(e);
  });
})();
