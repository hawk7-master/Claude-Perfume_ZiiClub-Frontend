/* ===== Cloudé Perfumes — Script ===== */
(function(){
  /* --- Particles --- */
  const pc=document.getElementById('particles');
  for(let i=0;i<20;i++){
    const p=document.createElement('div');p.className='particle';
    const s=Math.random()*4+2;
    p.style.cssText=`width:${s}px;height:${s}px;left:${Math.random()*100}%;animation-duration:${Math.random()*12+10}s;animation-delay:${Math.random()*10}s;`;
    pc.appendChild(p);
  }

  /* --- Loader --- */
  window.addEventListener('load',()=>{
    setTimeout(()=>{document.getElementById('loader').classList.add('hide');initAnimations();},2200);
  });

  /* --- Navbar scroll --- */
  const nb=document.getElementById('navbar');
  const pb=document.querySelector('.promo-bar');
  window.addEventListener('scroll',()=>{nb.classList.toggle('scrolled',window.scrollY>60);if(pb)pb.classList.toggle('hide',window.scrollY>60);},{passive:true});

  /* --- Cart Badge Sync --- */
  function updateCartBadge() {
    const cart = JSON.parse(localStorage.getItem('cloud_cart')) || [];
    const badges = document.querySelectorAll('.cart-badge');
    badges.forEach(b => {
        b.textContent = cart.length;
        b.style.display = cart.length > 0 ? 'flex' : 'none';
    });
  }
  
  window.quickAdd = function(name, type, size, price, image) {
    const cart = JSON.parse(localStorage.getItem('cloud_cart')) || [];
    cart.push({
      cartId: Date.now(),
      name,
      type,
      size,
      price: parseFloat(price),
      image
    });
    localStorage.setItem('cloud_cart', JSON.stringify(cart));
    updateCartBadge();
    // Show styled toast instead of native alert
    const existing = document.getElementById('cloude-quickadd-toast');
    if (existing) existing.remove();
    const toast = document.createElement('div');
    toast.id = 'cloude-quickadd-toast';
    const esc = window.CloudeSecurity ? window.CloudeSecurity.escapeHTML : (s) => String(s);
    toast.innerHTML = `<strong>${esc(name)}</strong> added to your collection!`;
    toast.style.cssText = 'position:fixed;bottom:100px;left:50%;transform:translateX(-50%);background:linear-gradient(135deg,rgba(255,255,255,0.95),rgba(250,240,245,0.95));backdrop-filter:blur(20px);padding:1rem 2rem;border-radius:16px;box-shadow:0 10px 40px rgba(180,140,160,0.25);border:1px solid rgba(220,180,195,0.3);z-index:99999;font-family:Inter,sans-serif;font-size:0.85rem;color:#5a404b;animation:fadeInUp 0.3s ease;';
    document.body.appendChild(toast);
    setTimeout(() => { toast.style.opacity = '0'; toast.style.transition = 'opacity 0.3s'; setTimeout(() => toast.remove(), 300); }, 2500);
  };
  document.addEventListener('DOMContentLoaded', updateCartBadge);

  /* --- Smooth scroll anchors --- */
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click',e=>{
      e.preventDefault();const t=document.querySelector(a.getAttribute('href'));
      if(t)t.scrollIntoView({behavior:'smooth',block:'start'});
    });
  });

  /* --- Mouse tilt on hero bottle --- */
  const bottle=document.getElementById('hero-bottle');
  const bc=document.getElementById('bottle-container');
  if(bottle&&bc){
    document.addEventListener('mousemove',e=>{
      if(window.scrollY>window.innerHeight)return;
      const cx=window.innerWidth/2,cy=window.innerHeight/2;
      const dx=(e.clientX-cx)/cx,dy=(e.clientY-cy)/cy;

      /* Fog parallax depth on mouse move */
      const fogBack=document.querySelector('.fog-back');
      const fogMid=document.querySelector('.fog-mid');
      const fogFront=document.querySelector('.fog-front');
      if(fogBack) fogBack.style.transform=`translate(${dx*8}px, ${dy*5}px)`;
      if(fogMid) fogMid.style.transform=`translate(${dx*15}px, ${dy*10}px)`;
      if(fogFront) fogFront.style.transform=`translate(${dx*25}px, ${dy*15}px)`;
    });
  }

  function initAnimations(){
    gsap.registerPlugin(ScrollTrigger);

    /* --- Hero entrance --- */
    const htl=gsap.timeline({delay:.2});
    htl.to('.title-word',{y:0,opacity:1,duration:1.2,ease:'power4.out',stagger:.15});
    htl.to('.hero-desc',{y:0,opacity:1,duration:.8,ease:'power2.out'},'-=.7');
    htl.to('.hero-btns',{y:0,opacity:1,duration:.8,ease:'power2.out'},'-=.6');
    htl.to('.hero-features',{y:0,opacity:1,duration:.8,ease:'power2.out'},'-=.5');

    /* --- Floating bottle (continuous) --- */
    gsap.to('#hero-bottle',{y:'-=20',duration:3,ease:'sine.inOut',yoyo:true,repeat:-1});
    gsap.to('#hero-flowers',{y:'-=10',x:'+=5',duration:4,ease:'sine.inOut',yoyo:true,repeat:-1});

    /* --- Bubble Ecosystem --- */
    (function bubbleEcosystem(){
      const layer=document.getElementById('bubble-layer');
      if(!layer)return;
      const imgs=['assets/bubble-1.png','assets/bubble-2.png'];
      const bubbles=[];
      const mouse={x:-9999,y:-9999};

      /* Bubble configs: depth layers */
      const configs=[
        /* Background — slow, blurred, large */
        {size:[90,160],opacity:[.15,.25],blur:[3,5],speed:[18,28],z:0,count:12},
        /* Mid-layer */
        {size:[40,90],opacity:[.25,.45],blur:[1,2],speed:[14,22],z:1,count:20},
        /* Foreground — crisp, small-medium, faster */
        {size:[18,55],opacity:[.35,.6],blur:[0,0.5],speed:[10,16],z:2,count:18},
        /* Micro ambient */
        {size:[8,18],opacity:[.2,.4],blur:[0,1],speed:[12,20],z:1,count:14}
      ];

      function rand(a,b){return Math.random()*(b-a)+a}

      function createBubble(cfg){
        const el=document.createElement('div');
        el.className='hero-bubble';
        const img=document.createElement('img');
        img.src=Math.random()<0.95 ? imgs[1] : imgs[0]; // 95% bubble-2
        img.loading='lazy';
        el.appendChild(img);

        const s=rand(cfg.size[0],cfg.size[1]);
        const o=rand(cfg.opacity[0],cfg.opacity[1]);
        const b=rand(cfg.blur[0],cfg.blur[1]);
        const startX=rand(-5,105);
        const startY=rand(-5,105);

        el.style.cssText=`width:${s}px;height:${s}px;opacity:${o};filter:blur(${b}px);left:${startX}%;top:${startY}%;`;
        layer.appendChild(el);

        const bub={el,s,cfg};
        bubbles.push(bub);

        /* These animations run forever and don't need to be recreated on every loop */
        /* Wobble sub-animation */
        gsap.to(el,{
          x:'+='+rand(5,20),
          duration:rand(3,6),
          ease:'sine.inOut',
          yoyo:true,
          repeat:-1
        });
        gsap.to(el,{
          y:'+='+rand(3,10),
          duration:rand(2.5,5),
          ease:'sine.inOut',
          yoyo:true,
          repeat:-1
        });
        /* Subtle scale pulse */
        gsap.to(el,{
          scale:rand(1.03,1.12),
          duration:rand(3,7),
          ease:'sine.inOut',
          yoyo:true,
          repeat:-1
        });

        animateBubble(bub,startX,startY);
        return bub;
      }

      function animateBubble(bub){
        const dur=rand(bub.cfg.speed[0],bub.cfg.speed[1]);
        const driftX=rand(-25,25);
        const driftY=rand(-30,-8);
        const rot=rand(-180,180);

        const tl=gsap.timeline({
          onComplete:()=>{
            /* Reset to random edge position */
            const edge=Math.random();
            let nx,ny;
            if(edge<.4){nx=rand(-10,110);ny=rand(100,115);}        /* from bottom */
            else if(edge<.65){nx=rand(-15,-5);ny=rand(10,90);}     /* from left */
            else if(edge<.9){nx=rand(105,115);ny=rand(10,90);}     /* from right */
            else{nx=rand(-10,110);ny=rand(-15,-5);}                /* from top */
            
            gsap.set(bub.el,{left:nx+'%',top:ny+'%',opacity:0});
            gsap.to(bub.el,{opacity:rand(bub.cfg.opacity[0],bub.cfg.opacity[1]),duration:2});
            animateBubble(bub);
          }
        });

        tl.to(bub.el,{
          x:driftX+'vw',
          y:driftY+'vh',
          rotation:rot,
          duration:dur,
          ease:'none'
        },0);

        /* Fade out near the end of life to 'regenerate' smoothly */
        tl.to(bub.el,{
          opacity:0,
          duration:1.5
        }, dur - 1.5);
      }

      /* Spawn all bubbles */
      configs.forEach(cfg=>{
        for(let i=0;i<cfg.count;i++){
          setTimeout(()=>createBubble(cfg),rand(0,3000));
        }
      });

      /* Mouse proximity repulsion */
      const hero=document.querySelector('.hero');
      if(hero){
        hero.addEventListener('mousemove',e=>{
          const rect=hero.getBoundingClientRect();
          mouse.x=e.clientX-rect.left;
          mouse.y=e.clientY-rect.top;
        });
        hero.addEventListener('mouseleave',()=>{mouse.x=-9999;mouse.y=-9999;});

        gsap.ticker.add(()=>{
          bubbles.forEach(bub=>{
            const r=bub.el.getBoundingClientRect();
            const heroR=hero.getBoundingClientRect();
            const bx=r.left-heroR.left+r.width/2;
            const by=r.top-heroR.top+r.height/2;
            const dx=bx-mouse.x;
            const dy=by-mouse.y;
            const dist=Math.sqrt(dx*dx+dy*dy);
            const radius=120;
            if(dist<radius&&dist>0){
              const force=(radius-dist)/radius*30;
              const ax=dx/dist*force;
              const ay=dy/dist*force;
              gsap.to(bub.el,{x:'+='+ax,y:'+='+ay,duration:0.8,ease:'power2.out',overwrite:'auto'});
            }
          });
        });
      }
    })();

    /* --- Manifesto text reveal --- */
    gsap.utils.toArray('.m-line').forEach((el,i)=>{
      gsap.to(el,{opacity:1,y:0,filter:'blur(0px)',duration:1,ease:'power3.out',
        scrollTrigger:{trigger:el,start:'top 80%',toggleActions:'play none none reverse'}
      });
    });

    /* --- Generic reveal for [data-reveal] --- */
    gsap.utils.toArray('[data-reveal]').forEach((el,i)=>{
      gsap.to(el,{opacity:1,y:0,x:0,scale:1,filter:'blur(0px)',duration:1,ease:'power3.out',
        scrollTrigger:{trigger:el,start:'top 85%',toggleActions:'play none none none',once:true}
      });
    });

    /* --- Product cards stagger --- */
    ScrollTrigger.batch('.product-card',{
      onEnter:batch=>gsap.to(batch,{opacity:1,y:0,stagger:.12,duration:.8,ease:'power3.out'}),
      start:'top 85%'
    });

    /* --- Category cards stagger --- */
    ScrollTrigger.batch('.category-card',{
      onEnter:batch=>gsap.to(batch,{opacity:1,y:0,stagger:.1,duration:.8,ease:'power3.out'}),
      start:'top 85%'
    });

    /* --- Story section --- */
    gsap.to('.story-image',{opacity:1,x:0,duration:1.2,ease:'power3.out',
      scrollTrigger:{trigger:'.story-container',start:'top 70%'}});
    gsap.to('.story-content',{opacity:1,x:0,duration:1.2,ease:'power3.out',delay:.2,
      scrollTrigger:{trigger:'.story-container',start:'top 70%'}});

    /* --- Collection image --- */
    gsap.to('.collection-img',{opacity:1,scale:1,duration:1.2,ease:'power3.out',
      scrollTrigger:{trigger:'.collection-showcase',start:'top 75%',once:true}});

    /* --- Notes section --- */
    gsap.to('.notes-content',{opacity:1,x:0,duration:1.2,ease:'power3.out',
      scrollTrigger:{trigger:'.notes-container',start:'top 70%'}});
    gsap.to('.notes-image',{opacity:1,x:0,duration:1.2,ease:'power3.out',delay:.2,
      scrollTrigger:{trigger:'.notes-container',start:'top 70%'}});

    /* --- Testimonial cards --- */
    ScrollTrigger.batch('.testimonial-card',{
      onEnter:batch=>gsap.to(batch,{opacity:1,y:0,stagger:.15,duration:.8,ease:'power3.out'}),
      start:'top 85%'
    });

    /* --- Promo banner --- */
    gsap.to('.promo-content',{opacity:1,y:0,duration:1,ease:'power3.out',
      scrollTrigger:{trigger:'.promo-section',start:'top 75%'}});

    /* --- Parallax on ambient orbs --- */
    gsap.to('.orb-1',{yPercent:-20,scrollTrigger:{trigger:'body',start:'top top',end:'bottom bottom',scrub:1}});
    gsap.to('.orb-2',{yPercent:15,scrollTrigger:{trigger:'body',start:'top top',end:'bottom bottom',scrub:1}});

    /* --- Background color shift between sections --- */
    const sections=[
      {trigger:'#hero',bg:'#f8f4f6'},
      {trigger:'#manifesto',bg:'#f0f5fc'},
      {trigger:'#arrivals',bg:'#fdf8f5'},
      {trigger:'#categories',bg:'#f5f0fa'},
      {trigger:'#story',bg:'#f8f4f6'},
      {trigger:'#notes',bg:'#f0f8f5'},
      {trigger:'#testimonials',bg:'#fdf5f8'},
      {trigger:'#promo',bg:'#f0f0f8'}
    ];
    sections.forEach(s=>{
      ScrollTrigger.create({trigger:s.trigger,start:'top 60%',
        onEnter:()=>gsap.to('body',{backgroundColor:s.bg,duration:1.2,ease:'power2.inOut'}),
        onEnterBack:()=>gsap.to('body',{backgroundColor:s.bg,duration:1.2,ease:'power2.inOut'})
      });
    });

  }

  /* --- Drag and Wheel to scroll for side-scrolling containers --- */
  function enableDragScroll(selector) {
    const sliders = document.querySelectorAll(selector);
    sliders.forEach(slider => {
      let isDown = false;
      let startX;
      let scrollLeft;

      slider.addEventListener('mousedown', (e) => {
        isDown = true;
        slider.style.cursor = 'grabbing';
        startX = e.pageX - slider.offsetLeft;
        scrollLeft = slider.scrollLeft;
      });
      slider.addEventListener('mouseleave', () => {
        isDown = false;
        slider.style.cursor = 'grab';
      });
      slider.addEventListener('mouseup', () => {
        isDown = false;
        slider.style.cursor = 'grab';
      });
      slider.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - slider.offsetLeft;
        const walk = (x - startX) * 2; // scroll speed
        slider.scrollLeft = scrollLeft - walk;
      });
      slider.style.cursor = 'grab';

      // Mouse wheel horizontal scrolling
      slider.addEventListener('wheel', (e) => {
        // If scrolling horizontally (trackpad), let native behavior happen
        if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
        
        const isScrollingDown = e.deltaY > 0;
        const isScrollingUp = e.deltaY < 0;
        const atLeft = slider.scrollLeft <= 0;
        const atRight = Math.ceil(slider.scrollLeft + slider.clientWidth) >= slider.scrollWidth;

        // Prevent vertical page scroll if the slider hasn't reached its boundaries
        if ((isScrollingDown && !atRight) || (isScrollingUp && !atLeft)) {
            e.preventDefault();
            slider.scrollLeft += e.deltaY;
        }
      }, { passive: false });
    });
  }

  window.addEventListener('load', () => {
    enableDragScroll('.products-grid');
    enableDragScroll('.cat-carousel-track');
    enableDragScroll('.side-scroll-container'); // in case it's added
  });

})();

