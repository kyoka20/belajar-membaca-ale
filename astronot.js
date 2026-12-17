/* ===== Astronot Ale — Game Luar Angkasa Interaktif untuk Balita =====
 * Ale menjadi Astronot! Terbang pakai jetpack (ketuk atau geser jari),
 * kumpulkan bintang huruf, main dengan UFO lucu, dan luncurkan roket ke planet baru!
 */
(function(){
  const PLANETS = [
    { name:'Bulan',   emo:'🌕', bg:['#0B1033','#1A245E','#2C2F7C'], pCol:'#FDE68A', pRim:'#F59E0B', ring:false },
    { name:'Saturnus',emo:'🪐', bg:['#140B36','#2E186A','#4A248C'], pCol:'#FDBA74', pRim:'#EA580C', ring:true  },
    { name:'Mars',    emo:'🔴', bg:['#1B0D2E','#3B154A','#612054'], pCol:'#FB7185', pRim:'#E11D48', ring:false },
    { name:'Pelangi', emo:'🌈', bg:['#0C1B3A','#19386B','#2A548A'], pCol:'#67E8F9', pRim:'#06B6D4', ring:true  },
    { name:'Bintang', emo:'🌟', bg:['#09142B','#152D54','#224778'], pCol:'#C4B5FD', pRim:'#7C3AED', ring:false }
  ];

  const STAR_COLS = ['#FFD93D','#FF7EB6','#6EE7B7','#60A5FA','#FDBA74','#C084FC'];

  let state = null;
  let alePhoto = null;
  let alePhotoReady = false;

  function loadAlePhoto(src){
    const img = new Image();
    img.onload = () => { alePhoto = img; alePhotoReady = true; };
    img.src = src || 'images/ale.jpg';
  }
  loadAlePhoto('images/ale.jpg');

  // Synthesized space sounds (Web Audio via app.js getAC/tone if available)
  function getAudio(){
    try { return typeof getAC === 'function' ? getAC() : null; } catch(e){ return null; }
  }
  function sfxJet(){
    const a = getAudio(); if(!a) return;
    try{
      const t = a.currentTime;
      const o = a.createOscillator(), g = a.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(220, t);
      o.frequency.exponentialRampToValueAtTime(520, t + 0.14);
      g.gain.setValueAtTime(0.001, t);
      g.gain.exponentialRampToValueAtTime(0.07, t + 0.03);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
      o.connect(g); g.connect(a.destination);
      o.start(t); o.stop(t + 0.18);
    }catch(e){}
  }
  function sfxStar(bonus){
    const a = getAudio(); if(!a) return;
    try{
      const t = a.currentTime;
      const notes = bonus ? [587, 784, 988, 1175, 1568] : [523, 659, 784, 1047];
      notes.forEach((f, i) => {
        const o = a.createOscillator(), g = a.createGain();
        o.type = 'triangle';
        o.frequency.setValueAtTime(f, t + i*0.055);
        g.gain.setValueAtTime(0.001, t + i*0.055);
        g.gain.exponentialRampToValueAtTime(0.14, t + i*0.055 + 0.02);
        g.gain.exponentialRampToValueAtTime(0.001, t + i*0.055 + 0.22);
        o.connect(g); g.connect(a.destination);
        o.start(t + i*0.055); o.stop(t + i*0.055 + 0.24);
      });
    }catch(e){}
  }
  function sfxUfo(){
    const a = getAudio(); if(!a) return;
    try{
      const t = a.currentTime;
      const o = a.createOscillator(), l = a.createOscillator(), lg = a.createGain(), g = a.createGain();
      o.type = 'sine'; o.frequency.setValueAtTime(660, t);
      o.frequency.exponentialRampToValueAtTime(1180, t + 0.18);
      o.frequency.exponentialRampToValueAtTime(540, t + 0.42);
      l.frequency.value = 18; lg.gain.value = 55;
      l.connect(lg); lg.connect(o.frequency);
      g.gain.setValueAtTime(0.001, t);
      g.gain.exponentialRampToValueAtTime(0.11, t + 0.04);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.45);
      o.connect(g); g.connect(a.destination);
      o.start(t); l.start(t); o.stop(t + 0.48); l.stop(t + 0.48);
    }catch(e){}
  }
  function sfxLaunch(){
    const a = getAudio(); if(!a) return;
    try{
      const t = a.currentTime;
      // Rising thruster sweep
      const o = a.createOscillator(), g = a.createGain();
      o.type = 'sawtooth';
      o.frequency.setValueAtTime(85, t);
      o.frequency.exponentialRampToValueAtTime(420, t + 1.15);
      g.gain.setValueAtTime(0.001, t);
      g.gain.exponentialRampToValueAtTime(0.09, t + 0.18);
      g.gain.exponentialRampToValueAtTime(0.001, t + 1.25);
      o.connect(g); g.connect(a.destination);
      o.start(t); o.stop(t + 1.3);
      // Fanfare notes
      [523, 659, 784, 1047, 1319].forEach((f, i) => {
        const o2 = a.createOscillator(), g2 = a.createGain();
        o2.type = 'triangle';
        o2.frequency.setValueAtTime(f, t + 0.35 + i*0.1);
        g2.gain.setValueAtTime(0.12, t + 0.35 + i*0.1);
        g2.gain.exponentialRampToValueAtTime(0.001, t + 0.35 + i*0.1 + 0.35);
        o2.connect(g2); g2.connect(a.destination);
        o2.start(t + 0.35 + i*0.1); o2.stop(t + 0.35 + i*0.1 + 0.38);
      });
    }catch(e){}
  }

  function stop(){
    if(!state) return;
    state.alive = false;
    if(state.raf) cancelAnimationFrame(state.raf);
    if(state.timers) state.timers.forEach(id => clearTimeout(id));
    if(state.onKeyDown) window.removeEventListener('keydown', state.onKeyDown);
    if(state.onKeyUp) window.removeEventListener('keyup', state.onKeyUp);
    if(state.onResize) window.removeEventListener('resize', state.onResize);
    state = null;
  }

  function start(container, q, helpers){
    stop();
    if(helpers.aleImg) loadAlePhoto(helpers.aleImg());

    const planetIdx = (q.planetIdx || 0) % PLANETS.length;
    const planet = PLANETS[planetIdx];
    const need = q.need || 4;

    container.innerHTML = `
      <div class="astroBox">
        <div class="astroHud">
          <button type="button" class="astroPill astroTargetBtn" id="astroTargetBtn" title="Ulangi misi">
            <span class="apEmo">👨‍🚀</span>
            <span class="apTxt">Cari Bintang</span>
            <span class="apLet">${q.L}</span>
            <span class="apSpk">🔊</span>
          </button>
          <div class="astroRightHud">
            <div class="astroFuel" id="astroFuel">
              <span class="afBar"><i id="astroFuelFill" style="width:0%"></i></span>
              <span class="afTxt" id="astroFuelTxt">⭐ 0/${need}</span>
            </div>
            <button type="button" class="astroPlanetBtn" id="astroPlanetBtn" title="Ganti planet">
              <span>${planet.emo}</span>
              <small>${planet.name}</small>
            </button>
          </div>
        </div>
        <div class="astroStageWrap">
          <canvas id="astroCanvas"></canvas>
          <div class="astroBanner" id="astroBanner"></div>
          <div class="astroTip" id="astroTip">👆 Ketuk atau geser jari untuk menerbangkan Astronot Ale!</div>
        </div>
      </div>
    `;

    const cv = container.querySelector('#astroCanvas');
    const ctx = cv.getContext('2d');
    if(!ctx.roundRect){
      ctx.roundRect = function(x, y, w, h, r){
        r = Math.min(r || 0, w/2, h/2);
        this.moveTo(x+r, y); this.arcTo(x+w, y, x+w, y+h, r); this.arcTo(x+w, y+h, x, y+h, r);
        this.arcTo(x, y+h, x, y, r); this.arcTo(x, y, x+w, y, r); this.closePath();
      };
    }
    const fuelFill = container.querySelector('#astroFuelFill');
    const fuelTxt = container.querySelector('#astroFuelTxt');
    const bannerEl = container.querySelector('#astroBanner');
    const tipEl = container.querySelector('#astroTip');
    const targetBtn = container.querySelector('#astroTargetBtn');
    const planetBtn = container.querySelector('#astroPlanetBtn');

    let W = 360, H = 400, DPR = 1;
    function resize(){
      const rect = cv.parentElement.getBoundingClientRect();
      W = Math.max(280, Math.floor(rect.width));
      H = Math.max(300, Math.floor(rect.height));
      DPR = Math.min(2, window.devicePixelRatio || 1);
      cv.width = W * DPR;
      cv.height = H * DPR;
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    }
    resize();

    // Background twinkling stars
    const bgStars = Array.from({length: 56}, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.9 + Math.random()*2.1,
      ph: Math.random()*6.28,
      sp: 1.5 + Math.random()*3
    }));

    const S = {
      alive: true,
      raf: 0,
      prev: 0,
      t: 0,
      q,
      planetIdx,
      planet,
      need,
      hits: 0,
      miss: 0,
      anyMiss: false,
      phase: 'play', // 'play' | 'launching' | 'done'
      launchT: 0,
      timers: [],
      keys: {},
      ale: {
        x: W * 0.5,
        y: H * 0.68,
        vx: 0,
        vy: 0,
        tx: W * 0.5,
        ty: H * 0.68,
        angle: 0,
        facing: 1,
        spinT: 0,
        wobbleT: 0,
        boostT: 0,
        dragging: false,
        inRocket: false
      },
      rocket: {
        x: W * 0.14,
        y: H * 0.84,
        scale: 1,
        shake: 0
      },
      ufo: {
        x: W * 0.22,
        y: H * 0.17,
        dir: 1,
        spinT: 0,
        happyT: 0
      },
      shooting: null,
      shootCD: 3.2,
      items: [],
      particles: [],
      popups: [],
      lastSpawn: 0,
      lastSpeakMiss: 0
    };
    state = S;

    function addTimer(fn, ms){
      const id = setTimeout(() => { if(S.alive) fn(); }, ms);
      S.timers.push(id);
      return id;
    }

    function showBanner(html, dur=1300){
      if(!bannerEl) return;
      bannerEl.innerHTML = html;
      bannerEl.classList.add('on');
      addTimer(() => { if(bannerEl) bannerEl.classList.remove('on'); }, dur);
    }

    function updFuel(){
      const pct = Math.min(100, (S.hits / S.need) * 100);
      if(fuelFill) fuelFill.style.width = pct + '%';
      if(fuelTxt) fuelTxt.textContent = `⭐ ${S.hits}/${S.need}`;
    }

    function spawnParticles(x, y, cols, count=14, speed=140){
      for(let i=0; i<count; i++){
        const a = Math.random()*Math.PI*2;
        const sp = speed * (0.35 + Math.random()*0.85);
        S.particles.push({
          x, y,
          vx: Math.cos(a)*sp,
          vy: Math.sin(a)*sp,
          r: 3 + Math.random()*4.5,
          col: cols[Math.floor(Math.random()*cols.length)],
          life: 0.45 + Math.random()*0.45,
          maxLife: 0.9,
          star: Math.random() < 0.45
        });
      }
    }

    function addPopup(x, y, txt, col='#FFE066'){
      S.popups.push({ x, y, txt, col, life: 1.05, maxLife: 1.05 });
    }

    function spawnItem(forceOk){
      const okCount = S.items.filter(it => it.ok && !it.dead).length;
      const ok = forceOk || okCount === 0 || Math.random() < 0.46;
      const gold = ok && S.hits >= 1 && Math.random() < 0.24 && !S.items.some(it => it.gold && !it.dead);
      const others = q.others && q.others.length ? q.others : ['B','C','D','M','S'];
      const label = ok ? q.L : others[Math.floor(Math.random()*others.length)];
      const r = gold ? 36 : 33;

      // Pick a non-overlapping spot in the upper/middle sky
      let x = r + 16 + Math.random() * Math.max(40, W - (r + 16)*2);
      let y = 70 + Math.random() * Math.max(60, H * 0.56 - 70);
      for(let tries=0; tries<12; tries++){
        const cx = r + 16 + Math.random() * Math.max(40, W - (r + 16)*2);
        const cy = 68 + Math.random() * Math.max(60, H * 0.58 - 68);
        const tooClose = S.items.some(o => !o.dead && Math.hypot(o.x - cx, o.y - cy) < r*2.4) ||
                         Math.hypot(S.ale.x - cx, S.ale.y - cy) < 95;
        if(!tooClose){ x = cx; y = cy; break; }
      }

      const speed = gold ? 58 : (22 + Math.random()*24);
      const ang = Math.random()*Math.PI*2;
      S.items.push({
        x, y, r,
        vx: Math.cos(ang)*speed,
        vy: Math.sin(ang)*speed*0.75,
        label, ok, gold,
        col: gold ? '#FFD93D' : STAR_COLS[Math.floor(Math.random()*STAR_COLS.length)],
        ph: Math.random()*6.28,
        scale: 0.1,
        dead: false,
        bounceT: 0
      });
    }

    // Initial 4 items (at least 2 target letters so toddlers find one fast!)
    spawnItem(true);
    spawnItem(true);
    spawnItem(false);
    spawnItem(false);

    // Repeat mission button
    targetBtn.onclick = () => {
      sfxJet();
      targetBtn.classList.remove('pop'); targetBtn.offsetHeight; targetBtn.classList.add('pop');
      helpers.say(`Astronot Ale! Ayo terbang ambil bintang huruf ${helpers.nama(q.L)}!`);
    };

    // Change planet button (pure fun!)
    planetBtn.onclick = () => {
      if(S.phase !== 'play') return;
      S.planetIdx = (S.planetIdx + 1) % PLANETS.length;
      S.planet = PLANETS[S.planetIdx];
      planetBtn.innerHTML = `<span>${S.planet.emo}</span><small>${S.planet.name}</small>`;
      sfxUfo();
      spawnParticles(W*0.84, H*0.18, ['#FFD93D','#67E8F9','#F472B6','#fff'], 18, 130);
      addPopup(W*0.5, H*0.26, `${S.planet.emo} Planet ${S.planet.name}!`, '#67E8F9');
      helpers.say(`Wush! Pergi ke ${S.planet.name}!`);
    };

    function getCanvasPos(ev){
      const r = cv.getBoundingClientRect();
      return { x: ev.clientX - r.left, y: ev.clientY - r.top };
    }

    function steerTo(px, py, isTap){
      if(S.phase !== 'play') return;
      if(tipEl && !tipEl.classList.contains('hide')) tipEl.classList.add('hide');

      // Check if user tapped the friendly UFO!
      if(isTap && Math.hypot(px - S.ufo.x, py - S.ufo.y) < 46){
        S.ufo.spinT = 1.0;
        S.ufo.happyT = 1.4;
        sfxUfo();
        spawnParticles(S.ufo.x, S.ufo.y, ['#6EE7B7','#FFD93D','#F472B6','#60A5FA'], 16, 140);
        addPopup(S.ufo.x, S.ufo.y - 26, 'Halo Alien! 👽✨', '#6EE7B7');
        return;
      }

      // Check if tapped directly near a letter star -> snap target to that star!
      let targetX = Math.max(32, Math.min(W - 32, px));
      let targetY = Math.max(40, Math.min(H - 36, py));
      if(isTap){
        for(const it of S.items){
          if(it.dead) continue;
          if(Math.hypot(px - it.x, py - it.y) < it.r + 22){
            targetX = it.x;
            targetY = it.y;
            S.ale.boostT = 0.45;
            break;
          }
        }
        sfxJet();
        // Tap ripple
        spawnParticles(targetX, targetY, ['#FFFFFF','#67E8F9','#FFD93D'], 7, 70);
      }

      S.ale.tx = targetX;
      S.ale.ty = targetY;
      if(Math.abs(targetX - S.ale.x) > 4) S.ale.facing = targetX >= S.ale.x ? 1 : -1;
    }

    cv.addEventListener('pointerdown', ev => {
      ev.preventDefault();
      try { cv.setPointerCapture(ev.pointerId); } catch(e){}
      S.ale.dragging = true;
      const p = getCanvasPos(ev);
      steerTo(p.x, p.y, true);
    });
    cv.addEventListener('pointermove', ev => {
      if(!S.ale.dragging) return;
      ev.preventDefault();
      const p = getCanvasPos(ev);
      steerTo(p.x, p.y, false);
    });
    const endDrag = () => { S.ale.dragging = false; };
    cv.addEventListener('pointerup', endDrag);
    cv.addEventListener('pointercancel', endDrag);

    // Keyboard controls for desktop
    S.onKeyDown = ev => {
      if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','w','a','s','d','W','A','S','D'].includes(ev.key)){
        S.keys[ev.key.toLowerCase()] = true;
      }
    };
    S.onKeyUp = ev => { S.keys[ev.key.toLowerCase()] = false; };
    S.onResize = () => resize();
    window.addEventListener('keydown', S.onKeyDown);
    window.addEventListener('keyup', S.onKeyUp);
    window.addEventListener('resize', S.onResize);

    function collectItem(it){
      if(it.dead || S.phase !== 'play') return;
      if(it.ok){
        it.dead = true;
        const gain = it.gold ? 2 : 1;
        S.hits = Math.min(S.need, S.hits + gain);
        S.miss = 0;
        S.ale.spinT = 0.72;
        S.ale.boostT = 0.5;
        updFuel();
        sfxStar(it.gold);
        spawnParticles(it.x, it.y, it.gold ? ['#FFD93D','#FFF','#FF7EB6','#67E8F9'] : ['#FFD93D','#6EE7B7','#FFF',it.col], it.gold ? 28 : 18, it.gold ? 210 : 155);
        addPopup(it.x, it.y - 24, it.gold ? `SUPER +2! 🌟` : `${it.label}! ⭐`, it.gold ? '#FFD93D' : '#6EE7B7');

        if(S.hits >= S.need){
          startRocketLaunch();
        } else {
          helpers.say(it.gold ? `Wah, bintang super! Huruf ${helpers.nama(q.L)}!` : `Wush! Huruf ${helpers.nama(q.L)}! Hebat, Ale!`);
          addTimer(() => spawnItem(true), 420);
        }
      } else {
        // Gentle comedic bounce off wrong asteroid
        it.bounceT = 0.55;
        S.miss++;
        S.anyMiss = true;
        S.ale.wobbleT = 0.55;
        // Push Ale softly away
        const dx = S.ale.x - it.x, dy = S.ale.y - it.y;
        const d = Math.hypot(dx, dy) || 1;
        S.ale.vx = (dx/d) * 190;
        S.ale.vy = (dy/d) * 190;
        S.ale.tx = Math.max(40, Math.min(W-40, S.ale.x + (dx/d)*65));
        S.ale.ty = Math.max(50, Math.min(H-45, S.ale.y + (dy/d)*65));

        if(typeof boing === 'function') boing();
        spawnParticles(it.x, it.y, ['#A78BFA','#F472B6','#CBD5E1'], 9, 95);
        addPopup(it.x, it.y - 24, `Ups! Itu ${it.label} 😜`, '#FDA4AF');

        const now = Date.now();
        if(now - S.lastSpeakMiss > 1400){
          S.lastSpeakMiss = now;
          if(S.miss >= 2){
            helpers.say(`Lihat bintang yang bersinar ya! Cari huruf ${helpers.nama(q.L)}!`);
          } else {
            helpers.say(`Ups, itu ${helpers.nama(it.label)}! Cari huruf ${helpers.nama(q.L)} yuk!`);
          }
        }
      }
    }

    function startRocketLaunch(){
      S.phase = 'launching';
      S.launchT = 0;
      S.items.forEach(it => it.dead = true);
      S.ale.inRocket = false;
      // Move rocket to launch center
      S.rocket.x = W * 0.5;
      S.rocket.y = H * 0.74;
      showBanner('🚀 3... 2... 1... MELUNCUR!', 2100);
      helpers.say(`Hore! Bintang penuh! Roket Astronot Ale meluncur! Tiga, dua, satu, wush!`);

      addTimer(() => {
        S.ale.inRocket = true;
        sfxLaunch();
        if(typeof confetti === 'function') confetti();
        spawnParticles(S.rocket.x, S.rocket.y + 38, ['#FF6B6B','#FFD93D','#FF9F43','#67E8F9','#FFF'], 32, 220);
      }, 650);

      addTimer(() => {
        if(!S.alive) return;
        S.phase = 'done';
        if(helpers.onWin){
          helpers.onWin(S.anyMiss, (S.planetIdx + 1) % PLANETS.length);
        }
      }, 2400);
    }

    // Drawing helpers
    function drawStarShape(x, y, outerR, innerR, points=5, rot=0){
      ctx.beginPath();
      for(let i=0; i<points*2; i++){
        const r = i % 2 === 0 ? outerR : innerR;
        const a = rot + (i * Math.PI) / points - Math.PI / 2;
        const px = x + Math.cos(a)*r;
        const py = y + Math.sin(a)*r;
        if(i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.closePath();
    }

    function drawPlanetDeco(){
      const px = W * 0.84, py = H * 0.18, pr = Math.min(W, H) * 0.11;
      ctx.save();
      ctx.translate(px, py);
      // Soft halo
      const grd = ctx.createRadialGradient(0, 0, pr*0.5, 0, 0, pr*1.9);
      grd.addColorStop(0, S.planet.pCol + '55');
      grd.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = grd;
      ctx.beginPath(); ctx.arc(0, 0, pr*1.9, 0, Math.PI*2); ctx.fill();

      // Back ring
      if(S.planet.ring){
        ctx.save();
        ctx.rotate(-0.32);
        ctx.strokeStyle = 'rgba(255,244,214,0.75)';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.ellipse(0, 0, pr*1.65, pr*0.42, 0, Math.PI, Math.PI*2);
        ctx.stroke();
        ctx.restore();
      }

      // Planet sphere
      const pg = ctx.createRadialGradient(-pr*0.3, -pr*0.3, pr*0.15, 0, 0, pr);
      pg.addColorStop(0, '#FFFFFF');
      pg.addColorStop(0.28, S.planet.pCol);
      pg.addColorStop(1, S.planet.pRim);
      ctx.fillStyle = pg;
      ctx.beginPath(); ctx.arc(0, 0, pr, 0, Math.PI*2); ctx.fill();

      // Cute planet craters / smile
      ctx.fillStyle = 'rgba(255,255,255,0.22)';
      ctx.beginPath(); ctx.arc(-pr*0.32, -pr*0.15, pr*0.16, 0, Math.PI*2); ctx.fill();
      ctx.beginPath(); ctx.arc(pr*0.26, pr*0.24, pr*0.12, 0, Math.PI*2); ctx.fill();
      // Cute kawaii eyes & smile
      ctx.fillStyle = '#2E2A4A';
      ctx.beginPath(); ctx.arc(-pr*0.22, -pr*0.02, 2.6, 0, Math.PI*2); ctx.arc(pr*0.22, -pr*0.02, 2.6, 0, Math.PI*2); ctx.fill();
      ctx.strokeStyle = '#2E2A4A'; ctx.lineWidth = 2; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(0, pr*0.08, pr*0.18, 0.2, Math.PI - 0.2); ctx.stroke();

      // Front ring
      if(S.planet.ring){
        ctx.save();
        ctx.rotate(-0.32);
        ctx.strokeStyle = 'rgba(255,244,214,0.9)';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.ellipse(0, 0, pr*1.65, pr*0.42, 0, 0, Math.PI);
        ctx.stroke();
        ctx.restore();
      }
      ctx.restore();
    }

    function drawUfo(){
      const u = S.ufo;
      ctx.save();
      ctx.translate(u.x, u.y + Math.sin(S.t*3.2)*6);
      if(u.spinT > 0) ctx.rotate((1 - u.spinT) * Math.PI * 2);
      // Light beam
      const beam = ctx.createLinearGradient(0, 8, 0, 42);
      beam.addColorStop(0, u.happyT > 0 ? 'rgba(110,231,183,0.45)' : 'rgba(103,232,249,0.22)');
      beam.addColorStop(1, 'rgba(103,232,249,0)');
      ctx.fillStyle = beam;
      ctx.beginPath(); ctx.moveTo(-12, 8); ctx.lineTo(12, 8); ctx.lineTo(24, 42); ctx.lineTo(-24, 42); ctx.closePath(); ctx.fill();
      // Glass dome
      ctx.fillStyle = 'rgba(186,230,253,0.75)';
      ctx.beginPath(); ctx.arc(0, -4, 15, Math.PI, 0); ctx.fill();
      // Cute green alien inside
      ctx.fillStyle = '#4ADE80';
      ctx.beginPath(); ctx.arc(0, -5, 8, 0, Math.PI*2); ctx.fill();
      ctx.fillStyle = '#1E293B';
      ctx.beginPath(); ctx.arc(-3, -6, 1.7, 0, Math.PI*2); ctx.arc(3, -6, 1.7, 0, Math.PI*2); ctx.fill();
      // Saucer body
      ctx.fillStyle = '#A78BFA';
      ctx.beginPath(); ctx.ellipse(0, 2, 26, 9, 0, 0, Math.PI*2); ctx.fill();
      ctx.strokeStyle = '#EDE9FE'; ctx.lineWidth = 2; ctx.stroke();
      // Blinking rim lights
      for(let i=-2; i<=2; i++){
        const on = Math.floor(S.t*6 + i) % 2 === 0;
        ctx.fillStyle = on ? '#FFD93D' : '#F472B6';
        ctx.beginPath(); ctx.arc(i*9, 2, 2.7, 0, Math.PI*2); ctx.fill();
      }
      ctx.restore();
    }

    function drawRocket(){
      const rk = S.rocket;
      ctx.save();
      const shX = rk.shake > 0 ? (Math.random()-0.5)*rk.shake : 0;
      const shY = rk.shake > 0 ? (Math.random()-0.5)*rk.shake : 0;
      ctx.translate(rk.x + shX, rk.y + shY);
      ctx.scale(rk.scale, rk.scale);

      // Thruster flame when launching or fuel > 0
      const flame = S.phase === 'launching' ? (28 + Math.sin(S.t*45)*10) : (S.hits > 0 ? 10 + S.hits*3 + Math.sin(S.t*20)*3 : 0);
      if(flame > 0){
        ctx.fillStyle = '#FF6B6B';
        ctx.beginPath(); ctx.moveTo(-12, 24); ctx.lineTo(12, 24); ctx.lineTo(0, 24 + flame*1.35); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#FFD93D';
        ctx.beginPath(); ctx.moveTo(-7, 24); ctx.lineTo(7, 24); ctx.lineTo(0, 24 + flame*0.85); ctx.closePath(); ctx.fill();
      }

      // Fins
      ctx.fillStyle = '#FF6B6B';
      ctx.beginPath(); ctx.moveTo(-16, 4); ctx.lineTo(-28, 26); ctx.lineTo(-14, 22); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(16, 4); ctx.lineTo(28, 26); ctx.lineTo(14, 22); ctx.closePath(); ctx.fill();

      // Body
      ctx.fillStyle = '#F8FAFC';
      ctx.beginPath(); ctx.ellipse(0, 0, 18, 30, 0, 0, Math.PI*2); ctx.fill();
      ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 2; ctx.stroke();

      // Nose cone
      ctx.fillStyle = '#FF6B6B';
      ctx.beginPath(); ctx.moveTo(-14, -17); ctx.quadraticCurveTo(0, -40, 14, -17); ctx.closePath(); ctx.fill();

      // Window (shows Ale inside when launching!)
      ctx.save();
      ctx.beginPath(); ctx.arc(0, -2, 11, 0, Math.PI*2); ctx.clip();
      ctx.fillStyle = '#38BDF8';
      ctx.fillRect(-12, -14, 24, 24);
      if(S.ale.inRocket && alePhotoReady && alePhoto){
        ctx.drawImage(alePhoto, -11, -13, 22, 22);
      }
      ctx.restore();
      ctx.strokeStyle = '#60A5FA'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(0, -2, 11, 0, Math.PI*2); ctx.stroke();

      // Bottom nozzle
      ctx.fillStyle = '#475569';
      ctx.fillRect(-10, 22, 20, 6);
      ctx.restore();
    }

    function drawItem(it){
      ctx.save();
      const bob = Math.sin(S.t*3.2 + it.ph)*4;
      ctx.translate(it.x, it.y + bob);
      const sc = it.scale * (it.bounceT > 0 ? 1 + Math.sin(it.bounceT*28)*0.14 : 1);
      ctx.scale(sc, sc);

      const hint = it.ok && S.miss >= 2;
      // Glowing aura
      const auraR = it.r * (hint ? 1.65 + Math.sin(S.t*10)*0.18 : it.gold ? 1.55 : 1.32);
      const grd = ctx.createRadialGradient(0, 0, it.r*0.3, 0, 0, auraR);
      grd.addColorStop(0, (hint || it.gold) ? 'rgba(255,217,61,0.75)' : (it.ok ? 'rgba(255,255,255,0.34)' : 'rgba(148,163,184,0.22)'));
      grd.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = grd;
      ctx.beginPath(); ctx.arc(0, 0, auraR, 0, Math.PI*2); ctx.fill();

      if(it.ok || it.gold){
        // Bright 5-point Star
        drawStarShape(0, 0, it.r*1.12, it.r*0.64, 5, Math.sin(S.t*1.6 + it.ph)*0.18);
        ctx.fillStyle = it.gold ? '#FFD93D' : it.col;
        ctx.fill();
        ctx.lineWidth = it.gold ? 4 : 3;
        ctx.strokeStyle = '#FFFFFF';
        ctx.stroke();
      } else {
        // Cute rounded mini-planet / star-orb for distractors (so it's not visually given away until hint!)
        drawStarShape(0, 0, it.r*1.08, it.r*0.64, 5, Math.sin(S.t*1.6 + it.ph)*0.18);
        ctx.fillStyle = it.col;
        ctx.fill();
        ctx.lineWidth = 3;
        ctx.strokeStyle = 'rgba(255,255,255,0.92)';
        ctx.stroke();
      }

      // Bold clear letter
      ctx.font = `700 ${it.gold ? 30 : 28}px Fredoka, "Comic Sans MS", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineWidth = 5;
      ctx.strokeStyle = 'rgba(30,27,75,0.75)';
      ctx.strokeText(it.label, 0, 2);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillText(it.label, 0, 2);

      if(it.gold){
        ctx.font = '700 13px Fredoka, sans-serif';
        ctx.fillStyle = '#FFF7AE';
        ctx.fillText('✨+2', 0, -it.r*0.95);
      }
      ctx.restore();
    }

    function drawAstronotAle(){
      const a = S.ale;
      if(a.inRocket) return;
      ctx.save();
      const hover = Math.sin(S.t*4)*4;
      ctx.translate(a.x, a.y + hover);

      let rot = a.angle;
      if(a.spinT > 0) rot += (1 - a.spinT / 0.72) * Math.PI * 2;
      if(a.wobbleT > 0) rot += Math.sin(a.wobbleT * 36) * 0.32;
      ctx.rotate(rot);

      const speed = Math.hypot(a.vx, a.vy);
      const jetPower = Math.min(1, speed / 140 + (a.boostT > 0 ? 0.8 : 0));

      // Jetpack backpack behind Ale
      const jpX = -a.facing * 20;
      ctx.fillStyle = '#60A5FA';
      ctx.strokeStyle = '#1E3A8A';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(jpX - 8, -4, 16, 26, 6);
      ctx.fill(); ctx.stroke();

      // Jetpack flame!
      if(jetPower > 0.12){
        const fl = 14 + jetPower * 22 + Math.sin(S.t*40)*4;
        ctx.fillStyle = '#FF6B6B';
        ctx.beginPath(); ctx.moveTo(jpX - 6, 21); ctx.lineTo(jpX + 6, 21); ctx.lineTo(jpX, 21 + fl); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#FFD93D';
        ctx.beginPath(); ctx.moveTo(jpX - 3.5, 21); ctx.lineTo(jpX + 3.5, 21); ctx.lineTo(jpX, 21 + fl*0.65); ctx.closePath(); ctx.fill();
      }

      // Astronaut legs
      ctx.fillStyle = '#F8FAFC';
      ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.roundRect(-13, 18, 10, 14, 5); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.roundRect(3, 18, 10, 14, 5); ctx.fill(); ctx.stroke();
      // Cute red space boots
      ctx.fillStyle = '#FF6B6B';
      ctx.beginPath(); ctx.roundRect(-14, 27, 12, 7, 3); ctx.fill();
      ctx.beginPath(); ctx.roundRect(2, 27, 12, 7, 3); ctx.fill();

      // Puffy white space suit torso
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.roundRect(-18, -2, 36, 25, 11); ctx.fill(); ctx.stroke();
      // Chest control badge (rainbow buttons!)
      ctx.fillStyle = '#E0F2FE';
      ctx.beginPath(); ctx.roundRect(-10, 4, 20, 12, 4); ctx.fill();
      ctx.fillStyle = '#FF6B6B'; ctx.beginPath(); ctx.arc(-5, 10, 2.4, 0, Math.PI*2); ctx.fill();
      ctx.fillStyle = '#FFD93D'; ctx.beginPath(); ctx.arc(0, 10, 2.4, 0, Math.PI*2); ctx.fill();
      ctx.fillStyle = '#4ADE80'; ctx.beginPath(); ctx.arc(5, 10, 2.4, 0, Math.PI*2); ctx.fill();

      // Waving arms
      const wave = Math.sin(S.t*7)*0.22;
      ctx.save(); ctx.translate(-17, 6); ctx.rotate(-0.5 + wave);
      ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.roundRect(-12, -4, 14, 9, 4.5); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#FF6B6B'; ctx.beginPath(); ctx.arc(-11, 0.5, 4.5, 0, Math.PI*2); ctx.fill();
      ctx.restore();

      ctx.save(); ctx.translate(17, 6); ctx.rotate(0.5 - wave);
      ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.roundRect(-2, -4, 14, 9, 4.5); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#FF6B6B'; ctx.beginPath(); ctx.arc(11, 0.5, 4.5, 0, Math.PI*2); ctx.fill();
      ctx.restore();

      // Helmet Antenna
      ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(0, -34); ctx.lineTo(0, -45); ctx.stroke();
      ctx.fillStyle = '#FFD93D';
      ctx.beginPath(); ctx.arc(0, -47, 4.5, 0, Math.PI*2); ctx.fill();

      // Space Helmet outer shell
      ctx.fillStyle = '#F1F5F9';
      ctx.strokeStyle = '#60A5FA'; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.arc(0, -17, 24, 0, Math.PI*2); ctx.fill(); ctx.stroke();

      // Helmet visor with Ale's real face inside!
      ctx.save();
      ctx.beginPath(); ctx.arc(0, -17, 19.5, 0, Math.PI*2); ctx.clip();
      ctx.fillStyle = '#BAE6FD';
      ctx.fillRect(-20, -37, 40, 40);
      if(alePhotoReady && alePhoto){
        ctx.drawImage(alePhoto, -20, -37, 40, 40);
      } else {
        ctx.font = '26px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('👦', 0, -16);
      }
      // Glossy glass helmet reflection
      const gloss = ctx.createLinearGradient(-14, -34, 12, -2);
      gloss.addColorStop(0, 'rgba(255,255,255,0.48)');
      gloss.addColorStop(0.45, 'rgba(255,255,255,0.06)');
      gloss.addColorStop(1, 'rgba(56,189,248,0.16)');
      ctx.fillStyle = gloss;
      ctx.fillRect(-20, -37, 40, 40);
      ctx.restore();

      // Specular glass glint arc
      ctx.strokeStyle = 'rgba(255,255,255,0.75)';
      ctx.lineWidth = 2.6; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(0, -17, 15.5, -2.5, -1.75); ctx.stroke();

      ctx.restore();
    }

    function loop(ts){
      if(!S.alive) return;
      const dt = Math.min(0.05, S.prev ? (ts - S.prev)/1000 : 0.016);
      S.prev = ts;
      S.t += dt;

      // Keyboard movement
      const kSpd = 260 * dt;
      if(S.phase === 'play'){
        let kx = 0, ky = 0;
        if(S.keys.arrowleft || S.keys.a) kx -= 1;
        if(S.keys.arrowright || S.keys.d) kx += 1;
        if(S.keys.arrowup || S.keys.w) ky -= 1;
        if(S.keys.arrowdown || S.keys.s) ky += 1;
        if(kx || ky){
          S.ale.tx = Math.max(32, Math.min(W-32, S.ale.tx + kx*kSpd));
          S.ale.ty = Math.max(40, Math.min(H-36, S.ale.ty + ky*kSpd));
          if(kx) S.ale.facing = kx > 0 ? 1 : -1;
        }
      }

      // Update Ale physics
      const a = S.ale;
      if(a.spinT > 0) a.spinT = Math.max(0, a.spinT - dt);
      if(a.wobbleT > 0) a.wobbleT = Math.max(0, a.wobbleT - dt);
      if(a.boostT > 0) a.boostT = Math.max(0, a.boostT - dt);

      if(S.phase === 'play'){
        const dx = a.tx - a.x, dy = a.ty - a.y;
        const dist = Math.hypot(dx, dy);
        const pull = a.boostT > 0 ? 11.5 : 7.8;
        a.vx += (dx * pull - a.vx) * Math.min(1, dt * 8);
        a.vy += (dy * pull - a.vy) * Math.min(1, dt * 8);
        a.x += a.vx * dt;
        a.y += a.vy * dt;
        a.x = Math.max(28, Math.min(W - 28, a.x));
        a.y = Math.max(38, Math.min(H - 34, a.y));
        const targetAng = Math.max(-0.32, Math.min(0.32, a.vx * 0.0011));
        a.angle += (targetAng - a.angle) * Math.min(1, dt * 10);

        // Jetpack sparkle trail while flying
        if(dist > 22 && Math.random() < 0.55){
          S.particles.push({
            x: a.x - a.facing*20 + (Math.random()-0.5)*6,
            y: a.y + 22 + (Math.random()-0.5)*4,
            vx: -a.vx*0.18 + (Math.random()-0.5)*24,
            vy: 30 + Math.random()*35,
            r: 2.5 + Math.random()*3,
            col: Math.random() < 0.5 ? '#FFD93D' : '#67E8F9',
            life: 0.4, maxLife: 0.4, star: true
          });
        }
      } else if(S.phase === 'launching'){
        S.launchT += dt;
        if(!a.inRocket){
          // Fly quickly into the rocket
          a.x += (S.rocket.x - a.x) * Math.min(1, dt * 8);
          a.y += (S.rocket.y - a.y) * Math.min(1, dt * 8);
          S.rocket.shake = 3.5;
        } else {
          // Blast straight up!
          S.rocket.shake = 5;
          const upT = Math.max(0, S.launchT - 0.65);
          S.rocket.y -= (140 + upT * 580) * dt;
          if(Math.random() < 0.85){
            S.particles.push({
              x: S.rocket.x + (Math.random()-0.5)*18,
              y: S.rocket.y + 34,
              vx: (Math.random()-0.5)*75,
              vy: 90 + Math.random()*110,
              r: 4 + Math.random()*4,
              col: STAR_COLS[Math.floor(Math.random()*STAR_COLS.length)],
              life: 0.55, maxLife: 0.55, star: Math.random() < 0.5
            });
          }
        }
      }

      // Update UFO
      S.ufo.x += S.ufo.dir * 38 * dt;
      if(S.ufo.x > W - 46){ S.ufo.x = W - 46; S.ufo.dir = -1; }
      if(S.ufo.x < 46){ S.ufo.x = 46; S.ufo.dir = 1; }
      if(S.ufo.spinT > 0) S.ufo.spinT = Math.max(0, S.ufo.spinT - dt);
      if(S.ufo.happyT > 0) S.ufo.happyT = Math.max(0, S.ufo.happyT - dt);

      // Occasional shooting star
      S.shootCD -= dt;
      if(S.shootCD <= 0){
        S.shootCD = 4.5 + Math.random()*4;
        S.shooting = { x: Math.random()*W*0.6 + W*0.2, y: 12 + Math.random()*60, vx: -280, vy: 110, life: 0.7 };
      }
      if(S.shooting){
        S.shooting.x += S.shooting.vx * dt;
        S.shooting.y += S.shooting.vy * dt;
        S.shooting.life -= dt;
        if(S.shooting.life <= 0) S.shooting = null;
      }

      // Update items & collision with Astronot Ale
      if(S.phase === 'play'){
        for(const it of S.items){
          if(it.dead) continue;
          it.scale = Math.min(1, it.scale + dt * 3.8);
          if(it.bounceT > 0) it.bounceT = Math.max(0, it.bounceT - dt);
          it.x += it.vx * dt;
          it.y += it.vy * dt;
          if(it.x < it.r + 10){ it.x = it.r + 10; it.vx = Math.abs(it.vx); }
          if(it.x > W - it.r - 10){ it.x = W - it.r - 10; it.vx = -Math.abs(it.vx); }
          if(it.y < it.r + 48){ it.y = it.r + 48; it.vy = Math.abs(it.vy); }
          if(it.y > H - it.r - 48){ it.y = H - it.r - 48; it.vy = -Math.abs(it.vy); }

          // Collision check with Astronot Ale!
          const hitDist = Math.hypot(it.x - a.x, it.y - (a.y - 6));
          if(hitDist < it.r + 28 && it.bounceT <= 0){
            collectItem(it);
          }
        }
        S.items = S.items.filter(it => !it.dead);
        const alive = S.items.length;
        const okAlive = S.items.filter(it => it.ok).length;
        if(okAlive === 0 || (alive < 4 && ts - S.lastSpawn > 1350)){
          S.lastSpawn = ts;
          spawnItem(okAlive === 0);
        }
      }

      // Update particles & popups
      for(const p of S.particles){
        p.x += p.vx * dt; p.y += p.vy * dt; p.life -= dt;
      }
      S.particles = S.particles.filter(p => p.life > 0);
      for(const pop of S.popups){
        pop.y -= 38 * dt; pop.life -= dt;
      }
      S.popups = S.popups.filter(pop => pop.life > 0);

      // ===== RENDER =====
      const bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, S.planet.bg[0]);
      bg.addColorStop(0.55, S.planet.bg[1]);
      bg.addColorStop(1, S.planet.bg[2]);
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // Nebula glow blobs
      ctx.save();
      const nb = ctx.createRadialGradient(W*0.2, H*0.32, 10, W*0.2, H*0.32, W*0.45);
      nb.addColorStop(0, 'rgba(167,139,250,0.18)');
      nb.addColorStop(1, 'rgba(167,139,250,0)');
      ctx.fillStyle = nb; ctx.fillRect(0, 0, W, H);
      ctx.restore();

      // Twinkling stars
      for(const st of bgStars){
        const al = 0.35 + 0.65 * Math.abs(Math.sin(S.t * st.sp + st.ph));
        ctx.fillStyle = `rgba(255,255,255,${al.toFixed(2)})`;
        ctx.beginPath(); ctx.arc(st.x * W, st.y * H, st.r, 0, Math.PI*2); ctx.fill();
      }

      // Shooting star
      if(S.shooting){
        const sh = S.shooting;
        const sg = ctx.createLinearGradient(sh.x, sh.y, sh.x + 55, sh.y - 22);
        sg.addColorStop(0, 'rgba(255,255,255,0.95)');
        sg.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.strokeStyle = sg; ctx.lineWidth = 3; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(sh.x, sh.y); ctx.lineTo(sh.x + 55, sh.y - 22); ctx.stroke();
      }

      drawPlanetDeco();
      drawUfo();
      drawRocket();
      for(const it of S.items) drawItem(it);
      drawAstronotAle();

      // Particles
      for(const p of S.particles){
        const al = Math.max(0, p.life / p.maxLife);
        ctx.save();
        ctx.globalAlpha = al;
        ctx.fillStyle = p.col;
        if(p.star){
          drawStarShape(p.x, p.y, p.r*1.3, p.r*0.55, 4, S.t*4);
          ctx.fill();
        } else {
          ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI*2); ctx.fill();
        }
        ctx.restore();
      }

      // Floating text popups
      for(const pop of S.popups){
        const al = Math.min(1, pop.life / 0.35);
        ctx.save();
        ctx.globalAlpha = al;
        ctx.font = '700 20px Fredoka, sans-serif';
        ctx.textAlign = 'center';
        ctx.lineWidth = 4;
        ctx.strokeStyle = 'rgba(15,23,42,0.85)';
        ctx.strokeText(pop.txt, pop.x, pop.y);
        ctx.fillStyle = pop.col;
        ctx.fillText(pop.txt, pop.x, pop.y);
        ctx.restore();
      }

      S.raf = requestAnimationFrame(loop);
    }

    S.raf = requestAnimationFrame(loop);
  }

  window.AstronotGame = { start, stop, PLANETS };
})();
