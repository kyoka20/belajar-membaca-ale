/* ===== Petualangan 3D Ale — Dunia Luas, Interaktif & Cartoonic =====
 * Dunia luas (WORLD_R=66), 7 portal mini-game (termasuk Galaksi Astronot),
 * Rumah Ale yang bisa dimasuki, Taman Zoo berpagar dengan 8 hewan 3D khas,
 * sistem hujan langka + berteduh, berburu harta karun super jelas,
 * kolam ikan, rawa buaya, jalan raya + zebra cross, mini-map & fallback 2.5D.
 */
(function(){
  const WORLD_R = 66;

  const PORTALS = [
    { id:'huruf',    x:  0, z:-50, emo:'🔤', title:'Pulau Huruf',  sub:'Cari huruf seru!',       col:0xFF6B6B, hex:'#FF6B6B' },
    { id:'ikan',     x: 48, z:-18, emo:'🎣', title:'Danau Ikan',   sub:'Tangkap ikan huruf!',    col:0x4D96FF, hex:'#4D96FF' },
    { id:'balon',    x: 44, z: 32, emo:'🎈', title:'Taman Balon',  sub:'Pecahkan balon!',        col:0x9B72F2, hex:'#9B72F2' },
    { id:'nyamuk',   x:  0, z: 50, emo:'🦎', title:'Rumah Cicak',  sub:'Bantu cicak makan!',     col:0x4CC38A, hex:'#4CC38A' },
    { id:'kado',     x:-44, z: 32, emo:'🎁', title:'Bukit Kado',   sub:'Buka kado misteri!',     col:0xFF7EB6, hex:'#FF7EB6' },
    { id:'jejak',    x:-48, z:-16, emo:'✍️', title:'Studio Tulis', sub:'Tulis kata seru!',       col:0xFF9F43, hex:'#FF9F43' }
  ];

  const ROCKET_PAD_POS = { x: 30, z: -42 };

  const TRAMPOLINES = [
    { x:  16, z: -26, col:0xFF6B6B },
    { x:  28, z:  34, col:0x9B72F2 },
    { x: -24, z:   5, col:0xFF9F43 },
    { x: -26, z:  36, col:0x4CC38A }
  ];

  const CHEST_SPOTS = [
    { x:  18, z: -42 },
    { x:  44, z:   4 },
    { x: -28, z:  42 },
    { x: -46, z: -30 }
  ];

  const HOUSE_POS = { x: -11, z: -9.5 };
  const HOUSE_DOOR_POS = { x: -9.6, z: -7.5 };
  const ZOO_POS = { x: -24, z: -28, r: 15.5 };
  const POND_POS = { x: 33, z: -22, r: 7.0 };
  const SWAMP_POS = { x: -42, z: 6, r: 7.0 };
  const ROAD_Z = 20.5;
  const ROAD_HALF_W = 2.2;

  // Taman Zoo Berpagar (8 hewan khas masing-masing punya kandang mini) + Hewan teman pulau + 3 Cicak
  const ANIMAL_DEFS = [
    // === Hewan Taman Zoo (-24, -28, r: 15.5) ===
    { name:'Gajah',     L:'G', emo:'🐘', say:'Prooot! Halo Ale! Ini Gajah besar yang ramah!',     x:-29.5, z:-36.5, col:0x9EB6CF, kind:'elephant', inZoo:true },
    { name:'Jerapah',   L:'J', emo:'🦒', say:'Halo Ale! Leher Jerapah tinggi sekali ya!',        x:-17.0, z:-36.0, col:0xFFD95A, kind:'giraffe',  inZoo:true },
    { name:'Singa',     L:'S', emo:'🦁', say:'Roaar! Halo Ale! Singa pemberani menyapa!',        x:-19.5, z:-28.5, col:0xF6B93B, kind:'lion',     inZoo:true },
    { name:'Panda',     L:'P', emo:'🐼', say:'Halo Ale! Panda lucu suka makan bambu!',           x:-27.5, z:-29.5, col:0xF7F9FC, kind:'panda',    inZoo:true },
    { name:'Zebra',     L:'Z', emo:'🦓', say:'Hihi! Zebra punya garis hitam putih keren!',       x:-14.5, z:-24.0, col:0xF7F9FC, kind:'zebra',    inZoo:true },
    { name:'Monyet',    L:'M', emo:'🐒', say:'Uu aa! Monyet lincah ikut main sama Ale!',         x:-22.0, z:-19.5, col:0xA86B3E, kind:'monkey',   inZoo:true },
    { name:'Penguin',   L:'P', emo:'🐧', say:'Wek wek! Penguin dingin suka berenang di kolam!',  x:-30.5, z:-20.0, col:0x262B3D, kind:'penguin',  inZoo:true },
    { name:'Flamingo',  L:'F', emo:'🦩', say:'Cantiknya! Flamingo pink berdiri gagah!',          x:-34.5, z:-26.5, col:0xFF8FB8, kind:'flamingo', inZoo:true },

    // === Hewan Teman Pulau ===
    { name:'Kelinci',   L:'K', emo:'🐰', say:'Lompat lompat! Kelinci ikut Ale!',                 x:-15,  z:  4, col:0xFFE4EE },
    { name:'Domba',     L:'D', emo:'🐑', say:'Mbek! Halo Ale! Domba berbulu lembut ikut ya!',    x: 11,  z:-15, col:0xFFF8F0 },
    { name:'Sapi',      L:'S', emo:'🐄', say:'Mooo! Halo Ale! Sapi suka rumput hijau!',          x: 20,  z:  6, col:0xF4F4F6 },
    { name:'Bebek',     L:'B', emo:'🦆', say:'Kwek kwek! Bebek ikut main di tepi danau!',        x: 25,  z:-16, col:0xFFD93D },
    { name:'Kucing',    L:'K', emo:'🐱', say:'Meong! Kucing manis ikut jalan sama Ale!',         x: -6,  z:  8, col:0xFFB870 },
    { name:'Kura-kura', L:'K', emo:'🐢', say:'Pelan-pelan, Kura-kura ikut Ale!',                 x: 27,  z:-29, col:0x66BB6A },

    // === 3 Cicak lucu di sekitar Rumah Cicak (x:0, z:50) ===
    { name:'Cicak',     L:'C', emo:'🦎', say:'Cicak-cicak di dinding! Cicak ikut Ale!',          x: -5.5, z: 46.5, col:0xDDB987, kind:'cicak' },
    { name:'Cicak',     L:'C', emo:'🦎', say:'Hihi! Cicak lucu ikut jalan sama Ale!',            x:  5.5, z: 47.0, col:0xCFA572, kind:'cicak' },
    { name:'Cicak',     L:'C', emo:'🦎', say:'Cicak hijau ikut Ale main!',                       x:  0.5, z: 43.5, col:0x81C784, kind:'cicak' }
  ];

  // 3 Rute Berburu Harta Karun: 2 pos petunjuk cepat + 1 Peti Harta Karun Emas (3 titik total)
  const TREASURE_ROUTES = [
    [
      { x: 24,  z: -16, place:'dekat Kolam Ikan 🐟',    hint:'Ikuti garis merah ke dekat Kolam Ikan!' },
      { x:-13,  z: -19, place:'dekat Gerbang Zoo 🦁',   hint:'Sekarang ikuti garis merah ke Gerbang Zoo!' },
      { x:-24,  z:  32, place:'Taman Selatan 💎',       hint:'Hampir sampai! Kejar Peti Harta Karun emas!' }
    ],
    [
      { x:-14,  z: -18, place:'dekat Gerbang Zoo 🦁',   hint:'Ikuti garis merah ke dekat Gerbang Zoo!' },
      { x:  2,  z: -42, place:'bawah Pelangi 🌈',       hint:'Wah seru! Ikuti garis merah ke bawah Pelangi!' },
      { x: 30,  z:  28, place:'dekat Taman Balon 💎',   hint:'Sedikit lagi! Ambil Peti Harta Karun emas!' }
    ],
    [
      { x:  0.5, z: 27, place:'seberang Zebra Cross 🦓', hint:'Seberangi Zebra Cross menuju petunjuk pertama!' },
      { x: 26,  z: -15, place:'tepi Kolam Ikan 🐟',     hint:'Hebat! Ikuti garis merah ke tepi Kolam Ikan!' },
      { x:-32,  z: -10, place:'Bukit Permen 💎',        hint:'Harta karun sudah dekat! Kejar Peti Emas!' }
    ]
  ];

  let active = false, rafId = 0, mode3D = false, zoomFar = false;
  let hooks = null;
  let stageEl = null, portalPop = null, miniCanvas = null, miniCtx = null;
  let cardPopEl = null, tMapEl = null, eventPopEl = null;
  let rainbowGroup = null, rainbowMats = [], rainbowShowT = 0, rainbowBurstCd = 0;

  const ale = {
    x: 0, z: 3, vx: 0, vz: 0, rot: 0, tx: null, tz: null,
    walkT: 0, jumpT: 0, jumpH: 1.2, spinT: 0, boostT: 0, nearPortal: null
  };
  const keys = {};
  let orbs = [];
  let missionL = 'A';
  let collectedCount = 0;

  // House, Zoo & Rocket Pad state
  let inHouse = false;
  let houseEnterCd = 0;
  let zooVisitCd = 0;
  let rocketPadCd = 0;

  // Rare Rain Weather state
  const SKY_SUNNY = 0x98E2FF;
  const SKY_RAINY = 0x7FA8D9;
  const weather = {
    raining: false,
    timer: 68 + Math.random() * 32,
    duration: 0,
    wetTime: 0,
    soakedFired: false
  };

  // Three.js objects
  let renderer, scene, camera, raycaster, groundPlane;
  let _hitVec = null;
  const _ndc = { x: 0, y: 0 };
  let dustGeo = null, octGeo = null, sphGeo = null, ringGeo = null, burstMats = null;
  let aleGroup, aleParts = {}, targetRing, arrowGroup, homeArrowGroup;
  let houseBeaconRing = null;
  let rocketPadAnim = null;
  let rainGroup = null, rainDrops = [];
  let skyColorCur = null, skyColorTarget = null;
  let portalMeshes = [], butterflies = [], trees = [], clouds = [];
  let animals = [], chests = [], trampMeshes = [], particles = [], shockwaves = [], dustPuffs = [];
  let pondFishes = [], crocs = [], vehicles = [];
  let pondSplashCd = 0, swampWarnCd = 0, roadWarnCd = 0, zebraRewardCd = 0, rainbowVisitCd = 0, globalAnimalSayCd = 0;
  let lastRoadSide = 0;

  // Treasure Hunt 3D state
  let mapScrollMesh = null, trailDots = [], clueMarker = null, treasureXMesh = null, finalChestMesh = null;
  let hunt = { active:false, routeIdx:-1, step:0, points:[] };
  let windmillBlades = null, balloonGroup = null;
  let clockT = 0, prevTs = 0, stepSoundT = 0, dustT = 0;

  // 3D Spatial Audio + Doppler Engine untuk Mobil & Motor (menempel di kendaraan!)
  const MAX_HEAR_DIST = 30;
  let vehAudio = null;
  function initVehAudio(){
    if (vehAudio) return vehAudio;
    let ac = null;
    try { ac = typeof window.getAC === 'function' ? window.getAC() : null; } catch(e){}
    if (!ac) return null;
    if (ac.state === 'suspended') return null;
    try {
      const master = ac.createGain();
      master.gain.value = 0;
      master.connect(ac.destination);
      const voices = [0, 1].map(() => {
        const osc1 = ac.createOscillator();
        const osc2 = ac.createOscillator();
        const flt  = ac.createBiquadFilter();
        const gain = ac.createGain();
        const pan  = ac.createStereoPanner ? ac.createStereoPanner() : null;
        osc1.type = 'sawtooth';
        osc2.type = 'triangle';
        osc1.frequency.value = 95;
        osc2.frequency.value = 48;
        flt.type = 'lowpass';
        flt.frequency.value = 280;
        flt.Q.value = 2.2;
        gain.gain.value = 0;
        osc1.connect(flt);
        osc2.connect(flt);
        flt.connect(gain);
        if (pan) { gain.connect(pan); pan.connect(master); }
        else { gain.connect(master); }
        osc1.start();
        osc2.start();
        return { osc1, osc2, flt, gain, pan };
      });
      vehAudio = { ac, master, voices };
      return vehAudio;
    } catch(e) { return null; }
  }
  function muteVehAudio(){
    if (!vehAudio) return;
    try {
      const t = vehAudio.ac.currentTime;
      vehAudio.master.gain.setTargetAtTime(0, t, 0.08);
      vehAudio.voices.forEach(v => v.gain.gain.setTargetAtTime(0, t, 0.08));
    } catch(e){}
  }
  function updateVehSpatialAudio(){
    if (!active || inHouse || document.hidden || !vehicles.length) { muteVehAudio(); return; }
    const va = initVehAudio();
    if (!va || va.ac.state !== 'running') return;
    const t = va.ac.currentTime;
    va.master.gain.setTargetAtTime(1, t, 0.09);

    // Zero-allocation 2-closest linear scan dari posisi Ale untuk audio spasial stereo + Doppler
    let v0 = null, d0 = Infinity, dx0 = 0;
    let v1 = null, d1 = Infinity, dx1 = 0;
    for (let i = 0; i < vehicles.length; i++) {
      const v = vehicles[i];
      const dx = v.x - ale.x;
      const dz = v.lane - ale.z;
      const d = Math.hypot(dx, dz);
      if (d < d0) {
        v1 = v0; d1 = d0; dx1 = dx0;
        v0 = v;  d0 = d;  dx0 = dx;
      } else if (d < d1) {
        v1 = v;  d1 = d;  dx1 = dx;
      }
    }

    for (let i = 0; i < va.voices.length; i++) {
      const voice = va.voices[i];
      const v = i === 0 ? v0 : v1;
      const d = i === 0 ? d0 : d1;
      const dx = i === 0 ? dx0 : dx1;
      if (!v || d >= MAX_HEAR_DIST) {
        voice.gain.gain.setTargetAtTime(0, t, 0.12);
        continue;
      }
      // Redaman jarak (kuadrat halus): makin dekat makin jelas, makin jauh makin samar
      const norm = Math.max(0, 1 - d / MAX_HEAR_DIST);
      const vol = norm * norm * (v.kind === 'moto' ? 0.068 : 0.082) * (v.brakeT > 0 ? 0.35 : 1);

      // Efek Doppler: mendekat -> nada sedikit naik, menjauh -> nada turun
      const vx = v.brakeT > 0 ? 0 : (v.dir * v.spd);
      const closing = d > 0.2 ? -(dx * vx) / d : 0; // + mendekat, - menjauh
      const doppler = Math.max(0.84, Math.min(1.18, 1 + closing * 0.022));

      const baseFreq = v.kind === 'moto' ? 148 : 88;
      const idleMod = v.brakeT > 0 ? 0.72 : (1 + Math.sin(clockT * 9 + i) * 0.025);
      const freq = baseFreq * doppler * idleMod;

      // Filter lowpass: dari jauh terdengar teredam (muffled), saat dekat terdengar lebih terang
      const cutoff = (v.kind === 'moto' ? 260 : 190) + norm * norm * (v.kind === 'moto' ? 920 : 620);

      // Stereo panning kiri-kanan relatif terhadap Ale
      const panVal = Math.max(-0.92, Math.min(0.92, dx / 13));

      voice.osc1.frequency.setTargetAtTime(freq, t, 0.06);
      voice.osc2.frequency.setTargetAtTime(freq * 0.5, t, 0.06);
      voice.flt.frequency.setTargetAtTime(cutoff, t, 0.08);
      voice.gain.gain.setTargetAtTime(vol, t, 0.08);
      if (voice.pan) voice.pan.pan.setTargetAtTime(panVal, t, 0.07);
    }
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden) muteVehAudio(); });

  // Fallback 2D canvas
  let fbCanvas = null, fbCtx = null;

  function makeBadgeTex(text, bgHex, isGold){
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.clearRect(0, 0, 256, 256);

    if (isGold) {
      const g = ctx.createRadialGradient(128,128,70,128,128,126);
      g.addColorStop(0,'rgba(255,217,61,0.95)');
      g.addColorStop(1,'rgba(255,217,61,0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(128,128,126,0,Math.PI*2); ctx.fill();
    }

    ctx.beginPath();
    ctx.arc(128, 128, 102, 0, Math.PI*2);
    ctx.fillStyle = bgHex || '#4D96FF';
    ctx.fill();
    ctx.lineWidth = 14;
    ctx.strokeStyle = isGold ? '#FFD93D' : '#ffffff';
    ctx.stroke();

    ctx.beginPath();
    ctx.ellipse(98, 76, 38, 18, -0.45, 0, Math.PI*2);
    ctx.fillStyle = 'rgba(255,255,255,0.32)';
    ctx.fill();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '700 116px Fredoka, sans-serif';
    ctx.lineWidth = 10;
    ctx.strokeStyle = 'rgba(46,42,74,0.35)';
    ctx.strokeText(text, 128, 134);
    ctx.fillStyle = '#ffffff';
    ctx.fillText(text, 128, 134);

    const tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
  }

  function buildAle3D(){
    const g = new THREE.Group();
    const sh = new THREE.Mesh(
      new THREE.CircleGeometry(0.8, 24),
      new THREE.MeshBasicMaterial({ color:0x2E2A4A, transparent:true, opacity:0.22 })
    );
    sh.rotation.x = -Math.PI/2; sh.position.y = 0.03;
    g.add(sh);

    const bodyRoot = new THREE.Group();
    g.add(bodyRoot);

    const legGeo = new THREE.CylinderGeometry(0.14, 0.14, 0.5, 12);
    const skinMat = new THREE.MeshStandardMaterial({ color:0xFFE0C4, roughness:0.7 });
    const shoeMat = new THREE.MeshStandardMaterial({ color:0xFF7EB6, roughness:0.5 });

    const legL = new THREE.Group();
    const legLM = new THREE.Mesh(legGeo, skinMat); legLM.position.y = -0.25; legL.add(legLM);
    const shoeL = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 10), shoeMat); shoeL.position.set(0,-0.48,0.06); legL.add(shoeL);
    legL.position.set(-0.22, 0.55, 0); bodyRoot.add(legL);

    const legR = legL.clone(); legR.position.set(0.22, 0.55, 0); bodyRoot.add(legR);

    const dress = new THREE.Mesh(
      new THREE.ConeGeometry(0.64, 1.02, 18),
      new THREE.MeshStandardMaterial({ color:0xFF7EB6, roughness:0.5 })
    );
    dress.position.y = 0.92; dress.castShadow = true; bodyRoot.add(dress);

    const beadCols = [0xFFD93D, 0x7FE5D0, 0xFF9F43, 0x9B72F2, 0xFF6B6B, 0x4D96FF];
    for(let i=0;i<8;i++){
      const ang = (i/8)*Math.PI*2;
      const bead = new THREE.Mesh(
        new THREE.SphereGeometry(0.078, 10, 8),
        new THREE.MeshStandardMaterial({ color:beadCols[i%beadCols.length], roughness:0.35 })
      );
      bead.position.set(Math.sin(ang)*0.34, 1.33, Math.cos(ang)*0.34);
      bodyRoot.add(bead);
    }

    const armGeo = new THREE.CylinderGeometry(0.11, 0.11, 0.48, 10);
    const armL = new THREE.Group();
    const armLM = new THREE.Mesh(armGeo, skinMat); armLM.position.y = -0.2; armL.add(armLM);
    armL.position.set(-0.52, 1.24, 0); armL.rotation.z = 0.35; bodyRoot.add(armL);

    const armR = new THREE.Group();
    const armRM = new THREE.Mesh(armGeo, skinMat); armRM.position.y = -0.2; armR.add(armRM);
    armR.position.set(0.52, 1.24, 0); armR.rotation.z = -0.35; bodyRoot.add(armR);

    const head = new THREE.Group();
    head.position.y = 1.94; bodyRoot.add(head);

    const skull = new THREE.Mesh(new THREE.SphereGeometry(0.64, 22, 18), skinMat);
    skull.scale.set(1.04, 0.96, 1.0); skull.castShadow = true; head.add(skull);

    const hairMat = new THREE.MeshStandardMaterial({ color:0x231E20, roughness:0.65 });
    const hairTop = new THREE.Mesh(new THREE.SphereGeometry(0.68, 22, 16, 0, Math.PI*2, 0, Math.PI*0.62), hairMat);
    hairTop.position.set(0, 0.04, -0.04); head.add(hairTop);

    const hairBack = new THREE.Mesh(new THREE.SphereGeometry(0.64, 18, 14), hairMat);
    hairBack.scale.set(1.05, 0.9, 0.72); hairBack.position.set(0, -0.04, -0.2); head.add(hairBack);

    const bangs = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.25, 0.24), hairMat);
    bangs.position.set(0, 0.29, 0.54); head.add(bangs);

    const clip = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.14, 0),
      new THREE.MeshStandardMaterial({ color:0xFFD93D, emissive:0xFFB800, emissiveIntensity:0.3 })
    );
    clip.position.set(0.44, 0.38, 0.36); head.add(clip);

    const eyeMat = new THREE.MeshBasicMaterial({ color:0x1A1626 });
    const shineMat = new THREE.MeshBasicMaterial({ color:0xffffff });
    [-0.22, 0.22].forEach(ex=>{
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.098, 12, 10), eyeMat);
      eye.position.set(ex, 0.02, 0.58); head.add(eye);
      const shine = new THREE.Mesh(new THREE.SphereGeometry(0.036, 8, 8), shineMat);
      shine.position.set(ex+0.03, 0.055, 0.655); head.add(shine);
    });

    const cheekMat = new THREE.MeshBasicMaterial({ color:0xFF8FB8, transparent:true, opacity:0.68 });
    [-0.37, 0.37].forEach(cx=>{
      const cheek = new THREE.Mesh(new THREE.SphereGeometry(0.115, 10, 8), cheekMat);
      cheek.scale.set(1.1, 0.7, 0.5); cheek.position.set(cx, -0.1, 0.53); head.add(cheek);
    });

    aleParts = { bodyRoot, legL, legR, armL, armR, head, shadow: sh };
    return g;
  }

  function buildCuteAnimal(def){
    const g = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({ color:def.col, roughness:0.72 });
    const eyeM = new THREE.MeshBasicMaterial({ color:0x1E1E2F });
    const darkMat = new THREE.MeshStandardMaterial({ color:0x232533, roughness:0.7 });
    const whiteMat = new THREE.MeshStandardMaterial({ color:0xFFFFFF, roughness:0.6 });
    const k = def.kind || 'default';
    let badgeY = 2.05;
    let badgeScale = 1.12;

    if (k === 'cicak') {
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.32, 12, 10), mat);
      body.scale.set(0.85, 0.45, 1.85); body.position.y = 0.22; body.castShadow = true; g.add(body);
      const hd = new THREE.Mesh(new THREE.SphereGeometry(0.26, 12, 10), mat);
      hd.scale.set(1.0, 0.65, 1.1); hd.position.set(0, 0.28, 0.58); g.add(hd);
      const tail = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.95, 8), mat);
      tail.rotation.x = -Math.PI/2; tail.position.set(0, 0.18, -0.82); g.add(tail);
      [-0.12, 0.12].forEach(ex=>{
        const e = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 8), eyeM);
        e.position.set(ex, 0.38, 0.72); g.add(e);
      });
      badgeY = 1.35; badgeScale = 0.92;
    } else if (k === 'elephant') {
      // Gajah: chubby grey-blue body, big flat floppy ears, curved trunk, sturdy legs
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.95, 16, 14), mat);
      body.scale.set(1.05, 0.92, 1.25); body.position.y = 0.95; body.castShadow = true; g.add(body);
      [[-0.48, -0.52], [0.48, -0.52], [-0.48, 0.52], [0.48, 0.52]].forEach(([lx, lz])=>{
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.24, 0.72, 10), mat);
        leg.position.set(lx, 0.36, lz); leg.castShadow = true; g.add(leg);
      });
      const hd = new THREE.Mesh(new THREE.SphereGeometry(0.68, 16, 14), mat);
      hd.position.set(0, 1.42, 0.92); hd.castShadow = true; g.add(hd);
      // Big flat floppy ears with pink inner
      const earInMat = new THREE.MeshStandardMaterial({ color:0xFFB8D0, roughness:0.75 });
      [-1, 1].forEach(side=>{
        const ear = new THREE.Mesh(new THREE.SphereGeometry(0.58, 12, 10), mat);
        ear.scale.set(0.18, 0.95, 0.85);
        ear.position.set(side * 0.72, 1.48, 0.76);
        ear.rotation.y = side * -0.32;
        ear.castShadow = true; g.add(ear);
        const earIn = new THREE.Mesh(new THREE.SphereGeometry(0.42, 10, 8), earInMat);
        earIn.scale.set(0.14, 0.8, 0.7);
        earIn.position.set(side * 0.7, 1.46, 0.82);
        earIn.rotation.y = side * -0.32; g.add(earIn);
      });
      // Curved trunk (3 segments)
      const tr1 = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.16, 0.58, 10), mat);
      tr1.position.set(0, 1.12, 1.56); tr1.rotation.x = 0.5; g.add(tr1);
      const tr2 = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.12, 0.52, 10), mat);
      tr2.position.set(0, 0.74, 1.82); tr2.rotation.x = 0.12; g.add(tr2);
      const tr3 = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), mat);
      tr3.position.set(0, 0.55, 1.98); g.add(tr3);
      // Cute ivory tusks & eyes
      [-0.24, 0.24].forEach(tx=>{
        const tusk = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.34, 8), whiteMat);
        tusk.rotation.x = Math.PI * 0.42; tusk.position.set(tx, 1.05, 1.5); g.add(tusk);
        const e = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), eyeM);
        e.position.set(tx * 1.1, 1.55, 1.52); g.add(e);
      });
      badgeY = 2.95; badgeScale = 1.25;
    } else if (k === 'giraffe') {
      // Jerapah: tall slender yellow neck, cute brown spots, tiny horns
      const spotMat = new THREE.MeshStandardMaterial({ color:0xB86B2B, roughness:0.75 });
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.62, 14, 12), mat);
      body.scale.set(0.85, 0.82, 1.32); body.position.y = 1.18; body.castShadow = true; g.add(body);
      [[-0.28, -0.45], [0.28, -0.45], [-0.28, 0.45], [0.28, 0.45]].forEach(([lx, lz])=>{
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.11, 1.15, 8), mat);
        leg.position.set(lx, 0.58, lz); leg.castShadow = true; g.add(leg);
      });
      const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.24, 2.05, 10), mat);
      neck.position.set(0, 2.3, 0.52); neck.rotation.x = 0.14; neck.castShadow = true; g.add(neck);
      const hd = new THREE.Mesh(new THREE.SphereGeometry(0.32, 12, 10), mat);
      hd.scale.set(0.9, 0.85, 1.3); hd.position.set(0, 3.32, 0.8); g.add(hd);
      // Brown spots on body & neck
      [[0.46,1.25,0.1],[-0.46,1.15,-0.15],[0.38,1.1,-0.45],[-0.38,1.3,0.35],
       [0.14,2.05,0.62],[-0.15,2.55,0.66],[0.12,2.85,0.72]].forEach(([sx,sy,sz])=>{
        const sp = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 6), spotMat);
        sp.position.set(sx, sy, sz); g.add(sp);
      });
      // Tiny horns (ossicones) + ears + eyes
      [-0.12, 0.12].forEach(hx=>{
        const horn = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, 0.28, 6), spotMat);
        horn.position.set(hx, 3.68, 0.72); g.add(horn);
        const tip = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), spotMat);
        tip.position.set(hx, 3.82, 0.72); g.add(tip);
        const e = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), eyeM);
        e.position.set(hx * 1.6, 3.38, 1.06); g.add(e);
      });
      badgeY = 4.45; badgeScale = 1.25;
    } else if (k === 'lion') {
      // Singa: golden body + big fluffy orange mane ring around head
      const maneMat = new THREE.MeshStandardMaterial({ color:0xE57C23, roughness:0.75 });
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.6, 14, 12), mat);
      body.scale.set(0.95, 0.85, 1.32); body.position.y = 0.65; body.castShadow = true; g.add(body);
      [[-0.3, -0.4], [0.3, -0.4], [-0.3, 0.4], [0.3, 0.4]].forEach(([lx, lz])=>{
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.13, 0.55, 8), mat);
        leg.position.set(lx, 0.28, lz); g.add(leg);
      });
      // Fluffy mane ring + tufts
      const maneRing = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.22, 10, 18), maneMat);
      maneRing.position.set(0, 1.12, 0.62); maneRing.castShadow = true; g.add(maneRing);
      for (let i = 0; i < 10; i++) {
        const ma = (i / 10) * Math.PI * 2;
        const tuft = new THREE.Mesh(new THREE.SphereGeometry(0.18, 8, 8), maneMat);
        tuft.position.set(Math.cos(ma)*0.52, 1.12 + Math.sin(ma)*0.52, 0.58); g.add(tuft);
      }
      const hd = new THREE.Mesh(new THREE.SphereGeometry(0.4, 14, 12), mat);
      hd.position.set(0, 1.12, 0.74); g.add(hd);
      [-0.14, 0.14].forEach(ex=>{
        const e = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 8), eyeM);
        e.position.set(ex, 1.18, 1.1); g.add(e);
      });
      const nose = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 8), new THREE.MeshStandardMaterial({ color:0x5C3A21 }));
      nose.position.set(0, 1.04, 1.14); g.add(nose);
      // Tufted tail
      const tail = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.75, 6), mat);
      tail.rotation.x = -0.8; tail.position.set(0, 0.78, -0.95); g.add(tail);
      const tTip = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 8), maneMat);
      tTip.position.set(0, 1.05, -1.24); g.add(tTip);
      badgeY = 2.4; badgeScale = 1.2;
    } else if (k === 'panda') {
      // Panda: white body + black ears, eye patches & legs
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.6, 14, 12), whiteMat);
      body.scale.set(1.02, 0.9, 1.2); body.position.y = 0.62; body.castShadow = true; g.add(body);
      [[-0.32, -0.35], [0.32, -0.35], [-0.32, 0.35], [0.32, 0.35]].forEach(([lx, lz])=>{
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.15, 0.48, 8), darkMat);
        leg.position.set(lx, 0.24, lz); g.add(leg);
      });
      const hd = new THREE.Mesh(new THREE.SphereGeometry(0.45, 14, 12), whiteMat);
      hd.position.set(0, 1.12, 0.52); hd.castShadow = true; g.add(hd);
      [-0.3, 0.3].forEach(ex=>{
        const ear = new THREE.Mesh(new THREE.SphereGeometry(0.15, 10, 8), darkMat);
        ear.position.set(ex, 1.5, 0.46); g.add(ear);
      });
      [-0.16, 0.16].forEach(ex=>{
        const patch = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 8), darkMat);
        patch.scale.set(1.05, 0.85, 0.45); patch.position.set(ex, 1.16, 0.92); g.add(patch);
        const shine = new THREE.Mesh(new THREE.SphereGeometry(0.035, 6, 6), whiteMat);
        shine.position.set(ex, 1.18, 0.98); g.add(shine);
      });
      const nose = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 8), darkMat);
      nose.position.set(0, 1.02, 0.97); g.add(nose);
      badgeY = 2.25; badgeScale = 1.18;
    } else if (k === 'zebra') {
      // Zebra: white body + black stripe bands
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.56, 14, 12), whiteMat);
      body.scale.set(0.88, 0.88, 1.38); body.position.y = 0.8; body.castShadow = true; g.add(body);
      [[-0.26, -0.42], [0.26, -0.42], [-0.26, 0.42], [0.26, 0.42]].forEach(([lx, lz])=>{
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.72, 8), whiteMat);
        leg.position.set(lx, 0.36, lz); g.add(leg);
        const hoof = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.14, 8), darkMat);
        hoof.position.set(lx, 0.07, lz); g.add(hoof);
      });
      // Black stripe bands around torso
      [-0.45, -0.15, 0.15, 0.45].forEach(sz=>{
        const band = new THREE.Mesh(new THREE.TorusGeometry(0.49, 0.055, 8, 18), darkMat);
        band.scale.set(0.95, 0.95, 1.0); band.position.set(0, 0.8, sz); g.add(band);
      });
      const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 0.65, 10), whiteMat);
      neck.position.set(0, 1.22, 0.56); neck.rotation.x = 0.28; g.add(neck);
      const mane = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.65, 0.16), darkMat);
      mane.position.set(0, 1.32, 0.42); mane.rotation.x = 0.28; g.add(mane);
      const hd = new THREE.Mesh(new THREE.SphereGeometry(0.32, 12, 10), whiteMat);
      hd.scale.set(0.85, 0.85, 1.3); hd.position.set(0, 1.54, 0.78); g.add(hd);
      [-0.14, 0.14].forEach(ex=>{
        const ear = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.24, 6), whiteMat);
        ear.position.set(ex, 1.84, 0.68); g.add(ear);
        const e = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), eyeM);
        e.position.set(ex * 1.15, 1.58, 1.06); g.add(e);
      });
      badgeY = 2.4; badgeScale = 1.18;
    } else if (k === 'monkey') {
      // Monyet: warm brown playful monkey with curly tail
      const muzzleMat = new THREE.MeshStandardMaterial({ color:0xFFE0BD, roughness:0.7 });
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.44, 12, 10), mat);
      body.scale.set(0.95, 1.1, 0.95); body.position.y = 0.56; body.castShadow = true; g.add(body);
      const belly = new THREE.Mesh(new THREE.SphereGeometry(0.34, 10, 8), muzzleMat);
      belly.scale.set(0.85, 0.95, 0.55); belly.position.set(0, 0.55, 0.25); g.add(belly);
      const hd = new THREE.Mesh(new THREE.SphereGeometry(0.36, 12, 10), mat);
      hd.position.set(0, 1.08, 0.25); hd.castShadow = true; g.add(hd);
      const face = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 8), muzzleMat);
      face.scale.set(1.05, 0.82, 0.65); face.position.set(0, 0.98, 0.5); g.add(face);
      [-0.36, 0.36].forEach(ex=>{
        const ear = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 8), mat);
        ear.scale.set(0.55, 1, 1); ear.position.set(ex, 1.12, 0.22); g.add(ear);
      });
      [-0.12, 0.12].forEach(ex=>{
        const e = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), eyeM);
        e.position.set(ex, 1.12, 0.58); g.add(e);
      });
      // Curly tail
      const tailLoop = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.055, 8, 16, Math.PI * 1.55), mat);
      tailLoop.position.set(0, 0.65, -0.58); tailLoop.rotation.y = Math.PI/2; g.add(tailLoop);
      badgeY = 2.05; badgeScale = 1.12;
    } else if (k === 'penguin') {
      // Penguin: cute black-and-white waddling penguin with orange beak
      const orangeMat = new THREE.MeshStandardMaterial({ color:0xFF9F43, roughness:0.5 });
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.42, 14, 12), darkMat);
      body.scale.set(0.95, 1.35, 0.92); body.position.y = 0.6; body.castShadow = true; g.add(body);
      const belly = new THREE.Mesh(new THREE.SphereGeometry(0.35, 12, 10), whiteMat);
      belly.scale.set(0.85, 1.18, 0.55); belly.position.set(0, 0.55, 0.22); g.add(belly);
      [-0.4, 0.4].forEach(fx=>{
        const wing = new THREE.Mesh(new THREE.SphereGeometry(0.18, 8, 8), darkMat);
        wing.scale.set(0.35, 1.35, 0.7); wing.position.set(fx, 0.62, 0.02);
        wing.rotation.z = fx > 0 ? -0.35 : 0.35; g.add(wing);
      });
      const beak = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.26, 6), orangeMat);
      beak.rotation.x = Math.PI/2; beak.position.set(0, 0.92, 0.45); g.add(beak);
      [-0.14, 0.14].forEach(fx=>{
        const foot = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.08, 0.26), orangeMat);
        foot.position.set(fx, 0.06, 0.12); g.add(foot);
        const e = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), whiteMat);
        e.position.set(fx, 1.02, 0.35); g.add(e);
        const p = new THREE.Mesh(new THREE.SphereGeometry(0.03, 6, 6), eyeM);
        p.position.set(fx, 1.02, 0.4); g.add(p);
      });
      badgeY = 1.95; badgeScale = 1.1;
    } else if (k === 'flamingo') {
      // Flamingo: pastel pink long-legged bird
      const legMat = new THREE.MeshStandardMaterial({ color:0xFF7EB6, roughness:0.6 });
      [-0.12, 0.12].forEach(lx=>{
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.05, 6), legMat);
        leg.position.set(lx, 0.52, 0); g.add(leg);
      });
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.42, 12, 10), mat);
      body.scale.set(0.85, 0.78, 1.25); body.position.y = 1.15; body.castShadow = true; g.add(body);
      const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.095, 0.95, 8), mat);
      neck.position.set(0, 1.66, 0.32); neck.rotation.x = -0.18; g.add(neck);
      const hd = new THREE.Mesh(new THREE.SphereGeometry(0.21, 10, 8), mat);
      hd.position.set(0, 2.15, 0.42); g.add(hd);
      const beak = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.26, 6), darkMat);
      beak.rotation.x = Math.PI * 0.68; beak.position.set(0, 2.08, 0.65); g.add(beak);
      [-0.09, 0.09].forEach(ex=>{
        const e = new THREE.Mesh(new THREE.SphereGeometry(0.04, 6, 6), eyeM);
        e.position.set(ex, 2.2, 0.58); g.add(e);
      });
      badgeY = 3.0; badgeScale = 1.15;
    } else {
      // Friendly island animals (Kelinci, Domba, Sapi, Bebek, Kucing, Kura-kura)
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.55, 14, 12), mat);
      body.scale.set(1, 0.85, 1.25); body.position.y = 0.55; body.castShadow = true; g.add(body);

      const hd = new THREE.Mesh(new THREE.SphereGeometry(0.38, 14, 12), mat);
      hd.position.set(0, 0.95, 0.55); hd.castShadow = true; g.add(hd);

      [-0.14, 0.14].forEach(ex=>{
        const e = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 8), eyeM);
        e.position.set(ex, 1.0, 0.88); g.add(e);
      });

      const earH = def.name==='Kelinci' ? 0.55 : 0.22;
      [-0.18, 0.18].forEach(ex=>{
        const ear = new THREE.Mesh(new THREE.CylinderGeometry(0.08,0.09,earH,8), mat);
        ear.position.set(ex, 1.25 + earH*0.25, 0.5); g.add(ear);
      });
    }

    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map:makeBadgeTex(def.emo, '#ffffff', false), transparent:true }));
    sp.scale.set(badgeScale, badgeScale, 1);
    sp.position.y = badgeY;
    g.add(sp);

    g.position.set(def.x, 0, def.z);
    scene.add(g);
    return {
      def, mesh:g,
      homeX:def.x, homeZ:def.z, x:def.x, z:def.z,
      ph:Math.random()*6.28, cooldown:0, hopT:0, followT:0, followCd:0,
      orbitOff:(Math.random()-0.5)*2.2
    };
  }

  function buildChest(spot, withGemBadge){
    const g = new THREE.Group();
    const base = new THREE.Mesh(
      new THREE.BoxGeometry(1.3, 0.75, 0.95),
      new THREE.MeshStandardMaterial({ color:0xD9822B, roughness:0.6 })
    );
    base.position.y = 0.38; base.castShadow = true; g.add(base);

    const band = new THREE.Mesh(
      new THREE.BoxGeometry(1.36, 0.16, 1.0),
      new THREE.MeshStandardMaterial({ color:0xFFD93D, metalness:0.35, roughness:0.3 })
    );
    band.position.y = 0.45; g.add(band);

    const lidPivot = new THREE.Group();
    lidPivot.position.set(0, 0.75, -0.45);
    const lid = new THREE.Mesh(
      new THREE.BoxGeometry(1.34, 0.34, 0.98),
      new THREE.MeshStandardMaterial({ color:0xB8621B, roughness:0.55 })
    );
    lid.position.set(0, 0.16, 0.45); lid.castShadow = true; lidPivot.add(lid);
    g.add(lidPivot);

    const glow = new THREE.Mesh(
      new THREE.CircleGeometry(1.15, 20),
      new THREE.MeshBasicMaterial({ color:0xFFD93D, transparent:true, opacity:0.42 })
    );
    glow.rotation.x = -Math.PI/2; glow.position.y = 0.04; g.add(glow);

    let gemSprite = null;
    if (withGemBadge) {
      gemSprite = new THREE.Sprite(new THREE.SpriteMaterial({
        map: makeBadgeTex('💎', '#FFD93D', true), transparent:true
      }));
      gemSprite.scale.set(2.3, 2.3, 1);
      gemSprite.position.y = 2.45;
      g.add(gemSprite);
    }

    g.position.set(spot.x, 0, spot.z);
    scene.add(g);
    return { x:spot.x, z:spot.z, mesh:g, lidPivot, gemSprite, opened:false, openAnim:0, respawnT:0 };
  }

  function buildHouse3D(){
    const house = new THREE.Group();
    const wall = new THREE.Mesh(
      new THREE.BoxGeometry(4.4, 2.9, 3.8),
      new THREE.MeshStandardMaterial({ color:0xFFF3E2, roughness:0.7 })
    );
    wall.position.y = 1.45; wall.castShadow = true; wall.receiveShadow = true; house.add(wall);

    const roof = new THREE.Mesh(
      new THREE.ConeGeometry(3.65, 2.4, 4),
      new THREE.MeshStandardMaterial({ color:0xFF7EB6, roughness:0.5 })
    );
    roof.position.y = 4.05; roof.rotation.y = Math.PI/4; roof.castShadow = true; house.add(roof);

    // Cute chimney
    const chimney = new THREE.Mesh(
      new THREE.BoxGeometry(0.62, 1.3, 0.62),
      new THREE.MeshStandardMaterial({ color:0xFF9F89, roughness:0.7 })
    );
    chimney.position.set(1.1, 4.35, -0.5); house.add(chimney);

    // Warm welcoming door + golden knob
    const door = new THREE.Mesh(
      new THREE.BoxGeometry(1.15, 1.75, 0.14),
      new THREE.MeshStandardMaterial({ color:0xFF9F43, roughness:0.55 })
    );
    door.position.set(0, 0.88, 1.92); house.add(door);

    const knob = new THREE.Mesh(
      new THREE.SphereGeometry(0.09, 8, 8),
      new THREE.MeshStandardMaterial({ color:0xFFD93D, metalness:0.4, roughness:0.3 })
    );
    knob.position.set(0.36, 0.9, 2.04); house.add(knob);

    // Cozy glowing windows
    const winMat = new THREE.MeshStandardMaterial({ color:0xFFF2A6, emissive:0xFFD93D, emissiveIntensity:0.35, roughness:0.3 });
    [-1.35, 1.35].forEach(wx=>{
      const win = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.75, 0.12), winMat);
      win.position.set(wx, 1.65, 1.92); house.add(win);
    });

    // Floating 🏠 badge above the roof
    const houseBadge = new THREE.Sprite(new THREE.SpriteMaterial({
      map: makeBadgeTex('🏠', '#FF7EB6', true), transparent:true
    }));
    houseBadge.scale.set(2.3, 2.3, 1);
    houseBadge.position.set(0, 6.2, 0);
    house.add(houseBadge);

    house.position.set(HOUSE_POS.x, 0, HOUSE_POS.z);
    house.rotation.y = 0.56;
    scene.add(house);

    // Warm golden welcome mat right in front of the door
    const matMesh = new THREE.Mesh(
      new THREE.BoxGeometry(1.9, 0.08, 1.25),
      new THREE.MeshStandardMaterial({ color:0xFFD93D, emissive:0xFFB800, emissiveIntensity:0.25, roughness:0.6 })
    );
    matMesh.position.set(HOUSE_DOOR_POS.x, 0.05, HOUSE_DOOR_POS.z);
    matMesh.rotation.y = 0.56;
    scene.add(matMesh);

    // Glowing shelter beacon ring that pulses brightly when raining
    houseBeaconRing = new THREE.Mesh(
      new THREE.RingGeometry(1.45, 2.05, 32),
      new THREE.MeshBasicMaterial({ color:0xFFD93D, side:THREE.DoubleSide, transparent:true, opacity:0.35 })
    );
    houseBeaconRing.rotation.x = -Math.PI/2;
    houseBeaconRing.position.set(HOUSE_DOOR_POS.x, 0.07, HOUSE_DOOR_POS.z);
    scene.add(houseBeaconRing);
  }

  function buildZooPark3D(){
    // Soft pastel park floor inside the fenced Zoo
    const zooGround = new THREE.Mesh(
      new THREE.CircleGeometry(ZOO_POS.r, 36),
      new THREE.MeshStandardMaterial({ color:0x9CE88A, roughness:0.9 })
    );
    zooGround.rotation.x = -Math.PI/2;
    zooGround.position.set(ZOO_POS.x, 0.018, ZOO_POS.z);
    zooGround.receiveShadow = true;
    scene.add(zooGround);

    // Sandy walking paths inside the Zoo
    const sandMat = new THREE.MeshStandardMaterial({ color:0xF8E3A8, roughness:0.92 });
    const zooLoop = new THREE.Mesh(new THREE.RingGeometry(5.8, 7.6, 32), sandMat);
    zooLoop.rotation.x = -Math.PI/2;
    zooLoop.position.set(ZOO_POS.x, 0.026, ZOO_POS.z);
    zooLoop.receiveShadow = true;
    scene.add(zooLoop);

    // Entrance walkway from southeast gate (-14, -18) into zoo center
    const gatePath = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 9.5), sandMat);
    gatePath.rotation.x = -Math.PI/2;
    gatePath.rotation.z = Math.PI / 4;
    gatePath.position.set(ZOO_POS.x + 7.2, 0.028, ZOO_POS.z + 7.2);
    gatePath.receiveShadow = true;
    scene.add(gatePath);

    // Individual cozy fenced mini-enclosures (kandang) for all 8 Zoo animals
    const enclosureThemes = {
      elephant: { r: 3.7, ground: 0xD8B88A, fence: 0xB8D8F8, rail: 0xD8EBFF, signBg: '#9EB6CF' },
      giraffe:  { r: 3.6, ground: 0xF5D97E, fence: 0xFFE29A, rail: 0xFFF0C2, signBg: '#FFD95A' },
      lion:     { r: 3.4, ground: 0xF3CF72, fence: 0xFFC58F, rail: 0xFFDFBF, signBg: '#F6B93B' },
      panda:    { r: 3.4, ground: 0x7ED97E, fence: 0xA8E6B8, rail: 0xD4F5DC, signBg: '#4CC38A' },
      zebra:    { r: 3.4, ground: 0xF5DC8A, fence: 0xE2D4F8, rail: 0xF2EAFF, signBg: '#9B72F2' },
      monkey:   { r: 3.5, ground: 0x6FD175, fence: 0xFFD0A6, rail: 0xFFE5CC, signBg: '#FF9F43' },
      penguin:  { r: 3.5, ground: 0xE6F6FF, fence: 0x9BE0FF, rail: 0xD1F1FF, signBg: '#4D96FF' },
      flamingo: { r: 3.5, ground: 0xFFE8F2, fence: 0xFFB8D4, rail: 0xFFD9E8, signBg: '#FF8FB8' }
    };
    const kPostGeo = new THREE.CylinderGeometry(0.085, 0.095, 0.95, 7);
    const signPoleMat = new THREE.MeshStandardMaterial({ color: 0xB87A42, roughness: 0.8 });

    ANIMAL_DEFS.forEach(def => {
      if (!def.inZoo) return;
      const th = enclosureThemes[def.kind] || enclosureThemes.lion;
      const kr = th.r;
      const eg = new THREE.Group();
      eg.position.set(def.x, 0, def.z);

      // Themed ground patch
      const patch = new THREE.Mesh(
        new THREE.CircleGeometry(kr - 0.12, 24),
        new THREE.MeshStandardMaterial({ color: th.ground, roughness: 0.9 })
      );
      patch.rotation.x = -Math.PI/2;
      patch.position.y = 0.032;
      patch.receiveShadow = true;
      eg.add(patch);

      // Theme-specific props inside each kandang
      if (def.kind === 'elephant') {
        const mudRim = new THREE.Mesh(
          new THREE.CircleGeometry(1.75, 18),
          new THREE.MeshStandardMaterial({ color: 0xA67C52, roughness: 0.95 })
        );
        mudRim.rotation.x = -Math.PI/2; mudRim.position.set(-0.6, 0.036, -0.5); eg.add(mudRim);
        const splashPool = new THREE.Mesh(
          new THREE.CircleGeometry(1.35, 18),
          new THREE.MeshStandardMaterial({ color: 0x62C8FF, roughness: 0.25, metalness: 0.1 })
        );
        splashPool.rotation.x = -Math.PI/2; splashPool.position.set(-0.6, 0.042, -0.5); eg.add(splashPool);
      } else if (def.kind === 'penguin') {
        const icePool = new THREE.Mesh(
          new THREE.CircleGeometry(2.05, 20),
          new THREE.MeshStandardMaterial({ color: 0x58C7FF, roughness: 0.2, metalness: 0.12 })
        );
        icePool.rotation.x = -Math.PI/2; icePool.position.set(-0.3, 0.04, -0.2); eg.add(icePool);
        const iceBlock = new THREE.Mesh(
          new THREE.BoxGeometry(1.1, 0.52, 0.85),
          new THREE.MeshStandardMaterial({ color: 0xD8F3FF, roughness: 0.3 })
        );
        iceBlock.position.set(1.25, 0.26, -1.1); iceBlock.rotation.y = 0.35; eg.add(iceBlock);
      } else if (def.kind === 'flamingo') {
        const pinkWater = new THREE.Mesh(
          new THREE.CircleGeometry(2.25, 20),
          new THREE.MeshStandardMaterial({ color: 0xFFAAD0, roughness: 0.25, metalness: 0.08 })
        );
        pinkWater.rotation.x = -Math.PI/2; pinkWater.position.set(0, 0.04, 0); eg.add(pinkWater);
      } else if (def.kind === 'panda') {
        const bamMat = new THREE.MeshStandardMaterial({ color: 0x39A85B, roughness: 0.65 });
        const bamLeafMat = new THREE.MeshStandardMaterial({ color: 0x62D97C, roughness: 0.7 });
        [[-1.6, -1.4, 2.3], [-1.15, -1.75, 2.8], [-1.9, -0.95, 1.9]].forEach(([bx, bz, bh]) => {
          const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, bh, 7), bamMat);
          stalk.position.set(bx, bh/2, bz); stalk.castShadow = true; eg.add(stalk);
          const lf = new THREE.Mesh(new THREE.SphereGeometry(0.45, 8, 6), bamLeafMat);
          lf.scale.set(1.2, 0.55, 0.9); lf.position.set(bx, bh, bz); eg.add(lf);
        });
      } else if (def.kind === 'monkey') {
        const trMat = new THREE.MeshStandardMaterial({ color: 0x9C6239, roughness: 0.88 });
        const lfMat = new THREE.MeshStandardMaterial({ color: 0x42BF6E, roughness: 0.72 });
        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.24, 2.1, 8), trMat);
        trunk.position.set(-1.35, 1.05, -1.25); trunk.castShadow = true; eg.add(trunk);
        const branch = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 1.35, 6), trMat);
        branch.position.set(-0.75, 1.55, -1.05); branch.rotation.z = -1.15; eg.add(branch);
        const crown = new THREE.Mesh(new THREE.SphereGeometry(0.95, 10, 8), lfMat);
        crown.position.set(-1.35, 2.35, -1.25); crown.castShadow = true; eg.add(crown);
      } else {
        // Golden savanna rock & grass tuft for lion / giraffe / zebra
        const rock = new THREE.Mesh(
          new THREE.DodecahedronGeometry(0.55, 0),
          new THREE.MeshStandardMaterial({ color: 0xD6B485, roughness: 0.9 })
        );
        rock.scale.set(1.3, 0.7, 1.0); rock.position.set(-1.4, 0.25, -1.35); eg.add(rock);
      }

      // Cute pastel fence posts + rail leaving a front viewing gap
      const kSegs = 12;
      const distFromZooCenter = Math.hypot(def.x - ZOO_POS.x, def.z - ZOO_POS.z);
      const frontGapAng = distFromZooCenter < 5.5
        ? Math.PI / 4
        : Math.atan2(ZOO_POS.z - def.z, ZOO_POS.x - def.x);
      const kGapHalf = 0.48;
      const kPostMat = new THREE.MeshStandardMaterial({ color: th.fence, roughness: 0.7 });
      const kRailMat = new THREE.MeshStandardMaterial({ color: th.rail, roughness: 0.7 });
      const kPts = [];
      for (let i = 0; i < kSegs; i++) {
        const ang = (i / kSegs) * Math.PI * 2;
        let diff = ang - frontGapAng;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        const inGap = Math.abs(diff) < kGapHalf;
        kPts.push({ ang, inGap, x: Math.cos(ang) * kr, z: Math.sin(ang) * kr });
      }
      for (let i = 0; i < kSegs; i++) {
        const p1 = kPts[i];
        if (!p1.inGap) {
          const post = new THREE.Mesh(kPostGeo, kPostMat);
          post.position.set(p1.x, 0.48, p1.z); post.castShadow = true; eg.add(post);
        }
        const p2 = kPts[(i + 1) % kSegs];
        if (!p1.inGap && !p2.inGap) {
          const len = Math.hypot(p2.x - p1.x, p2.z - p1.z);
          const mx = (p1.x + p2.x) / 2, mz = (p1.z + p2.z) / 2;
          const rotY = Math.atan2(p2.x - p1.x, p2.z - p1.z);
          [0.36, 0.72].forEach(ry => {
            const rail = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.1, len), kRailMat);
            rail.position.set(mx, ry, mz); rail.rotation.y = rotY; eg.add(rail);
          });
        }
      }

      // Cute emoji sign post right beside the front viewing gap
      const signAng = frontGapAng + kGapHalf + 0.14;
      const sx = Math.cos(signAng) * (kr + 0.22);
      const sz = Math.sin(signAng) * (kr + 0.22);
      const sPole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 1.35, 6), signPoleMat);
      sPole.position.set(sx, 0.68, sz); eg.add(sPole);
      const sSp = new THREE.Sprite(new THREE.SpriteMaterial({
        map: makeBadgeTex(def.emo, th.signBg, false), transparent: true
      }));
      sSp.scale.set(1.15, 1.15, 1);
      sSp.position.set(sx, 1.65, sz);
      eg.add(sSp);

      scene.add(eg);
    });

    // Wooden fence posts & rails around circular perimeter (leaving wide entrance gap facing SE around angle PI/4)
    const postMat = new THREE.MeshStandardMaterial({ color:0xB87A42, roughness:0.8 });
    const railMat = new THREE.MeshStandardMaterial({ color:0xD69A5E, roughness:0.8 });
    const segs = 28;
    const gapAng = Math.PI / 4; // SE entrance toward (-14, -18)
    const gapHalf = 0.28;
    const pts = [];
    for (let i = 0; i < segs; i++) {
      const ang = (i / segs) * Math.PI * 2;
      let diff = ang - gapAng;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      const inGap = Math.abs(diff) < gapHalf;
      pts.push({ ang, inGap, x: ZOO_POS.x + Math.cos(ang) * ZOO_POS.r, z: ZOO_POS.z + Math.sin(ang) * ZOO_POS.r });
    }
    for (let i = 0; i < segs; i++) {
      const p1 = pts[i];
      if (!p1.inGap) {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 1.45, 8), postMat);
        post.position.set(p1.x, 0.72, p1.z); post.castShadow = true; scene.add(post);
      }
      const p2 = pts[(i + 1) % segs];
      if (!p1.inGap && !p2.inGap) {
        const len = Math.hypot(p2.x - p1.x, p2.z - p1.z);
        const mx = (p1.x + p2.x) / 2, mz = (p1.z + p2.z) / 2;
        const rotY = Math.atan2(p2.x - p1.x, p2.z - p1.z);
        [0.52, 1.05].forEach(ry=>{
          const rail = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.14, len), railMat);
          rail.position.set(mx, ry, mz);
          rail.rotation.y = rotY;
          scene.add(rail);
        });
      }
    }

    // Colorful welcoming Zoo Arch Gate at southeast entrance (~ -13.5, -17.5)
    const zooGate = new THREE.Group();
    const gPostMat = new THREE.MeshStandardMaterial({ color:0xFF9F43, roughness:0.6 });
    [-2.7, 2.7].forEach(px=>{
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 3.6, 10), gPostMat);
      post.position.set(px, 1.8, 0); post.castShadow = true; zooGate.add(post);
    });
    const archBeam = new THREE.Mesh(
      new THREE.BoxGeometry(6.2, 0.55, 0.42),
      new THREE.MeshStandardMaterial({ color:0x4CC38A, roughness:0.5 })
    );
    archBeam.position.set(0, 3.6, 0); archBeam.castShadow = true; zooGate.add(archBeam);
    const archTop = new THREE.Mesh(
      new THREE.TorusGeometry(2.7, 0.22, 8, 20, Math.PI),
      new THREE.MeshStandardMaterial({ color:0xFFD93D, roughness:0.4 })
    );
    archTop.position.set(0, 3.55, 0); zooGate.add(archTop);
    const zooBadge = new THREE.Sprite(new THREE.SpriteMaterial({
      map: makeBadgeTex('🦁', '#FFD93D', true), transparent:true
    }));
    zooBadge.scale.set(2.4, 2.4, 1); zooBadge.position.set(0, 5.2, 0); zooGate.add(zooBadge);
    zooGate.position.set(ZOO_POS.x + Math.cos(gapAng)*ZOO_POS.r, 0, ZOO_POS.z + Math.sin(gapAng)*ZOO_POS.r);
    zooGate.rotation.y = Math.PI / 4;
    scene.add(zooGate);

    // Shade trees along the Zoo edge
    const zTreeOffsets = [[-11, -9], [10, -10], [-12, 8], [2, -13]];
    const zTrunkMat = new THREE.MeshStandardMaterial({ color:0xA86B3E, roughness:0.9 });
    const zLeafMat = new THREE.MeshStandardMaterial({ color:0x52C97E, roughness:0.78 });
    zTreeOffsets.forEach(([ox, oz])=>{
      const t = new THREE.Group();
      const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.34, 1.8, 8), zTrunkMat);
      tr.position.y = 0.9; tr.castShadow = true; t.add(tr);
      const lf = new THREE.Mesh(new THREE.SphereGeometry(1.3, 12, 10), zLeafMat);
      lf.position.y = 2.4; lf.castShadow = true; t.add(lf);
      t.position.set(ZOO_POS.x + ox, 0, ZOO_POS.z + oz);
      t.userData = { ph: Math.random()*6.28 };
      scene.add(t);
      trees.push(t);
    });
  }

  function buildRocketPad3D(){
    const padGroup = new THREE.Group();
    padGroup.position.set(ROCKET_PAD_POS.x, 0, ROCKET_PAD_POS.z);

    // Circular pastel launchpad platform (r = 5.5)
    const platform = new THREE.Mesh(
      new THREE.CylinderGeometry(5.5, 5.85, 0.36, 36),
      new THREE.MeshStandardMaterial({ color: 0xE6ECFA, roughness: 0.65 })
    );
    platform.position.y = 0.18; platform.receiveShadow = true; padGroup.add(platform);

    // Yellow-and-navy hazard ring around perimeter
    const navyRing = new THREE.Mesh(
      new THREE.RingGeometry(4.65, 5.42, 36),
      new THREE.MeshStandardMaterial({ color: 0x263259, roughness: 0.6 })
    );
    navyRing.rotation.x = -Math.PI/2; navyRing.position.y = 0.37; padGroup.add(navyRing);

    const hazardMat = new THREE.MeshStandardMaterial({ color: 0xFFD93D, emissive: 0xFFB800, emissiveIntensity: 0.22, roughness: 0.45 });
    for (let i = 0; i < 16; i++) {
      const ang = (i / 16) * Math.PI * 2;
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.04, 0.72), hazardMat);
      stripe.position.set(Math.cos(ang) * 5.04, 0.385, Math.sin(ang) * 5.04);
      stripe.rotation.y = -ang + Math.PI/2;
      padGroup.add(stripe);
    }

    // Inner blast circle
    const blastDisc = new THREE.Mesh(
      new THREE.CircleGeometry(2.3, 28),
      new THREE.MeshStandardMaterial({ color: 0x3A4366, roughness: 0.75 })
    );
    blastDisc.rotation.x = -Math.PI/2; blastDisc.position.y = 0.375; padGroup.add(blastDisc);

    // Glowing pulsing beacon ring on pad floor
    const beaconRing = new THREE.Mesh(
      new THREE.RingGeometry(2.45, 2.95, 32),
      new THREE.MeshBasicMaterial({ color: 0x6366F1, side: THREE.DoubleSide, transparent: true, opacity: 0.65 })
    );
    beaconRing.rotation.x = -Math.PI/2; beaconRing.position.y = 0.38; padGroup.add(beaconRing);

    // Colorful launch gantry tower
    const gantry = new THREE.Group();
    gantry.position.set(-2.95, 0.36, -1.65);
    const towerBlue = new THREE.MeshStandardMaterial({ color: 0x5B7CFA, roughness: 0.5 });
    const towerYellow = new THREE.MeshStandardMaterial({ color: 0xFFD93D, roughness: 0.45 });
    const towerCoral = new THREE.MeshStandardMaterial({ color: 0xFF6B6B, roughness: 0.45 });
    [[-0.42, -0.42], [0.42, -0.42], [-0.42, 0.42], [0.42, 0.42]].forEach(([px, pz]) => {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 6.2, 8), towerBlue);
      col.position.set(px, 3.1, pz); col.castShadow = true; gantry.add(col);
    });
    [1.4, 3.0, 4.6, 6.0].forEach(ly => {
      const deck = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.16, 1.15), towerYellow);
      deck.position.y = ly; gantry.add(deck);
    });
    // Boarding arm toward rocket
    const arm = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.18, 0.52), towerCoral);
    arm.position.set(1.25, 4.3, 0.65); arm.rotation.y = -0.45; gantry.add(arm);

    // Glowing pulsing beacon orb atop gantry
    const beaconOrbMat = new THREE.MeshStandardMaterial({
      color: 0xFF5252, emissive: 0xFF5252, emissiveIntensity: 0.9, roughness: 0.25
    });
    const beaconOrb = new THREE.Mesh(new THREE.SphereGeometry(0.32, 12, 10), beaconOrbMat);
    beaconOrb.position.y = 6.45; gantry.add(beaconOrb);
    padGroup.add(gantry);

    // Tall, chubby 3D pastel Red-and-Cream Rocket standing upright
    const rocket = new THREE.Group();
    rocket.position.set(0, 0.5, 0);
    const creamMat = new THREE.MeshStandardMaterial({ color: 0xFFF6E8, roughness: 0.4 });
    const redMat = new THREE.MeshStandardMaterial({ color: 0xFF5E6C, roughness: 0.4 });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xFFD93D, metalness: 0.3, roughness: 0.3 });
    const windowMat = new THREE.MeshStandardMaterial({ color: 0x5AD2FF, emissive: 0x38B6FF, emissiveIntensity: 0.35, roughness: 0.2 });
    const nozzleMat = new THREE.MeshStandardMaterial({ color: 0x3B425E, roughness: 0.6 });

    // Chubby cream fuselage
    const bodyMid = new THREE.Mesh(new THREE.CylinderGeometry(1.02, 1.22, 3.6, 20), creamMat);
    bodyMid.position.y = 2.7; bodyMid.castShadow = true; rocket.add(bodyMid);
    const bodyBase = new THREE.Mesh(new THREE.CylinderGeometry(1.22, 0.92, 0.85, 20), redMat);
    bodyBase.position.y = 0.65; bodyBase.castShadow = true; rocket.add(bodyBase);

    // Pastel red nose cone + gold collar
    const nose = new THREE.Mesh(new THREE.ConeGeometry(1.02, 2.05, 20), redMat);
    nose.position.y = 5.52; nose.castShadow = true; rocket.add(nose);
    const collar = new THREE.Mesh(new THREE.TorusGeometry(1.03, 0.1, 8, 24), goldMat);
    collar.rotation.x = Math.PI/2; collar.position.y = 4.48; rocket.add(collar);

    // Cute round porthole window
    const winRim = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.085, 10, 20), goldMat);
    winRim.position.set(0, 3.15, 1.06); rocket.add(winRim);
    const winGlass = new THREE.Mesh(new THREE.SphereGeometry(0.38, 14, 12), windowMat);
    winGlass.scale.set(1, 1, 0.4); winGlass.position.set(0, 3.15, 1.03); rocket.add(winGlass);

    // 4 swept pastel red fins
    for (let i = 0; i < 4; i++) {
      const ang = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.55, 0.95), redMat);
      fin.position.set(Math.sin(ang) * 1.32, 0.95, Math.cos(ang) * 1.32);
      fin.rotation.y = ang;
      fin.castShadow = true;
      rocket.add(fin);
    }

    // Nozzle + subtle warm thruster glow
    const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.72, 0.45, 14), nozzleMat);
    nozzle.position.y = 0.12; rocket.add(nozzle);
    const thrusterMat = new THREE.MeshBasicMaterial({ color: 0xFFB830, transparent: true, opacity: 0.75 });
    const thrusterGlow = new THREE.Mesh(new THREE.ConeGeometry(0.62, 1.15, 12), thrusterMat);
    thrusterGlow.rotation.x = Math.PI;
    thrusterGlow.position.y = -0.35;
    rocket.add(thrusterGlow);

    padGroup.add(rocket);

    // Floating 🚀 badge sprite
    const badge = new THREE.Sprite(new THREE.SpriteMaterial({
      map: makeBadgeTex('🚀', '#6366F1', true), transparent: true
    }));
    badge.scale.set(2.9, 2.9, 1);
    badge.position.set(0, 8.2, 0);
    padGroup.add(badge);

    scene.add(padGroup);
    rocketPadAnim = { rocket, thrusterGlow, beaconRing, beaconOrbMat, badge };
  }

  function buildRain3D(){
    rainGroup = new THREE.Group();
    rainGroup.visible = false;
    rainDrops = [];
    const dropGeo = new THREE.BoxGeometry(0.055, 0.9, 0.055);
    const dropMat = new THREE.MeshBasicMaterial({ color:0xDCEFFF, transparent:true, opacity:0.68 });
    for (let i = 0; i < 130; i++) {
      const m = new THREE.Mesh(dropGeo, dropMat);
      const rx = (Math.random() - 0.5) * 34;
      const ry = 2 + Math.random() * 18;
      const rz = (Math.random() - 0.5) * 34;
      m.position.set(rx, ry, rz);
      m.rotation.z = 0.08;
      rainGroup.add(m);
      rainDrops.push({ mesh:m, spd:18 + Math.random() * 7 });
    }
    scene.add(rainGroup);
  }

  function startRain(){
    if (weather.raining) return;
    weather.raining = true;
    weather.duration = 65;
    weather.wetTime = 0;
    weather.soakedFired = false;
    if (rainGroup) rainGroup.visible = true;
    if (skyColorTarget) skyColorTarget.setHex(SKY_RAINY);
    showFloatMsg('🌧️ Hujan turun! Ayo berteduh ke Rumah! 🏠', true);
    hooks && hooks.onRainStart && hooks.onRainStart();
  }

  function endRain(sheltered){
    if (!weather.raining) return;
    weather.raining = false;
    weather.duration = 0;
    weather.wetTime = 0;
    weather.soakedFired = false;
    weather.timer = 80 + Math.random() * 35;
    if (rainGroup) rainGroup.visible = false;
    if (homeArrowGroup) homeArrowGroup.visible = false;
    if (skyColorTarget) skyColorTarget.setHex(SKY_SUNNY);
    hooks && hooks.onRainEnd && hooks.onRainEnd(!!sheltered);
  }

  function buildWorld3D(){
    scene = new THREE.Scene();
    skyColorCur = new THREE.Color(SKY_SUNNY);
    skyColorTarget = new THREE.Color(SKY_SUNNY);
    scene.background = skyColorCur.clone();
    scene.fog = new THREE.Fog(SKY_SUNNY, 68, 150);

    const w = stageEl.clientWidth || 400, h = stageEl.clientHeight || 380;
    camera = new THREE.PerspectiveCamera(45, w/h, 0.5, 230);
    camera.position.set(0, 15.5, 14.5);

    renderer = new THREE.WebGLRenderer({ antialias:true, alpha:false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    stageEl.prepend(renderer.domElement);

    // Richer, warm non-washed-out pastel lighting
    const hemi = new THREE.HemisphereLight(0xFFFDF5, 0x7EC876, 0.78);
    scene.add(hemi);
    const sun = new THREE.DirectionalLight(0xFFF7E0, 0.72);
    sun.position.set(28, 48, 24);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    sun.shadow.camera.left = -68; sun.shadow.camera.right = 68;
    sun.shadow.camera.top = 68; sun.shadow.camera.bottom = -68;
    scene.add(sun);

    // Ocean (radius 135)
    const sea = new THREE.Mesh(
      new THREE.CircleGeometry(135, 64),
      new THREE.MeshStandardMaterial({ color:0x52C2FF, roughness:0.35 })
    );
    sea.rotation.x = -Math.PI/2; sea.position.y = -0.45; scene.add(sea);

    // Expanded sunny grassy island (richer pastel grass green 0x8BE07B)
    const island = new THREE.Mesh(
      new THREE.CylinderGeometry(WORLD_R + 1.5, WORLD_R + 3.2, 0.9, 64),
      new THREE.MeshStandardMaterial({ color:0x8BE07B, roughness:0.88 })
    );
    island.position.y = -0.45; island.receiveShadow = true; scene.add(island);

    // Sandy beach ring (WORLD_R+1.5 .. WORLD_R+4.2)
    const beach = new THREE.Mesh(
      new THREE.RingGeometry(WORLD_R + 1.5, WORLD_R + 4.2, 64),
      new THREE.MeshStandardMaterial({ color:0xF8DF98, roughness:0.92 })
    );
    beach.rotation.x = -Math.PI/2; beach.position.y = -0.02; scene.add(beach);

    // Warm pastel biome patches
    const biomePatches = [
      { x:-34, z:  4, r:16, col:0x95E39F },
      { x: 32, z:-14, r:17, col:0xF7E4A6 },
      { x:  6, z: 36, r:17, col:0x98DC74 },
      { x: 18, z:-38, r:16, col:0x90DF96 },
      { x:-28, z: 34, r:14, col:0xA4E38E }
    ];
    biomePatches.forEach(bp=>{
      const m = new THREE.Mesh(
        new THREE.CircleGeometry(bp.r, 32),
        new THREE.MeshStandardMaterial({ color:bp.col, roughness:0.92 })
      );
      m.rotation.x = -Math.PI/2; m.position.set(bp.x, 0.01, bp.z); m.receiveShadow = true;
      scene.add(m);
    });

    // Center sunny plaza + outer ring road + radial paths
    const plaza = new THREE.Mesh(
      new THREE.CircleGeometry(5.2, 32),
      new THREE.MeshStandardMaterial({ color:0xF9E9B7, roughness:0.92 })
    );
    plaza.rotation.x = -Math.PI/2; plaza.position.y = 0.025; plaza.receiveShadow = true; scene.add(plaza);

    const ringRoad = new THREE.Mesh(
      new THREE.RingGeometry(16.0, 18.2, 56),
      new THREE.MeshStandardMaterial({ color:0xF6E2A4, roughness:0.92 })
    );
    ringRoad.rotation.x = -Math.PI/2; ringRoad.position.y = 0.02; ringRoad.receiveShadow = true; scene.add(ringRoad);

    const pathMat = new THREE.MeshStandardMaterial({ color:0xF6E2A4, roughness:0.92 });
    [...PORTALS, ROCKET_PAD_POS].forEach(p=>{
      const len = Math.hypot(p.x, p.z);
      const ang = Math.atan2(p.x, p.z);
      const path = new THREE.Mesh(new THREE.PlaneGeometry(2.1, len), pathMat);
      path.rotation.x = -Math.PI/2; path.rotation.z = -ang;
      path.position.set(p.x/2, 0.02, p.z/2); path.receiveShadow = true;
      scene.add(path);
    });

    // Enterable Cozy Pastel House of Ale
    buildHouse3D();

    // Dedicated Spacious Fenced Zoo Park
    trees = [];
    buildZooPark3D();

    // Dedicated Rocket Launchpad Zone (Lahan Keberangkatan Roket ke Bulan)
    buildRocketPad3D();

    // Spinning Windmill near northeast
    const wm = new THREE.Group();
    const wmBase = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.45, 4.2, 12), new THREE.MeshStandardMaterial({ color:0xFFF9F0, roughness:0.65 }));
    wmBase.position.y = 2.1; wmBase.castShadow = true; wm.add(wmBase);
    const wmTop = new THREE.Mesh(new THREE.ConeGeometry(1.18, 1.25, 12), new THREE.MeshStandardMaterial({ color:0x4D96FF }));
    wmTop.position.y = 4.75; wm.add(wmTop);
    windmillBlades = new THREE.Group();
    windmillBlades.position.set(0, 3.75, 1.15);
    for(let i=0;i<4;i++){
      const bl = new THREE.Mesh(new THREE.BoxGeometry(0.36, 2.4, 0.08), new THREE.MeshStandardMaterial({ color:i%2?0xFFD93D:0xFF6B6B }));
      bl.position.y = 1.2;
      const piv = new THREE.Group(); piv.rotation.z = i*Math.PI/2; piv.add(bl);
      windmillBlades.add(piv);
    }
    wm.add(windmillBlades);
    wm.position.set(13.5, 0, -11.5); wm.rotation.y = -0.5;
    scene.add(wm);

    // Shimmering Blue Lagoon + Wooden Bridge + Interactive Jumping Colorful Fish + Lily Pads
    const pond = new THREE.Mesh(
      new THREE.CircleGeometry(POND_POS.r, 36),
      new THREE.MeshStandardMaterial({ color:0x3DA6FF, roughness:0.22, metalness:0.15 })
    );
    pond.rotation.x = -Math.PI/2; pond.position.set(POND_POS.x, 0.035, POND_POS.z); scene.add(pond);

    const pondRim = new THREE.Mesh(
      new THREE.RingGeometry(POND_POS.r - 0.1, POND_POS.r + 0.65, 36),
      new THREE.MeshStandardMaterial({ color:0xF4DF9B, roughness:0.9 })
    );
    pondRim.rotation.x = -Math.PI/2; pondRim.position.set(POND_POS.x, 0.03, POND_POS.z); scene.add(pondRim);

    [[2.4,-2.0],[-2.8,2.2],[3.1,2.6],[-2.2,-3.0],[0.5,3.5]].forEach(([ox,oz], idx)=>{
      const pad = new THREE.Mesh(new THREE.CircleGeometry(0.76, 16, 0.3, Math.PI*1.85), new THREE.MeshStandardMaterial({ color:0x3CB371, roughness:0.7 }));
      pad.rotation.x = -Math.PI/2; pad.rotation.z = idx*1.4;
      pad.position.set(POND_POS.x + ox, 0.06, POND_POS.z + oz); scene.add(pad);
      if (idx % 2 === 0) {
        const lotus = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.34, 7), new THREE.MeshStandardMaterial({ color:0xFF7EB6 }));
        lotus.position.set(POND_POS.x + ox, 0.19, POND_POS.z + oz); scene.add(lotus);
      }
    });

    const bridge = new THREE.Mesh(
      new THREE.BoxGeometry(2.4, 0.22, 8.0),
      new THREE.MeshStandardMaterial({ color:0xC98A52, roughness:0.8 })
    );
    bridge.position.set(POND_POS.x - 4.4, 0.16, POND_POS.z + 5.6); bridge.rotation.y = 0.6; scene.add(bridge);

    // 7 Interactive Colorful 3D Fish in the pond
    pondFishes = [];
    const fCols = [0xFF9F43, 0xFF6B8B, 0xFFD93D, 0x4CC38A, 0x9B72F2, 0xFF5252, 0x4D96FF];
    fCols.forEach((col, i)=>{
      const fg = new THREE.Group();
      const fMat = new THREE.MeshStandardMaterial({ color:col, roughness:0.35 });
      const fb = new THREE.Mesh(new THREE.SphereGeometry(0.42, 12, 10), fMat);
      fb.scale.set(0.7, 0.85, 1.45); fg.add(fb);
      const ft = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.48, 6), fMat);
      ft.rotation.x = Math.PI/2; ft.position.z = -0.62; fg.add(ft);
      const ang = (i / fCols.length) * Math.PI * 2;
      const rad = 2.0 + (i % 3) * 1.35;
      fg.position.set(POND_POS.x + Math.cos(ang)*rad, 0.16, POND_POS.z + Math.sin(ang)*rad);
      scene.add(fg);
      pondFishes.push({ mesh:fg, ang, rad, spd:0.7 + (i%3)*0.24, jumpT:0 });
    });

    // Crocodile Swamp (Rawa-Rawa + 3 Buaya untuk belajar berhati-hati!)
    const swamp = new THREE.Mesh(
      new THREE.CircleGeometry(SWAMP_POS.r, 32),
      new THREE.MeshStandardMaterial({ color:0x3A7D56, roughness:0.45 })
    );
    swamp.rotation.x = -Math.PI/2; swamp.position.set(SWAMP_POS.x, 0.036, SWAMP_POS.z); scene.add(swamp);
    const swampMud = new THREE.Mesh(
      new THREE.RingGeometry(SWAMP_POS.r - 0.15, SWAMP_POS.r + 0.9, 32),
      new THREE.MeshStandardMaterial({ color:0x7B6342, roughness:0.95 })
    );
    swampMud.rotation.x = -Math.PI/2; swampMud.position.set(SWAMP_POS.x, 0.03, SWAMP_POS.z); scene.add(swampMud);
    for (let i = 0; i < 14; i++) {
      const ra = (i / 14) * Math.PI * 2;
      const rx = SWAMP_POS.x + Math.cos(ra) * (SWAMP_POS.r + 0.35);
      const rz = SWAMP_POS.z + Math.sin(ra) * (SWAMP_POS.r + 0.35);
      const reed = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.09, 1.45, 6), new THREE.MeshStandardMaterial({ color:0x2E6B3E }));
      reed.position.set(rx, 0.7, rz); scene.add(reed);
    }
    const warnSign = new THREE.Sprite(new THREE.SpriteMaterial({ map:makeBadgeTex('⚠️', '#FFD93D', false), transparent:true }));
    warnSign.scale.set(2.0, 2.0, 1); warnSign.position.set(SWAMP_POS.x + 5.6, 2.4, SWAMP_POS.z + 3.2); scene.add(warnSign);

    // 3 Patrolling 3D Crocodiles in the Swamp
    crocs = [];
    for (let i = 0; i < 3; i++) {
      const cg = new THREE.Group();
      const cMat = new THREE.MeshStandardMaterial({ color:0x2E8B57, roughness:0.6 });
      const cBelly = new THREE.MeshStandardMaterial({ color:0x7FD18E, roughness:0.7 });
      const cb = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.42, 2.0), cMat);
      cb.position.y = 0.24; cg.add(cb);
      const snout = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.28, 1.1), cMat);
      snout.position.set(0, 0.22, 1.45); cg.add(snout);
      const tail = new THREE.Mesh(new THREE.ConeGeometry(0.36, 1.5, 6), cMat);
      tail.rotation.x = -Math.PI/2; tail.position.set(0, 0.22, -1.65); cg.add(tail);
      const eyeM = new THREE.MeshBasicMaterial({ color:0xFFD93D });
      [-0.22, 0.22].forEach(ex=>{
        const eye = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), eyeM);
        eye.position.set(ex, 0.5, 0.78); cg.add(eye);
      });
      const teeth = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.08, 0.7), cBelly);
      teeth.position.set(0, 0.14, 1.45); cg.add(teeth);
      const csp = new THREE.Sprite(new THREE.SpriteMaterial({ map:makeBadgeTex('🐊', '#2E8B57', false), transparent:true }));
      csp.scale.set(1.15, 1.15, 1); csp.position.y = 1.45; cg.add(csp);
      scene.add(cg);
      crocs.push({ mesh:cg, ang:i*(Math.PI*2/3), rad:2.2 + i*1.15, spd:0.48 + i*0.16, snapT:0 });
    }

    // Jalan Raya (width 124, vehicles loop [-62, 62], Zebra Cross at x = 0)
    const road = new THREE.Mesh(
      new THREE.PlaneGeometry(124, ROAD_HALF_W * 2),
      new THREE.MeshStandardMaterial({ color:0x3C4252, roughness:0.85 })
    );
    road.rotation.x = -Math.PI/2; road.position.set(0, 0.04, ROAD_Z); road.receiveShadow = true; scene.add(road);

    [-ROAD_HALF_W - 0.2, ROAD_HALF_W + 0.2].forEach(dz=>{
      const curb = new THREE.Mesh(new THREE.BoxGeometry(124, 0.1, 0.4), new THREE.MeshStandardMaterial({ color:0xD9DCE6 }));
      curb.position.set(0, 0.05, ROAD_Z + dz); scene.add(curb);
    });

    const dashMat = new THREE.MeshBasicMaterial({ color:0xFFFFFF });
    for (let dx = -58; dx <= 58; dx += 3.6) {
      if (Math.abs(dx) < 3.6) continue;
      const dash = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 0.18), dashMat);
      dash.rotation.x = -Math.PI/2; dash.position.set(dx, 0.052, ROAD_Z); scene.add(dash);
    }

    // Bright Zebra Cross at x = 0
    for (let iz = -1.6; iz <= 1.61; iz += 0.8) {
      const st = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 0.42), dashMat);
      st.rotation.x = -Math.PI/2; st.position.set(0, 0.056, ROAD_Z + iz); scene.add(st);
    }

    // Mini Traffic Light beside Zebra Cross
    const tlGroup = new THREE.Group();
    const tlPole = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 3.0, 8), new THREE.MeshStandardMaterial({ color:0x555B6E }));
    tlPole.position.y = 1.5; tlGroup.add(tlPole);
    const tlBox = new THREE.Mesh(new THREE.BoxGeometry(0.58, 1.25, 0.45), new THREE.MeshStandardMaterial({ color:0x2B2D42 }));
    tlBox.position.y = 2.8; tlGroup.add(tlBox);
    [0xFF5252, 0xFFD93D, 0x4CC38A].forEach((c, idx)=>{
      const l = new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 8), new THREE.MeshBasicMaterial({ color:c }));
      l.position.set(0, 3.15 - idx*0.35, 0.24); tlGroup.add(l);
    });
    tlGroup.position.set(3.0, 0, ROAD_Z - ROAD_HALF_W - 0.6); scene.add(tlGroup);

    // Colorful Cars & Motorcycles patrolling the wider road [-62, 62]
    vehicles = [];
    const vehDefs = [
      { kind:'car',  col:0xFF5252, dir: 1, lane: ROAD_Z - 0.95, x:-46, spd:5.2, emo:'🚗' },
      { kind:'moto', col:0xFF9F43, dir: 1, lane: ROAD_Z - 0.95, x:-12, spd:6.4, emo:'🏍️' },
      { kind:'car',  col:0xFFD93D, dir: 1, lane: ROAD_Z - 0.95, x: 26, spd:4.8, emo:'🚕' },
      { kind:'car',  col:0x4D96FF, dir:-1, lane: ROAD_Z + 0.95, x: 44, spd:5.4, emo:'🚙' },
      { kind:'moto', col:0x2EC4B6, dir:-1, lane: ROAD_Z + 0.95, x:  6, spd:6.6, emo:'🛵' },
      { kind:'car',  col:0x9B72F2, dir:-1, lane: ROAD_Z + 0.95, x:-30, spd:5.0, emo:'🚐' }
    ];
    const wheelMat = new THREE.MeshStandardMaterial({ color:0x222233, roughness:0.9 });
    vehDefs.forEach(vd=>{
      const vg = new THREE.Group();
      const vMat = new THREE.MeshStandardMaterial({ color:vd.col, roughness:0.35 });
      if (vd.kind === 'car') {
        const body = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.68, 1.2), vMat);
        body.position.y = 0.52; body.castShadow = true; vg.add(body);
        const cab = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.54, 1.0), new THREE.MeshStandardMaterial({ color:0xE3F4FF, roughness:0.2 }));
        cab.position.set(-0.1, 1.08, 0); vg.add(cab);
        [[-0.68,-0.6],[0.68,-0.6],[-0.68,0.6],[0.68,0.6]].forEach(([wx,wz])=>{
          const wh = new THREE.Mesh(new THREE.CylinderGeometry(0.28,0.28,0.18,12), wheelMat);
          wh.rotation.x = Math.PI/2; wh.position.set(wx, 0.28, wz); vg.add(wh);
        });
      } else {
        const body = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.45, 0.48), vMat);
        body.position.y = 0.45; body.castShadow = true; vg.add(body);
        const rider = new THREE.Mesh(new THREE.SphereGeometry(0.26, 10, 8), new THREE.MeshStandardMaterial({ color:0xFFFFFF }));
        rider.position.set(-0.08, 1.05, 0); vg.add(rider);
        [-0.48, 0.48].forEach(wx=>{
          const wh = new THREE.Mesh(new THREE.CylinderGeometry(0.26,0.26,0.14,12), wheelMat);
          wh.rotation.x = Math.PI/2; wh.position.set(wx, 0.26, 0); vg.add(wh);
        });
      }
      vg.position.set(vd.x, 0, vd.lane);
      vg.rotation.y = vd.dir > 0 ? 0 : Math.PI;
      scene.add(vg);
      vehicles.push({ ...vd, mesh:vg, brakeT:0 });
    });

    // Floating Hot-Air Balloon in the north sky
    balloonGroup = new THREE.Group();
    const balBall = new THREE.Mesh(new THREE.SphereGeometry(2.3, 18, 16), new THREE.MeshStandardMaterial({ color:0xFF6B6B, roughness:0.45 }));
    balBall.position.y = 8.4; balloonGroup.add(balBall);
    const balStripe = new THREE.Mesh(new THREE.TorusGeometry(2.26, 0.24, 10, 24), new THREE.MeshStandardMaterial({ color:0xFFD93D }));
    balStripe.rotation.x = Math.PI/2; balStripe.position.y = 8.4; balloonGroup.add(balStripe);
    const basket = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.8, 1.0), new THREE.MeshStandardMaterial({ color:0xC98A52 }));
    basket.position.y = 5.0; balloonGroup.add(basket);
    balloonGroup.position.set(-8, 0, -40);
    scene.add(balloonGroup);

    // Giant 7-Band Glowing Rainbow Arch + Fluffy Clouds
    rainbowGroup = new THREE.Group();
    rainbowMats = [];
    [0xFF5252, 0xFF9F43, 0xFFD93D, 0x4CC38A, 0x2EC4B6, 0x4D96FF, 0x9B72F2].forEach((col, i)=>{
      const mat = new THREE.MeshStandardMaterial({
        color:col, emissive:col, emissiveIntensity:0.22, roughness:0.32
      });
      rainbowMats.push(mat);
      const arc = new THREE.Mesh(new THREE.TorusGeometry(8.8 - i*0.36, 0.22, 10, 44, Math.PI), mat);
      rainbowGroup.add(arc);
    });
    const rbCloudMat = new THREE.MeshStandardMaterial({ color:0xFFFFFF, emissive:0xFFF5D6, emissiveIntensity:0.12, roughness:0.8 });
    [-8.6, 8.6].forEach(cx => {
      [0, -0.8, 0.8].forEach((ox, idx) => {
        const puff = new THREE.Mesh(new THREE.SphereGeometry(idx===0?1.5:1.05, 12, 10), rbCloudMat);
        puff.position.set(cx + ox, idx===0?0.65:0.38, 0);
        rainbowGroup.add(puff);
      });
    });
    rainbowGroup.position.set(0, 0, -48.5);
    scene.add(rainbowGroup);

    // 38 Fluffy Trees & Giant Lollipop Candy Trees spaced nicely across the expanded island
    const trunkMat = new THREE.MeshStandardMaterial({ color:0xB8734B, roughness:0.9 });
    const leafCols = [0x4CC38A, 0x3BB273, 0x66D68B];
    const candyCols = [0xFF7EB6, 0x9B72F2, 0xFFD93D, 0x4D96FF];
    const treeCoords = [
      [-10,-52],[12,-50],[22,-48],[40,-36],[54,-28],[56,-6],[54,8],[56,28],
      [48,42],[36,48],[18,52],[-16,52],[-34,48],[-52,38],[-56,26],[-56,12],
      [-56,-6],[-54,-26],[-46,-40],[-34,-48],[-18,-48],[14,-34],[24,-34],
      [44,-8],[42,10],[32,12],[18,12],[-14,12],[-28,12],[-32,28],[-16,32],
      [14,32],[28,42],[12,42],[-10,40],[-38,26],[-44,-6],[36,-32]
    ];
    treeCoords.forEach(([tx, tz], i)=>{
      const t = new THREE.Group();
      const isCandy = tx < -22 && tz > -16;
      const trunk = new THREE.Mesh(
        new THREE.CylinderGeometry(0.26, 0.38, isCandy?2.3:1.6, 10),
        isCandy ? new THREE.MeshStandardMaterial({color:0xFFFFFF}) : trunkMat
      );
      trunk.position.y = isCandy?1.15:0.8; trunk.castShadow = true; t.add(trunk);
      if (isCandy) {
        const pop = new THREE.Mesh(new THREE.SphereGeometry(1.22, 16, 14), new THREE.MeshStandardMaterial({ color:candyCols[i%4], roughness:0.35 }));
        pop.position.y = 2.75; pop.castShadow = true; t.add(pop);
      } else {
        const top1 = new THREE.Mesh(new THREE.SphereGeometry(1.25, 14, 12), new THREE.MeshStandardMaterial({ color:leafCols[i%3], roughness:0.75 }));
        top1.position.y = 2.2; top1.castShadow = true; t.add(top1);
        const top2 = new THREE.Mesh(new THREE.SphereGeometry(0.82, 12, 10), new THREE.MeshStandardMaterial({ color:0x8BE897, roughness:0.75 }));
        top2.position.set(0.42, 2.85, 0.25); t.add(top2);
      }
      t.position.set(tx, 0, tz);
      t.userData = { ph: Math.random()*6.28 };
      scene.add(t);
      trees.push(t);
    });

    // 95 Flowers scattered cleanly across the huge island
    const flCols = [0xFF7EB6, 0xFFD93D, 0xFF6B6B, 0x9B72F2, 0xFFFFFF, 0x4D96FF];
    let flPlaced = 0, flTries = 0;
    while (flPlaced < 95 && flTries < 400) {
      flTries++;
      const ang = Math.random() * Math.PI * 2;
      const rad = 6 + Math.random() * (WORLD_R - 8);
      const fx = Math.cos(ang) * rad, fz = Math.sin(ang) * rad;
      if (Math.abs(fz - ROAD_Z) < ROAD_HALF_W + 1.4) continue;
      if (Math.hypot(fx - POND_POS.x, fz - POND_POS.z) < POND_POS.r + 1.2) continue;
      if (Math.hypot(fx - SWAMP_POS.x, fz - SWAMP_POS.z) < SWAMP_POS.r + 1.4) continue;
      if (Math.hypot(fx - HOUSE_POS.x, fz - HOUSE_POS.z) < 4.5) continue;
      if (Math.hypot(fx - ROCKET_PAD_POS.x, fz - ROCKET_PAD_POS.z) < 6.5) continue;
      const fl = new THREE.Mesh(
        new THREE.SphereGeometry(0.24, 8, 6),
        new THREE.MeshStandardMaterial({ color:flCols[flPlaced%flCols.length], roughness:0.6 })
      );
      fl.scale.set(1, 0.45, 1);
      fl.position.set(fx, 0.1, fz);
      scene.add(fl);
      flPlaced++;
    }

    // Floating puffy clouds high in sky
    clouds = [];
    for(let i=0;i<11;i++){
      const cl = new THREE.Group();
      const cm = new THREE.MeshStandardMaterial({ color:0xFFFFFF, roughness:0.9 });
      [[-1.1,0,0,1.05],[0,0.35,0,1.4],[1.15,0,0,1.0]].forEach(([x,y,z,r])=>{
        const s = new THREE.Mesh(new THREE.SphereGeometry(r,10,8), cm);
        s.position.set(x,y,z); cl.add(s);
      });
      cl.position.set((Math.random()-0.5)*110, 16+Math.random()*5, (Math.random()-0.5)*100);
      cl.userData = { spd: 0.55 + Math.random()*0.65 };
      scene.add(cl);
      clouds.push(cl);
    }

    // Butterflies
    butterflies = [];
    for(let i=0;i<14;i++){
      const b = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.28, 0),
        new THREE.MeshStandardMaterial({ color:flCols[i%flCols.length], emissive:0xFFFFFF, emissiveIntensity:0.25 })
      );
      b.userData = { cx:(Math.random()-0.5)*76, cz:(Math.random()-0.5)*76, ph:i*1.1, r:2.5+Math.random()*3.0 };
      scene.add(b);
      butterflies.push(b);
    }

    // 4 Bouncy Mushroom Trampolines!
    trampMeshes = [];
    TRAMPOLINES.forEach(tr=>{
      const g = new THREE.Group();
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.58, 0.68, 12), new THREE.MeshStandardMaterial({ color:0xFFF3E2 }));
      stem.position.y = 0.34; g.add(stem);
      const cap = new THREE.Mesh(new THREE.SphereGeometry(1.22, 16, 12, 0, Math.PI*2, 0, Math.PI*0.55), new THREE.MeshStandardMaterial({ color:tr.col, roughness:0.4 }));
      cap.position.y = 0.58; cap.castShadow = true; g.add(cap);
      [[0.58,1.05,0.32],[-0.52,1.1,0.38],[0,1.2,-0.48]].forEach(([sx,sy,sz])=>{
        const dot = new THREE.Mesh(new THREE.SphereGeometry(0.19, 8, 8), new THREE.MeshBasicMaterial({ color:0xFFFFFF }));
        dot.position.set(sx, sy, sz); g.add(dot);
      });
      g.position.set(tr.x, 0, tr.z);
      scene.add(g);
      trampMeshes.push({ x:tr.x, z:tr.z, mesh:g, cooldown:0, bounceAnim:0 });
    });

    // 4 Mystery Treasure Chests
    chests = CHEST_SPOTS.map(s=>buildChest(s, false));

    // Friendly 3D Animals (Zoo + Island + Cicaks)
    animals = ANIMAL_DEFS.map(d=>buildCuteAnimal(d));

    // 7 Glowing 3D Mini-Game Portals
    portalMeshes = [];
    PORTALS.forEach((p, idx)=>{
      const g = new THREE.Group();
      g.position.set(p.x, 0, p.z);

      const pad = new THREE.Mesh(
        new THREE.CylinderGeometry(2.2, 2.45, 0.32, 28),
        new THREE.MeshStandardMaterial({ color:p.col, roughness:0.4 })
      );
      pad.position.y = 0.16; pad.receiveShadow = true; g.add(pad);

      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(2.35, 0.16, 10, 32),
        new THREE.MeshStandardMaterial({ color:0xFFD93D, emissive:0xFFB800, emissiveIntensity:0.4 })
      );
      ring.rotation.x = Math.PI/2; ring.position.y = 0.36; g.add(ring);

      const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: makeBadgeTex(p.emo, p.hex, true), transparent:true }));
      sprite.scale.set(2.9, 2.9, 1); sprite.position.y = 2.95; g.add(sprite);

      g.userData = { portal:p, ring, sprite, ph:idx*1.1 };
      scene.add(g);
      portalMeshes.push(g);
    });

    // Target tap ring
    targetRing = new THREE.Mesh(
      new THREE.RingGeometry(0.4, 0.68, 24),
      new THREE.MeshBasicMaterial({ color:0xFFD93D, side:THREE.DoubleSide, transparent:true, opacity:0.92 })
    );
    targetRing.rotation.x = -Math.PI/2; targetRing.position.y = 0.08; targetRing.visible = false;
    scene.add(targetRing);

    // Guiding arrow around Ale (points to mission letter orb)
    arrowGroup = new THREE.Group();
    const cone = new THREE.Mesh(
      new THREE.ConeGeometry(0.28, 0.65, 12),
      new THREE.MeshStandardMaterial({ color:0xFFD93D, emissive:0xFF9F43, emissiveIntensity:0.4 })
    );
    cone.rotation.x = Math.PI/2; cone.position.z = 1.65;
    arrowGroup.add(cone); arrowGroup.position.y = 0.5;
    scene.add(arrowGroup);

    // Golden glowing ground arrow pointing toward HOUSE_POS when raining!
    homeArrowGroup = new THREE.Group();
    const hStem = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 0.12, 1.0),
      new THREE.MeshStandardMaterial({ color:0xFFD93D, emissive:0xFFB800, emissiveIntensity:0.75 })
    );
    hStem.position.set(0, 0.16, 1.95); homeArrowGroup.add(hStem);
    const hHead = new THREE.Mesh(
      new THREE.ConeGeometry(0.45, 0.82, 12),
      new THREE.MeshStandardMaterial({ color:0xFFD93D, emissive:0xFF9F43, emissiveIntensity:0.85 })
    );
    hHead.rotation.x = Math.PI/2; hHead.position.set(0, 0.18, 2.75); homeArrowGroup.add(hHead);
    homeArrowGroup.visible = false;
    scene.add(homeArrowGroup);

    // 130 lightweight 3D raindrop streaks
    buildRain3D();

    // === TREASURE HUNT 3D OBJECTS ===
    mapScrollMesh = new THREE.Group();
    const scrollRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.15, 0.1, 8, 24),
      new THREE.MeshStandardMaterial({ color:0xFF3B30, emissive:0xFF3B30, emissiveIntensity:0.45 })
    );
    scrollRing.rotation.x = Math.PI/2; scrollRing.position.y = 0.14; mapScrollMesh.add(scrollRing);
    const scrollSp = new THREE.Sprite(new THREE.SpriteMaterial({ map:makeBadgeTex('🗺️', '#FFD93D', true), transparent:true }));
    scrollSp.scale.set(2.3, 2.3, 1); scrollSp.position.y = 2.0; mapScrollMesh.add(scrollSp);
    mapScrollMesh.position.set(5.6, 0, -2.5);
    scene.add(mapScrollMesh);

    trailDots = [];
    const trailMat = new THREE.MeshStandardMaterial({ color:0xFF2D2D, emissive:0xFF1E1E, emissiveIntensity:0.65, roughness:0.3 });
    for (let i = 0; i < 28; i++) {
      const dash = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.12, 0.9), trailMat);
      dash.visible = false;
      scene.add(dash);
      trailDots.push(dash);
    }

    clueMarker = new THREE.Group();
    const cmRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.55, 0.15, 10, 28),
      new THREE.MeshStandardMaterial({ color:0xFF3B30, emissive:0xFF3B30, emissiveIntensity:0.55 })
    );
    cmRing.rotation.x = Math.PI/2; cmRing.position.y = 0.2; clueMarker.add(cmRing);
    const cmSp = new THREE.Sprite(new THREE.SpriteMaterial({ map:makeBadgeTex('🔍', '#FF3B30', true), transparent:true }));
    cmSp.scale.set(2.2, 2.2, 1); cmSp.position.y = 2.3; clueMarker.add(cmSp);
    clueMarker.visible = false;
    scene.add(clueMarker);

    treasureXMesh = new THREE.Group();
    const xMat = new THREE.MeshStandardMaterial({ color:0xFF2D2D, emissive:0xFF1E1E, emissiveIntensity:0.55 });
    [-Math.PI/4, Math.PI/4].forEach(rot => {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(3.5, 0.14, 0.65), xMat);
      bar.rotation.y = rot; bar.position.y = 0.1; treasureXMesh.add(bar);
    });
    const xGlow = new THREE.Mesh(
      new THREE.RingGeometry(2.0, 2.5, 28),
      new THREE.MeshBasicMaterial({ color:0xFFD93D, side:THREE.DoubleSide, transparent:true, opacity:0.85 })
    );
    xGlow.rotation.x = -Math.PI/2; xGlow.position.y = 0.12; treasureXMesh.add(xGlow);
    treasureXMesh.visible = false;
    scene.add(treasureXMesh);

    // Final golden Treasure Chest with floating 💎 badge (visible even at step 0 during hunt!)
    finalChestMesh = buildChest({ x:0, z:0 }, true);
    finalChestMesh.mesh.scale.setScalar(1.45);
    finalChestMesh.mesh.visible = false;

    aleGroup = buildAle3D();
    aleGroup.position.set(ale.x, 0, ale.z);
    scene.add(aleGroup);

    raycaster = new THREE.Raycaster();
    groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
    _hitVec = new THREE.Vector3();

    // Hoisted shared particle & effect geometries + materials (zero per-burst allocation)
    octGeo = new THREE.OctahedronGeometry(0.24, 0);
    sphGeo = new THREE.SphereGeometry(0.18, 8, 8);
    ringGeo = new THREE.RingGeometry(0.4, 0.85, 28);
    dustGeo = new THREE.SphereGeometry(0.22, 8, 8);
    burstMats = [0xFFD93D, 0xFF6B6B, 0x4CC38A, 0x4D96FF, 0xFF7EB6, 0x9B72F2].map(col =>
      new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.35 })
    );
  }

  /* 3D Cartoonic Particle Explosion + Expanding Shockwave Ring */
  function spawnBurst3D(x, z){
    if (!mode3D || !scene) return;
    for(let i=0;i<22;i++){
      const geo = i%2===0 ? octGeo : sphGeo;
      const m = new THREE.Mesh(geo, burstMats[i%burstMats.length]);
      m.position.set(x, 1.2, z);
      const ang = (i/22)*Math.PI*2 + Math.random()*0.4;
      const spd = 3.2 + Math.random()*4.2;
      scene.add(m);
      particles.push({
        mesh:m, vx:Math.cos(ang)*spd, vy:4.5+Math.random()*4.5, vz:Math.sin(ang)*spd,
        life:0.95+Math.random()*0.35, maxLife:1.2
      });
    }
    const ring = new THREE.Mesh(
      ringGeo,
      new THREE.MeshBasicMaterial({ color:0xFFD93D, side:THREE.DoubleSide, transparent:true, opacity:0.95 })
    );
    ring.rotation.x = -Math.PI/2; ring.position.set(x, 0.14, z);
    scene.add(ring);
    shockwaves.push({ mesh:ring, life:0.65, maxLife:0.65 });
  }

  function spawnDust3D(x, z){
    if (!mode3D || !scene) return;
    const m = new THREE.Mesh(
      dustGeo,
      new THREE.MeshBasicMaterial({ color:0xFFFDF5, transparent:true, opacity:0.65 })
    );
    m.position.set(x+(Math.random()-0.5)*0.4, 0.2, z+(Math.random()-0.5)*0.4);
    scene.add(m);
    dustPuffs.push({ mesh:m, life:0.45, maxLife:0.45 });
  }

  function spawnOrbs(){
    if (mode3D && scene) {
      orbs.forEach(o=>{
        if (!o.mesh) return;
        scene.remove(o.mesh);
        o.mesh.traverse(ch=>{
          if (ch.material) {
            if (ch.material.map) ch.material.map.dispose();
            ch.material.dispose();
          }
          if (ch.isMesh && ch.geometry) ch.geometry.dispose();
        });
      });
    }
    orbs = [];
    const chosen = hooks.pickAdventureLetters(12);
    missionL = chosen[0];
    hooks.onMissionChange(missionL);

    const spots = [
      [-6, 12], [9, -8], [-15, 2], [15, 4], [-8, 30], [10, 30],
      [0, -24], [0, 34], [22, -6], [24, 12], [-22, 14], [18, -32]
    ];
    chosen.forEach((L, i)=>{
      const info = hooks.getLetterWord(L);
      const [sx, sz] = spots[i % spots.length];
      const colHex = hooks.colorOf(L);
      const isM = L === missionL;
      const orb = { L, word:info.word, emo:info.emo, x:sx, z:sz, colHex, collected:false, ph:i*0.7, mesh:null };
      if (mode3D && scene) {
        const g = new THREE.Group();
        const sp = new THREE.Sprite(new THREE.SpriteMaterial({
          map: makeBadgeTex(L, colHex, isM), transparent:true
        }));
        sp.scale.set(isM?2.1:1.75, isM?2.1:1.75, 1);
        sp.position.y = 1.3;
        g.add(sp);

        const base = new THREE.Mesh(
          new THREE.CircleGeometry(0.75, 20),
          new THREE.MeshBasicMaterial({ color:isM?0xFFD93D:0xFFFFFF, transparent:true, opacity:isM?0.55:0.35 })
        );
        base.rotation.x = -Math.PI/2; base.position.y = 0.05; g.add(base);

        g.position.set(sx, 0, sz);
        scene.add(g);
        orb.mesh = g;
      }
      orbs.push(orb);
    });
  }

  function isBlocked(){
    return inHouse ||
      !!(cardPopEl && cardPopEl.classList.contains('on')) ||
      !!(tMapEl && tMapEl.classList.contains('on')) ||
      !!(eventPopEl && eventPopEl.classList.contains('on'));
  }

  function isPopupBusy(){
    return (portalPop && portalPop.classList.contains('on')) || isBlocked();
  }

  function showFloatMsg(txt, force=false){
    if(!stageEl) return;
    if(!force && isPopupBusy()) return;
    stageEl.querySelectorAll('.advFloatMsg').forEach(el=>el.remove());
    const d = document.createElement('div');
    d.className = 'advFloatMsg';
    d.textContent = txt;
    stageEl.appendChild(d);
    setTimeout(()=>d.remove(), 1200);
  }

  function updatePortalUI(p){
    if(!portalPop) return;
    if(!p){ portalPop.classList.remove('on'); portalPop.onclick = null; return; }
    portalPop.querySelector('.apEmo').textContent = p.emo;
    portalPop.querySelector('.apInfo b').textContent = p.title;
    portalPop.querySelector('.apInfo small').textContent = p.sub;
    const go = (e) => {
      if (e) e.stopPropagation();
      hooks.launchMiniGame(p.id, p.title);
    };
    portalPop.onclick = go;
    portalPop.querySelector('.apGo').onclick = go;
    portalPop.classList.add('on');
  }

  function setTargetFromPointer(e){
    if(!stageEl || isBlocked()) return;
    const r = stageEl.getBoundingClientRect();
    const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
    const ny = -((e.clientY - r.top) / r.height) * 2 + 1;

    if (mode3D && camera && raycaster) {
      _ndc.x = nx; _ndc.y = ny;
      raycaster.setFromCamera(_ndc, camera);
      if (!_hitVec) _hitVec = new THREE.Vector3();
      if (raycaster.ray.intersectPlane(groundPlane, _hitVec)) {
        const dist = Math.hypot(_hitVec.x, _hitVec.z);
        if (dist > WORLD_R - 1.0) { _hitVec.x *= (WORLD_R - 1.0)/dist; _hitVec.z *= (WORLD_R - 1.0)/dist; }
        ale.tx = _hitVec.x; ale.tz = _hitVec.z;
        if (targetRing) { targetRing.position.set(_hitVec.x, 0.08, _hitVec.z); targetRing.visible = true; }
      }
    } else if (fbCanvas) {
      const scale = Math.min(r.width, r.height) / 26;
      const wx = ale.x + (e.clientX - r.left - r.width/2) / scale;
      const wz = ale.z + (e.clientY - r.top - r.height/2) / (scale * 0.78);
      const dist = Math.hypot(wx, wz);
      ale.tx = dist > WORLD_R - 1 ? wx*(WORLD_R - 1)/dist : wx;
      ale.tz = dist > WORLD_R - 1 ? wz*(WORLD_R - 1)/dist : wz;
    }
  }

  function stepLogic(dt){
    clockT += dt;
    if (houseEnterCd > 0) houseEnterCd = Math.max(0, houseEnterCd - dt);
    if (zooVisitCd > 0) zooVisitCd = Math.max(0, zooVisitCd - dt);
    if (rocketPadCd > 0) rocketPadCd = Math.max(0, rocketPadCd - dt);

    const blocked = isBlocked();

    // Rare Rain Weather timer (pauses duration while blocked/inHouse; triggers soaked after 10s outside)
    if (weather.raining) {
      if (!blocked) {
        weather.duration -= dt;
        if (weather.duration <= 0) {
          endRain(false);
        } else {
          weather.wetTime += dt;
          if (weather.wetTime >= 10 && !weather.soakedFired) {
            weather.soakedFired = true;
            spawnBurst3D(ale.x, ale.z);
            ale.jumpT = 1; ale.jumpH = 1.4;
            hooks && hooks.onRainSoaked && hooks.onRainSoaked();
          }
        }
      }
      if (rainGroup && mode3D) {
        rainGroup.position.set(ale.x, 0, ale.z);
        for (let i = 0; i < rainDrops.length; i++) {
          const rd = rainDrops[i];
          rd.mesh.position.y -= rd.spd * dt;
          if (rd.mesh.position.y < 0.2) {
            rd.mesh.position.y = 16 + Math.random() * 6;
            rd.mesh.position.x = (Math.random() - 0.5) * 34;
            rd.mesh.position.z = (Math.random() - 0.5) * 34;
          }
        }
      }
    } else if (!blocked) {
      weather.timer -= dt;
      if (weather.timer <= 0) startRain();
    }

    // Smooth sky & fog transition
    if (mode3D && scene && skyColorCur && skyColorTarget) {
      skyColorCur.lerp(skyColorTarget, Math.min(1, dt * 1.8));
      scene.background.copy(skyColorCur);
      if (scene.fog) scene.fog.color.copy(skyColorCur);
    }

    // Movement (paused cleanly while blocked / inHouse / popup showing)
    let moving = false;
    if (blocked) {
      ale.vx = 0; ale.vz = 0;
    } else {
      let mx = 0, mz = 0;
      if (keys.ArrowLeft || keys.KeyA) mx -= 1;
      if (keys.ArrowRight || keys.KeyD) mx += 1;
      if (keys.ArrowUp || keys.KeyW) mz -= 1;
      if (keys.ArrowDown || keys.KeyS) mz += 1;

      if (ale.boostT > 0) ale.boostT = Math.max(0, ale.boostT - dt);
      const speed = ale.boostT > 0 ? 11.2 : 8.0;

      if (mx !== 0 || mz !== 0) {
        const len = Math.hypot(mx, mz);
        ale.vx = (mx/len) * speed; ale.vz = (mz/len) * speed;
        ale.tx = null; ale.tz = null;
        if(targetRing) targetRing.visible = false;
        moving = true;
      } else if (ale.tx !== null && ale.tz !== null) {
        const dx = ale.tx - ale.x, dz = ale.tz - ale.z;
        const d = Math.hypot(dx, dz);
        if (d > 0.35) { ale.vx = (dx/d)*speed; ale.vz = (dz/d)*speed; moving = true; }
        else { ale.vx = 0; ale.vz = 0; ale.tx = null; ale.tz = null; if(targetRing) targetRing.visible = false; }
      } else { ale.vx *= 0.8; ale.vz *= 0.8; }

      ale.x += ale.vx * dt; ale.z += ale.vz * dt;
      const rad = Math.hypot(ale.x, ale.z);
      if (rad > WORLD_R - 0.8) { ale.x *= (WORLD_R - 0.8)/rad; ale.z *= (WORLD_R - 0.8)/rad; }

      if (moving) {
        const targetRot = Math.atan2(ale.vx, ale.vz);
        let diff = targetRot - ale.rot;
        while (diff > Math.PI) diff -= Math.PI*2;
        while (diff < -Math.PI) diff += Math.PI*2;
        ale.rot += diff * Math.min(1, dt * 12);
        ale.walkT += dt * (ale.boostT > 0 ? 15 : 11);
        stepSoundT -= dt; dustT -= dt;
        if (stepSoundT <= 0) { stepSoundT = 0.27; hooks.stepTone(); }
        if (dustT <= 0) { dustT = 0.16; spawnDust3D(ale.x, ale.z); }
      }
    }

    if (ale.jumpT > 0) ale.jumpT = Math.max(0, ale.jumpT - dt * 2.0);
    if (ale.spinT > 0) ale.spinT = Math.max(0, ale.spinT - dt * 2.2);

    const pickupLocked = blocked || (hooks && hooks.isPickupLocked && hooks.isPickupLocked());
    const uiBusy = pickupLocked || isPopupBusy();

    // Enterable House check
    if (!inHouse && !blocked && houseEnterCd <= 0) {
      const dDoor = Math.hypot(ale.x - HOUSE_DOOR_POS.x, ale.z - HOUSE_DOOR_POS.z);
      if (dDoor < 2.6) {
        inHouse = true;
        ale.tx = null; ale.tz = null;
        ale.vx = 0; ale.vz = 0;
        if (targetRing) targetRing.visible = false;
        spawnBurst3D(HOUSE_DOOR_POS.x, HOUSE_DOOR_POS.z);
        hooks.onEnterHouse && hooks.onEnterHouse({ isRaining: weather.raining });
      }
    }

    // Dedicated Rocket Launchpad Zone check
    if (!blocked && rocketPadCd <= 0) {
      const dRocket = Math.hypot(ale.x - ROCKET_PAD_POS.x, ale.z - ROCKET_PAD_POS.z);
      if (dRocket < 4.6) {
        rocketPadCd = 18.0;
        ale.tx = null; ale.tz = null;
        ale.vx = 0; ale.vz = 0;
        if (targetRing) targetRing.visible = false;
        ale.jumpT = 1; ale.jumpH = 1.6;
        spawnBurst3D(ROCKET_PAD_POS.x, ROCKET_PAD_POS.z);
        hooks && hooks.onRocketLaunchpad && hooks.onRocketLaunchpad();
      }
    }

    // Zoo Park entrance visit check
    if (!uiBusy && zooVisitCd <= 0) {
      const dZoo = Math.hypot(ale.x - ZOO_POS.x, ale.z - ZOO_POS.z);
      if (dZoo < 13.5) {
        zooVisitCd = 42.0;
        spawnBurst3D(ale.x, ale.z);
        showFloatMsg('🦁 Selamat datang di Taman Zoo! 🐘');
        hooks.onEnterZoo && hooks.onEnterZoo();
      }
    }

    // Interactive Giant Rainbow Arch (0, -48.5)
    if (rainbowVisitCd > 0) rainbowVisitCd -= dt;
    if (!blocked && !uiBusy && rainbowVisitCd <= 0) {
      if (Math.abs(ale.x) < 8.0 && Math.abs(ale.z - (-48.5)) < 4.5) {
        rainbowVisitCd = 26.0;
        rainbowShowT = 6.5;
        rainbowBurstCd = 0;
        ale.jumpT = 1; ale.jumpH = 1.6; ale.spinT = 1;
        spawnBurst3D(ale.x, ale.z);
        showFloatMsg('🌈 Pelangi Ajaib! +1 ⭐');
        hooks.onRainbowVisit && hooks.onRainbowVisit();
      }
    }

    // Letter Orbs
    if (!pickupLocked) {
      for (const o of orbs) {
        if (o.collected) continue;
        if (Math.hypot(ale.x - o.x, ale.z - o.z) < 1.8) {
          o.collected = true;
          if (o.mesh && scene) scene.remove(o.mesh);
          ale.jumpT = 1; ale.jumpH = 1.6; ale.spinT = 1;
          collectedCount++;
          const isMission = o.L === missionL;
          spawnBurst3D(o.x, o.z);
          hooks.onCollectLetter(o, isMission, collectedCount);

          const rem = orbs.filter(x=>!x.collected);
          if (rem.length === 0) {
            setTimeout(()=>{ if(active) spawnOrbs(); }, 1000);
          } else if (isMission) {
            missionL = rem[0].L;
            hooks.onMissionChange(missionL);
          }
          break;
        }
      }
    }

    // Bouncy Mushroom Trampolines
    for (const tr of trampMeshes) {
      if (tr.cooldown > 0) tr.cooldown -= dt;
      if (tr.bounceAnim > 0) tr.bounceAnim = Math.max(0, tr.bounceAnim - dt * 3);
      if (!blocked && tr.cooldown <= 0 && Math.hypot(ale.x - tr.x, ale.z - tr.z) < 1.65) {
        tr.cooldown = 1.6; tr.bounceAnim = 1;
        ale.jumpT = 1; ale.jumpH = 3.2; ale.spinT = 1; ale.boostT = 2.5;
        spawnBurst3D(tr.x, tr.z);
        showFloatMsg('BOING! 🍄✨');
        hooks.onBounceToy();
      }
    }

    // Mystery Treasure Chests
    for (const ch of chests) {
      if (ch.opened) {
        if (ch.openAnim < 1) ch.openAnim = Math.min(1, ch.openAnim + dt * 3.5);
        ch.respawnT -= dt;
        if (ch.respawnT <= 0) { ch.opened = false; ch.openAnim = 0; }
      } else if (!pickupLocked && Math.hypot(ale.x - ch.x, ale.z - ch.z) < 1.8) {
        ch.opened = true; ch.respawnT = 28;
        ale.jumpT = 1; ale.jumpH = 1.8; ale.spinT = 1;
        spawnBurst3D(ch.x, ch.z);
        hooks.onOpenChest();
        break;
      }
    }

    // Friendly 3D Animals (Zoo + Island + Cicaks)
    if (globalAnimalSayCd > 0) globalAnimalSayCd -= dt;
    for (const a of animals) {
      if (a.cooldown > 0) a.cooldown -= dt;
      if (a.followCd > 0) a.followCd -= dt;
      if (a.hopT > 0) a.hopT = Math.max(0, a.hopT - dt * 2.6);
      const dAle = Math.hypot(ale.x - a.x, ale.z - a.z);

      const greetDist = a.def.inZoo ? 4.2 : 3.0;
      if (!blocked && dAle < greetDist && a.followT <= 0 && a.followCd <= 0) {
        a.followT = a.def.inZoo ? 1.4 : 2.0;
        a.followCd = 5.0;
        a.hopT = 1;
        if (!uiBusy && a.cooldown <= 0) {
          a.cooldown = 5.0;
          spawnBurst3D(a.x, a.z);
          if (globalAnimalSayCd <= 0) {
            globalAnimalSayCd = 2.2;
            showFloatMsg(`${a.def.emo} ${a.def.name}!`);
            hooks.onGreetAnimal(a.def);
          }
        }
      }

      let tx, tz, spd;
      if (a.followT > 0 && !a.def.inZoo) {
        a.followT = Math.max(0, a.followT - dt);
        const angToAle = Math.atan2(a.z - ale.z, a.x - ale.x) + a.orbitOff * 0.25;
        const keepDist = a.def.kind === 'cicak' ? 1.85 : 2.35;
        tx = ale.x + Math.cos(angToAle) * keepDist;
        tz = ale.z + Math.sin(angToAle) * keepDist;
        spd = a.def.kind === 'cicak' ? 5.6 : 4.8;
        if (a.hopT <= 0 && dAle > keepDist + 0.5) a.hopT = 0.65;
      } else {
        if (a.followT > 0) a.followT = Math.max(0, a.followT - dt);
        const roamR = a.def.inZoo ? 1.8 : 2.2;
        tx = a.homeX + Math.cos(clockT * 0.55 + a.ph) * roamR;
        tz = a.homeZ + Math.sin(clockT * 0.55 + a.ph) * roamR;
        spd = a.def.inZoo ? 1.8 : 2.4;
      }

      const dx = tx - a.x, dz = tz - a.z;
      const dist = Math.hypot(dx, dz);
      if (dist > 0.15) {
        const step = Math.min(dist, spd * dt);
        a.x += (dx / dist) * step;
        a.z += (dz / dist) * step;
        a.mesh.rotation.y = Math.atan2(dx, dz);
      }
      a.mesh.position.x = a.x;
      a.mesh.position.z = a.z;
      a.mesh.position.y = Math.sin(a.hopT * Math.PI) * (a.def.kind === 'cicak' ? 0.55 : 0.85);
    }

    // Interactive Fish Pond
    if (pondSplashCd > 0) pondSplashCd -= dt;
    const dPond = Math.hypot(ale.x - POND_POS.x, ale.z - POND_POS.z);
    const nearPond = !blocked && dPond < POND_POS.r + 2.6;
    for (const f of pondFishes) {
      f.ang += f.spd * dt * (nearPond ? 1.65 : 1.0);
      if (f.jumpT > 0) f.jumpT = Math.max(0, f.jumpT - dt * 1.9);
      let fx = POND_POS.x + Math.cos(f.ang) * f.rad;
      let fz = POND_POS.z + Math.sin(f.ang) * f.rad;
      if (nearPond) {
        const dirA = Math.atan2(ale.z - POND_POS.z, ale.x - POND_POS.x);
        fx += Math.cos(dirA) * 1.0;
        fz += Math.sin(dirA) * 1.0;
        if (f.jumpT <= 0 && Math.random() < dt * 0.9) {
          f.jumpT = 1;
          spawnBurst3D(fx, fz);
        }
      }
      f.mesh.position.set(fx, 0.14 + Math.sin(f.jumpT * Math.PI) * 1.75, fz);
      f.mesh.rotation.y = -f.ang;
      f.mesh.rotation.x = f.jumpT > 0 ? Math.cos(f.jumpT * Math.PI) * -0.7 : 0;
    }
    if (nearPond && pondSplashCd <= 0 && !uiBusy) {
      pondSplashCd = 12.0;
      pondFishes.forEach(f => { f.jumpT = 1; });
      spawnBurst3D(POND_POS.x + (ale.x - POND_POS.x)*0.55, POND_POS.z + (ale.z - POND_POS.z)*0.55);
      showFloatMsg('🐟 Byur! Ikan melompat!');
      hooks.onPondSplash && hooks.onPondSplash();
    }

    // Crocodile Swamp (3 Crocodiles)
    if (swampWarnCd > 0) swampWarnCd -= dt;
    for (const cr of crocs) {
      cr.ang += cr.spd * dt;
      if (cr.snapT > 0) cr.snapT = Math.max(0, cr.snapT - dt * 2.5);
      const cx = SWAMP_POS.x + Math.cos(cr.ang) * cr.rad;
      const cz = SWAMP_POS.z + Math.sin(cr.ang) * cr.rad;
      cr.mesh.position.set(cx, 0.08 + Math.sin(cr.snapT * Math.PI) * 0.45, cz);
      cr.mesh.rotation.y = -cr.ang;
    }
    if (!blocked) {
      const dSwamp = Math.hypot(ale.x - SWAMP_POS.x, ale.z - SWAMP_POS.z);
      if (dSwamp < SWAMP_POS.r + 0.45) {
        const nx = (ale.x - SWAMP_POS.x) / (dSwamp || 1);
        const nz = (ale.z - SWAMP_POS.z) / (dSwamp || 1);
        ale.x = SWAMP_POS.x + nx * (SWAMP_POS.r + 1.9);
        ale.z = SWAMP_POS.z + nz * (SWAMP_POS.r + 1.9);
        ale.tx = null; ale.tz = null;
        ale.jumpT = 1; ale.jumpH = 1.4;
        crocs.forEach(cr => { cr.snapT = 1; });
        if (swampWarnCd <= 0 && !uiBusy) {
          swampWarnCd = 7.5;
          spawnBurst3D(SWAMP_POS.x + nx * SWAMP_POS.r, SWAMP_POS.z + nz * SWAMP_POS.r);
          showFloatMsg('🐊 Awas Buaya! Hati-hati!');
          hooks.onSwampWarn && hooks.onSwampWarn();
        }
      }
    }

    // Jalan Raya: Mobil & Motor + Zebra Cross Safety Learning (loop [-62, 62])
    if (roadWarnCd > 0) roadWarnCd -= dt;
    if (zebraRewardCd > 0) zebraRewardCd -= dt;
    const onRoad = !blocked && Math.abs(ale.z - ROAD_Z) < ROAD_HALF_W + 0.35;
    for (const v of vehicles) {
      if (v.brakeT > 0) {
        v.brakeT = Math.max(0, v.brakeT - dt);
      } else {
        const dv = Math.hypot(ale.x - v.x, ale.z - v.lane);
        if (onRoad && dv < 2.9) {
          v.brakeT = 1.8;
          ale.z = ale.z < ROAD_Z ? ROAD_Z - ROAD_HALF_W - 1.3 : ROAD_Z + ROAD_HALF_W + 1.3;
          ale.tx = null; ale.tz = null;
          ale.jumpT = 0.85; ale.jumpH = 1.1;
          if (roadWarnCd <= 0 && !uiBusy) {
            roadWarnCd = 7.5;
            spawnBurst3D(v.x, v.lane);
            showFloatMsg(`${v.emo} Tin-tin! Hati-hati!`);
            hooks.onRoadWarn && hooks.onRoadWarn(v.kind);
          }
        } else {
          v.x += v.dir * v.spd * dt;
          if (v.x > 62) v.x = -62;
          if (v.x < -62) v.x = 62;
        }
      }
      v.mesh.position.x = v.x;
      v.mesh.position.y = Math.sin(clockT * 14 + v.x) * 0.03;
    }
    updateVehSpatialAudio();

    if (!blocked) {
      const curSide = ale.z < ROAD_Z - ROAD_HALF_W - 0.3 ? -1 : (ale.z > ROAD_Z + ROAD_HALF_W + 0.3 ? 1 : 0);
      if (curSide !== 0) {
        if (lastRoadSide !== 0 && curSide !== lastRoadSide && Math.abs(ale.x) < 2.8 && zebraRewardCd <= 0) {
          zebraRewardCd = 22;
          spawnBurst3D(ale.x, ale.z);
          showFloatMsg('🦓 Pintar! Zebra Cross! +1 ⭐');
          hooks.onZebraSafe && hooks.onZebraSafe();
        }
        lastRoadSide = curSide;
      }
    }

    // Portals
    let foundPortal = null;
    if (!blocked) {
      for (const p of PORTALS) {
        if (Math.hypot(ale.x - p.x, ale.z - p.z) < 2.8) { foundPortal = p; break; }
      }
    }
    if (foundPortal !== ale.nearPortal) {
      ale.nearPortal = foundPortal;
      updatePortalUI(foundPortal);
      if (foundPortal) { ale.jumpT = 0.7; ale.jumpH = 1.1; hooks.onNearPortal(foundPortal); }
    }

    // === TREASURE HUNT 3D UPDATE (Always Visible Golden Treasure Chest Goal!) ===
    if (mapScrollMesh) {
      mapScrollMesh.visible = !hunt.active;
      if (!hunt.active) {
        mapScrollMesh.rotation.y = clockT * 1.4;
        mapScrollMesh.position.y = Math.sin(clockT * 3) * 0.18;
        if (!pickupLocked && Math.hypot(ale.x - mapScrollMesh.position.x, ale.z - mapScrollMesh.position.z) < 2.2) {
          startHuntInternal(true);
        }
      }
    }

    if (hunt.active && hunt.points.length) {
      const targetPt = hunt.points[hunt.step];
      const finalPt = hunt.points[hunt.points.length - 1];
      const isFinal = hunt.step === hunt.points.length - 1;

      if (clueMarker) {
        clueMarker.visible = !isFinal;
        if (!isFinal) {
          clueMarker.position.set(targetPt.x, 0, targetPt.z);
          clueMarker.rotation.y = clockT * 1.6;
        }
      }
      if (treasureXMesh) {
        treasureXMesh.visible = isFinal;
        if (isFinal) {
          treasureXMesh.position.set(finalPt.x, 0, finalPt.z);
          const sc = 1 + Math.sin(clockT * 5) * 0.08;
          treasureXMesh.scale.set(sc, 1, sc);
        }
      }
      // Keep finalChestMesh + floating 💎 badge visible in 3D even at step 0!
      if (finalChestMesh) {
        finalChestMesh.mesh.visible = true;
        finalChestMesh.mesh.position.set(finalPt.x, 0, finalPt.z);
        finalChestMesh.lidPivot.rotation.x = 0;
        const pulse = 1.45 + Math.sin(clockT * 4.5) * 0.09;
        finalChestMesh.mesh.scale.setScalar(pulse);
        if (finalChestMesh.gemSprite) {
          finalChestMesh.gemSprite.position.y = 2.45 + Math.sin(clockT * 3.5) * 0.22;
        }
      }

      // Red dashed trail flowing from Ale to current active stop
      const dx = targetPt.x - ale.x, dz = targetPt.z - ale.z;
      const dist = Math.hypot(dx, dz);
      const ang = Math.atan2(dx, dz);
      const spacing = 1.85;
      const flow = (clockT * 2.5) % spacing;
      for (let i = 0; i < trailDots.length; i++) {
        const d = (i + 1) * spacing + flow;
        const dot = trailDots[i];
        if (d < dist - 1.2) {
          dot.visible = true;
          const t = d / (dist || 1);
          dot.position.set(ale.x + dx * t, 0.09 + Math.sin(clockT * 6 - i * 0.5) * 0.03, ale.z + dz * t);
          dot.rotation.y = ang;
        } else {
          dot.visible = false;
        }
      }

      // Reached active stop
      if (!pickupLocked && dist < 2.4) {
        if (!isFinal) {
          const foundStep = hunt.step + 1;
          const totalClues = hunt.points.length - 1;
          const nextPt = hunt.points[hunt.step + 1];
          hunt.step++;
          ale.jumpT = 1; ale.jumpH = 1.7; ale.spinT = 1;
          spawnBurst3D(targetPt.x, targetPt.z);
          spawnBurst3D(targetPt.x, targetPt.z);
          showFloatMsg(`🗺️ Petunjuk ${foundStep}/${totalClues}! ✨`);
          hooks.onTreasureClue && hooks.onTreasureClue(foundStep, totalClues, targetPt, nextPt);
        } else {
          // HARTA KARUN DITEMUKAN!
          hunt.active = false;
          trailDots.forEach(d => { d.visible = false; });
          if (clueMarker) clueMarker.visible = false;
          if (treasureXMesh) treasureXMesh.visible = false;
          if (finalChestMesh) {
            finalChestMesh.mesh.position.set(finalPt.x, 0, finalPt.z);
            finalChestMesh.mesh.scale.setScalar(1.5);
            finalChestMesh.mesh.visible = true;
            finalChestMesh.lidPivot.rotation.x = -1.25;
            setTimeout(()=>{ if (finalChestMesh && !hunt.active) finalChestMesh.mesh.visible = false; }, 5500);
          }
          ale.jumpT = 1; ale.jumpH = 2.4; ale.spinT = 1.6;
          for (let i = 0; i < 5; i++) {
            spawnBurst3D(finalPt.x + Math.cos(i*1.25)*1.9, finalPt.z + Math.sin(i*1.25)*1.9);
          }
          showFloatMsg('💎 HARTA KARUN! +5 ⭐');
          hooks.onTreasureWin && hooks.onTreasureWin(finalPt);
        }
      }
    } else {
      trailDots.forEach(d => { d.visible = false; });
      if (clueMarker) clueMarker.visible = false;
      if (treasureXMesh) treasureXMesh.visible = false;
    }

    // Spectacular Rainbow Show 3D animation
    if (rainbowShowT > 0) {
      rainbowShowT = Math.max(0, rainbowShowT - dt);
      if (rainbowGroup) {
        const sc = 1 + Math.sin(Math.min(1, rainbowShowT / 6.5) * Math.PI) * 0.28;
        rainbowGroup.scale.setScalar(sc);
      }
      rainbowMats.forEach((m, i) => {
        m.emissiveIntensity = 0.55 + 0.5 * Math.sin(clockT * 8 - i * 0.55);
      });
      rainbowBurstCd -= dt;
      if (rainbowBurstCd <= 0) {
        rainbowBurstCd = 0.45;
        spawnBurst3D(ale.x + (Math.random()-0.5)*7, ale.z + (Math.random()-0.5)*7);
      }
      if (rainbowShowT === 0) {
        if (rainbowGroup) rainbowGroup.scale.setScalar(1);
        rainbowMats.forEach(m => { m.emissiveIntensity = 0.22; });
      }
    }

    // Update 3D particles
    for (let i = particles.length - 1; i >= 0; i--) {
      const pt = particles[i];
      pt.life -= dt;
      pt.vy -= 12 * dt;
      pt.mesh.position.x += pt.vx * dt;
      pt.mesh.position.y = Math.max(0.1, pt.mesh.position.y + pt.vy * dt);
      pt.mesh.position.z += pt.vz * dt;
      pt.mesh.rotation.x += 6 * dt; pt.mesh.rotation.y += 5 * dt;
      const sc = Math.max(0.01, pt.life / pt.maxLife);
      pt.mesh.scale.setScalar(sc);
      if (pt.life <= 0) { scene.remove(pt.mesh); particles.splice(i, 1); }
    }
    for (let i = shockwaves.length - 1; i >= 0; i--) {
      const sw = shockwaves[i];
      sw.life -= dt;
      const k = 1 - sw.life / sw.maxLife;
      sw.mesh.scale.setScalar(1 + k * 4.5);
      sw.mesh.material.opacity = Math.max(0, 1 - k);
      if (sw.life <= 0) { scene.remove(sw.mesh); sw.mesh.material.dispose(); shockwaves.splice(i, 1); }
    }
    for (let i = dustPuffs.length - 1; i >= 0; i--) {
      const dp = dustPuffs[i];
      dp.life -= dt;
      dp.mesh.position.y += 0.9 * dt;
      const k = dp.life / dp.maxLife;
      dp.mesh.scale.setScalar(1.3 - k * 0.5);
      dp.mesh.material.opacity = Math.max(0, k * 0.55);
      if (dp.life <= 0) { scene.remove(dp.mesh); dp.mesh.material.dispose(); dustPuffs.splice(i, 1); }
    }
  }

  function renderMiniMap(){
    if (!miniCtx || !miniCanvas) return;
    const S = miniCanvas.width, R = S/2 - 4, k = R / (WORLD_R + 2.0);
    const ctx = miniCtx;
    ctx.clearRect(0, 0, S, S);

    ctx.beginPath(); ctx.arc(S/2, S/2, R, 0, Math.PI*2);
    ctx.fillStyle = weather.raining ? 'rgba(116,184,150,0.9)' : 'rgba(139,224,123,0.9)';
    ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = '#ffffff'; ctx.stroke();

    // Zoo Park on Mini-Map
    ctx.beginPath();
    ctx.arc(S/2 + ZOO_POS.x*k, S/2 + ZOO_POS.z*k, ZOO_POS.r*k, 0, Math.PI*2);
    ctx.fillStyle = 'rgba(248,227,168,0.65)'; ctx.fill();
    ctx.lineWidth = 1.5; ctx.strokeStyle = '#C98A52'; ctx.stroke();

    // Road, Pond & Crocodile Swamp on Mini-Map
    ctx.fillStyle = 'rgba(60,66,82,0.85)';
    ctx.fillRect(S/2 - 58*k, S/2 + (ROAD_Z - ROAD_HALF_W)*k, 116*k, ROAD_HALF_W*2*k);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(S/2 - 2.2*k, S/2 + (ROAD_Z - ROAD_HALF_W)*k, 4.4*k, ROAD_HALF_W*2*k);

    ctx.beginPath(); ctx.arc(S/2 + POND_POS.x*k, S/2 + POND_POS.z*k, POND_POS.r*k, 0, Math.PI*2);
    ctx.fillStyle = 'rgba(61,166,255,0.9)'; ctx.fill();

    ctx.beginPath(); ctx.arc(S/2 + SWAMP_POS.x*k, S/2 + SWAMP_POS.z*k, SWAMP_POS.r*k, 0, Math.PI*2);
    ctx.fillStyle = 'rgba(46,125,75,0.92)'; ctx.fill();

    // Ale's House marker (pulses gold when raining!)
    ctx.beginPath();
    ctx.arc(S/2 + HOUSE_POS.x*k, S/2 + HOUSE_POS.z*k, weather.raining ? 5.5 : 4.0, 0, Math.PI*2);
    ctx.fillStyle = weather.raining ? '#FFD93D' : '#FF7EB6';
    ctx.fill();
    ctx.lineWidth = 1.5; ctx.strokeStyle = '#ffffff'; ctx.stroke();

    // Portals
    PORTALS.forEach(p=>{
      ctx.beginPath(); ctx.arc(S/2 + p.x*k, S/2 + p.z*k, 4.0, 0, Math.PI*2);
      ctx.fillStyle = p.hex; ctx.fill();
    });

    // Rocket Launchpad marker on Mini-Map
    ctx.beginPath();
    ctx.arc(S/2 + ROCKET_PAD_POS.x*k, S/2 + ROCKET_PAD_POS.z*k, 5.0, 0, Math.PI*2);
    ctx.fillStyle = '#FF5E6C'; ctx.fill();
    ctx.lineWidth = 1.8; ctx.strokeStyle = '#FFD93D'; ctx.stroke();

    // Uncollected orbs
    orbs.forEach(o=>{
      if(o.collected) return;
      const isM = o.L === missionL;
      ctx.beginPath(); ctx.arc(S/2 + o.x*k, S/2 + o.z*k, isM?4.2:2.2, 0, Math.PI*2);
      ctx.fillStyle = isM ? '#FFD93D' : '#ffffff'; ctx.fill();
    });

    // Treasure Hunt Red Dashed Path + Always-Visible 💎 Treasure Chest Icon!
    if (hunt.active && hunt.points.length) {
      ctx.save();
      ctx.strokeStyle = '#FF2D2D';
      ctx.lineWidth = 2.4;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(S/2 + ale.x*k, S/2 + ale.z*k);
      for (let i = hunt.step; i < hunt.points.length; i++) {
        ctx.lineTo(S/2 + hunt.points[i].x*k, S/2 + hunt.points[i].z*k);
      }
      ctx.stroke();
      ctx.setLineDash([]);
      const fin = hunt.points[hunt.points.length - 1];
      ctx.font = '13px sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('💎', S/2 + fin.x*k, S/2 + fin.z*k);
      ctx.restore();
    }

    // Ale dot
    ctx.beginPath(); ctx.arc(S/2 + ale.x*k, S/2 + ale.z*k, 5, 0, Math.PI*2);
    ctx.fillStyle = '#FF3D8B'; ctx.fill();
    ctx.lineWidth = 2; ctx.strokeStyle = '#ffffff'; ctx.stroke();
  }

  function render3D(){
    aleGroup.visible = !inHouse;
    aleGroup.position.set(ale.x, 0, ale.z);
    aleGroup.rotation.y = ale.rot + ale.spinT * Math.PI * 2;
    const speedMag = Math.hypot(ale.vx, ale.vz);
    const bounce = Math.abs(Math.sin(ale.walkT)) * (speedMag > 0.3 ? 0.18 : 0);
    const jumpY = Math.sin(ale.jumpT * Math.PI) * ale.jumpH;
    aleParts.bodyRoot.position.y = bounce + jumpY;
    aleParts.shadow.scale.setScalar(Math.max(0.45, 1 - jumpY * 0.15));

    const sw = Math.sin(ale.walkT) * (speedMag > 0.3 ? 0.6 : 0);
    aleParts.legL.rotation.x = sw; aleParts.legR.rotation.x = -sw;
    aleParts.armL.rotation.x = -sw*0.8; aleParts.armR.rotation.x = sw*0.8;
    aleParts.head.rotation.z = Math.sin(clockT * 2.5) * 0.04;

    // Smooth top-down follow camera (dekat vs luas)
    const camY = zoomFar ? 26.0 : 15.0;
    const camZOff = zoomFar ? 21.5 : 12.6;
    camera.position.x += (ale.x - camera.position.x) * 0.08;
    camera.position.z += (ale.z + camZOff - camera.position.z) * 0.08;
    camera.position.y += (camY - camera.position.y) * 0.08;
    camera.lookAt(ale.x, 0.5, ale.z);

    // Orbs
    const isLocked = hooks && hooks.isPickupLocked && hooks.isPickupLocked();
    const targetOrb = orbs.find(o=>!o.collected && o.L===missionL) || orbs.find(o=>!o.collected);
    orbs.forEach(o=>{
      if (o.collected || !o.mesh) return;
      const isM = o === targetOrb;
      o.mesh.children[0].position.y = 1.3 + Math.sin(clockT*3.2 + o.ph)*0.26;
      const sc = isM ? 2.2 + Math.sin(clockT*5)*0.18 : 1.75;
      o.mesh.children[0].scale.set(sc, sc, 1);
      o.mesh.children[0].material.opacity = isLocked ? 0.38 : 1.0;
    });

    const arrowTarget = (hunt.active && hunt.points.length) ? hunt.points[hunt.step] : targetOrb;
    if (arrowTarget && arrowGroup && !inHouse && !weather.raining) {
      arrowGroup.visible = true;
      arrowGroup.position.set(ale.x, 0.45, ale.z);
      arrowGroup.rotation.y = Math.atan2(arrowTarget.x - ale.x, arrowTarget.z - ale.z);
    } else if (arrowGroup) arrowGroup.visible = false;

    // Golden ground arrow pointing toward HOUSE_POS when raining
    if (homeArrowGroup) {
      if (weather.raining && !inHouse) {
        homeArrowGroup.visible = true;
        homeArrowGroup.position.set(ale.x, 0.06, ale.z);
        homeArrowGroup.rotation.y = Math.atan2(HOUSE_DOOR_POS.x - ale.x, HOUSE_DOOR_POS.z - ale.z);
        const s = 1 + Math.sin(clockT * 7) * 0.14;
        homeArrowGroup.scale.set(s, 1, s);
      } else {
        homeArrowGroup.visible = false;
      }
    }

    // House shelter beacon ring pulses brightly when raining
    if (houseBeaconRing) {
      if (weather.raining) {
        houseBeaconRing.material.opacity = 0.55 + Math.sin(clockT * 7) * 0.35;
        const sc = 1.1 + Math.sin(clockT * 5) * 0.28;
        houseBeaconRing.scale.setScalar(sc);
      } else {
        houseBeaconRing.material.opacity = 0.25 + Math.sin(clockT * 2.5) * 0.1;
        houseBeaconRing.scale.setScalar(1.0);
      }
    }

    portalMeshes.forEach(pm=>{
      const d = pm.userData;
      d.sprite.position.y = 2.95 + Math.sin(clockT*2.4 + d.ph)*0.22;
      d.ring.scale.setScalar(1 + Math.sin(clockT*3 + d.ph)*0.07);
    });
    if (rocketPadAnim) {
      rocketPadAnim.rocket.position.y = 0.5 + Math.sin(clockT * 2.2) * 0.14;
      const thrustPulse = 0.85 + Math.sin(clockT * 14) * 0.22;
      rocketPadAnim.thrusterGlow.scale.set(1, thrustPulse, 1);
      rocketPadAnim.thrusterGlow.material.opacity = 0.58 + Math.sin(clockT * 14) * 0.22;
      rocketPadAnim.beaconRing.scale.setScalar(1 + Math.sin(clockT * 4) * 0.1);
      rocketPadAnim.beaconRing.material.opacity = 0.45 + Math.sin(clockT * 4) * 0.3;
      rocketPadAnim.beaconOrbMat.emissiveIntensity = 0.5 + Math.sin(clockT * 6) * 0.5;
      rocketPadAnim.badge.position.y = 8.2 + Math.sin(clockT * 2.6) * 0.24;
    }
    trees.forEach(t=>{ t.rotation.z = Math.sin(clockT*1.6 + t.userData.ph)*0.032; });
    clouds.forEach(cl=>{
      cl.position.x += cl.userData.spd * 0.025;
      if (cl.position.x > 64) cl.position.x = -64;
    });
    butterflies.forEach(b=>{
      const d = b.userData;
      b.position.set(d.cx + Math.cos(clockT*1.3 + d.ph)*d.r, 1.6 + Math.sin(clockT*4 + d.ph)*0.45, d.cz + Math.sin(clockT*1.3 + d.ph)*d.r);
      b.rotation.y = clockT*3.5;
    });
    trampMeshes.forEach(tr=>{
      const s = 1 + Math.sin(tr.bounceAnim * Math.PI) * 0.28;
      tr.mesh.scale.set(s, 1 / Math.sqrt(s), s);
    });
    chests.forEach(ch=>{
      ch.lidPivot.rotation.x = -ch.openAnim * 1.45;
    });
    if (windmillBlades) windmillBlades.rotation.z -= 0.02;
    if (balloonGroup) balloonGroup.position.y = Math.sin(clockT * 0.8) * 1.2;
    if (targetRing && targetRing.visible) targetRing.scale.setScalar(1 + Math.sin(clockT*8)*0.16);

    renderer.render(scene, camera);
    renderMiniMap();
  }

  function renderFallback2D(){
    if (!fbCanvas || !fbCtx) return;
    const w = fbCanvas.width, h = fbCanvas.height, ctx = fbCtx;
    const scale = Math.min(w, h) / (zoomFar ? 38 : 26);
    const toScr = (wx, wz) => [w/2 + (wx - ale.x)*scale, h/2 + (wz - ale.z)*scale*0.78];

    ctx.fillStyle = weather.raining ? '#6B99C9' : '#52C2FF';
    ctx.fillRect(0, 0, w, h);
    const [ix, iz] = toScr(0, 0);
    ctx.beginPath(); ctx.ellipse(ix, iz, (WORLD_R+3)*scale, (WORLD_R+3)*scale*0.78, 0, 0, Math.PI*2);
    ctx.fillStyle = '#F8DF98'; ctx.fill();
    ctx.beginPath(); ctx.ellipse(ix, iz, WORLD_R*scale, WORLD_R*scale*0.78, 0, 0, Math.PI*2);
    ctx.fillStyle = '#8BE07B'; ctx.fill();

    // House & Zoo in 2D fallback
    const [hx, hz] = toScr(HOUSE_POS.x, HOUSE_POS.z);
    ctx.font = '32px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('🏠', hx, hz);

    const [zx, zz] = toScr(ZOO_POS.x, ZOO_POS.z);
    ctx.beginPath(); ctx.ellipse(zx, zz, ZOO_POS.r*scale, ZOO_POS.r*scale*0.78, 0, 0, Math.PI*2);
    ctx.strokeStyle = '#C98A52'; ctx.lineWidth = 4; ctx.stroke();

    PORTALS.forEach(p=>{
      const [px, pz] = toScr(p.x, p.z);
      ctx.beginPath(); ctx.ellipse(px, pz, 2.2*scale, 1.7*scale, 0, 0, Math.PI*2);
      ctx.fillStyle = p.hex; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = '#FFD93D'; ctx.stroke();
      ctx.font = '32px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(p.emo, px, pz - 14);
    });
    const [rx, rz] = toScr(ROCKET_PAD_POS.x, ROCKET_PAD_POS.z);
    ctx.beginPath(); ctx.ellipse(rx, rz, 5.2*scale, 4.0*scale, 0, 0, Math.PI*2);
    ctx.fillStyle = '#E6ECFA'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = '#FFD93D'; ctx.stroke();
    ctx.font = '36px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('🚀', rx, rz - 12);
    orbs.forEach(o=>{
      if(o.collected) return;
      const [ox, oz] = toScr(o.x, o.z);
      ctx.beginPath(); ctx.arc(ox, oz - 8, 22, 0, Math.PI*2);
      ctx.fillStyle = o.colHex; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = '#fff'; ctx.stroke();
      ctx.fillStyle = '#fff'; ctx.font = '700 24px Fredoka, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(o.L, ox, oz - 7);
    });
    if (!inHouse) {
      const [ax, az] = toScr(ale.x, ale.z);
      ctx.beginPath(); ctx.arc(ax, az - 4, 20, 0, Math.PI*2); ctx.fillStyle = '#FF7EB6'; ctx.fill();
      ctx.beginPath(); ctx.arc(ax, az - 18, 16, 0, Math.PI*2); ctx.fillStyle = '#FFE0C4'; ctx.fill();
    }
    renderMiniMap();
  }

  function loop(ts){
    if (!active) return;
    const dt = Math.min(0.05, prevTs ? (ts - prevTs)/1000 : 0.016);
    prevTs = ts;
    stepLogic(dt);
    if (mode3D) render3D(); else renderFallback2D();
    rafId = requestAnimationFrame(loop);
  }

  function handleResize(){
    if (!stageEl || !active) return;
    const w = stageEl.clientWidth || 400, h = stageEl.clientHeight || 380;
    if (mode3D && renderer && camera) {
      camera.aspect = w/h; camera.updateProjectionMatrix(); renderer.setSize(w, h);
    } else if (fbCanvas) { fbCanvas.width = w; fbCanvas.height = h; }
  }

  function startHuntInternal(notify){
    if (!hunt.active) {
      hunt.routeIdx = (hunt.routeIdx + 1) % TREASURE_ROUTES.length;
      hunt.points = TREASURE_ROUTES[hunt.routeIdx].map(p => ({ ...p }));
      hunt.step = 0;
      hunt.active = true;
      ale.tx = null; ale.tz = null;
      ale.jumpT = 0.85; ale.jumpH = 1.4;
      if (mode3D) spawnBurst3D(ale.x, ale.z);
      showFloatMsg('🗺️ Dapat Peta Harta Karun!');
      if (notify && hooks && hooks.onTreasureStart) {
        hooks.onTreasureStart(hunt.points[0]);
      }
    }
    return window.Adventure3D.getTreasureState();
  }

  window.Adventure3D = {
    PORTALS,
    init(stage, popEl, miniEl, cbHooks){
      stageEl = stage; portalPop = popEl; miniCanvas = miniEl;
      miniCtx = miniEl ? miniEl.getContext('2d') : null;
      hooks = cbHooks;
      cardPopEl = document.getElementById('advCardPop');
      tMapEl = document.getElementById('tMapModal');
      eventPopEl = document.getElementById('advEventPop');

      let dragging = false;
      stageEl.addEventListener('pointerdown', e=>{
        if (e.target.closest('.advPortalPop,.advCardPop,.advEventPop,.advMiniBtns,.advMapBtn,.tMapModal')) return;
        if (isBlocked()) return;
        e.preventDefault();
        dragging = true; setTargetFromPointer(e);
      });
      stageEl.addEventListener('pointermove', e=>{ if (dragging) setTargetFromPointer(e); });
      ['pointerup','pointercancel','pointerleave'].forEach(ev=>stageEl.addEventListener(ev, ()=>{ dragging = false; }));
      window.addEventListener('keydown', e=>{ keys[e.code] = true; });
      window.addEventListener('keyup', e=>{ keys[e.code] = false; });
      window.addEventListener('resize', handleResize);
      window.addEventListener('orientationchange', ()=>{ setTimeout(handleResize, 120); });
    },
    start(){
      if (!stageEl) return;
      if (!renderer && !fbCanvas) {
        try {
          if (window.THREE) { mode3D = true; buildWorld3D(); }
          else throw new Error('THREE unavailable');
        } catch(e) {
          mode3D = false;
          fbCanvas = document.createElement('canvas');
          fbCanvas.width = stageEl.clientWidth || 400; fbCanvas.height = stageEl.clientHeight || 380;
          fbCtx = fbCanvas.getContext('2d'); stageEl.prepend(fbCanvas);
        }
        spawnOrbs();
      }
      active = true; prevTs = 0; handleResize();
      cancelAnimationFrame(rafId); rafId = requestAnimationFrame(loop);
    },
    stop(){
      active = false;
      muteVehAudio();
      cancelAnimationFrame(rafId);
      ale.tx = null; ale.tz = null;
      if (ale.nearPortal) {
        const dx = ale.x - ale.nearPortal.x, dz = ale.z - ale.nearPortal.z;
        const d = Math.hypot(dx, dz) || 1;
        if (d < 5.2) { ale.x = ale.nearPortal.x + (dx / d) * 5.6; ale.z = ale.nearPortal.z + (dz / d) * 5.6; }
        ale.nearPortal = null;
      }
      const rdx = ale.x - ROCKET_PAD_POS.x, rdz = ale.z - ROCKET_PAD_POS.z;
      const rd = Math.hypot(rdx, rdz) || 1;
      if (rd < 5.4) { ale.x = ROCKET_PAD_POS.x + (rdx / rd) * 6.0; ale.z = ROCKET_PAD_POS.z + (rdz / rd) * 6.0; }
      updatePortalUI(null);
    },
    toggleZoom(){ zoomFar = !zoomFar; return zoomFar; },
    rainbowShow(){
      rainbowShowT = 6.5; rainbowBurstCd = 0;
      ale.jumpT = 1; ale.jumpH = 2.0; ale.spinT = 1.2;
      if (mode3D) {
        for (let i = 0; i < 6; i++) {
          spawnBurst3D(ale.x + Math.cos(i*1.05)*2.5, ale.z + Math.sin(i*1.05)*2.5);
        }
        showFloatMsg('🌈 Pelangi Cantik! ✨');
      }
    },
    exitHouse(){
      inHouse = false;
      ale.x = HOUSE_POS.x + 4.4;
      ale.z = HOUSE_POS.z + 5.2;
      ale.tx = null; ale.tz = null;
      houseEnterCd = 7.0;
      if (targetRing) targetRing.visible = false;
      if (weather.raining) endRain(true);
    },
    walkToHouse(){
      inHouse = false;
      ale.tx = HOUSE_POS.x + 1.4;
      ale.tz = HOUSE_POS.z + 2.0;
      ale.boostT = 4.0;
      ale.jumpT = 0.7; ale.jumpH = 1.2;
      if (targetRing) {
        targetRing.position.set(ale.tx, 0.08, ale.tz);
        targetRing.visible = true;
      }
      if (mode3D) spawnBurst3D(ale.x, ale.z);
    },
    getWeather(){
      return { raining: weather.raining };
    },
    startTreasureHunt(notify=true){ return startHuntInternal(notify); },
    guideToTreasure(){
      if (!hunt.active || !hunt.points.length) startHuntInternal(false);
      const pt = hunt.points[hunt.step] || hunt.points[0];
      if (!pt) return;
      ale.tx = pt.x;
      ale.tz = pt.z;
      ale.boostT = 3.0;
      ale.jumpT = 0.6; ale.jumpH = 1.2;
      if (targetRing) {
        targetRing.position.set(pt.x, 0.08, pt.z);
        targetRing.visible = true;
      }
      if (mode3D) spawnBurst3D(ale.x, ale.z);
    },
    getTreasureState(){
      return {
        active: hunt.active,
        step: hunt.step,
        totalClues: hunt.points.length ? hunt.points.length - 1 : 2,
        points: hunt.points,
        aleX: ale.x, aleZ: ale.z,
        worldR: WORLD_R,
        pond: POND_POS,
        swamp: SWAMP_POS,
        roadZ: ROAD_Z,
        house: HOUSE_POS,
        zoo: ZOO_POS,
        rocketPad: ROCKET_PAD_POS,
        raining: weather.raining,
        portals: PORTALS
      };
    },
    resize: handleResize,
    getCollected(){ return collectedCount; },
    getMission(){ return missionL; }
  };
})();
