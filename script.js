/* ============================================================
   HILLSIDE GOURMET DELI — Main JavaScript
   Features: Loader, Navbar, Slider, Tabs, Forms, Animations
============================================================ */


document.addEventListener('DOMContentLoaded',()=>{
  // LOADER
  const ld=document.getElementById('ld');
  window.addEventListener('load',()=>setTimeout(()=>ld.classList.add('out'),2400));

  // NAVBAR
  const nav=document.getElementById('nav');
  window.addEventListener('scroll',()=>{
    const y=window.scrollY;
    if(y>60){nav.classList.add('stuck');nav.style.top='0';}
    else{nav.classList.remove('stuck');if(document.getElementById('ann'))nav.style.top='36px';}
    document.getElementById('btt').classList.toggle('on',y>500);
    document.querySelectorAll('section[id]').forEach(s=>{
      const t=s.offsetTop-120,b=t+s.offsetHeight;
      const l=document.querySelector('.nl[href="#'+s.id+'"]');
      if(l)l.classList.toggle('on',y>=t&&y<b);
    });
  },{passive:true});

  // MOBILE NAV
  const ham=document.getElementById('ham'),nl=document.getElementById('navL'),mb=document.getElementById('mobBg');
  const cN=()=>{nl.classList.remove('open');mb.classList.remove('on');document.body.style.overflow='';};
  ham.addEventListener('click',()=>{const o=nl.classList.toggle('open');mb.classList.toggle('on',o);document.body.style.overflow=o?'hidden':'';});
  mb.addEventListener('click',cN);
  document.querySelectorAll('.nl').forEach(l=>l.addEventListener('click',cN));

  // HERO SLIDES
  const slides=document.querySelectorAll('.hs'),dots=document.querySelectorAll('.hd');
  let cur=0,slT;
  window.gS=i=>{slides[cur].classList.remove('on');dots[cur].classList.remove('on');cur=i;slides[cur].classList.add('on');dots[cur].classList.add('on');clearInterval(slT);slT=setInterval(()=>window.gS((cur+1)%slides.length),6000);};
  slT=setInterval(()=>window.gS((cur+1)%slides.length),6000);

  // MENU TABS
  document.querySelectorAll('.tb').forEach(b=>b.addEventListener('click',()=>{
    document.querySelectorAll('.tb').forEach(x=>x.classList.remove('on'));
    document.querySelectorAll('.mpanel').forEach(x=>x.classList.remove('on'));
    b.classList.add('on');
    const p=document.getElementById('tp-'+b.dataset.tab);if(p)p.classList.add('on');
  }));

  // REVIEWS SLIDER
  const rt=document.getElementById('revT'),rdw=document.getElementById('rDW');
  if(rt){
    const cards=[...rt.querySelectorAll('.rc')];let rc=0;
    cards.forEach((_,i)=>{const d=document.createElement('button');d.className='rdot'+(i===0?' on':'');d.addEventListener('click',()=>sR(i));rdw.appendChild(d);});
    const sR=i=>{rc=Math.max(0,Math.min(i,cards.length-1));rt.scrollTo({left:cards[rc].offsetLeft,behavior:'smooth'});rdw.querySelectorAll('.rdot').forEach((d,j)=>d.classList.toggle('on',j===rc));};
    document.getElementById('rP').addEventListener('click',()=>sR(rc-1));
    document.getElementById('rN').addEventListener('click',()=>sR(rc+1));
  }

  // SCROLL ANIMATIONS
  const obs=new IntersectionObserver(entries=>entries.forEach(e=>{
    if(e.isIntersecting){
      setTimeout(()=>{e.target.classList.add('vis');e.target.style.opacity='1';e.target.style.transform='none';},+(e.target.dataset.d||0));
      obs.unobserve(e.target);
    }
  }),{threshold:.1});
  document.querySelectorAll('.feat,.mc,.rc,.sp-item,.gi').forEach(el=>{
    if(!el.classList.contains('feat')){el.style.cssText+='opacity:0;transform:translateY(24px);transition:opacity .6s ease,transform .6s ease;';}
    obs.observe(el);
  });

  // CONTACT FORM
  const cF=document.getElementById('cF');
  if(cF)cF.addEventListener('submit',async e=>{
    e.preventDefault();
    const btn=document.getElementById('cBtn'),ok=document.getElementById('fOk'),err=document.getElementById('fErr');
    const fn=document.getElementById('fn').value.trim(),ln=document.getElementById('ln').value.trim(),em=document.getElementById('em').value.trim(),ms=document.getElementById('ms').value.trim();
    ok.classList.remove('on');err.classList.remove('on');
    if(!fn||!ln||!em||!ms){err.classList.add('on');return;}
    btn.innerHTML='<span>Sending...</span> <i class="fas fa-spinner fa-spin"></i>';btn.disabled=true;
    await new Promise(r=>setTimeout(r,1600));
    btn.innerHTML='<span>Send Message</span> <i class="fas fa-paper-plane"></i>';btn.disabled=false;
    ok.classList.add('on');cF.reset();setTimeout(()=>ok.classList.remove('on'),6000);
  });

  // NEWSLETTER
  const nlF=document.getElementById('nlF');
  if(nlF)nlF.addEventListener('submit',async e=>{
    e.preventDefault();const btn=nlF.querySelector('button'),inp=nlF.querySelector('input');
    if(!inp.value||!inp.value.includes('@'))return;
    const orig=btn.innerHTML;btn.textContent='Subscribing...';btn.disabled=true;
    await new Promise(r=>setTimeout(r,1300));
    btn.textContent='✓ Subscribed!';inp.value='';
    setTimeout(()=>{btn.innerHTML=orig;btn.disabled=false;},3500);
  });

  // BACK TO TOP
  document.getElementById('btt').addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));

  // SMOOTH SCROLL
  document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{
    const t=document.querySelector(a.getAttribute('href'));
    if(t){e.preventDefault();window.scrollTo({top:t.offsetTop-72,behavior:'smooth'});}
  }));
});
