(function(){
  var btn=document.querySelector('.burger'),menu=document.getElementById('menu');
  if(btn){btn.addEventListener('click',function(){var o=menu.classList.toggle('open');btn.setAttribute('aria-expanded',o)});
    menu.addEventListener('click',function(e){if(e.target.tagName==='A'){menu.classList.remove('open');btn.setAttribute('aria-expanded','false')}})}

  // Entradas escalonadas al hacer scroll
  var els=document.querySelectorAll('.rv');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
    els.forEach(function(el){io.observe(el)});
  }else els.forEach(function(el){el.classList.add('in')});

  // Indicador de sección activa
  var links=document.querySelectorAll('.menu a[href^="#"]:not(.btn)');
  if('IntersectionObserver' in window&&links.length){
    var map={};links.forEach(function(a){map[a.getAttribute('href').slice(1)]=a});
    var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){links.forEach(function(a){a.classList.remove('on')});var a=map[e.target.id];if(a)a.classList.add('on')}})},{rootMargin:'-45% 0px -50% 0px'});
    Object.keys(map).forEach(function(id){var s=document.getElementById(id);if(s)so.observe(s)});
  }

  // Formulario: validación + envío por WhatsApp (sin servidor en la demo)
  var f=document.getElementById('form-visita');
  if(f){
    var aviso=document.getElementById('aviso'),t0=Date.now();
    f.addEventListener('submit',function(e){
      e.preventDefault();
      aviso.className='aviso';
      if(f.website.value||Date.now()-t0<3000){return} // honeypot + tiempo mínimo
      var d=new FormData(f);
      if(!d.get('acudiente').trim()||!/^[0-9+\s()-]{7,}$/.test(d.get('telefono'))||!f.acepto.checked){
        aviso.className='aviso err';aviso.textContent='Revisa tu nombre, un teléfono válido y acepta el tratamiento de datos.';return}
      var msg='Hola, quiero agendar una visita al jardín.%0A'+
        'Nombre: '+encodeURIComponent(d.get('acudiente'))+'%0A'+
        'Teléfono: '+encodeURIComponent(d.get('telefono'))+'%0A'+
        'Edad del niño/a: '+encodeURIComponent(d.get('edad'))+'%0A'+
        'Comentario: '+encodeURIComponent(d.get('mensaje')||'-');
      aviso.className='aviso ok';aviso.textContent='¡Listo! Te abrimos WhatsApp para enviar tu solicitud.';
      window.open('https://wa.me/573000000000?text='+msg,'_blank','noopener');
      f.reset();
    });
  }
  var y=document.getElementById('anio');if(y)y.textContent=new Date().getFullYear();
})();

// ===== Profundidad: parallax, inclinación 3D y barra de avance =====
(function(){
  var reduce=window.matchMedia('(prefers-reduced-motion:reduce)').matches;
  var bar=document.createElement('div');bar.className='scrollbar';bar.setAttribute('aria-hidden','true');document.body.appendChild(bar);
  var deco=[].slice.call(document.querySelectorAll('.deco .d')),tick=false;
  function frame(){
    tick=false;var h=document.documentElement.scrollHeight-innerHeight;
    bar.style.transform='scaleX('+(h>0?scrollY/h:0)+')';
    if(!reduce)deco.forEach(function(el){el.style.transform='translateY('+(scrollY*parseFloat(el.dataset.speed)*-1)+'px) rotate('+(scrollY*parseFloat(el.dataset.speed)*.4)+'deg)'});
  }
  addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(frame)}},{passive:true});frame();
  if(reduce||!matchMedia('(hover:hover)').matches)return;
  var hero=document.querySelector('.hero'),px=[].slice.call(document.querySelectorAll('.px'));
  if(hero)hero.addEventListener('mousemove',function(e){
    var r=hero.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    px.forEach(function(el){var d=parseFloat(el.dataset.depth);el.style.transform='translate('+(x*d)+'px,'+(y*d*.6)+'px)'})});
  hero&&hero.addEventListener('mouseleave',function(){px.forEach(function(el){el.style.transform=''})});
  document.querySelectorAll('.card:not(form)').forEach(function(c){
    c.addEventListener('mousemove',function(e){
      var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
      c.style.setProperty('--mx',x*100+'%');c.style.setProperty('--my',y*100+'%');
      c.style.transform='perspective(800px) rotateX('+((.5-y)*7)+'deg) rotateY('+((x-.5)*9)+'deg) translateY(-6px)'});
    c.addEventListener('mouseleave',function(){c.style.transform=''});
  });
})();
