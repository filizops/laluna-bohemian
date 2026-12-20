/* SOUL experiments: see soul.css. Runs only when body has the matching class. */
(function(){
  var b=document.body;
  if(/[?&]soul=off\b/.test(location.search)){[].slice.call(b.classList).filter(function(c){return c==='soul'||c.indexOf('soul-')===0}).forEach(function(c){b.classList.remove(c)});return}
  if(!b.classList.contains('soul'))return;

  /* 1. solid bands: header and buttons treat them as dark sections */
  if(b.classList.contains('soul-colors')){
    document.querySelectorAll('.soul-solid').forEach(function(s){s.classList.add('dark');s.setAttribute('data-theme','dark')});
  }

  /* 2. carousels */
  if(b.classList.contains('soul-carousel')){
    var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.querySelectorAll('.cx').forEach(function(root){
      var track=root.querySelector('.cx-track'),slides=[].slice.call(root.querySelectorAll('.cx-slide')),
          prev=root.querySelector('.cx-prev'),next=root.querySelector('.cx-next'),live=root.querySelector('.cx-live'),
          total=slides.length,cur=-1,raf=0,want=null,wt=0,pad=function(n){return(n<10?'0':'')+n};
      slides.forEach(function(s,i){
        s.setAttribute('role','group');s.setAttribute('aria-roledescription','slide');s.setAttribute('aria-label',(i+1)+' of '+total);
        var n=s.querySelector('.cx-n');if(n)n.innerHTML='<span>'+pad(i+1)+'</span><i></i><span>'+pad(total)+'</span>';
        var im=s.querySelector('img');if(im){im.draggable=false;if(i>2)im.loading='lazy'}
      });
      function step(){return slides.length>1?slides[1].offsetLeft-slides[0].offsetLeft:track.clientWidth}
      function go(i){i=Math.max(0,Math.min(total-1,i));want=i;clearTimeout(wt);wt=setTimeout(function(){want=null},700);
        track.scrollTo({left:slides[i].offsetLeft-slides[0].offsetLeft,behavior:rm?'auto':'smooth'})}
      function base(){return want===null?cur:want}
      function update(){raf=0;var max=track.scrollWidth-track.clientWidth,i=Math.round(track.scrollLeft/step());
        if(track.scrollLeft>=max-2)i=total-1;i=Math.max(0,Math.min(total-1,i));
        if(i!==cur){cur=i;slides.forEach(function(s,k){s.classList.toggle('is-active',k===i);if(k===i)s.setAttribute('aria-current','true');else s.removeAttribute('aria-current')});
          if(live){var t=slides[i].querySelector('b');live.textContent=(t?t.textContent+', ':'')+(i+1)+' of '+total}}
        if(prev)prev.setAttribute('aria-disabled',i===0);if(next)next.setAttribute('aria-disabled',i===total-1)}
      track.addEventListener('scroll',function(){if(want!==null){clearTimeout(wt);wt=setTimeout(function(){want=null},150)}if(!raf)raf=requestAnimationFrame(update)},{passive:true});
      window.addEventListener('resize',function(){go(Math.max(cur,0))});
      if(prev)prev.addEventListener('click',function(){go(base()-1)});
      if(next)next.addEventListener('click',function(){go(base()+1)});
      track.addEventListener('keydown',function(e){var k=e.key;
        if(k==='ArrowRight'){e.preventDefault();go(base()+1)}else if(k==='ArrowLeft'){e.preventDefault();go(base()-1)}
        else if(k==='Home'){e.preventDefault();go(0)}else if(k==='End'){e.preventDefault();go(total-1)}});
      var down=false,sx=0,sl=0,moved=false;
      track.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse'||e.button)return;down=true;moved=false;sx=e.clientX;sl=track.scrollLeft});
      window.addEventListener('pointermove',function(e){if(!down)return;var dx=e.clientX-sx;if(Math.abs(dx)>5){moved=true;track.classList.add('drag')}if(moved)track.scrollLeft=sl-dx});
      window.addEventListener('pointerup',function(){if(!down)return;down=false;if(moved){track.classList.remove('drag');go(Math.round(track.scrollLeft/step()))}});
      track.addEventListener('click',function(e){if(moved){e.preventDefault();moved=false}},true);
      track.scrollLeft=0;update();
    });
  }

  /* 3. the tour entrance card needs no script: tour.js already opens the tour from any [data-tour-open] button */
})();