/* ============================================================
   CLOUDÉ SEARCH SYSTEM
   ============================================================ */
(function () {

  /* ── Product Catalogue (mirrors shop.js catalog) ── */
  const SEARCH_CATALOG = [
    { id:1,  name:"L'Air Rosé",       type:"Eau de Parfum",    size:"50ml",  price:145, notes:"Rose · Peony · White Musk",          image:"assets/card-1-bottle.png",  gender:"her",  family:"floral",   isNew:true,  isBestseller:false },
    { id:2,  name:"Onyx Nuage",       type:"Extrait de Parfum",size:"75ml",  price:210, notes:"Oud · Amber · Saffron",              image:"assets/card-2-bottle.png",  gender:"him",  family:"oriental", isNew:false, isBestseller:true  },
    { id:3,  name:"Azur Haze",        type:"Eau de Toilette",  size:"100ml", price:115, notes:"Sea Salt · Bergamot · White Cedar",  image:"assets/card-3-bottle.png",  gender:"her",  family:"fresh",    isNew:false, isBestseller:false },
    { id:4,  name:"Velvet Oud",       type:"Eau de Parfum",    size:"50ml",  price:185, notes:"Dark Oud · Vanilla · Sandalwood",    image:"assets/card-4-bottle.png",  gender:"all",  family:"oriental", isNew:false, isBestseller:true  },
    { id:5,  name:"Midnight Ember",   type:"Eau de Parfum",    size:"100ml", price:195, notes:"Leather · Tobacco · Cedarwood",      image:"assets/card-5-bottle.png",  gender:"him",  family:"woody",    isNew:false, isBestseller:false },
    { id:6,  name:"Noir Absolut",     type:"Extrait de Parfum",size:"50ml",  price:260, notes:"Black Oud · Vetiver · Smoke",        image:"assets/card-6-bottle.png",  gender:"him",  family:"woody",    isNew:true,  isBestseller:false },
    { id:7,  name:"Titan Musk",       type:"Eau de Parfum",    size:"100ml", price:180, notes:"White Musk · Bergamot · Suede",      image:"assets/card-7-bottle.png",  gender:"all",  family:"musk",     isNew:false, isBestseller:true  },
    { id:8,  name:"Storm Accord",     type:"Eau de Toilette",  size:"75ml",  price:135, notes:"Ozone · Ginger · Driftwood",        image:"assets/card-8-bottle.png",  gender:"him",  family:"fresh",    isNew:true,  isBestseller:false },
    { id:9,  name:"Sakura Drift",     type:"Eau de Parfum",    size:"50ml",  price:160, notes:"Cherry Blossom · Jasmine · Musk",   image:"assets/card-1-bottle.png",  gender:"her",  family:"floral",   isNew:false, isBestseller:false },
    { id:10, name:"Terra Nobile",     type:"Extrait de Parfum",size:"100ml", price:240, notes:"Patchouli · Amber · Vetiver",        image:"assets/card-4-bottle.png",  gender:"all",  family:"oriental", isNew:false, isBestseller:true  },
    { id:11, name:"Fleur de Soie",    type:"Eau de Parfum",    size:"75ml",  price:170, notes:"Iris · Rose · Silk Musk",           image:"assets/card-1-bottle.png",  gender:"her",  family:"floral",   isNew:true,  isBestseller:false },
    { id:12, name:"Arctic Frost",     type:"Eau de Toilette",  size:"100ml", price:120, notes:"Mint · Ice Accord · Eucalyptus",    image:"assets/card-3-bottle.png",  gender:"him",  family:"fresh",    isNew:false, isBestseller:false },
  ];

  /* ── Open / Close ── */
  window.openSearch = function () {
    const overlay = document.getElementById('search-overlay');
    if (!overlay) return;
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    setTimeout(() => {
      const inp = document.getElementById('search-input');
      if (inp) { inp.value = ''; inp.focus(); }
      renderTrending();
    }, 80);
  };

  window.closeSearch = function () {
    const overlay = document.getElementById('search-overlay');
    if (!overlay) return;
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  };

  window.clearSearch = function () {
    const inp = document.getElementById('search-input');
    const clearBtn = document.getElementById('search-clear');
    if (inp) { inp.value = ''; inp.focus(); }
    if (clearBtn) clearBtn.style.display = 'none';
    renderTrending();
  };

  /* ── Keyboard shortcuts ── */
  document.addEventListener('keydown', (e) => {
    // Cmd/Ctrl + K → open
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
      e.preventDefault();
      const overlay = document.getElementById('search-overlay');
      if (overlay && overlay.classList.contains('active')) {
        window.closeSearch();
      } else {
        window.openSearch();
      }
    }
    // Escape → close
    if (e.key === 'Escape') {
      window.closeSearch();
    }
  });

  /* ── Search Handler ── */
  window.handleSearch = function (query) {
    const clearBtn = document.getElementById('search-clear');
    if (clearBtn) clearBtn.style.display = query.trim() ? 'flex' : 'none';

    if (!query.trim()) { renderTrending(); return; }

    const q = query.toLowerCase().trim();
    const results = SEARCH_CATALOG.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.notes.toLowerCase().includes(q) ||
      p.type.toLowerCase().includes(q) ||
      p.family.toLowerCase().includes(q) ||
      p.gender.toLowerCase().includes(q) ||
      (q === 'new' && p.isNew) ||
      (q === 'bestseller' && p.isBestseller) ||
      (q === 'her' && p.gender === 'her') ||
      (q === 'him' && p.gender === 'him')
    );

    renderResults(results, query);
  };

  /* ── Render Trending State ── */
  function renderTrending() {
    const container = document.getElementById('search-results');
    if (!container) return;
    container.innerHTML = `
      <div class="search-trending">
        <p class="search-label">Trending Searches</p>
        <div class="search-tags">
          <button class="search-tag" onclick="handleSearch('rose'); document.getElementById('search-input').value='rose'">Rose</button>
          <button class="search-tag" onclick="handleSearch('oud'); document.getElementById('search-input').value='oud'">Oud</button>
          <button class="search-tag" onclick="handleSearch('musk'); document.getElementById('search-input').value='musk'">Musk</button>
          <button class="search-tag" onclick="handleSearch('floral'); document.getElementById('search-input').value='floral'">Floral</button>
          <button class="search-tag" onclick="handleSearch('woody'); document.getElementById('search-input').value='woody'">Woody</button>
          <button class="search-tag" onclick="handleSearch('new'); document.getElementById('search-input').value='new'">New Arrivals</button>
        </div>
      </div>
      <div class="search-products-label" style="margin-top:1.2rem;">
        <p class="search-label">Featured Fragrances</p>
      </div>
      <div class="search-product-list">
        ${SEARCH_CATALOG.filter(p => p.isBestseller || p.isNew).slice(0, 4).map(p => resultCardHTML(p)).join('')}
      </div>
      <div class="search-kbd-hint">
        <span>Press</span><kbd>Esc</kbd><span>to close &nbsp;·&nbsp;</span><kbd>⌘K</kbd><span>to toggle</span>
      </div>
    `;
  }

  /* ── Render Results ── */
  function renderResults(results, query) {
    const container = document.getElementById('search-results');
    if (!container) return;

    if (results.length === 0) {
      container.innerHTML = `
        <div class="search-no-results">
          <div class="search-no-icon">🔍</div>
          <p>No fragrances found for <span>"${escHtml(query)}"</span></p>
          <p style="margin-top:0.4rem;font-size:0.8rem;color:#b89aaa;">Try searching for a note, mood, or fragrance family.</p>
        </div>
        <div class="search-kbd-hint"><span>Press</span><kbd>Esc</kbd><span>to close</span></div>
      `;
      return;
    }

    container.innerHTML = `
      <p class="search-label">${results.length} Result${results.length !== 1 ? 's' : ''}</p>
      <div class="search-product-list">
        ${results.map(p => resultCardHTML(p)).join('')}
      </div>
      ${results.length > 0 ? `<a class="search-view-all" href="shop.html">View all fragrances in Shop →</a>` : ''}
      <div class="search-kbd-hint"><span>Press</span><kbd>Esc</kbd><span>to close</span></div>
    `;
  }

  /* ── Build a Result Card ── */
  function resultCardHTML(p) {
    const badge = p.isNew
      ? `<span class="search-badge">New</span>`
      : p.isBestseller
        ? `<span class="search-badge bestseller">Bestseller</span>`
        : '';
    return `
      <a class="search-result-card" href="shop.html" onclick="closeSearch()">
        <img src="${p.image}" alt="${escHtml(p.name)}" class="search-result-img" onerror="this.style.display='none'">
        <div class="search-result-info">
          <div class="search-result-name">${escHtml(p.name)}${badge}</div>
          <div class="search-result-type">${escHtml(p.type)} · ${p.size}</div>
          <div class="search-result-notes">${escHtml(p.notes)}</div>
        </div>
        <div class="search-result-price">$${p.price}</div>
      </a>
    `;
  }

  function escHtml(str) {
    return String(str).replace(/[&<>"']/g, c =>
      ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
  }

})();
