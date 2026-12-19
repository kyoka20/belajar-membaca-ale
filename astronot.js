/* ===== Astronot Ale — Petualangan Galaksi Terbuka (Fullscreen, Leluasa & Super Fun!) =====
 * Layar penuh tanpa sempit! Dunia galaksi luas dengan kamera mengikuti Astronot Ale:
 * - 3 Babak Petualangan (12 bintang total) + Warp Speed antar galaksi + Peluncuran Roket!
 * - Ring Turbo Pelangi, Planet Trampolin Membal, Gelembung Luar Angkasa, UFO Alien, & Magnet Bintang!
 * - Kontrol super luwes: tahan/geser jari ke mana saja untuk terbang, atau ketuk bintang/objek, + tombol TURBO!
 */
(function(){
  const SECTORS = [
    { name:'Galaksi Bulan',   emo:'🌕', bg:['#080D2B','#151E54','#252B75'], neb:'rgba(129,140,248,0.22)' },
    { name:'Cincin Saturnus', emo:'🪐', bg:['#140836','#2C1463','#4C1D95'], neb:'rgba(244,114,182,0.20)' },
    { name:'Nebula Pelangi',  emo:'🌈', bg:['#061B38','#113A6B','#1E568F'], neb:'rgba(56,189,248,0.22)'  },
    { name:'Planet Mars',     emo:'🔴', bg:['#1C0A29','#3E1247','#6B1D57'], neb:'rgba(251,113,133,0.22)' },
    { name:'Taman Bintang',   emo:'🌟', bg:['#07182B','#103354','#1E4E79'], neb:'rgba(167,139,250,0.22)' }
  ];

  const STAR_COLS = ['#FFD93D','#FF7EB6','#6EE7B7','#60A5FA','#FDBA74','#C084FC'];
  const TOY_EMOS  = ['🦄','🦖','🐱','🐶','🍦','🎈','🍩','🌈','🦋','🤖'];

  let state = null;
  let alePhoto = null;
  let alePhotoReady = false;

  function loadAlePhoto(src){
    const img = new Image();
    img.onload = () => { alePhoto = img; alePhotoReady = true; };
    img.src = src || 'images/ale.jpg';
  }
  loadAlePhoto('images/ale.jpg');

  // ===== Synthesized Fun Space Audio =====
  function getAudio(){
    try { return typeof getAC === 'function' ? getAC() : null; } catch(e){ return null; }
  }
  function sfxJet(){
    const a = getAudio(); if(!a) return;
    try{
      const t = a.currentTime, o = a.createOscillator(), g = a.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(210, t);
      o.frequency.exponentialRampToValueAtTime(520, t + 0.14);
      g.gain.setValueAtTime(0.001, t);
      g.gain.exponentialRampToValueAtTime(0.065, t + 0.03);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
      o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + 0.18);
    }catch(e){}
  }
  function sfxTurbo(){
    const a = getAudio(); if(!a) return;
    try{
      const t = a.currentTime;
      [392, 523, 659, 784, 1047].forEach((f, i) => {
        const o = a.createOscillator(), g = a.createGain();
        o.type = 'sawtooth';
        o.frequency.setValueAtTime(f, t + i*0.04);
        g.gain.setValueAtTime(0.055, t + i*0.04);
        g.gain.exponentialRampToValueAtTime(0.001, t + i*0.04 + 0.18);
        o.connect(g); g.connect(a.destination); o.start(t + i*0.04); o.stop(t + i*0.04 + 0.2);
      });
    }catch(e){}
  }
  function sfxBounce(){
    const a = getAudio(); if(!a) return;
    try{
      const t = a.currentTime, o = a.createOscillator(), g = a.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(180, t);
      o.frequency.exponentialRampToValueAtTime(640, t + 0.12);
      o.frequency.exponentialRampToValueAtTime(260, t + 0.28);
      g.gain.setValueAtTime(0.14, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
      o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + 0.32);
    }catch(e){}
  }
  function sfxPop(){
    const a = getAudio(); if(!a) return;
    try{
      const t = a.currentTime, o = a.createOscillator(), g = a.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(520, t);
      o.frequency.exponentialRampToValueAtTime(1320, t + 0.08);
      g.gain.setValueAtTime(0.12, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.1);
      o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + 0.11);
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
        o.connect(g); g.connect(a.destination); o.start(t + i*0.055); o.stop(t + i*0.055 + 0.24);
      });
    }catch(e){}
  }
  function sfxUfo(){
    const a = getAudio(); if(!a) return;
    try{
      const t = a.currentTime, o = a.createOscillator(), l = a.createOscillator(), lg = a.createGain(), g = a.createGain();
      o.type = 'sine'; o.frequency.setValueAtTime(640, t);
      o.frequency.exponentialRampToValueAtTime(1220, t + 0.18);
      o.frequency.exponentialRampToValueAtTime(520, t + 0.44);
      l.frequency.value = 18; lg.gain.value = 60;
      l.connect(lg); lg.connect(o.frequency);
      g.gain.setValueAtTime(0.001, t);
      g.gain.exponentialRampToValueAtTime(0.11, t + 0.04);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.46);
      o.connect(g); g.connect(a.destination); o.start(t); l.start(t); o.stop(t + 0.48); l.stop(t + 0.48);
    }catch(e){}
  }
  function sfxWarp(){
    const a = getAudio(); if(!a) return;
    try{
      const t = a.currentTime, o = a.createOscillator(), g = a.createGain();
      o.type = 'triangle';
      o.frequency.setValueAtTime(160, t);
      o.frequency.exponentialRampToValueAtTime(1180, t + 0.65);
      g.gain.setValueAtTime(0.001, t);
      g.gain.exponentialRampToValueAtTime(0.13, t + 0.14);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.72);
      o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + 0.75);
    }catch(e){}
  }
  function sfxLaunch(){
    const a = getAudio(); if(!a) return;
    try{
      const t = a.currentTime;
      const o = a.createOscillator(), g = a.createGain();
      o.type = 'sawtooth';
      o.frequency.setValueAtTime(85, t);
      o.frequency.exponentialRampToValueAtTime(440, t + 1.2);
      g.gain.setValueAtTime(0.001, t);
      g.gain.exponentialRampToValueAtTime(0.09, t + 0.18);
      g.gain.exponentialRampToValueAtTime(0.001, t + 1.28);
      o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + 1.32);
      [523, 659, 784, 1047, 1319, 1568].forEach((f, i) => {
        const o2 = a.createOscillator(), g2 = a.createGain();
        o2.type = 'triangle';
        o2.frequency.setValueAtTime(f, t + 0.35 + i*0.095);
        g2.gain.setValueAtTime(0.12, t + 0.35 + i*0.095);
        g2.gain.exponentialRampToValueAtTime(0.001, t + 0.35 + i*0.095 + 0.35);
        o2.connect(g2); g2.connect(a.destination); o2.start(t + 0.35 + i*0.095); o2.stop(t + 0.35 + i*0.095 + 0.38);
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
    if(state.overlay && state.overlay.parentNode) state.overlay.remove();
    document.body.classList.remove('astroFullOpen');
    state = null;
  }

  function start(container, q, helpers){
    stop();
    if(helpers.aleImg) loadAlePhoto(helpers.aleImg());

    // Build full-viewport immersive space overlay so it's NEVER cramped!
    const overlay = document.createElement('div');
    overlay.className = 'astroFull';
    overlay.id = 'astroFull';

    const totalWaves = q.waves || 2;
    const perWave = q.perWave || 3;
    const sectorIdx = (q.planetIdx || 0) % SECTORS.length;
    const sector = SECTORS[sectorIdx];

    overlay.innerHTML = `
      <canvas id="astroCanvas"></canvas>
      <div class="astroTopHud">
        <button type="button" class="astroBackBtn" id="astroBackBtn" aria-label="Keluar">✕</button>
        <button type="button" class="astroMissionPill" id="astroMissionPill" title="Ulangi misi">
          <span class="amEmo">👨‍🚀</span>
          <span class="amTxt">Cari</span>
          <span class="amLet" id="astroLetBadge">${q.L}</span>
          <span class="amSpk">🔊</span>
        </button>
        <div class="astroProgressPill">
          <span class="apStage" id="astroStageTxt">Babak 1/${totalWaves}</span>
          <span class="apBar"><i id="astroBarFill" style="width:0%"></i></span>
          <span class="apCnt" id="astroCntTxt">⭐ 0/${perWave}</span>
        </div>
      </div>

      <div class="astroBanner" id="astroBanner"></div>

      <div class="astroBottomHud">
        <button type="button" class="astroSectorBtn" id="astroSectorBtn" title="Ganti galaksi">
          <span id="astroSecEmo">${sector.emo}</span>
          <small id="astroSecName">${sector.name}</small>
        </button>
        <div class="astroTip" id="astroTip">👆 Geser atau ketuk layar untuk terbang bebas!</div>
        <button type="button" class="astroTurboBtn" id="astroTurboBtn">🔥 TURBO!</button>
      </div>
    `;

    document.body.appendChild(overlay);
    document.body.classList.add('astroFullOpen');

    // Also show a neat launch card inside #opts just in case user exits fullscreen
    container.innerHTML = `
      <div class="astroResumeCard">
        <div style="font-size:52px;line-height:1">👨‍🚀🚀</div>
        <div style="font-weight:700;font-size:20px;margin:6px 0">Petualangan Galaksi Astronot Ale</div>
        <button type="button" class="btn ok" id="astroReopenBtn">🚀 Terbang Lagi!</button>
      </div>
    `;
    const reopenBtn = container.querySelector('#astroReopenBtn');
    if(reopenBtn) reopenBtn.onclick = () => start(container, q, helpers);

    const cv = overlay.querySelector('#astroCanvas');
    const ctx = cv.getContext('2d');
    if(!ctx.roundRect){
      ctx.roundRect = function(x, y, w, h, r){
        r = Math.min(r || 0, w/2, h/2);
        this.moveTo(x+r, y); this.arcTo(x+w, y, x+w, y+h, r); this.arcTo(x+w, y+h, x, y+h, r);
        this.arcTo(x, y+h, x, y, r); this.arcTo(x, y, x+w, y, r); this.closePath();
      };
    }

    const backBtn = overlay.querySelector('#astroBackBtn');
    const missionPill = overlay.querySelector('#astroMissionPill');
    const letBadge = overlay.querySelector('#astroLetBadge');
    const stageTxt = overlay.querySelector('#astroStageTxt');
    const barFill = overlay.querySelector('#astroBarFill');
    const cntTxt = overlay.querySelector('#astroCntTxt');
    const bannerEl = overlay.querySelector('#astroBanner');
    const tipEl = overlay.querySelector('#astroTip');
    const sectorBtn = overlay.querySelector('#astroSectorBtn');
    const secEmo = overlay.querySelector('#astroSecEmo');
    const secName = overlay.querySelector('#astroSecName');
    const turboBtn = overlay.querySelector('#astroTurboBtn');

    let VW = window.innerWidth, VH = window.innerHeight, DPR = 1;
    // Huge open scrollable galaxy world!
    let WW = Math.max(1150, Math.floor(VW * 2.35));
    let WH = Math.max(880,  Math.floor(VH * 1.95));
    let skyGrad = null;

    function rebuildSkyGrad(sec){
      const s = sec || (state ? state.sector : sector);
      const g = ctx.createLinearGradient(0, 0, 0, VH);
      g.addColorStop(0, s.bg[0]);
      g.addColorStop(0.55, s.bg[1]);
      g.addColorStop(1, s.bg[2]);
      skyGrad = g;
    }

    function resize(){
      VW = Math.max(300, window.innerWidth);
      VH = Math.max(360, window.innerHeight);
      WW = Math.max(1150, Math.floor(VW * 2.35));
      WH = Math.max(880,  Math.floor(VH * 1.95));
      DPR = Math.min(2, window.devicePixelRatio || 1);
      cv.width = VW * DPR;
      cv.height = VH * DPR;
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      rebuildSkyGrad();
    }
    resize();

    // Rich multi-layer parallax background stars
    const bgStars = Array.from({length: 130}, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.9 + Math.random()*2.3,
      depth: 0.25 + Math.random()*0.65,
      ph: Math.random()*6.28,
      sp: 1.4 + Math.random()*3.2
    }));

    const S = {
      alive: true,
      overlay,
      raf: 0,
      prev: 0,
      t: 0,
      wave: 1,
      totalWaves,
      perWave,
      currentL: q.L,
      others: q.others && q.others.length ? q.others : ['B','C','D','M','S'],
      sectorIdx,
      sector,
      hits: 0,
      miss: 0,
      anyMiss: false,
      waveMiss: false,
      phase: 'play', // 'play' | 'warp' | 'launching' | 'done'
      launchT: 0,
      timers: [],
      keys: {},
      cam: { x: WW*0.5 - VW*0.5, y: WH*0.5 - VH*0.5 },
      ale: {
        x: WW * 0.5,
        y: WH * 0.52,
        vx: 0,
        vy: 0,
        tx: WW * 0.5,
        ty: WH * 0.52,
        angle: 0,
        facing: 1,
        spinT: 0,
        wobbleT: 0,
        turboT: 0,
        magnetT: 0,
        dragging: false,
        pointerScreenX: VW*0.5,
        pointerScreenY: VH*0.5,
        inRocket: false
      },
      rocket: {
        x: WW * 0.5,
        y: WH * 0.5,
        shake: 0
      },
      ufos: [],
      rings: [],
      trampolines: [],
      bubbles: [],
      magnets: [],
      items: [],
      particles: [],
      popups: [],
      shooting: null,
      shootCD: 2.8,
      lastSpeakMiss: 0
    };
    state = S;

    function addTimer(fn, ms){
      const id = setTimeout(() => { if(S.alive) fn(); }, ms);
      S.timers.push(id);
      return id;
    }

    function showBanner(html, dur=1500){
      if(!bannerEl) return;
      bannerEl.innerHTML = html;
      bannerEl.classList.add('on');
      addTimer(() => { if(bannerEl) bannerEl.classList.remove('on'); }, dur);
    }

    function updHud(){
      if(letBadge) letBadge.textContent = S.currentL;
      if(stageTxt) stageTxt.textContent = `Babak ${S.wave}/${S.totalWaves}`;
      if(barFill)  barFill.style.width = Math.min(100, (S.hits / S.perWave)*100) + '%';
      if(cntTxt)   cntTxt.textContent = `⭐ ${S.hits}/${S.perWave}`;
      if(secEmo)   secEmo.textContent = S.sector.emo;
      if(secName)  secName.textContent = S.sector.name;
    }

    function spawnParticles(x, y, cols, count=14, speed=160){
      for(let i=0; i<count; i++){
        const a = Math.random()*Math.PI*2;
        const sp = speed * (0.35 + Math.random()*0.85);
        S.particles.push({
          x, y,
          vx: Math.cos(a)*sp,
          vy: Math.sin(a)*sp,
          r: 3 + Math.random()*4.8,
          col: cols[Math.floor(Math.random()*cols.length)],
          life: 0.45 + Math.random()*0.5,
          maxLife: 0.95,
          star: Math.random() < 0.5
        });
      }
    }

    function addPopup(x, y, txt, col='#FFE066'){
      S.popups.push({ x, y, txt, col, life: 1.15, maxLife: 1.15 });
    }

    // Populate fun galaxy playground (rings, bouncy planets, bubbles, UFOs, magnet!)
    function populatePlayground(){
      S.rings = [];
      for(let i=0; i<5; i++){
        S.rings.push({
          x: 150 + Math.random()*(WW - 300),
          y: 140 + Math.random()*(WH - 280),
          r: 44,
          cd: 0,
          col: STAR_COLS[i % STAR_COLS.length],
          ph: Math.random()*6.28
        });
      }

      S.trampolines = [];
      const pCols = ['#FF7EB6','#67E8F9','#FDBA74','#C084FC'];
      for(let i=0; i<4; i++){
        let px = 170 + (i % 2) * (WW - 340) + (Math.random()-0.5)*160;
        let py = 170 + Math.floor(i / 2) * (WH - 340) + (Math.random()-0.5)*140;
        S.trampolines.push({
          x: Math.max(120, Math.min(WW-120, px)),
          y: Math.max(120, Math.min(WH-120, py)),
          r: 42 + (i % 2)*8,
          col: pCols[i % pCols.length],
          squish: 0,
          cd: 0,
          ring: i % 2 === 1
        });
      }

      S.bubbles = [];
      for(let i=0; i<7; i++){
        S.bubbles.push({
          x: 100 + Math.random()*(WW - 200),
          y: 100 + Math.random()*(WH - 200),
          vx: (Math.random()-0.5)*28,
          vy: (Math.random()-0.5)*28,
          r: 28,
          emo: TOY_EMOS[Math.floor(Math.random()*TOY_EMOS.length)],
          ph: Math.random()*6.28
        });
      }

      S.ufos = [
        { x: WW*0.25, y: WH*0.24, vx: 62, vy: 18, spinT: 0, cd: 0 },
        { x: WW*0.76, y: WH*0.72, vx: -58, vy: -16, spinT: 0, cd: 0 }
      ];

      S.magnets = [{
        x: 180 + Math.random()*(WW - 360),
        y: 160 + Math.random()*(WH - 320),
        r: 26,
        taken: false
      }];
    }

    function spawnStarItem(forceOk, nearAle=false){
      const okCount = S.items.filter(it => it.ok && !it.dead).length;
      const ok = forceOk || okCount < 3 || Math.random() < 0.5;
      const gold = ok && S.hits >= 1 && Math.random() < 0.2 && !S.items.some(it => it.gold && !it.dead);
      const label = ok ? S.currentL : S.others[Math.floor(Math.random()*S.others.length)];
      const r = gold ? 38 : 34;

      let x, y;
      if(nearAle){
        const ang = Math.random()*Math.PI*2;
        const dist = 160 + Math.random()*160;
        x = Math.max(90, Math.min(WW - 90, S.ale.x + Math.cos(ang)*dist));
        y = Math.max(100, Math.min(WH - 100, S.ale.y + Math.sin(ang)*dist));
      } else {
        x = 95 + Math.random()*(WW - 190);
        y = 105 + Math.random()*(WH - 210);
        for(let tries=0; tries<10; tries++){
          const cx = 95 + Math.random()*(WW - 190);
          const cy = 105 + Math.random()*(WH - 210);
          if(!S.items.some(o => !o.dead && Math.hypot(o.x - cx, o.y - cy) < 110) &&
             Math.hypot(S.ale.x - cx, S.ale.y - cy) > 130){
            x = cx; y = cy; break;
          }
        }
      }

      const spd = gold ? 52 : (20 + Math.random()*24);
      const ang = Math.random()*Math.PI*2;
      S.items.push({
        x, y, r,
        vx: Math.cos(ang)*spd,
        vy: Math.sin(ang)*spd,
        label, ok, gold,
        col: gold ? '#FFD93D' : STAR_COLS[Math.floor(Math.random()*STAR_COLS.length)],
        ph: Math.random()*6.28,
        scale: 0.1,
        dead: false,
        bounceT: 0
      });
    }

    function populateWaveStars(){
      S.items = [];
      // Put 2 target stars relatively near Ale so fun starts immediately, plus more spread across the open galaxy!
      spawnStarItem(true, true);
      spawnStarItem(true, true);
      spawnStarItem(true, false);
      spawnStarItem(true, false);
      for(let i=0; i<5; i++) spawnStarItem(false, false);
    }

    populatePlayground();
    populateWaveStars();
    updHud();
    showBanner(`🚀 Babak 1: Cari Huruf ${S.currentL}!`, 1700);

    // ===== UI Button Handlers =====
    backBtn.onclick = () => {
      stop();
      if(helpers.onExit) helpers.onExit();
    };

    missionPill.onclick = () => {
      sfxJet();
      missionPill.classList.remove('pop'); missionPill.offsetHeight; missionPill.classList.add('pop');
      helpers.say(`Astronot Ale! Ayo terbang cari bintang huruf ${helpers.nama(S.currentL)}!`);
    };

    sectorBtn.onclick = () => {
      if(S.phase !== 'play') return;
      S.sectorIdx = (S.sectorIdx + 1) % SECTORS.length;
      S.sector = SECTORS[S.sectorIdx];
      rebuildSkyGrad(S.sector);
      updHud();
      sfxWarp();
      spawnParticles(S.ale.x, S.ale.y, ['#FFD93D','#67E8F9','#F472B6','#fff'], 22, 180);
      addPopup(S.ale.x, S.ale.y - 45, `${S.sector.emo} ${S.sector.name}!`, '#67E8F9');
      helpers.say(`Wush! Pindah ke ${S.sector.name}!`);
    };

    function activateTurbo(){
      if(S.phase !== 'play') return;
      S.ale.turboT = 1.65;
      S.ale.spinT = 0.6;
      sfxTurbo();
      // Boost forward in current heading
      const ang = Math.hypot(S.ale.vx, S.ale.vy) > 25
        ? Math.atan2(S.ale.vy, S.ale.vx)
        : (S.ale.facing > 0 ? 0 : Math.PI);
      S.ale.vx = Math.cos(ang) * 520;
      S.ale.vy = Math.sin(ang) * 520;
      S.ale.tx = Math.max(60, Math.min(WW - 60, S.ale.x + Math.cos(ang)*280));
      S.ale.ty = Math.max(70, Math.min(WH - 70, S.ale.y + Math.sin(ang)*280));
      spawnParticles(S.ale.x, S.ale.y, ['#FF6B6B','#FFD93D','#67E8F9','#F472B6','#4ADE80'], 24, 210);
      addPopup(S.ale.x, S.ale.y - 42, 'TURBO WUSH! 🔥🚀', '#FFD93D');
    }
    turboBtn.addEventListener('pointerdown', ev => { ev.stopPropagation(); activateTurbo(); });

    // ===== Pointer & Keyboard Controls =====
    function screenToWorld(sx, sy){
      return {
        x: Math.max(48, Math.min(WW - 48, sx + S.cam.x)),
        y: Math.max(56, Math.min(WH - 56, sy + S.cam.y))
      };
    }

    function steerFromScreen(sx, sy, isTap){
      if(S.phase !== 'play') return;
      if(tipEl && !tipEl.classList.contains('hide')) tipEl.classList.add('hide');
      S.ale.pointerScreenX = sx;
      S.ale.pointerScreenY = sy;
      const wp = screenToWorld(sx, sy);

      // Tap a friendly UFO!
      if(isTap){
        for(const u of S.ufos){
          if(Math.hypot(wp.x - u.x, wp.y - u.y) < 58){
            triggerUfo(u);
            return;
          }
        }
        // Snap if tapped close to a star
        for(const it of S.items){
          if(!it.dead && Math.hypot(wp.x - it.x, wp.y - it.y) < it.r + 28){
            wp.x = it.x; wp.y = it.y;
            S.ale.turboT = Math.max(S.ale.turboT, 0.45);
            break;
          }
        }
        sfxJet();
        spawnParticles(wp.x, wp.y, ['#FFFFFF','#67E8F9','#FFD93D'], 8, 85);
      }

      S.ale.tx = wp.x;
      S.ale.ty = wp.y;
      if(Math.abs(wp.x - S.ale.x) > 6) S.ale.facing = wp.x >= S.ale.x ? 1 : -1;
    }

    cv.addEventListener('pointerdown', ev => {
      ev.preventDefault();
      try { cv.setPointerCapture(ev.pointerId); } catch(e){}
      S.ale.dragging = true;
      steerFromScreen(ev.clientX, ev.clientY, true);
    });
    cv.addEventListener('pointermove', ev => {
      if(!S.ale.dragging) return;
      ev.preventDefault();
      steerFromScreen(ev.clientX, ev.clientY, false);
    });
    const endDrag = () => { S.ale.dragging = false; };
    cv.addEventListener('pointerup', endDrag);
    cv.addEventListener('pointercancel', endDrag);

    S.onKeyDown = ev => {
      const k = ev.key.toLowerCase();
      if(['arrowup','arrowdown','arrowleft','arrowright','w','a','s','d'].includes(k)) S.keys[k] = true;
      if(ev.code === 'Space'){ ev.preventDefault(); activateTurbo(); }
    };
    S.onKeyUp = ev => { S.keys[ev.key.toLowerCase()] = false; };
    S.onResize = () => resize();
    window.addEventListener('keydown', S.onKeyDown);
    window.addEventListener('keyup', S.onKeyUp);
    window.addEventListener('resize', S.onResize);

    // ===== Fun Toy Triggers =====
    function triggerUfo(u){
      if(u.cd > 0) return;
      u.cd = 1.2;
      u.spinT = 1.0;
      sfxUfo();
      spawnParticles(u.x, u.y, ['#6EE7B7','#FFD93D','#F472B6','#60A5FA'], 20, 175);
      addPopup(u.x, u.y - 34, 'Halo Alien! 👽✨', '#6EE7B7');
      // UFO drops a fun bubble!
      S.bubbles.push({
        x: u.x, y: u.y + 30,
        vx: (Math.random()-0.5)*50, vy: 35,
        r: 28, emo: TOY_EMOS[Math.floor(Math.random()*TOY_EMOS.length)], ph: Math.random()*6.28
      });
    }

    function collectStar(it){
      if(it.dead || S.phase !== 'play') return;
      if(it.ok){
        it.dead = true;
        const gain = it.gold ? 2 : 1;
        S.hits = Math.min(S.perWave, S.hits + gain);
        S.miss = 0;
        S.ale.spinT = 0.68;
        updHud();
        sfxStar(it.gold);
        spawnParticles(it.x, it.y, it.gold ? ['#FFD93D','#FFF','#FF7EB6','#67E8F9'] : ['#FFD93D','#6EE7B7','#FFF',it.col], it.gold ? 30 : 20, it.gold ? 230 : 170);
        addPopup(it.x, it.y - 28, it.gold ? `BINTANG SUPER +2! 🌟` : `${it.label}! ⭐`, it.gold ? '#FFD93D' : '#6EE7B7');

        if(S.hits >= S.perWave){
          if(helpers.record) helpers.record(S.currentL, !S.waveMiss);
          if(S.wave < S.totalWaves){
            startWarpToNextWave();
          } else {
            startRocketLaunch();
          }
        } else {
          helpers.say(it.gold ? `Wah, bintang super! Huruf ${helpers.nama(S.currentL)}!` : `Wush! Huruf ${helpers.nama(S.currentL)}! Keren, Ale!`);
          addTimer(() => spawnStarItem(true, false), 500);
        }
      } else {
        it.bounceT = 0.6;
        S.miss++;
        S.anyMiss = true;
        S.waveMiss = true;
        S.ale.wobbleT = 0.55;
        const dx = S.ale.x - it.x, dy = S.ale.y - it.y;
        const d = Math.hypot(dx, dy) || 1;
        S.ale.vx = (dx/d) * 240;
        S.ale.vy = (dy/d) * 240;
        S.ale.tx = Math.max(55, Math.min(WW-55, S.ale.x + (dx/d)*80));
        S.ale.ty = Math.max(65, Math.min(WH-65, S.ale.y + (dy/d)*80));

        if(typeof boing === 'function') boing();
        spawnParticles(it.x, it.y, ['#A78BFA','#F472B6','#CBD5E1'], 10, 110);
        addPopup(it.x, it.y - 26, `Ups! Itu ${it.label} 😜`, '#FDA4AF');

        const now = Date.now();
        if(now - S.lastSpeakMiss > 1500){
          S.lastSpeakMiss = now;
          if(S.miss >= 2){
            helpers.say(`Ikuti panah emas ya! Cari huruf ${helpers.nama(S.currentL)}!`);
          } else {
            helpers.say(`Ups, itu ${helpers.nama(it.label)}! Cari huruf ${helpers.nama(S.currentL)} yuk!`);
          }
        }
      }
    }

    function startWarpToNextWave(){
      S.phase = 'warp';
      S.ale.spinT = 1.1;
      sfxWarp();
      if(typeof confetti === 'function') confetti();
      if(helpers.addStar) helpers.addStar(1);
      showBanner(`⚡ WARP KE GALAKSI BARU!`, 1750);
      helpers.say(`Hebat, Ale! Wush! Terbang ke galaksi berikutnya!`);

      addTimer(() => {
        if(!S.alive) return;
        S.wave++;
        S.hits = 0;
        S.miss = 0;
        S.waveMiss = false;
        S.sectorIdx = (S.sectorIdx + 1) % SECTORS.length;
        S.sector = SECTORS[S.sectorIdx];
        rebuildSkyGrad(S.sector);
        if(helpers.nextLetter){
          const nxt = helpers.nextLetter(S.currentL);
          S.currentL = nxt.L;
          S.others = nxt.others;
        }
        populatePlayground();
        populateWaveStars();
        updHud();
        S.phase = 'play';
        showBanner(`${S.sector.emo} Babak ${S.wave}: Cari Huruf ${S.currentL}!`, 1800);
        helpers.say(`Sekarang cari bintang huruf ${helpers.nama(S.currentL)}!`);
      }, 1650);
    }

    function startRocketLaunch(){
      S.phase = 'launching';
      S.launchT = 0;
      S.items = [];
      S.ale.inRocket = false;
      S.rocket.x = S.cam.x + VW * 0.5;
      S.rocket.y = S.cam.y + VH * 0.68;
      showBanner('🚀 3... 2... 1... MELUNCUR!', 2300);
      helpers.say(`Hore! Semua galaksi selesai! Roket Astronot Ale meluncur! Tiga, dua, satu, wush!`);

      addTimer(() => {
        S.ale.inRocket = true;
        sfxLaunch();
        if(typeof confetti === 'function') confetti();
        spawnParticles(S.rocket.x, S.rocket.y + 42, ['#FF6B6B','#FFD93D','#FF9F43','#67E8F9','#FFF'], 40, 260);
      }, 700);

      addTimer(() => {
        if(!S.alive) return;
        S.phase = 'done';
        const nextSector = (S.sectorIdx + 1) % SECTORS.length;
        const winL = S.currentL;
        stop();
        if(helpers.onWin) helpers.onWin(winL, S.anyMiss, nextSector);
      }, 2600);
    }

    // ===== Drawing Helpers =====
    function drawStarShape(x, y, outerR, innerR, points=5, rot=0){
      ctx.beginPath();
      for(let i=0; i<points*2; i++){
        const r = i % 2 === 0 ? outerR : innerR;
        const a = rot + (i * Math.PI) / points - Math.PI / 2;
        const px = x + Math.cos(a)*r, py = y + Math.sin(a)*r;
        if(i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.closePath();
    }

    function drawTrampolinePlanet(p){
      ctx.save();
      ctx.translate(p.x, p.y);
      const sq = p.squish > 0 ? Math.sin(p.squish * 24) * 0.22 : 0;
      ctx.scale(1 + sq, 1 - sq);

      const grd = ctx.createRadialGradient(0, 0, p.r*0.5, 0, 0, p.r*1.65);
      grd.addColorStop(0, p.col + '55'); grd.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = grd;
      ctx.beginPath(); ctx.arc(0, 0, p.r*1.65, 0, Math.PI*2); ctx.fill();

      if(p.ring){
        ctx.save(); ctx.rotate(-0.3);
        ctx.strokeStyle = 'rgba(255,244,214,0.75)'; ctx.lineWidth = 6;
        ctx.beginPath(); ctx.ellipse(0, 0, p.r*1.55, p.r*0.38, 0, Math.PI, Math.PI*2); ctx.stroke();
        ctx.restore();
      }

      const pg = ctx.createRadialGradient(-p.r*0.3, -p.r*0.3, p.r*0.15, 0, 0, p.r);
      pg.addColorStop(0, '#FFFFFF'); pg.addColorStop(0.32, p.col); pg.addColorStop(1, '#312E81');
      ctx.fillStyle = pg;
      ctx.beginPath(); ctx.arc(0, 0, p.r, 0, Math.PI*2); ctx.fill();

      // Cute kawaii planet face
      ctx.fillStyle = '#1E1B4B';
      ctx.beginPath(); ctx.arc(-p.r*0.24, -4, 3.5, 0, Math.PI*2); ctx.arc(p.r*0.24, -4, 3.5, 0, Math.PI*2); ctx.fill();
      ctx.strokeStyle = '#1E1B4B'; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(0, 4, p.r*0.22, 0.2, Math.PI - 0.2); ctx.stroke();
      // Rosy cheeks
      ctx.fillStyle = 'rgba(255,126,182,0.55)';
      ctx.beginPath(); ctx.arc(-p.r*0.38, 4, 5, 0, Math.PI*2); ctx.arc(p.r*0.38, 4, 5, 0, Math.PI*2); ctx.fill();

      if(p.ring){
        ctx.save(); ctx.rotate(-0.3);
        ctx.strokeStyle = 'rgba(255,244,214,0.92)'; ctx.lineWidth = 6;
        ctx.beginPath(); ctx.ellipse(0, 0, p.r*1.55, p.r*0.38, 0, 0, Math.PI); ctx.stroke();
        ctx.restore();
      }
      ctx.restore();
    }

    function drawTurboRing(rg){
      ctx.save();
      ctx.translate(rg.x, rg.y + Math.sin(S.t*2.6 + rg.ph)*7);
      ctx.rotate(Math.sin(S.t*1.5 + rg.ph)*0.15);
      const pulse = 1 + Math.sin(S.t*5 + rg.ph)*0.07;
      ctx.scale(pulse, pulse);
      // Neon double ring
      ctx.strokeStyle = rg.cd > 0 ? 'rgba(255,255,255,0.35)' : rg.col;
      ctx.lineWidth = 8;
      ctx.beginPath(); ctx.ellipse(0, 0, rg.r, rg.r*0.58, 0, 0, Math.PI*2); ctx.stroke();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.ellipse(0, 0, rg.r, rg.r*0.58, 0, 0, Math.PI*2); ctx.stroke();
      ctx.font = '700 13px Fredoka, sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = '#FFF';
      ctx.fillText('⚡', 0, 4);
      ctx.restore();
    }

    function drawBubble(b){
      ctx.save();
      ctx.translate(b.x, b.y + Math.sin(S.t*3 + b.ph)*5);
      const g = ctx.createRadialGradient(-8, -8, 4, 0, 0, b.r);
      g.addColorStop(0, 'rgba(255,255,255,0.55)');
      g.addColorStop(0.65, 'rgba(125,211,252,0.22)');
      g.addColorStop(1, 'rgba(244,114,182,0.45)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(0, 0, b.r, 0, Math.PI*2); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 2; ctx.stroke();
      ctx.font = '24px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(b.emo, 0, 2);
      ctx.restore();
    }

    function drawMagnet(m){
      if(m.taken) return;
      ctx.save();
      ctx.translate(m.x, m.y + Math.sin(S.t*4)*6);
      const aura = ctx.createRadialGradient(0, 0, 6, 0, 0, 42);
      aura.addColorStop(0, 'rgba(244,114,182,0.65)'); aura.addColorStop(1, 'rgba(244,114,182,0)');
      ctx.fillStyle = aura; ctx.beginPath(); ctx.arc(0, 0, 42, 0, Math.PI*2); ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath(); ctx.arc(0, 0, 24, 0, Math.PI*2); ctx.fill();
      ctx.strokeStyle = '#FF6B6B'; ctx.lineWidth = 3.5; ctx.stroke();
      ctx.font = '26px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('🧲', 0, 2);
      ctx.restore();
    }

    function drawUfo(u){
      ctx.save();
      ctx.translate(u.x, u.y + Math.sin(S.t*3.2)*7);
      if(u.spinT > 0) ctx.rotate((1 - u.spinT)*Math.PI*2);
      const beam = ctx.createLinearGradient(0, 8, 0, 48);
      beam.addColorStop(0, 'rgba(110,231,183,0.34)'); beam.addColorStop(1, 'rgba(110,231,183,0)');
      ctx.fillStyle = beam;
      ctx.beginPath(); ctx.moveTo(-14, 8); ctx.lineTo(14, 8); ctx.lineTo(28, 48); ctx.lineTo(-28, 48); ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(186,230,253,0.78)';
      ctx.beginPath(); ctx.arc(0, -5, 17, Math.PI, 0); ctx.fill();
      ctx.fillStyle = '#4ADE80';
      ctx.beginPath(); ctx.arc(0, -6, 9, 0, Math.PI*2); ctx.fill();
      ctx.fillStyle = '#1E293B';
      ctx.beginPath(); ctx.arc(-3.2, -7, 1.9, 0, Math.PI*2); ctx.arc(3.2, -7, 1.9, 0, Math.PI*2); ctx.fill();
      ctx.fillStyle = '#A78BFA';
      ctx.beginPath(); ctx.ellipse(0, 2, 30, 10, 0, 0, Math.PI*2); ctx.fill();
      ctx.strokeStyle = '#EDE9FE'; ctx.lineWidth = 2.2; ctx.stroke();
      for(let i=-2; i<=2; i++){
        ctx.fillStyle = Math.floor(S.t*6 + i) % 2 === 0 ? '#FFD93D' : '#F472B6';
        ctx.beginPath(); ctx.arc(i*10, 2, 3, 0, Math.PI*2); ctx.fill();
      }
      ctx.restore();
    }

    function drawItem(it){
      ctx.save();
      const bob = Math.sin(S.t*3.2 + it.ph)*5;
      ctx.translate(it.x, it.y + bob);
      const sc = it.scale * (it.bounceT > 0 ? 1 + Math.sin(it.bounceT*28)*0.16 : 1);
      ctx.scale(sc, sc);

      const hint = it.ok && S.miss >= 2;
      const auraR = it.r * (hint ? 1.75 + Math.sin(S.t*10)*0.2 : it.gold ? 1.65 : 1.38);
      const grd = ctx.createRadialGradient(0, 0, it.r*0.3, 0, 0, auraR);
      grd.addColorStop(0, (hint || it.gold) ? 'rgba(255,217,61,0.82)' : 'rgba(255,255,255,0.34)');
      grd.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = grd;
      ctx.beginPath(); ctx.arc(0, 0, auraR, 0, Math.PI*2); ctx.fill();

      drawStarShape(0, 0, it.r*1.14, it.r*0.64, 5, Math.sin(S.t*1.6 + it.ph)*0.18);
      ctx.fillStyle = it.gold ? '#FFD93D' : it.col;
      ctx.fill();
      ctx.lineWidth = it.gold ? 4 : 3;
      ctx.strokeStyle = '#FFFFFF';
      ctx.stroke();

      ctx.font = `700 ${it.gold ? 31 : 29}px Fredoka, "Comic Sans MS", sans-serif`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(30,27,75,0.78)';
      ctx.strokeText(it.label, 0, 2);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillText(it.label, 0, 2);

      if(it.gold){
        ctx.font = '700 13px Fredoka, sans-serif'; ctx.fillStyle = '#FFF7AE';
        ctx.fillText('✨+2', 0, -it.r*0.98);
      }
      ctx.restore();
    }

    function drawRocket(){
      if(S.phase !== 'launching') return;
      const rk = S.rocket;
      ctx.save();
      const shX = rk.shake > 0 ? (Math.random()-0.5)*rk.shake : 0;
      const shY = rk.shake > 0 ? (Math.random()-0.5)*rk.shake : 0;
      ctx.translate(rk.x + shX, rk.y + shY);
      ctx.scale(1.45, 1.45);

      const flame = 32 + Math.sin(S.t*45)*12;
      ctx.fillStyle = '#FF6B6B';
      ctx.beginPath(); ctx.moveTo(-12, 24); ctx.lineTo(12, 24); ctx.lineTo(0, 24 + flame*1.4); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#FFD93D';
      ctx.beginPath(); ctx.moveTo(-7, 24); ctx.lineTo(7, 24); ctx.lineTo(0, 24 + flame*0.9); ctx.closePath(); ctx.fill();

      ctx.fillStyle = '#FF6B6B';
      ctx.beginPath(); ctx.moveTo(-16, 4); ctx.lineTo(-28, 26); ctx.lineTo(-14, 22); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(16, 4); ctx.lineTo(28, 26); ctx.lineTo(14, 22); ctx.closePath(); ctx.fill();

      ctx.fillStyle = '#F8FAFC';
      ctx.beginPath(); ctx.ellipse(0, 0, 18, 30, 0, 0, Math.PI*2); ctx.fill();
      ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 2; ctx.stroke();

      ctx.fillStyle = '#FF6B6B';
      ctx.beginPath(); ctx.moveTo(-14, -17); ctx.quadraticCurveTo(0, -40, 14, -17); ctx.closePath(); ctx.fill();

      ctx.save();
      ctx.beginPath(); ctx.arc(0, -2, 11.5, 0, Math.PI*2); ctx.clip();
      ctx.fillStyle = '#38BDF8'; ctx.fillRect(-12, -14, 24, 24);
      if(S.ale.inRocket && alePhotoReady && alePhoto) ctx.drawImage(alePhoto, -11.5, -13.5, 23, 23);
      ctx.restore();
      ctx.strokeStyle = '#60A5FA'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(0, -2, 11.5, 0, Math.PI*2); ctx.stroke();
      ctx.fillStyle = '#475569'; ctx.fillRect(-10, 22, 20, 6);
      ctx.restore();
    }

    function drawAstronotAle(){
      const a = S.ale;
      if(a.inRocket) return;
      ctx.save();
      const hover = Math.sin(S.t*4)*4;
      ctx.translate(a.x, a.y + hover);

      // Magnet aura!
      if(a.magnetT > 0){
        ctx.save();
        ctx.strokeStyle = 'rgba(244,114,182,0.75)';
        ctx.lineWidth = 3;
        ctx.setLineDash([8, 6]);
        ctx.beginPath(); ctx.arc(0, -4, 58 + Math.sin(S.t*12)*5, 0, Math.PI*2); ctx.stroke();
        ctx.restore();
      }

      let rot = a.angle;
      if(a.spinT > 0) rot += (1 - a.spinT / 0.68) * Math.PI * 2;
      if(a.wobbleT > 0) rot += Math.sin(a.wobbleT * 36) * 0.34;
      ctx.rotate(rot);

      const speed = Math.hypot(a.vx, a.vy);
      const jetPower = Math.min(1.4, speed / 150 + (a.turboT > 0 ? 1.0 : 0));

      // Jetpack
      const jpX = -a.facing * 22;
      ctx.fillStyle = a.turboT > 0 ? '#FF6B6B' : '#60A5FA';
      ctx.strokeStyle = '#1E3A8A'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.roundRect(jpX - 8, -4, 16, 27, 6); ctx.fill(); ctx.stroke();

      if(jetPower > 0.12){
        const fl = 16 + jetPower * 26 + Math.sin(S.t*45)*5;
        ctx.fillStyle = a.turboT > 0 ? '#F472B6' : '#FF6B6B';
        ctx.beginPath(); ctx.moveTo(jpX - 7, 22); ctx.lineTo(jpX + 7, 22); ctx.lineTo(jpX, 22 + fl); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#FFD93D';
        ctx.beginPath(); ctx.moveTo(jpX - 4, 22); ctx.lineTo(jpX + 4, 22); ctx.lineTo(jpX, 22 + fl*0.65); ctx.closePath(); ctx.fill();
      }

      // Legs & boots
      ctx.fillStyle = '#F8FAFC'; ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.roundRect(-14, 19, 10, 15, 5); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.roundRect(4, 19, 10, 15, 5); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#FF6B6B';
      ctx.beginPath(); ctx.roundRect(-15, 29, 12, 7, 3); ctx.fill();
      ctx.beginPath(); ctx.roundRect(3, 29, 12, 7, 3); ctx.fill();

      // Torso
      ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.roundRect(-19, -2, 38, 26, 11); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#E0F2FE';
      ctx.beginPath(); ctx.roundRect(-10, 4, 20, 12, 4); ctx.fill();
      ctx.fillStyle = '#FF6B6B'; ctx.beginPath(); ctx.arc(-5, 10, 2.5, 0, Math.PI*2); ctx.fill();
      ctx.fillStyle = '#FFD93D'; ctx.beginPath(); ctx.arc(0, 10, 2.5, 0, Math.PI*2); ctx.fill();
      ctx.fillStyle = '#4ADE80'; ctx.beginPath(); ctx.arc(5, 10, 2.5, 0, Math.PI*2); ctx.fill();

      // Waving arms
      const wave = Math.sin(S.t*7.5)*0.25;
      ctx.save(); ctx.translate(-18, 6); ctx.rotate(-0.5 + wave);
      ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.roundRect(-13, -4, 15, 9, 4.5); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#FF6B6B'; ctx.beginPath(); ctx.arc(-12, 0.5, 4.8, 0, Math.PI*2); ctx.fill();
      ctx.restore();

      ctx.save(); ctx.translate(18, 6); ctx.rotate(0.5 - wave);
      ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.roundRect(-2, -4, 15, 9, 4.5); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#FF6B6B'; ctx.beginPath(); ctx.arc(12, 0.5, 4.8, 0, Math.PI*2); ctx.fill();
      ctx.restore();

      // Antenna
      ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(0, -37); ctx.lineTo(0, -49); ctx.stroke();
      ctx.fillStyle = '#FFD93D'; ctx.beginPath(); ctx.arc(0, -51, 5, 0, Math.PI*2); ctx.fill();

      // Helmet + Ale's real face!
      ctx.fillStyle = '#F1F5F9'; ctx.strokeStyle = '#60A5FA'; ctx.lineWidth = 3.8;
      ctx.beginPath(); ctx.arc(0, -18, 26, 0, Math.PI*2); ctx.fill(); ctx.stroke();

      ctx.save();
      ctx.beginPath(); ctx.arc(0, -18, 21.5, 0, Math.PI*2); ctx.clip();
      ctx.fillStyle = '#BAE6FD'; ctx.fillRect(-22, -40, 44, 44);
      if(alePhotoReady && alePhoto){
        ctx.drawImage(alePhoto, -22, -40, 44, 44);
      } else {
        ctx.font = '28px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('👦', 0, -17);
      }
      const gloss = ctx.createLinearGradient(-15, -36, 14, -2);
      gloss.addColorStop(0, 'rgba(255,255,255,0.48)');
      gloss.addColorStop(0.45, 'rgba(255,255,255,0.06)');
      gloss.addColorStop(1, 'rgba(56,189,248,0.16)');
      ctx.fillStyle = gloss; ctx.fillRect(-22, -40, 44, 44);
      ctx.restore();

      ctx.strokeStyle = 'rgba(255,255,255,0.78)'; ctx.lineWidth = 2.8; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(0, -18, 17, -2.5, -1.75); ctx.stroke();
      ctx.restore();
    }

    // Guiding arrow toward nearest target star when it's off-screen!
    function drawTargetPointer(){
      if(S.phase !== 'play') return;
      const targets = S.items.filter(it => it.ok && !it.dead);
      if(!targets.length) return;
      let best = targets[0], bestD = Infinity;
      for(const t of targets){
        const d = Math.hypot(t.x - S.ale.x, t.y - S.ale.y);
        if(d < bestD){ bestD = d; best = t; }
      }
      const sx = best.x - S.cam.x, sy = best.y - S.cam.y;
      const onScreen = sx > 40 && sx < VW - 40 && sy > 70 && sy < VH - 70;
      if(onScreen && S.miss < 2) return;

      const ang = Math.atan2(sy - VH*0.5, sx - VW*0.5);
      const pad = 64;
      const ex = Math.max(pad, Math.min(VW - pad, VW*0.5 + Math.cos(ang)*(VW*0.44)));
      const ey = Math.max(92, Math.min(VH - 96, VH*0.5 + Math.sin(ang)*(VH*0.40)));

      ctx.save();
      ctx.translate(ex, ey);
      const pulse = 1 + Math.sin(S.t*7)*0.12;
      ctx.scale(pulse, pulse);
      ctx.rotate(ang);
      ctx.fillStyle = '#FFD93D';
      ctx.strokeStyle = '#1E1B4B'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(18, 0); ctx.lineTo(-10, -12); ctx.lineTo(-5, 0); ctx.lineTo(-10, 12); ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.restore();
    }

    // Cute space mini-radar in top-right below HUD
    function drawMiniRadar(){
      const rw = 84, rh = Math.round(rw * (WH / WW));
      const rx = VW - rw - 14, ry = 76;
      ctx.save();
      ctx.fillStyle = 'rgba(15,23,42,0.58)';
      ctx.strokeStyle = 'rgba(165,180,252,0.5)';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.roundRect(rx, ry, rw, rh, 12); ctx.fill(); ctx.stroke();

      // Target stars on radar (gold dots)
      for(const it of S.items){
        if(it.dead || !it.ok) continue;
        ctx.fillStyle = '#FFD93D';
        ctx.beginPath(); ctx.arc(rx + (it.x/WW)*rw, ry + (it.y/WH)*rh, 3.2, 0, Math.PI*2); ctx.fill();
      }
      // Ale dot (cyan)
      ctx.fillStyle = '#38BDF8';
      ctx.beginPath(); ctx.arc(rx + (S.ale.x/WW)*rw, ry + (S.ale.y/WH)*rh, 4.5, 0, Math.PI*2); ctx.fill();
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.restore();
    }

    // ===== Main 60fps Game Loop =====
    function loop(ts){
      if(!S.alive) return;
      const dt = Math.min(0.05, S.prev ? (ts - S.prev)/1000 : 0.016);
      S.prev = ts;
      S.t += dt;

      const a = S.ale;
      if(a.spinT > 0) a.spinT = Math.max(0, a.spinT - dt);
      if(a.wobbleT > 0) a.wobbleT = Math.max(0, a.wobbleT - dt);
      if(a.turboT > 0) a.turboT = Math.max(0, a.turboT - dt);
      if(a.magnetT > 0) a.magnetT = Math.max(0, a.magnetT - dt);

      // Continuous steering while holding finger
      if(a.dragging && S.phase === 'play'){
        const wp = screenToWorld(a.pointerScreenX, a.pointerScreenY);
        a.tx = wp.x; a.ty = wp.y;
        if(Math.abs(wp.x - a.x) > 6) a.facing = wp.x >= a.x ? 1 : -1;
      }

      // Keyboard steering
      if(S.phase === 'play'){
        let kx = 0, ky = 0;
        if(S.keys.arrowleft || S.keys.a) kx -= 1;
        if(S.keys.arrowright || S.keys.d) kx += 1;
        if(S.keys.arrowup || S.keys.w) ky -= 1;
        if(S.keys.arrowdown || S.keys.s) ky += 1;
        if(kx || ky){
          const spd = (a.turboT > 0 ? 480 : 320) * dt;
          a.tx = Math.max(48, Math.min(WW-48, a.tx + kx*spd));
          a.ty = Math.max(56, Math.min(WH-56, a.ty + ky*spd));
          if(kx) a.facing = kx > 0 ? 1 : -1;
        }
      }

      // Update Ale movement
      if(S.phase === 'play'){
        const dx = a.tx - a.x, dy = a.ty - a.y;
        const dist = Math.hypot(dx, dy);
        const pull = a.turboT > 0 ? 9.5 : 6.2;
        const maxSpd = a.turboT > 0 ? 540 : 340;
        let dvx = dx * pull, dvy = dy * pull;
        const dSpd = Math.hypot(dvx, dvy);
        if(dSpd > maxSpd){ dvx = (dvx/dSpd)*maxSpd; dvy = (dvy/dSpd)*maxSpd; }
        a.vx += (dvx - a.vx) * Math.min(1, dt * 7);
        a.vy += (dvy - a.vy) * Math.min(1, dt * 7);
        a.x = Math.max(46, Math.min(WW - 46, a.x + a.vx * dt));
        a.y = Math.max(54, Math.min(WH - 54, a.y + a.vy * dt));

        const targetAng = Math.max(-0.34, Math.min(0.34, a.vx * 0.001));
        a.angle += (targetAng - a.angle) * Math.min(1, dt * 10);

        // Rainbow jetpack trail!
        if(dist > 20 || a.turboT > 0){
          if(Math.random() < (a.turboT > 0 ? 0.92 : 0.55)){
            S.particles.push({
              x: a.x - a.facing*22 + (Math.random()-0.5)*7,
              y: a.y + 24 + (Math.random()-0.5)*5,
              vx: -a.vx*0.2 + (Math.random()-0.5)*30,
              vy: 28 + Math.random()*38,
              r: a.turboT > 0 ? 4.5 + Math.random()*3.5 : 2.8 + Math.random()*3,
              col: a.turboT > 0 ? STAR_COLS[Math.floor(Math.random()*STAR_COLS.length)] : (Math.random()<0.5 ? '#FFD93D' : '#67E8F9'),
              life: 0.45, maxLife: 0.45, star: true
            });
          }
        }
      } else if(S.phase === 'warp'){
        a.vx = 0; a.vy = 0;
      } else if(S.phase === 'launching'){
        S.launchT += dt;
        if(!a.inRocket){
          a.x += (S.rocket.x - a.x) * Math.min(1, dt * 8);
          a.y += (S.rocket.y - a.y) * Math.min(1, dt * 8);
          S.rocket.shake = 4;
        } else {
          S.rocket.shake = 6;
          const upT = Math.max(0, S.launchT - 0.7);
          S.rocket.y -= (180 + upT * 680) * dt;
          if(Math.random() < 0.9){
            S.particles.push({
              x: S.rocket.x + (Math.random()-0.5)*22,
              y: S.rocket.y + 44,
              vx: (Math.random()-0.5)*90,
              vy: 110 + Math.random()*120,
              r: 4.5 + Math.random()*4.5,
              col: STAR_COLS[Math.floor(Math.random()*STAR_COLS.length)],
              life: 0.6, maxLife: 0.6, star: true
            });
          }
        }
      }

      // Smooth camera following Astronot Ale across the wide galaxy!
      const desiredCamX = Math.max(0, Math.min(WW - VW, a.x - VW * 0.5));
      const desiredCamY = Math.max(0, Math.min(WH - VH, a.y - VH * 0.5));
      S.cam.x += (desiredCamX - S.cam.x) * Math.min(1, dt * 6.5);
      S.cam.y += (desiredCamY - S.cam.y) * Math.min(1, dt * 6.5);

      // Update Interactive Space Toys
      if(S.phase === 'play'){
        // 1. Turbo Rings
        for(const rg of S.rings){
          if(rg.cd > 0) rg.cd = Math.max(0, rg.cd - dt);
          if(rg.cd <= 0 && Math.hypot(a.x - rg.x, a.y - rg.y) < rg.r + 22){
            rg.cd = 3.0;
            a.turboT = 1.8;
            a.spinT = 0.68;
            sfxTurbo();
            spawnParticles(rg.x, rg.y, STAR_COLS, 24, 210);
            addPopup(rg.x, rg.y - 34, 'RING TURBO! ⚡🌈', '#67E8F9');
          }
        }
        // 2. Bouncy Trampoline Planets
        for(const p of S.trampolines){
          if(p.squish > 0) p.squish = Math.max(0, p.squish - dt);
          if(p.cd > 0) p.cd = Math.max(0, p.cd - dt);
          const dx = a.x - p.x, dy = a.y - p.y, d = Math.hypot(dx, dy) || 1;
          if(d < p.r + 30 && p.cd <= 0){
            p.squish = 0.65; p.cd = 0.7;
            a.vx = (dx/d) * 440; a.vy = (dy/d) * 440;
            a.tx = Math.max(60, Math.min(WW - 60, a.x + (dx/d)*220));
            a.ty = Math.max(70, Math.min(WH - 70, a.y + (dy/d)*220));
            a.spinT = 0.6;
            sfxBounce();
            spawnParticles(p.x + (dx/d)*p.r, p.y + (dy/d)*p.r, ['#FFD93D','#FF7EB6','#67E8F9','#fff'], 16, 165);
            addPopup(p.x, p.y - p.r - 12, 'BOING! 🪐✨', '#FDE68A');
          }
        }
        // 3. Space Bubbles
        for(let i=S.bubbles.length-1; i>=0; i--){
          const b = S.bubbles[i];
          b.x += b.vx * dt; b.y += b.vy * dt;
          if(b.x < 50 || b.x > WW-50) b.vx *= -1;
          if(b.y < 60 || b.y > WH-60) b.vy *= -1;
          if(Math.hypot(a.x - b.x, a.y - b.y) < b.r + 28){
            sfxPop();
            spawnParticles(b.x, b.y, ['#BAE6FD','#F472B6','#FFD93D','#fff'], 14, 150);
            addPopup(b.x, b.y - 22, `POP! ${b.emo}`, '#BAE6FD');
            S.bubbles.splice(i, 1);
            // Respawn a fresh bubble elsewhere
            S.bubbles.push({
              x: 100 + Math.random()*(WW - 200),
              y: 100 + Math.random()*(WH - 200),
              vx: (Math.random()-0.5)*30, vy: (Math.random()-0.5)*30,
              r: 28, emo: TOY_EMOS[Math.floor(Math.random()*TOY_EMOS.length)], ph: Math.random()*6.28
            });
          }
        }
        // 4. UFOs
        for(const u of S.ufos){
          if(u.spinT > 0) u.spinT = Math.max(0, u.spinT - dt);
          if(u.cd > 0) u.cd = Math.max(0, u.cd - dt);
          u.x += u.vx * dt; u.y += u.vy * dt;
          if(u.x < 70 || u.x > WW-70) u.vx *= -1;
          if(u.y < 80 || u.y > WH-80) u.vy *= -1;
          if(Math.hypot(a.x - u.x, a.y - u.y) < 52) triggerUfo(u);
        }
        // 5. Magnet Power-up
        for(const m of S.magnets){
          if(!m.taken && Math.hypot(a.x - m.x, a.y - m.y) < m.r + 30){
            m.taken = true;
            a.magnetT = 7.0;
            sfxTurbo();
            spawnParticles(m.x, m.y, ['#F472B6','#FFD93D','#FFF'], 22, 180);
            addPopup(m.x, m.y - 28, 'MAGNET BINTANG! 🧲✨', '#F472B6');
            helpers.say('Wah, magnet bintang!');
          }
        }
        // 6. Letter Stars & Magnet attraction
        for(const it of S.items){
          if(it.dead) continue;
          it.scale = Math.min(1, it.scale + dt * 3.8);
          if(it.bounceT > 0) it.bounceT = Math.max(0, it.bounceT - dt);

          // Magnet pulls target stars toward Ale!
          if(it.ok && a.magnetT > 0){
            const mdx = a.x - it.x, mdy = a.y - it.y, md = Math.hypot(mdx, mdy) || 1;
            if(md < 340){
              it.x += (mdx/md) * 260 * dt;
              it.y += (mdy/md) * 260 * dt;
            }
          }

          it.x += it.vx * dt; it.y += it.vy * dt;
          if(it.x < it.r + 36){ it.x = it.r + 36; it.vx = Math.abs(it.vx); }
          if(it.x > WW - it.r - 36){ it.x = WW - it.r - 36; it.vx = -Math.abs(it.vx); }
          if(it.y < it.r + 60){ it.y = it.r + 60; it.vy = Math.abs(it.vy); }
          if(it.y > WH - it.r - 60){ it.y = WH - it.r - 60; it.vy = -Math.abs(it.vy); }

          if(Math.hypot(it.x - a.x, it.y - (a.y - 6)) < it.r + 32 && it.bounceT <= 0){
            collectStar(it);
          }
        }
        S.items = S.items.filter(it => !it.dead);
        if(S.items.filter(it => it.ok).length < 3){
          spawnStarItem(true, false);
        }
      }

      // Shooting star
      S.shootCD -= dt;
      if(S.shootCD <= 0){
        S.shootCD = 3.5 + Math.random()*3.5;
        S.shooting = { x: Math.random()*VW*0.7 + VW*0.2, y: 20 + Math.random()*120, vx: -340, vy: 130, life: 0.7 };
      }
      if(S.shooting){
        S.shooting.x += S.shooting.vx * dt; S.shooting.y += S.shooting.vy * dt;
        S.shooting.life -= dt;
        if(S.shooting.life <= 0) S.shooting = null;
      }

      // Particles & popups
      for(const p of S.particles){ p.x += p.vx * dt; p.y += p.vy * dt; p.life -= dt; }
      S.particles = S.particles.filter(p => p.life > 0);
      for(const pop of S.popups){ pop.y -= 42 * dt; pop.life -= dt; }
      S.popups = S.popups.filter(pop => pop.life > 0);

      // ===== RENDER =====
      ctx.fillStyle = skyGrad || S.sector.bg[0];
      ctx.fillRect(0, 0, VW, VH);

      // Nebula clouds (parallax)
      const nbX = VW*0.3 - S.cam.x*0.18, nbY = VH*0.35 - S.cam.y*0.18;
      const nb = ctx.createRadialGradient(nbX, nbY, 20, nbX, nbY, Math.max(VW, VH)*0.55);
      nb.addColorStop(0, S.sector.neb); nb.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = nb; ctx.fillRect(0, 0, VW, VH);

      // Parallax Stars (or Hyper-Warp streak lines during Warp!)
      ctx.save();
      if(S.phase === 'warp'){
        ctx.strokeStyle = '#BAE6FD';
        for(const st of bgStars){
          const sx = ((st.x * WW - S.cam.x * st.depth) % VW + VW) % VW;
          const sy = ((st.y * WH - S.cam.y * st.depth) % VH + VH) % VH;
          ctx.globalAlpha = 0.35 + 0.65 * Math.abs(Math.sin(S.t * st.sp + st.ph));
          ctx.lineWidth = st.r * 1.2;
          ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx, sy + 44); ctx.stroke();
        }
      } else {
        ctx.fillStyle = '#FFFFFF';
        for(const st of bgStars){
          const sx = ((st.x * WW - S.cam.x * st.depth) % VW + VW) % VW;
          const sy = ((st.y * WH - S.cam.y * st.depth) % VH + VH) % VH;
          ctx.globalAlpha = 0.35 + 0.65 * Math.abs(Math.sin(S.t * st.sp + st.ph));
          ctx.beginPath(); ctx.arc(sx, sy, st.r, 0, Math.PI*2); ctx.fill();
        }
      }
      ctx.restore();

      // Shooting star
      if(S.shooting){
        const sh = S.shooting;
        const sg = ctx.createLinearGradient(sh.x, sh.y, sh.x + 64, sh.y - 24);
        sg.addColorStop(0, 'rgba(255,255,255,0.95)'); sg.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.strokeStyle = sg; ctx.lineWidth = 3; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(sh.x, sh.y); ctx.lineTo(sh.x + 64, sh.y - 24); ctx.stroke();
      }

      // ===== WORLD-SPACE OBJECTS =====
      ctx.save();
      ctx.translate(-S.cam.x, -S.cam.y);

      // Soft galaxy boundary border glow
      ctx.strokeStyle = 'rgba(165,180,252,0.22)';
      ctx.lineWidth = 6;
      ctx.strokeRect(20, 20, WW - 40, WH - 40);

      for(const p of S.trampolines) drawTrampolinePlanet(p);
      for(const rg of S.rings) drawTurboRing(rg);
      for(const b of S.bubbles) drawBubble(b);
      for(const m of S.magnets) drawMagnet(m);
      for(const u of S.ufos) drawUfo(u);
      for(const it of S.items) drawItem(it);
      drawRocket();
      drawAstronotAle();

      // Particles
      for(const p of S.particles){
        const al = Math.max(0, p.life / p.maxLife);
        ctx.save(); ctx.globalAlpha = al; ctx.fillStyle = p.col;
        if(p.star){ drawStarShape(p.x, p.y, p.r*1.3, p.r*0.55, 4, S.t*4); ctx.fill(); }
        else { ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI*2); ctx.fill(); }
        ctx.restore();
      }

      // World popups
      for(const pop of S.popups){
        const al = Math.min(1, pop.life / 0.35);
        ctx.save(); ctx.globalAlpha = al;
        ctx.font = '700 22px Fredoka, sans-serif'; ctx.textAlign = 'center';
        ctx.lineWidth = 4.5; ctx.strokeStyle = 'rgba(15,23,42,0.88)';
        ctx.strokeText(pop.txt, pop.x, pop.y);
        ctx.fillStyle = pop.col; ctx.fillText(pop.txt, pop.x, pop.y);
        ctx.restore();
      }
      ctx.restore();

      // ===== SCREEN-SPACE GUIDES =====
      drawTargetPointer();
      drawMiniRadar();

      S.raf = requestAnimationFrame(loop);
    }

    S.raf = requestAnimationFrame(loop);
  }

  window.AstronotGame = { start, stop, SECTORS };
})();
