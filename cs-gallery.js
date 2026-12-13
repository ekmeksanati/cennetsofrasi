
(function(){
 function lb(){var d=document.querySelector('.cs-lb');if(!d){d=document.createElement('div');d.className='cs-lb';
  d.innerHTML='<img alt="">';d.onclick=function(){d.style.display='none'};document.body.appendChild(d);}return d;}
 document.querySelectorAll('.cs-gal').forEach(function(g){
  var th=[].slice.call(g.querySelectorAll('.cs-thumbs img')),m=g.querySelector('.cs-main img'),
      c=g.querySelector('.cs-cap'),i=0;
  function show(k){i=(k+th.length)%th.length;m.src=th[i].getAttribute('data-full');m.alt=th[i].alt;
   c.textContent=th[i].getAttribute('data-cap')||'';th.forEach(function(t,j){t.className=j==i?'on':''});}
  th.forEach(function(t,j){t.onclick=function(){show(j)}});
  g.querySelector('.cs-prev').onclick=function(){show(i-1)};
  g.querySelector('.cs-next').onclick=function(){show(i+1)};
  m.onclick=function(){var d=lb();d.firstChild.src=m.src;d.style.display='flex'};
  if(th.length<2){g.querySelector('.cs-prev').style.display='none';g.querySelector('.cs-next').style.display='none';}
  show(0);
 });
 document.querySelectorAll('.cs-audio').forEach(function(a){
  var au=a.querySelector('audio'),list=JSON.parse(a.getAttribute('data-list')),k=0;
  au.src=list[0];au.onended=function(){k=(k+1)%list.length;au.src=list[k];au.play()};
 });
})();
