/* ===== Petualangan 3D Ale — Dunia Luas, Interaktif & Cartoonic =====
 * Dunia luas (WORLD_R=96), 7 portal mini-game (termasuk Galaksi Astronot),
 * Rumah Ale yang bisa dimasuki, Taman Zoo luas berpagar solid dengan 8 bioma hewan 3D khas,
 * sistem hujan langka + berteduh, berburu harta karun super jelas,
 * kolam ikan, rawa buaya, jalan raya + zebra cross, mini-map & fallback 2.5D.
 */
(function(){
  const WORLD_R = 96;

  const PORTALS = [
    { id:'huruf',    x:  0, z:-78, emo:'🔤', title:'Pulau Huruf',  sub:'Cari huruf seru!',       col:0xFF6B6B, hex:'#FF6B6B' },
    { id:'ikan',     x: 72, z:-22, emo:'🎣', title:'Danau Ikan',   sub:'Tangkap ikan huruf!',    col:0x4D96FF, hex:'#4D96FF' },
    { id:'balon',    x: 64, z: 48, emo:'🎈', title:'Taman Balon',  sub:'Pecahkan balon!',        col:0x9B72F2, hex:'#9B72F2' },
    { id:'nyamuk',   x:  0, z: 76, emo:'🦎', title:'Rumah Cicak',  sub:'Bantu cicak makan!',     col:0x4CC38A, hex:'#4CC38A' },
    { id:'kado',     x:-64, z: 48, emo:'🎁', title:'Bukit Kado',   sub:'Buka kado misteri!',     col:0xFF7EB6, hex:'#FF7EB6' },
    { id:'jejak',    x:-74, z:-22, emo:'✍️', title:'Studio Tulis', sub:'Tulis kata seru!',       col:0xFF9F43, hex:'#FF9F43' }
  ];

  const ROCKET_PAD_POS = { x: 44, z: -56 };
  const RAINBOW_POS    = { x:  0, z: -62 };
  const WINDMILL_POS   = { x: 22, z: -16 };

  const TRAMPOLINES = [
    { x:  24, z: -36, col:0xFF6B6B },
    { x:  40, z:  50, col:0x9B72F2 },
    { x: -34, z:  10, col:0xFF9F43 },
    { x: -38, z:  54, col:0x4CC38A }
  ];

  const CHEST_SPOTS = [
    { x:  26, z: -62 },
    { x:  64, z:   8 },
    { x: -40, z:  62 },
    { x: -68, z: -42 }
  ];

  const HOUSE_POS = { x: -14, z: 4 };
  const HOUSE_DOOR_POS = { x: -12.3, z: 6.2 };
  const ZOO_POS = { x: -40, z: -42, r: 28.5 };
  const ZOO_GATE_ANG = Math.PI / 4;
  const ZOO_GATE_HALF = 0.22;
  const ZOO_GATE_POS = {
    x: ZOO_POS.x + Math.cos(ZOO_GATE_ANG) * ZOO_POS.r,
    z: ZOO_POS.z + Math.sin(ZOO_GATE_ANG) * ZOO_POS.r
  };
  const ZOO_RING_R = 20.0;
  const ZOO_ENC_R = 4.8;

  const POND_POS = { x: 48, z: -24, r: 9.5 };
  const SWAMP_POS = { x: -60, z: 10, r: 9.0 };
  const ROAD_Z = 30.0;
  const ROAD_HALF_W = 2.6;
  const ROAD_HALF_LEN = 88;

  // 8 kandang Zoo tertata rapi melingkari Promenade (sudut 69..342 deg, bebas dari gerbang SE 45 deg)
  const ZOO_ANIMAL_SPECS = [
    { name:'Monyet',   L:'M', emo:'🐒', say:'Uu aa! Monyet lincah melompat menyapa Ale!',      col:0xA86B3E, kind:'monkey',   deg: 69, bodyR:0.9 },
    { name:'Penguin',  L:'P', emo:'🐧', say:'Wek wek! Penguin dingin suka berenang di kolam!', col:0x262B3D, kind:'penguin',  deg:108, bodyR:0.85 },
    { name:'Flamingo', L:'F', emo:'🦩', say:'Cantiknya! Flamingo pink menari di laguna!',      col:0xFF8FB8, kind:'flamingo', deg:147, bodyR:0.9 },
    { name:'Gajah',    L:'G', emo:'🐘', say:'Prooot! Halo Ale! Ini Gajah besar yang ramah!',   col:0x9EB6CF, kind:'elephant', deg:186, bodyR:1.65 },
    { name:'Panda',    L:'P', emo:'🐼', say:'Halo Ale! Panda lucu suka makan bambu segar!',    col:0xF7F9FC, kind:'panda',    deg:225, bodyR:1.05 },
    { name:'Singa',    L:'S', emo:'🦁', say:'Roaar! Halo Ale! Singa pemberani menyapa!',       col:0xF6B93B, kind:'lion',     deg:264, bodyR:1.15 },
    { name:'Jerapah',  L:'J', emo:'🦒', say:'Halo Ale! Leher Jerapah tinggi sekali ya!',       col:0xFFD95A, kind:'giraffe',  deg:303, bodyR:1.15 },
    { name:'Zebra',    L:'Z', emo:'🦓', say:'Hihi! Zebra punya garis hitam putih keren!',      col:0xF7F9FC, kind:'zebra',    deg:342, bodyR:1.1 }
  ];

  // Taman Zoo Berpagar Solid (8 bioma khas) + Hewan teman pulau + 3 Cicak
  const ANIMAL_DEFS = [
    ...ZOO_ANIMAL_SPECS.map(s => {
      const rad = s.deg * Math.PI / 180;
      return {
        name: s.name, L: s.L, emo: s.emo, say: s.say, col: s.col, kind: s.kind,
        inZoo: true, bodyR: s.bodyR, encR: ZOO_ENC_R, ang: rad,
        x: ZOO_POS.x + Math.cos(rad) * ZOO_RING_R,
        z: ZOO_POS.z + Math.sin(rad) * ZOO_RING_R
      };
    }),

    // === Hewan Teman Pulau (model 3D khas masing-masing) ===
    { name:'Kelinci',   L:'K', emo:'🐰', say:'Lompat lompat! Kelinci ikut Ale!',                 x:-22,  z: 14, col:0xFFE4EE, kind:'rabbit' },
    { name:'Domba',     L:'D', emo:'🐑', say:'Mbek! Halo Ale! Domba berbulu lembut ikut ya!',    x: 16,  z:-22, col:0xFFF8F0, kind:'sheep' },
    { name:'Sapi',      L:'S', emo:'🐄', say:'Mooo! Halo Ale! Sapi suka rumput hijau!',          x: 28,  z: 10, col:0xF4F4F6, kind:'cow' },
    { name:'Bebek',     L:'B', emo:'🦆', say:'Kwek kwek! Bebek ikut main di tepi danau!',        x: 34,  z:-18, col:0xFFD93D, kind:'duck' },
    { name:'Kucing',    L:'K', emo:'🐱', say:'Meong! Kucing manis ikut jalan sama Ale!',         x: -6,  z: 14, col:0xFFB870, kind:'cat' },
    { name:'Kura-kura', L:'K', emo:'🐢', say:'Pelan-pelan, Kura-kura ikut Ale!',                 x: 36,  z:-35, col:0x66BB6A, kind:'turtle' },

    // === 3 Cicak lucu di sekitar Rumah Cicak (x:0, z:76) ===
    { name:'Cicak',     L:'C', emo:'🦎', say:'Cicak-cicak di dinding! Cicak ikut Ale!',          x: -7.5, z: 71.0, col:0xDDB987, kind:'cicak' },
    { name:'Cicak',     L:'C', emo:'🦎', say:'Hihi! Cicak lucu ikut jalan sama Ale!',            x:  7.5, z: 71.5, col:0xCFA572, kind:'cicak' },
    { name:'Cicak',     L:'C', emo:'🦎', say:'Cicak hijau ikut Ale main!',                       x:  0.5, z: 66.5, col:0x81C784, kind:'cicak' }
  ];

  // 3 Rute Berburu Harta Karun: 2 pos petunjuk cepat + 1 Peti Harta Karun Emas (3 titik total)
  const TREASURE_ROUTES = [
    [
      { x: 34,  z: -16, place:'dekat Kolam Ikan 🐟',    hint:'Ikuti garis merah ke dekat Kolam Ikan!' },
      { x:-18,  z: -20, place:'dekat Gerbang Zoo 🦁',   hint:'Sekarang ikuti garis merah ke Gerbang Zoo!' },
      { x:-34,  z:  46, place:'Taman Selatan 💎',       hint:'Hampir sampai! Kejar Peti Harta Karun emas!' }
    ],
    [
      { x:-19,  z: -21, place:'dekat Gerbang Zoo 🦁',   hint:'Ikuti garis merah ke dekat Gerbang Zoo!' },
      { x:  2,  z: -54, place:'bawah Pelangi 🌈',       hint:'Wah seru! Ikuti garis merah ke bawah Pelangi!' },
      { x: 44,  z:  42, place:'dekat Taman Balon 💎',   hint:'Sedikit lagi! Ambil Peti Harta Karun emas!' }
    ],
    [
      { x:  0.5, z: 38, place:'seberang Zebra Cross 🦓', hint:'Seberangi Zebra Cross menuju petunjuk pertama!' },
      { x: 35,  z: -15, place:'tepi Kolam Ikan 🐟',     hint:'Hebat! Ikuti garis merah ke tepi Kolam Ikan!' },
      { x:-46,  z: -10, place:'Bukit Permen 💎',        hint:'Harta karun sudah dekat! Kejar Peti Emas!' }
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
  let renderer, scene, camera, raycaster, groundPlane, sunLight = null;
  const SHADOW_HALF = 28;
  let shadowTexel = 0.055;
  let _hitVec = null;
  const _ndc = { x: 0, y: 0 };
  let dustGeo = null, octGeo = null, sphGeo = null, ringGeo = null, orbBaseGeo = null, burstMats = null;
  let particlePool = [], shockwavePool = [], dustPool = [];
  let miniBgSunny = null, miniBgRainy = null, miniMapAcc = 1;
  let aleGroup, aleParts = {}, targetRing, arrowGroup, homeArrowGroup;
  let houseBeaconRing = null;
  let rocketPadAnim = null;
  let rainGroup = null, rainInstMesh = null, rainDrops = [];
  let skyColorCur = null, skyColorTarget = null;
  let portalMeshes = [], butterflies = [], trees = [], clouds = [];
  let animals = [], chests = [], trampMeshes = [], particles = [], shockwaves = [], dustPuffs = [];
  let pondFishes = [], crocs = [], vehicles = [];
  let pondSplashCd = 0, swampWarnCd = 0, roadWarnCd = 0, zebraRewardCd = 0, rainbowVisitCd = 0, globalAnimalSayCd = 0;
  let lastRoadSide = 0;

  // Colliders & World Interactive Props
  let enclosureColliders = [], gatePillars = [];
  let pendingFenceGreet = null;
  let fountainDrops = [], chimneyPuffs = [], zooBuntingFlags = [], elephantRipple = null;
  let windmillBoostT = 0, windmillSparkCd = 0;
  let _dummy = null, _tmpCol = null, _texLoader = null;
  const _badgeTexCache = new Map();
  let trailHidden = true;

  // Treasure Hunt 3D state
  let mapScrollMesh = null, trailDots = [], clueMarker = null, treasureXMesh = null, finalChestMesh = null;
  let hunt = { active:false, routeIdx:-1, step:0, points:[] };
  let windmillBlades = null, balloonGroup = null;
  let clockT = 0, prevTs = 0, stepSoundT = 0, dustT = 0;

  // 3D Spatial Audio + Doppler Engine untuk Mobil & Motor (menempel di kendaraan!)
  const MAX_HEAR_DIST = 34;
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

  function makeTexturedMat(fallbackHex, path, repeatX, repeatY, extra){
    const opts = Object.assign({ color: fallbackHex, roughness: 0.9 }, extra || {});
    const loadedTint = opts.loadedTint !== undefined ? opts.loadedTint : 0xFFFFFF;
    delete opts.loadedTint;
    const mat = new THREE.MeshStandardMaterial(opts);
    if (!_texLoader && window.THREE) _texLoader = new THREE.TextureLoader();
    if (_texLoader && path) {
      _texLoader.load(path, (tex) => {
        if (repeatX || repeatY) {
          tex.wrapS = THREE.RepeatWrapping;
          tex.wrapT = THREE.RepeatWrapping;
          tex.repeat.set(repeatX || 1, repeatY || 1);
        }
        mat.map = tex;
        mat.color.setHex(loadedTint);
        mat.needsUpdate = true;
      }, undefined, () => { /* keep pastel fallbackHex cleanly */ });
    }
    return mat;
  }

  function makeBadgeTex(text, bgHex, isGold){
    const key = `${text}|${bgHex || ''}|${isGold ? 1 : 0}`;
    if (_badgeTexCache.has(key)) return _badgeTexCache.get(key);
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
    _badgeTexCache.set(key, tex);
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
    const parts = {};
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
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.95, 16, 14), mat);
      body.scale.set(1.05, 0.92, 1.25); body.position.y = 0.95; body.castShadow = true; g.add(body);
      [[-0.48, -0.52], [0.48, -0.52], [-0.48, 0.52], [0.48, 0.52]].forEach(([lx, lz])=>{
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.24, 0.72, 10), mat);
        leg.position.set(lx, 0.36, lz); g.add(leg);
      });
      const hd = new THREE.Mesh(new THREE.SphereGeometry(0.68, 16, 14), mat);
      hd.position.set(0, 1.42, 0.92); hd.castShadow = true; g.add(hd);
      const earInMat = new THREE.MeshStandardMaterial({ color:0xFFB8D0, roughness:0.75 });
      [-1, 1].forEach(side=>{
        const ear = new THREE.Mesh(new THREE.SphereGeometry(0.58, 12, 10), mat);
        ear.scale.set(0.18, 0.95, 0.85);
        ear.position.set(side * 0.72, 1.48, 0.76);
        ear.rotation.y = side * -0.32; g.add(ear);
        const earIn = new THREE.Mesh(new THREE.SphereGeometry(0.42, 10, 8), earInMat);
        earIn.scale.set(0.14, 0.8, 0.7);
        earIn.position.set(side * 0.7, 1.46, 0.82);
        earIn.rotation.y = side * -0.32; g.add(earIn);
      });
      // Pivoted trunk group for water-spray wave animation
      const trunkGroup = new THREE.Group();
      trunkGroup.position.set(0, 1.25, 1.42);
      const tr1 = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.16, 0.58, 10), mat);
      tr1.position.set(0, -0.13, 0.14); tr1.rotation.x = 0.5; trunkGroup.add(tr1);
      const tr2 = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.12, 0.52, 10), mat);
      tr2.position.set(0, -0.51, 0.40); tr2.rotation.x = 0.12; trunkGroup.add(tr2);
      const tr3 = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), mat);
      tr3.position.set(0, -0.70, 0.56); trunkGroup.add(tr3);
      g.add(trunkGroup);
      parts.trunkGroup = trunkGroup;
      [-0.24, 0.24].forEach(tx=>{
        const tusk = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.34, 8), whiteMat);
        tusk.rotation.x = Math.PI * 0.42; tusk.position.set(tx, 1.05, 1.5); g.add(tusk);
        const e = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), eyeM);
        e.position.set(tx * 1.1, 1.55, 1.52); g.add(e);
      });
    } else if (k === 'giraffe') {
      const spotMat = new THREE.MeshStandardMaterial({ color:0xB86B2B, roughness:0.75 });
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.62, 14, 12), mat);
      body.scale.set(0.85, 0.82, 1.32); body.position.y = 1.18; body.castShadow = true; g.add(body);
      [[-0.28, -0.45], [0.28, -0.45], [-0.28, 0.45], [0.28, 0.45]].forEach(([lx, lz])=>{
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.11, 1.15, 8), mat);
        leg.position.set(lx, 0.58, lz); g.add(leg);
      });
      [[0.46,1.25,0.1],[-0.46,1.15,-0.15],[0.38,1.1,-0.45],[-0.38,1.3,0.35]].forEach(([sx,sy,sz])=>{
        const sp = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 6), spotMat);
        sp.position.set(sx, sy, sz); g.add(sp);
      });
      // Pivoted neck+head group for friendly neck-dip greeting
      const neckGroup = new THREE.Group();
      neckGroup.position.set(0, 1.4, 0.42);
      const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.24, 2.05, 10), mat);
      neck.position.set(0, 0.9, 0.1); neck.rotation.x = 0.14; neck.castShadow = true; neckGroup.add(neck);
      const hd = new THREE.Mesh(new THREE.SphereGeometry(0.32, 12, 10), mat);
      hd.scale.set(0.9, 0.85, 1.3); hd.position.set(0, 1.92, 0.38); neckGroup.add(hd);
      [[0.14,0.65,0.2],[-0.15,1.15,0.24],[0.12,1.45,0.3]].forEach(([sx,sy,sz])=>{
        const sp = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 6), spotMat);
        sp.position.set(sx, sy, sz); neckGroup.add(sp);
      });
      [-0.12, 0.12].forEach(hx=>{
        const horn = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, 0.28, 6), spotMat);
        horn.position.set(hx, 2.28, 0.3); neckGroup.add(horn);
        const tip = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), spotMat);
        tip.position.set(hx, 2.42, 0.3); neckGroup.add(tip);
        const e = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), eyeM);
        e.position.set(hx * 1.6, 1.98, 0.64); neckGroup.add(e);
      });
      g.add(neckGroup);
      parts.neckGroup = neckGroup;
    } else if (k === 'lion') {
      const maneMat = new THREE.MeshStandardMaterial({ color:0xE57C23, roughness:0.75 });
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.6, 14, 12), mat);
      body.scale.set(0.95, 0.85, 1.32); body.position.y = 0.65; body.castShadow = true; g.add(body);
      [[-0.3, -0.4], [0.3, -0.4], [-0.3, 0.4], [0.3, 0.4]].forEach(([lx, lz])=>{
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.13, 0.55, 8), mat);
        leg.position.set(lx, 0.28, lz); g.add(leg);
      });
      const maneGroup = new THREE.Group();
      maneGroup.position.set(0, 1.12, 0.66);
      const maneRing = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.22, 10, 18), maneMat);
      maneRing.position.z = -0.04; maneGroup.add(maneRing);
      for (let i = 0; i < 8; i++) {
        const ma = (i / 8) * Math.PI * 2;
        const tuft = new THREE.Mesh(new THREE.SphereGeometry(0.18, 8, 8), maneMat);
        tuft.position.set(Math.cos(ma)*0.52, Math.sin(ma)*0.52, -0.08); maneGroup.add(tuft);
      }
      const hd = new THREE.Mesh(new THREE.SphereGeometry(0.4, 14, 12), mat);
      hd.position.z = 0.08; maneGroup.add(hd);
      [-0.14, 0.14].forEach(ex=>{
        const e = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 8), eyeM);
        e.position.set(ex, 0.06, 0.44); maneGroup.add(e);
      });
      const nose = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 8), new THREE.MeshStandardMaterial({ color:0x5C3A21 }));
      nose.position.set(0, -0.08, 0.48); maneGroup.add(nose);
      g.add(maneGroup);
      parts.maneGroup = maneGroup;
      const tail = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.75, 6), mat);
      tail.rotation.x = -0.8; tail.position.set(0, 0.78, -0.95); g.add(tail);
      const tTip = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 8), maneMat);
      tTip.position.set(0, 1.05, -1.24); g.add(tTip);
    } else if (k === 'panda') {
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.6, 14, 12), whiteMat);
      body.scale.set(1.02, 0.9, 1.2); body.position.y = 0.62; body.castShadow = true; g.add(body);
      [[-0.32, -0.35], [0.32, -0.35], [-0.32, 0.35], [0.32, 0.35]].forEach(([lx, lz])=>{
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.15, 0.48, 8), darkMat);
        leg.position.set(lx, 0.24, lz); g.add(leg);
      });
      const headG = new THREE.Group();
      headG.position.set(0, 1.12, 0.52);
      const hd = new THREE.Mesh(new THREE.SphereGeometry(0.45, 14, 12), whiteMat);
      headG.add(hd);
      [-0.3, 0.3].forEach(ex=>{
        const ear = new THREE.Mesh(new THREE.SphereGeometry(0.15, 10, 8), darkMat);
        ear.position.set(ex, 0.38, -0.06); headG.add(ear);
      });
      [-0.16, 0.16].forEach(ex=>{
        const patch = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 8), darkMat);
        patch.scale.set(1.05, 0.85, 0.45); patch.position.set(ex, 0.04, 0.4); headG.add(patch);
        const shine = new THREE.Mesh(new THREE.SphereGeometry(0.035, 6, 6), whiteMat);
        shine.position.set(ex, 0.06, 0.46); headG.add(shine);
      });
      const nose = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 8), darkMat);
      nose.position.set(0, -0.1, 0.45); headG.add(nose);
      g.add(headG);
      parts.head = headG;
    } else if (k === 'zebra') {
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.56, 14, 12), whiteMat);
      body.scale.set(0.88, 0.88, 1.38); body.position.y = 0.8; body.castShadow = true; g.add(body);
      [[-0.26, -0.42], [0.26, -0.42], [-0.26, 0.42], [0.26, 0.42]].forEach(([lx, lz])=>{
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.72, 8), whiteMat);
        leg.position.set(lx, 0.36, lz); g.add(leg);
        const hoof = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.14, 8), darkMat);
        hoof.position.set(lx, 0.07, lz); g.add(hoof);
      });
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
    } else if (k === 'monkey') {
      const muzzleMat = new THREE.MeshStandardMaterial({ color:0xFFE0BD, roughness:0.7 });
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.44, 12, 10), mat);
      body.scale.set(0.95, 1.1, 0.95); body.position.y = 0.56; body.castShadow = true; g.add(body);
      const belly = new THREE.Mesh(new THREE.SphereGeometry(0.34, 10, 8), muzzleMat);
      belly.scale.set(0.85, 0.95, 0.55); belly.position.set(0, 0.55, 0.25); g.add(belly);
      const hd = new THREE.Mesh(new THREE.SphereGeometry(0.36, 12, 10), mat);
      hd.position.set(0, 1.08, 0.25); g.add(hd);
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
      const tailLoop = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.055, 8, 16, Math.PI * 1.55), mat);
      tailLoop.position.set(0, 0.65, -0.58); tailLoop.rotation.y = Math.PI/2; g.add(tailLoop);
    } else if (k === 'penguin') {
      const orangeMat = new THREE.MeshStandardMaterial({ color:0xFF9F43, roughness:0.5 });
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.42, 14, 12), darkMat);
      body.scale.set(0.95, 1.35, 0.92); body.position.y = 0.6; body.castShadow = true; g.add(body);
      const belly = new THREE.Mesh(new THREE.SphereGeometry(0.35, 12, 10), whiteMat);
      belly.scale.set(0.85, 1.18, 0.55); belly.position.set(0, 0.55, 0.22); g.add(belly);
      parts.wings = [];
      [-0.4, 0.4].forEach(fx=>{
        const wing = new THREE.Mesh(new THREE.SphereGeometry(0.18, 8, 8), darkMat);
        wing.scale.set(0.35, 1.35, 0.7); wing.position.set(fx, 0.62, 0.02);
        wing.rotation.z = fx > 0 ? -0.35 : 0.35; g.add(wing);
        parts.wings.push(wing);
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
    } else if (k === 'flamingo') {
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
    } else if (k === 'sheep') {
      const woolMat = new THREE.MeshStandardMaterial({ color:0xFFFDF8, roughness:0.9 });
      const faceMat = new THREE.MeshStandardMaterial({ color:0x3C3648, roughness:0.75 });
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.56, 12, 10), woolMat);
      body.scale.set(1.05, 0.9, 1.2); body.position.y = 0.62; body.castShadow = true; g.add(body);
      [[0.35,0.75,0.2],[-0.35,0.75,0.2],[0,0.88,-0.25]].forEach(([px,py,pz])=>{
        const puff = new THREE.Mesh(new THREE.SphereGeometry(0.32, 8, 8), woolMat);
        puff.position.set(px, py, pz); g.add(puff);
      });
      const hd = new THREE.Mesh(new THREE.SphereGeometry(0.32, 10, 8), faceMat);
      hd.position.set(0, 0.92, 0.62); g.add(hd);
      const topWool = new THREE.Mesh(new THREE.SphereGeometry(0.22, 8, 6), woolMat);
      topWool.position.set(0, 1.15, 0.58); g.add(topWool);
      [-0.12, 0.12].forEach(ex=>{
        const e = new THREE.Mesh(new THREE.SphereGeometry(0.055, 6, 6), whiteMat);
        e.position.set(ex, 0.96, 0.9); g.add(e);
      });
    } else if (k === 'cow') {
      const pinkMat = new THREE.MeshStandardMaterial({ color:0xFFB8D0, roughness:0.7 });
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.58, 12, 10), whiteMat);
      body.scale.set(0.95, 0.88, 1.32); body.position.y = 0.66; body.castShadow = true; g.add(body);
      [[0.42,0.72,0.1],[-0.42,0.68,-0.25],[0.2,0.92,-0.3]].forEach(([sx,sy,sz])=>{
        const sp = new THREE.Mesh(new THREE.SphereGeometry(0.18, 8, 6), darkMat);
        sp.position.set(sx, sy, sz); g.add(sp);
      });
      const hd = new THREE.Mesh(new THREE.SphereGeometry(0.36, 10, 8), whiteMat);
      hd.position.set(0, 1.02, 0.66); g.add(hd);
      const snout = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 8), pinkMat);
      snout.scale.set(1.1, 0.72, 0.75); snout.position.set(0, 0.92, 0.95); g.add(snout);
      [-0.22, 0.22].forEach(hx=>{
        const horn = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.22, 6), new THREE.MeshStandardMaterial({ color:0xE8D3A8 }));
        horn.position.set(hx, 1.36, 0.62); g.add(horn);
      });
      [-0.14, 0.14].forEach(ex=>{
        const e = new THREE.Mesh(new THREE.SphereGeometry(0.055, 6, 6), eyeM);
        e.position.set(ex, 1.08, 0.98); g.add(e);
      });
    } else if (k === 'duck') {
      const billMat = new THREE.MeshStandardMaterial({ color:0xFF8A2B, roughness:0.5 });
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.45, 12, 10), mat);
      body.scale.set(0.95, 0.82, 1.25); body.position.y = 0.45; body.castShadow = true; g.add(body);
      const hd = new THREE.Mesh(new THREE.SphereGeometry(0.32, 10, 8), mat);
      hd.position.set(0, 0.88, 0.42); g.add(hd);
      const bill = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.1, 0.28), billMat);
      bill.position.set(0, 0.82, 0.76); g.add(bill);
      [-0.13, 0.13].forEach(ex=>{
        const e = new THREE.Mesh(new THREE.SphereGeometry(0.05, 6, 6), eyeM);
        e.position.set(ex, 0.94, 0.68); g.add(e);
      });
    } else if (k === 'turtle') {
      const shellMat = new THREE.MeshStandardMaterial({ color:0x2E8B57, roughness:0.65 });
      const skinM = new THREE.MeshStandardMaterial({ color:0x8CE08A, roughness:0.7 });
      const shell = new THREE.Mesh(new THREE.SphereGeometry(0.58, 12, 10, 0, Math.PI*2, 0, Math.PI*0.58), shellMat);
      shell.scale.set(1.0, 0.85, 1.2); shell.position.y = 0.28; shell.castShadow = true; g.add(shell);
      const hd = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 8), skinM);
      hd.position.set(0, 0.45, 0.72); g.add(hd);
      [-0.1, 0.1].forEach(ex=>{
        const e = new THREE.Mesh(new THREE.SphereGeometry(0.045, 6, 6), eyeM);
        e.position.set(ex, 0.5, 0.92); g.add(e);
      });
      badgeY = 1.65;
    } else if (k === 'cat') {
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.45, 12, 10), mat);
      body.scale.set(0.92, 0.85, 1.25); body.position.y = 0.48; body.castShadow = true; g.add(body);
      const hd = new THREE.Mesh(new THREE.SphereGeometry(0.35, 12, 10), mat);
      hd.position.set(0, 0.88, 0.48); g.add(hd);
      [-0.2, 0.2].forEach(ex=>{
        const ear = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.26, 4), mat);
        ear.position.set(ex, 1.22, 0.46); g.add(ear);
      });
      const tail = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.68, 6), mat);
      tail.rotation.x = -0.5; tail.position.set(0, 0.72, -0.68); g.add(tail);
      [-0.13, 0.13].forEach(ex=>{
        const e = new THREE.Mesh(new THREE.SphereGeometry(0.055, 6, 6), eyeM);
        e.position.set(ex, 0.92, 0.8); g.add(e);
      });
    } else {
      // Rabbit (Kelinci) & default
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.5, 14, 12), mat);
      body.scale.set(1, 0.88, 1.2); body.position.y = 0.5; body.castShadow = true; g.add(body);
      const hd = new THREE.Mesh(new THREE.SphereGeometry(0.36, 12, 10), mat);
      hd.position.set(0, 0.92, 0.48); g.add(hd);
      [-0.14, 0.14].forEach(ex=>{
        const e = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), eyeM);
        e.position.set(ex, 0.97, 0.8); g.add(e);
      });
      [-0.15, 0.15].forEach(ex=>{
        const ear = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.085, 0.62, 8), mat);
        ear.position.set(ex, 1.42, 0.44); g.add(ear);
      });
      const puffTail = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 6), whiteMat);
      puffTail.position.set(0, 0.52, -0.58); g.add(puffTail);
    }

    // Only non-Zoo friends get a floating emoji sprite (Zoo animals use clean 3D wooden signboards — zero clutter!)
    if (!def.inZoo) {
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map:makeBadgeTex(def.emo, '#ffffff', false), transparent:true }));
      sp.scale.set(badgeScale, badgeScale, 1);
      sp.position.y = badgeY;
      g.add(sp);
    }

    g.position.set(def.x, 0, def.z);
    if (def.inZoo) g.rotation.y = Math.atan2(ZOO_POS.x - def.x, ZOO_POS.z - def.z);
    scene.add(g);
    return {
      def, mesh:g, parts,
      homeX:def.x, homeZ:def.z, x:def.x, z:def.z,
      ph:Math.random()*6.28, cooldown:0, hopT:0, reactT:0, followT:0, followCd:0,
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

    // Cozy chimney + gentle rising smoke puffs
    const chimney = new THREE.Mesh(
      new THREE.BoxGeometry(0.62, 1.3, 0.62),
      new THREE.MeshStandardMaterial({ color:0xFF9F89, roughness:0.7 })
    );
    chimney.position.set(1.1, 4.35, -0.5); house.add(chimney);

    chimneyPuffs = [];
    const puffGeo = new THREE.SphereGeometry(0.28, 8, 6);
    const puffMat = new THREE.MeshBasicMaterial({ color:0xFFFDF8, transparent:true, opacity:0.62 });
    for (let i = 0; i < 4; i++) {
      const pf = new THREE.Mesh(puffGeo, puffMat);
      pf.position.set(1.1, 5.2 + i * 0.65, -0.5);
      house.add(pf);
      chimneyPuffs.push({ mesh: pf, ph: i * 0.25 });
    }

    // Cute garden bushes flanking the house
    const bushGeo = new THREE.SphereGeometry(0.55, 8, 6);
    const bushMat = new THREE.MeshStandardMaterial({ color:0x52C97E, roughness:0.8 });
    [[-2.5, 0.4, 1.6], [2.5, 0.4, 1.6], [-2.5, 0.4, -1.6], [2.5, 0.4, -1.6]].forEach(([bx,by,bz])=>{
      const b = new THREE.Mesh(bushGeo, bushMat);
      b.scale.set(1.15, 0.78, 1.0); b.position.set(bx, by, bz); house.add(b);
    });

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
    enclosureColliders = [];
    gatePillars = [];
    fountainDrops = [];
    zooBuntingFlags = [];
    elephantRipple = null;

    // Textured lush pastel park floor inside the expanded Zoo (r = 28.5)
    const zooGroundMat = makeTexturedMat(0x9CE88A, 'images/biomes/grass_tile.jpg', 9, 9, { roughness:0.92, loadedTint:0xAEDD9A });
    const zooGround = new THREE.Mesh(new THREE.CircleGeometry(ZOO_POS.r, 48), zooGroundMat);
    zooGround.rotation.x = -Math.PI/2;
    zooGround.position.set(ZOO_POS.x, 0.018, ZOO_POS.z);
    zooGround.receiveShadow = true;
    scene.add(zooGround);

    // Wide circular scenic promenade + central plaza + grand SE entrance boulevard
    const walkMat = makeTexturedMat(0xF8E3A8, 'images/biomes/walkway_tile.jpg', 7, 7, { roughness:0.9, loadedTint:0xE2C896 });
    const zooLoop = new THREE.Mesh(new THREE.RingGeometry(8.5, 14.6, 48), walkMat);
    zooLoop.rotation.x = -Math.PI/2;
    zooLoop.position.set(ZOO_POS.x, 0.026, ZOO_POS.z);
    zooLoop.receiveShadow = true;
    scene.add(zooLoop);

    const centerPlaza = new THREE.Mesh(new THREE.CircleGeometry(6.2, 32), walkMat);
    centerPlaza.rotation.x = -Math.PI/2;
    centerPlaza.position.set(ZOO_POS.x, 0.028, ZOO_POS.z);
    centerPlaza.receiveShadow = true;
    scene.add(centerPlaza);

    // Grand SE Entrance Boulevard connecting center plaza -> Arch Gate -> Island plaza
    const gatePath = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 26.0), walkMat);
    gatePath.rotation.x = -Math.PI/2;
    gatePath.rotation.z = Math.PI / 4;
    gatePath.position.set(ZOO_POS.x + 15.0, 0.028, ZOO_POS.z + 15.0);
    gatePath.receiveShadow = true;
    scene.add(gatePath);

    // Central Zoo Fountain Plaza (reactive water droplets!)
    const fntGroup = new THREE.Group();
    fntGroup.position.set(ZOO_POS.x, 0, ZOO_POS.z);
    const fStoneMat = new THREE.MeshStandardMaterial({ color:0xE9E4D8, roughness:0.75 });
    const fWaterMat = new THREE.MeshStandardMaterial({ color:0x4DC8FF, roughness:0.2, metalness:0.12 });
    const fRim = new THREE.Mesh(new THREE.CylinderGeometry(3.0, 3.25, 0.58, 24), fStoneMat);
    fRim.position.y = 0.29; fRim.receiveShadow = true; fntGroup.add(fRim);
    const fWater = new THREE.Mesh(new THREE.CircleGeometry(2.65, 24), fWaterMat);
    fWater.rotation.x = -Math.PI/2; fWater.position.y = 0.6; fntGroup.add(fWater);
    const fPillar = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.62, 1.55, 12), fStoneMat);
    fPillar.position.y = 0.95; fntGroup.add(fPillar);
    const fBowl = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 0.52, 0.35, 16), fStoneMat);
    fBowl.position.y = 1.72; fntGroup.add(fBowl);
    const dropGeo = new THREE.SphereGeometry(0.16, 8, 6);
    const dropMat = new THREE.MeshBasicMaterial({ color:0xB8EEFF });
    for (let i = 0; i < 10; i++) {
      const dm = new THREE.Mesh(dropGeo, dropMat);
      fntGroup.add(dm);
      fountainDrops.push({ mesh: dm, ang: (i / 10) * Math.PI * 2, ph: (i % 5) * 0.2 });
    }
    scene.add(fntGroup);

    // Cozy wooden park benches along the inner promenade
    const benchWoodMat = new THREE.MeshStandardMaterial({ color:0xC68347, roughness:0.8 });
    const benchLegMat = new THREE.MeshStandardMaterial({ color:0x5B6073, roughness:0.7 });
    const benchSeatGeo = new THREE.BoxGeometry(2.1, 0.14, 0.72);
    const benchBackGeo = new THREE.BoxGeometry(2.1, 0.45, 0.12);
    [0.0, 1.57, 3.14, 4.71].forEach(ba => {
      const bg = new THREE.Group();
      const seat = new THREE.Mesh(benchSeatGeo, benchWoodMat); seat.position.y = 0.45; bg.add(seat);
      const back = new THREE.Mesh(benchBackGeo, benchWoodMat); back.position.set(0, 0.74, -0.3); bg.add(back);
      [-0.82, 0.82].forEach(lx => {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.44, 0.62), benchLegMat);
        leg.position.set(lx, 0.22, 0); bg.add(leg);
      });
      bg.position.set(ZOO_POS.x + Math.cos(ba) * 7.4, 0, ZOO_POS.z + Math.sin(ba) * 7.4);
      bg.rotation.y = -ba + Math.PI / 2;
      scene.add(bg);
    });

    // Shared biome textures & materials
    const savannaMat = makeTexturedMat(0xF3D47E, 'images/biomes/savanna_tile.jpg', 2, 2, { roughness:0.92, loadedTint:0xDFC28A });
    const iceGroundMat = makeTexturedMat(0xE8F7FF, 'images/biomes/ice_tile.jpg', 2, 2, { roughness:0.65, loadedTint:0xC2E2F8 });
    const rockMat = new THREE.MeshStandardMaterial({ color:0xC9A87C, roughness:0.9 });
    const darkRockMat = new THREE.MeshStandardMaterial({ color:0x9A8063, roughness:0.92 });
    const barkMat = new THREE.MeshStandardMaterial({ color:0x9B6239, roughness:0.88 });
    const leafGreenMat = new THREE.MeshStandardMaterial({ color:0x4CC36E, roughness:0.75 });
    const acaciaLeafMat = new THREE.MeshStandardMaterial({ color:0x77C95C, roughness:0.78 });
    const grassTuftMat = new THREE.MeshStandardMaterial({ color:0xD8B44A, roughness:0.85 });
    const signFrameMat = new THREE.MeshStandardMaterial({ color:0xB87A42, roughness:0.75 });
    const deckMat = new THREE.MeshStandardMaterial({ color:0xDEB072, roughness:0.82 });

    const enclosureThemes = {
      elephant: { ground: 0xD8B88A, fence: 0x9DC7F5, rail: 0xD8EBFF, mat: null },
      giraffe:  { ground: 0xF5D97E, fence: 0xFFD97D, rail: 0xFFF0C2, mat: savannaMat },
      lion:     { ground: 0xF0C565, fence: 0xFFB374, rail: 0xFFDFBF, mat: savannaMat },
      panda:    { ground: 0x74D47A, fence: 0x8DE0A6, rail: 0xD4F5DC, mat: null },
      zebra:    { ground: 0xEAD685, fence: 0xC9B6F2, rail: 0xF2EAFF, mat: savannaMat },
      monkey:   { ground: 0x62C96C, fence: 0xFFB878, rail: 0xFFE5CC, mat: null },
      penguin:  { ground: 0xE6F6FF, fence: 0x7ED3FF, rail: 0xD1F1FF, mat: iceGroundMat },
      flamingo: { ground: 0xFFE3EF, fence: 0xFFA2C9, rail: 0xFFD9E8, mat: null }
    };

    // Collect all inner enclosure fence posts & rails into InstancedMeshes (huge draw-call win!)
    const kSegs = 18;
    const innerPostTransforms = [];
    const innerRailTransforms = [];
    const zooAnimals = ANIMAL_DEFS.filter(d => d.inZoo);

    zooAnimals.forEach(def => {
      const th = enclosureThemes[def.kind] || enclosureThemes.lion;
      const kr = def.encR || ZOO_ENC_R;
      const eg = new THREE.Group();
      eg.position.set(def.x, 0, def.z);

      // Promenade-facing angle (points straight toward Zoo central fountain)
      const faceAng = Math.atan2(ZOO_POS.z - def.z, ZOO_POS.x - def.x);
      const viewX = def.x + Math.cos(faceAng) * (kr + 1.15);
      const viewZ = def.z + Math.sin(faceAng) * (kr + 1.15);
      enclosureColliders.push({ x: def.x, z: def.z, r: kr, animalDef: def, viewX, viewZ, faceAng });

      // Biome ground floor + low pastel curb ring
      const patchMat = th.mat || new THREE.MeshStandardMaterial({ color: th.ground, roughness: 0.9 });
      const patch = new THREE.Mesh(new THREE.CircleGeometry(kr - 0.08, 28), patchMat);
      patch.rotation.x = -Math.PI/2;
      patch.position.y = 0.034;
      patch.receiveShadow = true;
      eg.add(patch);

      const curb = new THREE.Mesh(
        new THREE.RingGeometry(kr - 0.22, kr + 0.14, 28),
        new THREE.MeshStandardMaterial({ color: th.fence, roughness: 0.8 })
      );
      curb.rotation.x = -Math.PI/2; curb.position.y = 0.04; eg.add(curb);

      // Rotate biome props away from the promenade-facing front so viewing sightline is crystal clear!
      const propGroup = new THREE.Group();
      propGroup.rotation.y = -faceAng + Math.PI / 2;

      if (def.kind === 'elephant') {
        // Mud oasis + shimmering watering pool + animated ripple + savanna shade tree + logs + trough
        const mudRim = new THREE.Mesh(new THREE.CircleGeometry(2.3, 20), new THREE.MeshStandardMaterial({ color:0xA67C52, roughness:0.95 }));
        mudRim.rotation.x = -Math.PI/2; mudRim.position.set(-1.0, 0.04, -1.2); propGroup.add(mudRim);
        const splashPool = new THREE.Mesh(new THREE.CircleGeometry(1.75, 20), new THREE.MeshStandardMaterial({ color:0x58C7FF, roughness:0.22, metalness:0.12 }));
        splashPool.rotation.x = -Math.PI/2; splashPool.position.set(-1.0, 0.048, -1.2); propGroup.add(splashPool);
        elephantRipple = new THREE.Mesh(
          new THREE.RingGeometry(0.65, 0.85, 20),
          new THREE.MeshBasicMaterial({ color:0xDDF6FF, side:THREE.DoubleSide, transparent:true, opacity:0.65 })
        );
        elephantRipple.rotation.x = -Math.PI/2; elephantRipple.position.set(-1.0, 0.056, -1.2); propGroup.add(elephantRipple);
        // Savanna shade tree
        const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.34, 2.5, 8), barkMat);
        tr.position.set(1.9, 1.25, -1.9); propGroup.add(tr);
        const cr = new THREE.Mesh(new THREE.SphereGeometry(1.55, 12, 8), acaciaLeafMat);
        cr.scale.set(1.25, 0.5, 1.15); cr.position.set(1.9, 2.65, -1.9); cr.castShadow = true; propGroup.add(cr);
        // Stacked logs & stone trough
        const log = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.26, 1.9, 8), barkMat);
        log.rotation.z = Math.PI/2; log.rotation.y = 0.4; log.position.set(1.7, 0.24, 0.7); propGroup.add(log);
        const trough = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.42, 0.75), rockMat);
        trough.position.set(-1.8, 0.21, 1.5); propGroup.add(trough);
      } else if (def.kind === 'giraffe') {
        // Tall multi-canopy Acacia tree + elevated wooden leaf feeder + savanna boulders + grass tufts
        const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.34, 3.9, 8), barkMat);
        tr.position.set(-1.6, 1.95, -2.0); propGroup.add(tr);
        [[0, 4.05, 0, 1.75], [1.1, 3.65, 0.5, 1.15], [-0.95, 3.7, 0.4, 1.1]].forEach(([ox, oy, oz, r]) => {
          const cap = new THREE.Mesh(new THREE.SphereGeometry(r, 10, 8), acaciaLeafMat);
          cap.scale.set(1.25, 0.38, 1.15); cap.position.set(-1.6 + ox, oy, -2.0 + oz); propGroup.add(cap);
        });
        // Elevated feeding rack
        const fPole = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 2.7, 6), signFrameMat);
        fPole.position.set(1.9, 1.35, -1.4); propGroup.add(fPole);
        const fRack = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.55, 0.85), new THREE.MeshStandardMaterial({ color:0xD99B52, roughness:0.8 }));
        fRack.position.set(1.9, 2.65, -1.4); propGroup.add(fRack);
        const fLeaves = new THREE.Mesh(new THREE.SphereGeometry(0.55, 8, 6), leafGreenMat);
        fLeaves.scale.set(1.2, 0.65, 1.0); fLeaves.position.set(1.9, 3.0, -1.4); propGroup.add(fLeaves);
        // Layered boulders & grass tufts
        const b1 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.72, 0), rockMat);
        b1.scale.set(1.4, 0.65, 1.0); b1.position.set(1.8, 0.3, 1.2); propGroup.add(b1);
        [[-2.2, 1.2], [0.4, -2.6], [2.4, -0.2]].forEach(([gx, gz]) => {
          const tuft = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.72, 6), grassTuftMat);
          tuft.position.set(gx, 0.36, gz); propGroup.add(tuft);
        });
      } else if (def.kind === 'lion') {
        // Stepped 3-tier Pride Rock plateau + cozy cave recess + acacia shrub + sun-bleached log
        const tier1 = new THREE.Mesh(new THREE.CylinderGeometry(1.85, 2.25, 0.62, 10), rockMat);
        tier1.position.set(-1.1, 0.31, -1.85); propGroup.add(tier1);
        const tier2 = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.65, 0.68, 9), darkRockMat);
        tier2.position.set(-1.35, 0.92, -2.15); propGroup.add(tier2);
        const ledge = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.32, 1.35), rockMat);
        ledge.position.set(-0.6, 1.28, -1.55); ledge.rotation.y = 0.25; propGroup.add(ledge);
        const cave = new THREE.Mesh(new THREE.CircleGeometry(0.65, 12, 0, Math.PI), new THREE.MeshBasicMaterial({ color:0x3A2D24 }));
        cave.position.set(-1.1, 0.06, -0.05); propGroup.add(cave);
        const shrub = new THREE.Mesh(new THREE.SphereGeometry(0.72, 8, 6), acaciaLeafMat);
        shrub.scale.set(1.3, 0.65, 1.1); shrub.position.set(2.1, 0.38, -1.5); propGroup.add(shrub);
        const log = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.22, 1.8, 7), barkMat);
        log.rotation.z = Math.PI/2; log.rotation.y = -0.35; log.position.set(1.9, 0.2, 1.1); propGroup.add(log);
        [[-2.5, 0.8], [0.8, -2.8], [2.5, -0.3]].forEach(([gx, gz]) => {
          const tuft = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.78, 6), grassTuftMat);
          tuft.position.set(gx, 0.39, gz); propGroup.add(tuft);
        });
      } else if (def.kind === 'panda') {
        // Lush Bamboo Zen Grove: tall bamboo clusters + zen pebble brook + mossy boulder + shoots
        const bamMat = new THREE.MeshStandardMaterial({ color:0x34A853, roughness:0.65 });
        const bamLeafMat = new THREE.MeshStandardMaterial({ color:0x66DF82, roughness:0.7 });
        [[-2.2,-1.9,3.2],[-1.7,-2.4,3.8],[-2.6,-1.2,2.7],[1.8,-2.1,3.4],[2.3,-1.6,2.9],[1.4,-2.5,3.7]].forEach(([bx, bz, bh]) => {
          const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, bh, 7), bamMat);
          stalk.position.set(bx, bh/2, bz); propGroup.add(stalk);
          const lf = new THREE.Mesh(new THREE.SphereGeometry(0.55, 8, 6), bamLeafMat);
          lf.scale.set(1.25, 0.55, 1.0); lf.position.set(bx, bh, bz); propGroup.add(lf);
        });
        // Zen brook & stepping stones
        const brook = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 3.6), new THREE.MeshStandardMaterial({ color:0x6AD4FF, roughness:0.25 }));
        brook.rotation.x = -Math.PI/2; brook.rotation.z = 0.45; brook.position.set(1.3, 0.044, 0.8); propGroup.add(brook);
        const mossRock = new THREE.Mesh(new THREE.DodecahedronGeometry(0.85, 0), new THREE.MeshStandardMaterial({ color:0x6EA875, roughness:0.9 }));
        mossRock.scale.set(1.3, 0.72, 1.0); mossRock.position.set(-1.9, 0.35, 1.2); propGroup.add(mossRock);
      } else if (def.kind === 'zebra') {
        // Striped Plains Meadow: watering puddle + wooden hay feeder + rock cluster + tall grass
        const puddle = new THREE.Mesh(new THREE.CircleGeometry(1.45, 18), new THREE.MeshStandardMaterial({ color:0x64C8FF, roughness:0.25 }));
        puddle.rotation.x = -Math.PI/2; puddle.position.set(-1.6, 0.044, -1.4); propGroup.add(puddle);
        const hayBox = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.58, 0.9), signFrameMat);
        hayBox.position.set(1.75, 0.29, -1.7); hayBox.rotation.y = -0.35; propGroup.add(hayBox);
        const hayTop = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.28, 0.72), new THREE.MeshStandardMaterial({ color:0xFFE066, roughness:0.9 }));
        hayTop.position.set(1.75, 0.62, -1.7); hayTop.rotation.y = -0.35; propGroup.add(hayTop);
        const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(0.68, 0), rockMat);
        rock.scale.set(1.35, 0.68, 1.0); rock.position.set(2.0, 0.28, 1.1); propGroup.add(rock);
        [[-2.4, 1.0], [-0.4, -2.7], [0.6, -2.5], [2.4, -0.3]].forEach(([gx, gz]) => {
          const tuft = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.74, 6), grassTuftMat);
          tuft.position.set(gx, 0.37, gz); propGroup.add(tuft);
        });
      } else if (def.kind === 'monkey') {
        // Tropical Jungle Canopy: multi-branch climbing tree + wooden perch + hanging vine + banana bunches
        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.3, 2.8, 8), barkMat);
        trunk.position.set(-1.6, 1.4, -1.7); propGroup.add(trunk);
        const branch = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.12, 2.2, 6), barkMat);
        branch.position.set(-0.65, 2.05, -1.35); branch.rotation.z = -1.15; propGroup.add(branch);
        const crown = new THREE.Mesh(new THREE.SphereGeometry(1.35, 10, 8), leafGreenMat);
        crown.position.set(-1.6, 3.1, -1.7); crown.castShadow = true; propGroup.add(crown);
        // Hanging vine + banana bunch
        const vine = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.05, 6, 14), new THREE.MeshStandardMaterial({ color:0x58B347 }));
        vine.position.set(0.2, 1.55, -1.15); propGroup.add(vine);
        const banana = new THREE.Mesh(new THREE.SphereGeometry(0.28, 8, 6), new THREE.MeshStandardMaterial({ color:0xFFD93D, roughness:0.45 }));
        banana.scale.set(1.2, 0.7, 0.8); banana.position.set(-0.55, 2.2, -1.1); propGroup.add(banana);
        // Wooden climbing perch platform
        const pPole = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 1.25, 8), signFrameMat);
        pPole.position.set(1.85, 0.62, -1.4); propGroup.add(pPole);
        const perch = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 0.16, 12), deckMat);
        perch.position.set(1.85, 1.28, -1.4); propGroup.add(perch);
      } else if (def.kind === 'penguin') {
        // Arctic Glacier Pool + sculpted iceberg cliff + mini snow igloo + floating ice floes + icy slide!
        const icePool = new THREE.Mesh(new THREE.CircleGeometry(2.45, 24), new THREE.MeshStandardMaterial({ color:0x4EC5FF, roughness:0.18, metalness:0.14 }));
        icePool.rotation.x = -Math.PI/2; icePool.position.set(-0.4, 0.044, -0.4); propGroup.add(icePool);
        const iceMat = new THREE.MeshStandardMaterial({ color:0xD6F4FF, roughness:0.28 });
        const snowMat = new THREE.MeshStandardMaterial({ color:0xFFFFFF, roughness:0.7 });
        // Glacier cliff
        const berg1 = new THREE.Mesh(new THREE.ConeGeometry(1.25, 2.1, 6), iceMat);
        berg1.position.set(-1.95, 1.05, -2.0); propGroup.add(berg1);
        const berg2 = new THREE.Mesh(new THREE.ConeGeometry(0.9, 1.45, 6), snowMat);
        berg2.position.set(-1.05, 0.72, -2.35); propGroup.add(berg2);
        // Mini snow igloo
        const igloo = new THREE.Mesh(new THREE.SphereGeometry(1.15, 12, 10, 0, Math.PI*2, 0, Math.PI*0.55), snowMat);
        igloo.position.set(1.9, 0.04, -1.55); propGroup.add(igloo);
        // Icy slide ramp into pool
        const slide = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.14, 1.65), iceMat);
        slide.position.set(1.15, 0.42, -0.55); slide.rotation.x = 0.42; slide.rotation.y = -0.55; propGroup.add(slide);
      } else if (def.kind === 'flamingo') {
        // Tropical Pink Lagoon + central sandbar + swaying reeds + mini tropical palm + lily pads
        const lagoon = new THREE.Mesh(new THREE.CircleGeometry(3.25, 24), new THREE.MeshStandardMaterial({ color:0xFFACD4, roughness:0.22, metalness:0.1 }));
        lagoon.rotation.x = -Math.PI/2; lagoon.position.set(0, 0.044, -0.2); propGroup.add(lagoon);
        const sandbar = new THREE.Mesh(new THREE.CircleGeometry(1.45, 16), new THREE.MeshStandardMaterial({ color:0xFFE5B4, roughness:0.9 }));
        sandbar.rotation.x = -Math.PI/2; sandbar.position.set(1.3, 0.052, -1.35); propGroup.add(sandbar);
        // Mini tropical palm
        const pTr = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.18, 2.3, 7), barkMat);
        pTr.position.set(1.65, 1.15, -1.65); pTr.rotation.z = 0.14; propGroup.add(pTr);
        for (let fi = 0; fi < 5; fi++) {
          const fa = (fi / 5) * Math.PI * 2;
          const frond = new THREE.Mesh(new THREE.SphereGeometry(0.75, 8, 6), leafGreenMat);
          frond.scale.set(1.4, 0.18, 0.45);
          frond.position.set(1.5 + Math.cos(fa)*0.65, 2.32, -1.65 + Math.sin(fa)*0.65);
          frond.rotation.y = -fa; propGroup.add(frond);
        }
        // Tropical cattail reeds
        [[-2.4,-1.4],[-2.1,-2.0],[-2.6,-0.7]].forEach(([rx, rz]) => {
          const rd = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 1.25, 5), leafGreenMat);
          rd.position.set(rx, 0.62, rz); propGroup.add(rd);
        });
      }

      eg.add(propGroup);

      // Full 360° SOLID pastel fence (NO walk-in gap!) — push transforms for InstancedMesh
      for (let i = 0; i < kSegs; i++) {
        const a1 = (i / kSegs) * Math.PI * 2;
        const a2 = ((i + 1) / kSegs) * Math.PI * 2;
        const x1 = def.x + Math.cos(a1) * kr, z1 = def.z + Math.sin(a1) * kr;
        const x2 = def.x + Math.cos(a2) * kr, z2 = def.z + Math.sin(a2) * kr;
        innerPostTransforms.push({ x: x1, y: 0.52, z: z1, col: th.fence });
        const len = Math.hypot(x2 - x1, z2 - z1);
        const mx = (x1 + x2) / 2, mz = (z1 + z2) / 2;
        const rotY = Math.atan2(x2 - x1, z2 - z1);
        innerRailTransforms.push({ x: mx, y: 0.38, z: mz, rotY, len, col: th.rail });
        innerRailTransforms.push({ x: mx, y: 0.78, z: mz, rotY, len, col: th.rail });
      }

      // Cozy wooden viewing deck pad + illustrated wooden signboard (reusing ev_zoo_<kind>.jpg — 0 KB extra!)
      const deckX = Math.cos(faceAng) * (kr + 0.85);
      const deckZ = Math.sin(faceAng) * (kr + 0.85);
      const vDeck = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.1, 1.35), deckMat);
      vDeck.position.set(deckX, 0.05, deckZ);
      vDeck.rotation.y = -faceAng + Math.PI / 2;
      eg.add(vDeck);

      const signAng = faceAng + 0.34;
      const sx = Math.cos(signAng) * (kr + 0.52);
      const sz = Math.sin(signAng) * (kr + 0.52);
      const signGrp = new THREE.Group();
      signGrp.position.set(sx, 0, sz);
      signGrp.rotation.y = -faceAng + Math.PI / 2;
      const sPole = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.09, 1.45, 7), signFrameMat);
      sPole.position.y = 0.72; signGrp.add(sPole);
      const sBoard = new THREE.Mesh(new THREE.BoxGeometry(1.52, 1.52, 0.14), signFrameMat);
      sBoard.position.y = 1.9; signGrp.add(sBoard);
      const sPicMat = makeTexturedMat(0xFFF5D6, `images/events/ev_zoo_${def.kind}.jpg`, 0, 0, { roughness:0.55 });
      const sPic = new THREE.Mesh(new THREE.PlaneGeometry(1.32, 1.32), sPicMat);
      sPic.position.set(0, 1.9, 0.08); signGrp.add(sPic);
      eg.add(signGrp);

      scene.add(eg);
    });

    // InstancedMesh for all 8 enclosures' fence posts & rails (2 draw calls instead of ~430!)
    if (innerPostTransforms.length) {
      const pGeo = new THREE.CylinderGeometry(0.095, 0.105, 1.05, 7);
      const pMat = new THREE.MeshStandardMaterial({ color:0xFFFFFF, roughness:0.7 });
      const pInst = new THREE.InstancedMesh(pGeo, pMat, innerPostTransforms.length);
      innerPostTransforms.forEach((t, idx) => {
        _dummy.position.set(t.x, t.y, t.z);
        _dummy.rotation.set(0, 0, 0);
        _dummy.scale.set(1, 1, 1);
        _dummy.updateMatrix();
        pInst.setMatrixAt(idx, _dummy.matrix);
        pInst.setColorAt(idx, _tmpCol.setHex(t.col));
      });
      pInst.instanceMatrix.needsUpdate = true;
      if (pInst.instanceColor) pInst.instanceColor.needsUpdate = true;
      scene.add(pInst);
    }
    if (innerRailTransforms.length) {
      const rGeo = new THREE.BoxGeometry(0.1, 0.12, 1.0);
      const rMat = new THREE.MeshStandardMaterial({ color:0xFFFFFF, roughness:0.7 });
      const rInst = new THREE.InstancedMesh(rGeo, rMat, innerRailTransforms.length);
      innerRailTransforms.forEach((t, idx) => {
        _dummy.position.set(t.x, t.y, t.z);
        _dummy.rotation.set(0, t.rotY, 0);
        _dummy.scale.set(1, 1, t.len);
        _dummy.updateMatrix();
        rInst.setMatrixAt(idx, _dummy.matrix);
        rInst.setColorAt(idx, _tmpCol.setHex(t.col));
      });
      rInst.instanceMatrix.needsUpdate = true;
      if (rInst.instanceColor) rInst.instanceColor.needsUpdate = true;
      scene.add(rInst);
    }

    // Solid Outer Zoo Perimeter Fence via InstancedMesh (leaving ONLY wide SE Arch Gate open!)
    const segs = 48;
    const outerPts = [];
    for (let i = 0; i < segs; i++) {
      const ang = (i / segs) * Math.PI * 2;
      let diff = ang - ZOO_GATE_ANG;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      const inGap = Math.abs(diff) < ZOO_GATE_HALF;
      outerPts.push({ ang, inGap, x: ZOO_POS.x + Math.cos(ang) * ZOO_POS.r, z: ZOO_POS.z + Math.sin(ang) * ZOO_POS.r });
    }
    const outPosts = [], outRails = [];
    for (let i = 0; i < segs; i++) {
      const p1 = outerPts[i];
      if (!p1.inGap) outPosts.push({ x: p1.x, y: 0.78, z: p1.z });
      const p2 = outerPts[(i + 1) % segs];
      if (!p1.inGap && !p2.inGap) {
        const len = Math.hypot(p2.x - p1.x, p2.z - p1.z);
        const mx = (p1.x + p2.x) / 2, mz = (p1.z + p2.z) / 2;
        const rotY = Math.atan2(p2.x - p1.x, p2.z - p1.z);
        outRails.push({ x: mx, y: 0.54, z: mz, rotY, len });
        outRails.push({ x: mx, y: 1.12, z: mz, rotY, len });
      }
    }
    if (outPosts.length) {
      const opInst = new THREE.InstancedMesh(
        new THREE.CylinderGeometry(0.16, 0.18, 1.56, 8),
        new THREE.MeshStandardMaterial({ color:0xB87A42, roughness:0.8 }),
        outPosts.length
      );
      outPosts.forEach((t, idx) => {
        _dummy.position.set(t.x, t.y, t.z); _dummy.rotation.set(0,0,0); _dummy.scale.set(1,1,1);
        _dummy.updateMatrix(); opInst.setMatrixAt(idx, _dummy.matrix);
      });
      opInst.instanceMatrix.needsUpdate = true;
      scene.add(opInst);
    }
    if (outRails.length) {
      const orInst = new THREE.InstancedMesh(
        new THREE.BoxGeometry(0.12, 0.16, 1.0),
        new THREE.MeshStandardMaterial({ color:0xD69A5E, roughness:0.8 }),
        outRails.length
      );
      outRails.forEach((t, idx) => {
        _dummy.position.set(t.x, t.y, t.z); _dummy.rotation.set(0, t.rotY, 0); _dummy.scale.set(1, 1, t.len);
        _dummy.updateMatrix(); orInst.setMatrixAt(idx, _dummy.matrix);
      });
      orInst.instanceMatrix.needsUpdate = true;
      scene.add(orInst);
    }

    // Grand Welcoming Zoo Arch Gate at SE entrance with illustrated storybook banner + waving bunting flags!
    const zooGate = new THREE.Group();
    const gPostMat = new THREE.MeshStandardMaterial({ color:0xFF9F43, roughness:0.55 });
    const gateSpan = 4.2;
    [-gateSpan, gateSpan].forEach(px => {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.34, 4.4, 10), gPostMat);
      post.position.set(px, 2.2, 0); post.castShadow = true; zooGate.add(post);
      // World-space pillar collider
      const cosR = Math.cos(ZOO_GATE_ANG), sinR = Math.sin(ZOO_GATE_ANG);
      gatePillars.push({
        x: ZOO_GATE_POS.x + px * cosR,
        z: ZOO_GATE_POS.z - px * sinR,
        r: 0.72
      });
    });
    const archBeam = new THREE.Mesh(
      new THREE.BoxGeometry(gateSpan * 2 + 1.0, 0.62, 0.48),
      new THREE.MeshStandardMaterial({ color:0x4CC38A, roughness:0.5 })
    );
    archBeam.position.set(0, 4.35, 0); archBeam.castShadow = true; zooGate.add(archBeam);

    // Storybook Zoo Gate Banner Sign (images/biomes/zoo_gate_sign.jpg)
    const bannerFrame = new THREE.Mesh(
      new THREE.BoxGeometry(5.6, 2.85, 0.22),
      new THREE.MeshStandardMaterial({ color:0xFFD93D, roughness:0.45 })
    );
    bannerFrame.position.set(0, 6.05, 0); zooGate.add(bannerFrame);
    const bannerPicMat = makeTexturedMat(0xFFF2B2, 'images/biomes/zoo_gate_sign.jpg', 0, 0, { roughness:0.5 });
    const bannerFront = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 2.55), bannerPicMat);
    bannerFront.position.set(0, 6.05, 0.12); zooGate.add(bannerFront);
    const bannerBack = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 2.55), bannerPicMat);
    bannerBack.rotation.y = Math.PI; bannerBack.position.set(0, 6.05, -0.12); zooGate.add(bannerBack);

    // Waving colorful bunting flags under the arch
    const flagCols = [0xFF6B6B, 0xFFD93D, 0x4D96FF, 0xFF7EB6, 0x9B72F2, 0x4CC38A];
    const flagGeo = new THREE.ConeGeometry(0.28, 0.52, 3);
    for (let i = 0; i < 7; i++) {
      const fx = -3.0 + i * 1.0;
      const fl = new THREE.Mesh(flagGeo, new THREE.MeshStandardMaterial({ color:flagCols[i % flagCols.length], roughness:0.5 }));
      fl.rotation.x = Math.PI;
      fl.position.set(fx, 3.82 - Math.cos(((i - 3) / 3) * 1.1) * 0.25, 0);
      zooGate.add(fl);
      zooBuntingFlags.push({ mesh: fl, ph: i * 0.8 });
    }

    zooGate.position.set(ZOO_GATE_POS.x, 0, ZOO_GATE_POS.z);
    zooGate.rotation.y = ZOO_GATE_ANG;
    scene.add(zooGate);

    // Perimeter shade trees cleanly tucked in the outer 3.7u buffer around the Zoo
    const zTrunkGeo = new THREE.CylinderGeometry(0.24, 0.36, 2.1, 8);
    const zLeafGeo = new THREE.SphereGeometry(1.5, 10, 8);
    [22, 88, 128, 166, 205, 244, 283, 322].forEach(deg => {
      const ra = deg * Math.PI / 180;
      const t = new THREE.Group();
      const tr = new THREE.Mesh(zTrunkGeo, barkMat); tr.position.y = 1.05; t.add(tr);
      const lf = new THREE.Mesh(zLeafGeo, leafGreenMat); lf.position.y = 2.75; lf.castShadow = true; t.add(lf);
      t.position.set(ZOO_POS.x + Math.cos(ra) * (ZOO_POS.r - 2.0), 0, ZOO_POS.z + Math.sin(ra) * (ZOO_POS.r - 2.0));
      t.userData = { ph: Math.random() * 6.28 };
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
    const count = 130;
    rainInstMesh = new THREE.InstancedMesh(dropGeo, dropMat, count);
    for (let i = 0; i < count; i++) {
      const rx = (Math.random() - 0.5) * 38;
      const ry = 2 + Math.random() * 18;
      const rz = (Math.random() - 0.5) * 38;
      rainDrops.push({ x: rx, y: ry, z: rz, spd: 18 + Math.random() * 7 });
      _dummy.position.set(rx, ry, rz);
      _dummy.rotation.set(0, 0, 0.08);
      _dummy.scale.set(1, 1, 1);
      _dummy.updateMatrix();
      rainInstMesh.setMatrixAt(i, _dummy.matrix);
    }
    rainInstMesh.instanceMatrix.needsUpdate = true;
    rainGroup.add(rainInstMesh);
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
    _dummy = new THREE.Object3D();
    _tmpCol = new THREE.Color();
    scene = new THREE.Scene();
    skyColorCur = new THREE.Color(SKY_SUNNY);
    skyColorTarget = new THREE.Color(SKY_SUNNY);
    scene.background = skyColorCur.clone();
    scene.fog = new THREE.Fog(SKY_SUNNY, 95, 215);

    const w = stageEl.clientWidth || 400, h = stageEl.clientHeight || 380;
    camera = new THREE.PerspectiveCamera(46, w/h, 0.5, 300);
    camera.position.set(0, 17.5, 14.5);

    const isTouchMobile = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
    renderer = new THREE.WebGLRenderer({ antialias:true, alpha:false, powerPreference:'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isTouchMobile ? 1.5 : 1.75));
    renderer.setSize(w, h, false);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    stageEl.prepend(renderer.domElement);

    // Richer, warm non-washed-out pastel lighting + tight Ale-following shadow frustum
    const hemi = new THREE.HemisphereLight(0xFFFDF5, 0x7EC876, 0.64);
    scene.add(hemi);
    const shadowRes = isTouchMobile ? 512 : 1024;
    shadowTexel = (SHADOW_HALF * 2) / shadowRes;
    sunLight = new THREE.DirectionalLight(0xFFF7E0, 0.60);
    sunLight.position.set(24, 42, 20);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.set(shadowRes, shadowRes);
    sunLight.shadow.camera.left = -SHADOW_HALF; sunLight.shadow.camera.right = SHADOW_HALF;
    sunLight.shadow.camera.top = SHADOW_HALF; sunLight.shadow.camera.bottom = -SHADOW_HALF;
    sunLight.shadow.camera.near = 5; sunLight.shadow.camera.far = 110;
    sunLight.shadow.bias = -0.0005;
    scene.add(sunLight);
    scene.add(sunLight.target);

    // Ocean (radius 185)
    const sea = new THREE.Mesh(
      new THREE.CircleGeometry(185, 64),
      new THREE.MeshStandardMaterial({ color:0x52C2FF, roughness:0.35 })
    );
    sea.rotation.x = -Math.PI/2; sea.position.y = -0.45; scene.add(sea);

    // Expanded sunny grassy island with pastel gouache grass texture
    const grassMat = makeTexturedMat(0x8BE07B, 'images/biomes/grass_tile.jpg', 26, 26, { roughness:0.9, loadedTint:0xA8D994 });
    const island = new THREE.Mesh(
      new THREE.CylinderGeometry(WORLD_R + 1.5, WORLD_R + 3.5, 0.9, 72),
      grassMat
    );
    island.position.y = -0.45; island.receiveShadow = true; scene.add(island);

    // Sandy beach ring (WORLD_R+1.5 .. WORLD_R+5.0)
    const beach = new THREE.Mesh(
      new THREE.RingGeometry(WORLD_R + 1.5, WORLD_R + 5.0, 72),
      new THREE.MeshStandardMaterial({ color:0xF8DF98, roughness:0.92 })
    );
    beach.rotation.x = -Math.PI/2; beach.position.y = -0.02; scene.add(beach);

    // Warm pastel biome patches across the expanded island
    const biomePatches = [
      { x:-48, z: 12, r:20, col:0x95E39F },
      { x: 46, z:-20, r:22, col:0xF7E4A6 },
      { x:  8, z: 54, r:22, col:0x98DC74 },
      { x: 30, z:-54, r:21, col:0x90DF96 },
      { x:-42, z: 50, r:19, col:0xA4E38E }
    ];
    biomePatches.forEach(bp=>{
      const m = new THREE.Mesh(
        new THREE.CircleGeometry(bp.r, 32),
        new THREE.MeshStandardMaterial({ color:bp.col, roughness:0.92 })
      );
      m.rotation.x = -Math.PI/2; m.position.set(bp.x, 0.01, bp.z); m.receiveShadow = true;
      scene.add(m);
    });

    // Center sunny plaza + outer ring road + radial paths (textured cobblestone walkway!)
    const pathMat = makeTexturedMat(0xF6E2A4, 'images/biomes/walkway_tile.jpg', 1, 12, { roughness:0.92, loadedTint:0xE2C896 });
    const plazaMat = makeTexturedMat(0xF9E9B7, 'images/biomes/walkway_tile.jpg', 3, 3, { roughness:0.92, loadedTint:0xE4CC9C });
    const plaza = new THREE.Mesh(new THREE.CircleGeometry(6.5, 32), plazaMat);
    plaza.rotation.x = -Math.PI/2; plaza.position.y = 0.025; plaza.receiveShadow = true; scene.add(plaza);

    const ringRoad = new THREE.Mesh(
      new THREE.RingGeometry(18.0, 20.6, 64),
      makeTexturedMat(0xF6E2A4, 'images/biomes/walkway_tile.jpg', 10, 10, { roughness:0.92, loadedTint:0xE2C896 })
    );
    ringRoad.rotation.x = -Math.PI/2; ringRoad.position.y = 0.02; ringRoad.receiveShadow = true; scene.add(ringRoad);

    [...PORTALS, ROCKET_PAD_POS].forEach(p=>{
      const len = Math.hypot(p.x, p.z);
      const ang = Math.atan2(p.x, p.z);
      const path = new THREE.Mesh(new THREE.PlaneGeometry(2.4, len), pathMat);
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

    // Reactive Spinning Windmill near northeast
    const wm = new THREE.Group();
    const wmBase = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.45, 4.2, 12), new THREE.MeshStandardMaterial({ color:0xFFF9F0, roughness:0.65 }));
    wmBase.position.y = 2.1; wmBase.castShadow = true; wm.add(wmBase);
    const wmTop = new THREE.Mesh(new THREE.ConeGeometry(1.18, 1.25, 12), new THREE.MeshStandardMaterial({ color:0x4D96FF }));
    wmTop.position.y = 4.75; wm.add(wmTop);
    windmillBlades = new THREE.Group();
    windmillBlades.position.set(0, 3.75, 1.15);
    const blGeo = new THREE.BoxGeometry(0.36, 2.4, 0.08);
    const blMatY = new THREE.MeshStandardMaterial({ color:0xFFD93D });
    const blMatR = new THREE.MeshStandardMaterial({ color:0xFF6B6B });
    for(let i=0;i<4;i++){
      const bl = new THREE.Mesh(blGeo, i%2 ? blMatY : blMatR);
      bl.position.y = 1.2;
      const piv = new THREE.Group(); piv.rotation.z = i*Math.PI/2; piv.add(bl);
      windmillBlades.add(piv);
    }
    wm.add(windmillBlades);
    wm.position.set(WINDMILL_POS.x, 0, WINDMILL_POS.z); wm.rotation.y = -0.5;
    scene.add(wm);

    // Shimmering Blue Lagoon + Wooden Bridge with Railings + Interactive Jumping Colorful Fish + Lily Pads
    const pond = new THREE.Mesh(
      new THREE.CircleGeometry(POND_POS.r, 40),
      new THREE.MeshStandardMaterial({ color:0x3DA6FF, roughness:0.22, metalness:0.15 })
    );
    pond.rotation.x = -Math.PI/2; pond.position.set(POND_POS.x, 0.035, POND_POS.z); scene.add(pond);

    const pondRim = new THREE.Mesh(
      new THREE.RingGeometry(POND_POS.r - 0.1, POND_POS.r + 0.85, 40),
      new THREE.MeshStandardMaterial({ color:0xF4DF9B, roughness:0.9 })
    );
    pondRim.rotation.x = -Math.PI/2; pondRim.position.set(POND_POS.x, 0.03, POND_POS.z); scene.add(pondRim);

    const padGeo = new THREE.CircleGeometry(0.85, 14, 0.3, Math.PI*1.85);
    const padMat = new THREE.MeshStandardMaterial({ color:0x3CB371, roughness:0.7 });
    const lotusGeo = new THREE.ConeGeometry(0.32, 0.36, 7);
    const lotusMat = new THREE.MeshStandardMaterial({ color:0xFF7EB6 });
    [[3.2,-2.6],[-3.6,2.8],[4.0,3.2],[-2.8,-3.8],[0.8,4.6]].forEach(([ox,oz], idx)=>{
      const pad = new THREE.Mesh(padGeo, padMat);
      pad.rotation.x = -Math.PI/2; pad.rotation.z = idx*1.4;
      pad.position.set(POND_POS.x + ox, 0.06, POND_POS.z + oz); scene.add(pad);
      if (idx % 2 === 0) {
        const lotus = new THREE.Mesh(lotusGeo, lotusMat);
        lotus.position.set(POND_POS.x + ox, 0.19, POND_POS.z + oz); scene.add(lotus);
      }
    });

    // Wooden Bridge with side railings
    const bridgeGroup = new THREE.Group();
    const bridgeWoodMat = new THREE.MeshStandardMaterial({ color:0xC98A52, roughness:0.8 });
    const bridgeRailMat = new THREE.MeshStandardMaterial({ color:0xE3AB72, roughness:0.78 });
    const bridgeDeck = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.24, 9.6), bridgeWoodMat);
    bridgeDeck.position.y = 0.16; bridgeGroup.add(bridgeDeck);
    [-1.28, 1.28].forEach(rx => {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 9.4), bridgeRailMat);
      rail.position.set(rx, 0.82, 0); bridgeGroup.add(rail);
      [-4.2, -1.4, 1.4, 4.2].forEach(rz => {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 0.78, 6), bridgeWoodMat);
        post.position.set(rx, 0.52, rz); bridgeGroup.add(post);
      });
    });
    bridgeGroup.position.set(POND_POS.x - 5.6, 0, POND_POS.z + 6.8);
    bridgeGroup.rotation.y = 0.6;
    scene.add(bridgeGroup);

    // 7 Interactive Colorful 3D Fish in the pond
    pondFishes = [];
    const fCols = [0xFF9F43, 0xFF6B8B, 0xFFD93D, 0x4CC38A, 0x9B72F2, 0xFF5252, 0x4D96FF];
    const fbGeo = new THREE.SphereGeometry(0.42, 10, 8);
    const ftGeo = new THREE.ConeGeometry(0.3, 0.48, 6);
    fCols.forEach((col, i)=>{
      const fg = new THREE.Group();
      const fMat = new THREE.MeshStandardMaterial({ color:col, roughness:0.35 });
      const fb = new THREE.Mesh(fbGeo, fMat);
      fb.scale.set(0.7, 0.85, 1.45); fg.add(fb);
      const ft = new THREE.Mesh(ftGeo, fMat);
      ft.rotation.x = Math.PI/2; ft.position.z = -0.62; fg.add(ft);
      const ang = (i / fCols.length) * Math.PI * 2;
      const rad = 2.6 + (i % 3) * 1.8;
      fg.position.set(POND_POS.x + Math.cos(ang)*rad, 0.16, POND_POS.z + Math.sin(ang)*rad);
      scene.add(fg);
      pondFishes.push({ mesh:fg, ang, rad, spd:0.7 + (i%3)*0.24, jumpT:0 });
    });

    // Crocodile Swamp (Rawa-Rawa + Instanced Reeds & Cattails + Mossy Log + 3 Buaya)
    const swamp = new THREE.Mesh(
      new THREE.CircleGeometry(SWAMP_POS.r, 36),
      new THREE.MeshStandardMaterial({ color:0x3A7D56, roughness:0.45 })
    );
    swamp.rotation.x = -Math.PI/2; swamp.position.set(SWAMP_POS.x, 0.036, SWAMP_POS.z); scene.add(swamp);
    const swampMud = new THREE.Mesh(
      new THREE.RingGeometry(SWAMP_POS.r - 0.15, SWAMP_POS.r + 1.1, 36),
      new THREE.MeshStandardMaterial({ color:0x7B6342, roughness:0.95 })
    );
    swampMud.rotation.x = -Math.PI/2; swampMud.position.set(SWAMP_POS.x, 0.03, SWAMP_POS.z); scene.add(swampMud);
    const reedCount = 20;
    const reedInst = new THREE.InstancedMesh(
      new THREE.CylinderGeometry(0.06, 0.09, 1.55, 6),
      new THREE.MeshStandardMaterial({ color:0x2E6B3E }),
      reedCount
    );
    const cattailInst = new THREE.InstancedMesh(
      new THREE.CylinderGeometry(0.1, 0.1, 0.42, 6),
      new THREE.MeshStandardMaterial({ color:0x6E4226 }),
      reedCount
    );
    for (let i = 0; i < reedCount; i++) {
      const ra = (i / reedCount) * Math.PI * 2;
      const rx = SWAMP_POS.x + Math.cos(ra) * (SWAMP_POS.r + 0.42);
      const rz = SWAMP_POS.z + Math.sin(ra) * (SWAMP_POS.r + 0.42);
      _dummy.position.set(rx, 0.78, rz); _dummy.rotation.set(0, 0, 0); _dummy.scale.set(1, 1, 1);
      _dummy.updateMatrix(); reedInst.setMatrixAt(i, _dummy.matrix);
      _dummy.position.set(rx, 1.48, rz);
      _dummy.updateMatrix(); cattailInst.setMatrixAt(i, _dummy.matrix);
    }
    reedInst.instanceMatrix.needsUpdate = true;
    cattailInst.instanceMatrix.needsUpdate = true;
    scene.add(reedInst);
    scene.add(cattailInst);
    const mossyLog = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32, 0.38, 3.2, 8),
      new THREE.MeshStandardMaterial({ color:0x6A5036, roughness:0.92 })
    );
    mossyLog.rotation.z = Math.PI/2; mossyLog.rotation.y = 0.5;
    mossyLog.position.set(SWAMP_POS.x + 6.4, 0.28, SWAMP_POS.z - 5.8);
    scene.add(mossyLog);
    const warnSign = new THREE.Sprite(new THREE.SpriteMaterial({ map:makeBadgeTex('⚠️', '#FFD93D', false), transparent:true }));
    warnSign.scale.set(2.1, 2.1, 1); warnSign.position.set(SWAMP_POS.x + 7.2, 2.5, SWAMP_POS.z + 4.2); scene.add(warnSign);

    // 3 Patrolling 3D Crocodiles in the Swamp
    crocs = [];
    const cMat = new THREE.MeshStandardMaterial({ color:0x2E8B57, roughness:0.6 });
    const cBelly = new THREE.MeshStandardMaterial({ color:0x7FD18E, roughness:0.7 });
    const cEyeM = new THREE.MeshBasicMaterial({ color:0xFFD93D });
    for (let i = 0; i < 3; i++) {
      const cg = new THREE.Group();
      const cb = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.42, 2.0), cMat);
      cb.position.y = 0.24; cg.add(cb);
      const snout = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.28, 1.1), cMat);
      snout.position.set(0, 0.22, 1.45); cg.add(snout);
      const tail = new THREE.Mesh(new THREE.ConeGeometry(0.36, 1.5, 6), cMat);
      tail.rotation.x = -Math.PI/2; tail.position.set(0, 0.22, -1.65); cg.add(tail);
      [-0.22, 0.22].forEach(ex=>{
        const eye = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), cEyeM);
        eye.position.set(ex, 0.5, 0.78); cg.add(eye);
      });
      const teeth = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.08, 0.7), cBelly);
      teeth.position.set(0, 0.14, 1.45); cg.add(teeth);
      const csp = new THREE.Sprite(new THREE.SpriteMaterial({ map:makeBadgeTex('🐊', '#2E8B57', false), transparent:true }));
      csp.scale.set(1.15, 1.15, 1); csp.position.y = 1.45; cg.add(csp);
      scene.add(cg);
      crocs.push({ mesh:cg, ang:i*(Math.PI*2/3), rad:2.8 + i*1.55, spd:0.48 + i*0.16, snapT:0 });
    }

    // Expanded Jalan Raya (width 176, vehicles loop [-86, 86], Zebra Cross at x = 0)
    const roadLen = ROAD_HALF_LEN * 2;
    const road = new THREE.Mesh(
      new THREE.PlaneGeometry(roadLen, ROAD_HALF_W * 2),
      new THREE.MeshStandardMaterial({ color:0x3C4252, roughness:0.85 })
    );
    road.rotation.x = -Math.PI/2; road.position.set(0, 0.04, ROAD_Z); road.receiveShadow = true; scene.add(road);

    const curbMat = new THREE.MeshStandardMaterial({ color:0xD9DCE6 });
    [-ROAD_HALF_W - 0.22, ROAD_HALF_W + 0.22].forEach(dz=>{
      const curb = new THREE.Mesh(new THREE.BoxGeometry(roadLen, 0.1, 0.44), curbMat);
      curb.position.set(0, 0.05, ROAD_Z + dz); scene.add(curb);
    });

    // Instanced road dashes & Zebra Cross stripes (1 draw call!)
    const stripeSpecs = [];
    for (let dx = -82; dx <= 82; dx += 4.0) {
      if (Math.abs(dx) < 4.0) continue;
      stripeSpecs.push({ x: dx, z: ROAD_Z, sx: 1.8, sz: 0.2 });
    }
    for (let iz = -2.0; iz <= 2.01; iz += 0.8) {
      stripeSpecs.push({ x: 0, z: ROAD_Z + iz, sx: 4.4, sz: 0.44 });
    }
    const stripeInst = new THREE.InstancedMesh(
      new THREE.PlaneGeometry(1, 1),
      new THREE.MeshBasicMaterial({ color:0xFFFFFF }),
      stripeSpecs.length
    );
    stripeSpecs.forEach((st, idx) => {
      _dummy.position.set(st.x, 0.055, st.z);
      _dummy.rotation.set(-Math.PI/2, 0, 0);
      _dummy.scale.set(st.sx, st.sz, 1);
      _dummy.updateMatrix();
      stripeInst.setMatrixAt(idx, _dummy.matrix);
    });
    stripeInst.instanceMatrix.needsUpdate = true;
    scene.add(stripeInst);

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
    tlGroup.position.set(3.4, 0, ROAD_Z - ROAD_HALF_W - 0.7); scene.add(tlGroup);

    // Colorful Cars & Motorcycles patrolling the expanded road [-86, 86]
    vehicles = [];
    const vehDefs = [
      { kind:'car',  col:0xFF5252, dir: 1, lane: ROAD_Z - 1.15, x:-64, spd:5.8, emo:'🚗' },
      { kind:'moto', col:0xFF9F43, dir: 1, lane: ROAD_Z - 1.15, x:-14, spd:7.0, emo:'🏍️' },
      { kind:'car',  col:0xFFD93D, dir: 1, lane: ROAD_Z - 1.15, x: 38, spd:5.2, emo:'🚕' },
      { kind:'car',  col:0x4D96FF, dir:-1, lane: ROAD_Z + 1.15, x: 62, spd:5.8, emo:'🚙' },
      { kind:'moto', col:0x2EC4B6, dir:-1, lane: ROAD_Z + 1.15, x: 10, spd:7.2, emo:'🛵' },
      { kind:'car',  col:0x9B72F2, dir:-1, lane: ROAD_Z + 1.15, x:-42, spd:5.4, emo:'🚐' }
    ];
    const wheelMat = new THREE.MeshStandardMaterial({ color:0x222233, roughness:0.9 });
    const carWheelGeo = new THREE.CylinderGeometry(0.28,0.28,0.18,10);
    const motoWheelGeo = new THREE.CylinderGeometry(0.26,0.26,0.14,10);
    const cabMat = new THREE.MeshStandardMaterial({ color:0xE3F4FF, roughness:0.2 });
    const riderMat = new THREE.MeshStandardMaterial({ color:0xFFFFFF });
    vehDefs.forEach(vd=>{
      const vg = new THREE.Group();
      const vMat = new THREE.MeshStandardMaterial({ color:vd.col, roughness:0.35 });
      if (vd.kind === 'car') {
        const body = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.68, 1.2), vMat);
        body.position.y = 0.52; body.castShadow = true; vg.add(body);
        const cab = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.54, 1.0), cabMat);
        cab.position.set(-0.1, 1.08, 0); vg.add(cab);
        [[-0.68,-0.6],[0.68,-0.6],[-0.68,0.6],[0.68,0.6]].forEach(([wx,wz])=>{
          const wh = new THREE.Mesh(carWheelGeo, wheelMat);
          wh.rotation.x = Math.PI/2; wh.position.set(wx, 0.28, wz); vg.add(wh);
        });
      } else {
        const body = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.45, 0.48), vMat);
        body.position.y = 0.45; body.castShadow = true; vg.add(body);
        const rider = new THREE.Mesh(new THREE.SphereGeometry(0.26, 8, 8), riderMat);
        rider.position.set(-0.08, 1.05, 0); vg.add(rider);
        [-0.48, 0.48].forEach(wx=>{
          const wh = new THREE.Mesh(motoWheelGeo, wheelMat);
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
    const balBall = new THREE.Mesh(new THREE.SphereGeometry(2.5, 16, 14), new THREE.MeshStandardMaterial({ color:0xFF6B6B, roughness:0.45 }));
    balBall.position.y = 9.2; balloonGroup.add(balBall);
    const balStripe = new THREE.Mesh(new THREE.TorusGeometry(2.46, 0.24, 10, 24), new THREE.MeshStandardMaterial({ color:0xFFD93D }));
    balStripe.rotation.x = Math.PI/2; balStripe.position.y = 9.2; balloonGroup.add(balStripe);
    const basket = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.8, 1.0), new THREE.MeshStandardMaterial({ color:0xC98A52 }));
    basket.position.y = 5.6; balloonGroup.add(basket);
    balloonGroup.position.set(14, 0, -52);
    scene.add(balloonGroup);

    // Giant 7-Band Glowing Rainbow Arch + Fluffy Clouds (16u clear of huruf portal!)
    rainbowGroup = new THREE.Group();
    rainbowMats = [];
    [0xFF5252, 0xFF9F43, 0xFFD93D, 0x4CC38A, 0x2EC4B6, 0x4D96FF, 0x9B72F2].forEach((col, i)=>{
      const mat = new THREE.MeshStandardMaterial({
        color:col, emissive:col, emissiveIntensity:0.22, roughness:0.32
      });
      rainbowMats.push(mat);
      const arc = new THREE.Mesh(new THREE.TorusGeometry(9.6 - i*0.38, 0.24, 10, 44, Math.PI), mat);
      rainbowGroup.add(arc);
    });
    const rbCloudMat = new THREE.MeshStandardMaterial({ color:0xFFFFFF, emissive:0xFFF5D6, emissiveIntensity:0.12, roughness:0.8 });
    [-9.4, 9.4].forEach(cx => {
      [0, -0.85, 0.85].forEach((ox, idx) => {
        const puff = new THREE.Mesh(new THREE.SphereGeometry(idx===0?1.6:1.1, 10, 8), rbCloudMat);
        puff.position.set(cx + ox, idx===0?0.7:0.4, 0);
        rainbowGroup.add(puff);
      });
    });
    rainbowGroup.position.set(RAINBOW_POS.x, 0, RAINBOW_POS.z);
    scene.add(rainbowGroup);

    // 44 Fluffy Trees & Giant Lollipop Candy Trees spaced cleanly across the expanded island (shared geos/mats!)
    const trunkMat = new THREE.MeshStandardMaterial({ color:0xB8734B, roughness:0.9 });
    const candyTrunkMat = new THREE.MeshStandardMaterial({ color:0xFFFFFF, roughness:0.6 });
    const leafMats = [0x4CC38A, 0x3BB273, 0x66D68B].map(c => new THREE.MeshStandardMaterial({ color:c, roughness:0.75 }));
    const leafTopMat = new THREE.MeshStandardMaterial({ color:0x8BE897, roughness:0.75 });
    const candyMats = [0xFF7EB6, 0x9B72F2, 0xFFD93D, 0x4D96FF].map(c => new THREE.MeshStandardMaterial({ color:c, roughness:0.35 }));
    const trGeoNorm = new THREE.CylinderGeometry(0.28, 0.4, 1.8, 8);
    const trGeoCandy = new THREE.CylinderGeometry(0.26, 0.38, 2.4, 8);
    const popGeo = new THREE.SphereGeometry(1.3, 12, 10);
    const top1Geo = new THREE.SphereGeometry(1.35, 12, 10);
    const top2Geo = new THREE.SphereGeometry(0.88, 10, 8);
    const treeCoords = [
      [-14,-82],[16,-80],[30,-74],[56,-60],[72,-46],[80,-34],[82,-8],[80,12],
      [78,38],[68,60],[50,72],[26,78],[-24,78],[-48,70],[-70,56],[-80,40],
      [-82,18],[-82,-6],[-80,-36],[-72,-56],[-56,-72],[-32,-80],[18,-48],[34,-46],
      [62,-10],[60,16],[44,18],[24,18],[-24,18],[-42,18],[-46,42],[-22,48],
      [22,48],[42,64],[18,62],[-16,58],[-52,38],[-64,-8],[52,-42],[28,-24],
      [-26,42],[12,-34],[66,-36],[-74,22]
    ];
    treeCoords.forEach(([tx, tz], i)=>{
      const t = new THREE.Group();
      const isCandy = tx < -30 && tz > 16;
      const trunk = new THREE.Mesh(isCandy ? trGeoCandy : trGeoNorm, isCandy ? candyTrunkMat : trunkMat);
      trunk.position.y = isCandy ? 1.2 : 0.9; t.add(trunk);
      if (isCandy) {
        const pop = new THREE.Mesh(popGeo, candyMats[i % 4]);
        pop.position.y = 2.85; pop.castShadow = true; t.add(pop);
      } else {
        const top1 = new THREE.Mesh(top1Geo, leafMats[i % 3]);
        top1.position.y = 2.4; top1.castShadow = true; t.add(top1);
        const top2 = new THREE.Mesh(top2Geo, leafTopMat);
        top2.position.set(0.45, 3.05, 0.25); t.add(top2);
      }
      t.position.set(tx, 0, tz);
      t.userData = { ph: Math.random()*6.28 };
      scene.add(t);
      trees.push(t);
    });

    // 130 Two-Part Flowers (blossom + leaf base) in just 2 InstancedMesh draw calls!
    const flCols = [0xFF7EB6, 0xFFD93D, 0xFF6B6B, 0x9B72F2, 0xFFFFFF, 0x4D96FF];
    const flSpots = [];
    let flTries = 0;
    while (flSpots.length < 130 && flTries < 650) {
      flTries++;
      const ang = Math.random() * Math.PI * 2;
      const rad = 8 + Math.random() * (WORLD_R - 11);
      const fx = Math.cos(ang) * rad, fz = Math.sin(ang) * rad;
      if (Math.abs(fz - ROAD_Z) < ROAD_HALF_W + 2.0) continue;
      if (Math.hypot(fx - ZOO_POS.x, fz - ZOO_POS.z) < ZOO_POS.r + 1.8) continue;
      if (Math.hypot(fx - POND_POS.x, fz - POND_POS.z) < POND_POS.r + 1.8) continue;
      if (Math.hypot(fx - SWAMP_POS.x, fz - SWAMP_POS.z) < SWAMP_POS.r + 1.8) continue;
      if (Math.hypot(fx - HOUSE_POS.x, fz - HOUSE_POS.z) < 5.5) continue;
      if (Math.hypot(fx - ROCKET_PAD_POS.x, fz - ROCKET_PAD_POS.z) < 7.5) continue;
      flSpots.push({ x: fx, z: fz, col: flCols[flSpots.length % flCols.length] });
    }
    if (flSpots.length) {
      const flLeafInst = new THREE.InstancedMesh(
        new THREE.CylinderGeometry(0.32, 0.24, 0.08, 6),
        new THREE.MeshStandardMaterial({ color:0x4EC96B, roughness:0.8 }),
        flSpots.length
      );
      const flCapInst = new THREE.InstancedMesh(
        new THREE.SphereGeometry(0.24, 7, 5),
        new THREE.MeshStandardMaterial({ color:0xFFFFFF, roughness:0.55 }),
        flSpots.length
      );
      flSpots.forEach((fs, idx) => {
        _dummy.position.set(fs.x, 0.06, fs.z); _dummy.rotation.set(0, 0, 0); _dummy.scale.set(1, 1, 1);
        _dummy.updateMatrix(); flLeafInst.setMatrixAt(idx, _dummy.matrix);
        _dummy.position.set(fs.x, 0.16, fs.z); _dummy.scale.set(1, 0.55, 1);
        _dummy.updateMatrix(); flCapInst.setMatrixAt(idx, _dummy.matrix);
        flCapInst.setColorAt(idx, _tmpCol.setHex(fs.col));
      });
      flLeafInst.instanceMatrix.needsUpdate = true;
      flCapInst.instanceMatrix.needsUpdate = true;
      if (flCapInst.instanceColor) flCapInst.instanceColor.needsUpdate = true;
      scene.add(flLeafInst);
      scene.add(flCapInst);
    }

    // Floating puffy clouds high in sky
    clouds = [];
    const cloudMat = new THREE.MeshStandardMaterial({ color:0xFFFFFF, roughness:0.9 });
    const clBigGeo = new THREE.SphereGeometry(1.5, 10, 8);
    const clSmGeo = new THREE.SphereGeometry(1.1, 8, 8);
    for(let i=0;i<14;i++){
      const cl = new THREE.Group();
      [[-1.2,0,0,false],[0,0.38,0,true],[1.25,0,0,false]].forEach(([x,y,z,big])=>{
        const s = new THREE.Mesh(big ? clBigGeo : clSmGeo, cloudMat);
        s.position.set(x,y,z); cl.add(s);
      });
      cl.position.set((Math.random()-0.5)*160, 18+Math.random()*6, (Math.random()-0.5)*150);
      cl.userData = { spd: 0.55 + Math.random()*0.65 };
      scene.add(cl);
      clouds.push(cl);
    }

    // Butterflies
    butterflies = [];
    const bfGeo = new THREE.OctahedronGeometry(0.28, 0);
    for(let i=0;i<16;i++){
      const b = new THREE.Mesh(
        bfGeo,
        new THREE.MeshStandardMaterial({ color:flCols[i%flCols.length], emissive:0xFFFFFF, emissiveIntensity:0.25 })
      );
      b.userData = { cx:(Math.random()-0.5)*120, cz:(Math.random()-0.5)*120, ph:i*1.1, r:2.8+Math.random()*3.2 };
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

    // Hoisted shared particle & effect geometries + materials + zero-GC object pools
    octGeo = new THREE.OctahedronGeometry(0.24, 0);
    sphGeo = new THREE.SphereGeometry(0.18, 8, 8);
    ringGeo = new THREE.RingGeometry(0.4, 0.85, 28);
    dustGeo = new THREE.SphereGeometry(0.22, 8, 8);
    orbBaseGeo = new THREE.CircleGeometry(0.75, 20);
    burstMats = [0xFFD93D, 0xFF6B6B, 0x4CC38A, 0x4D96FF, 0xFF7EB6, 0x9B72F2].map(col =>
      new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.35 })
    );
    particlePool = [];
    for (let i = 0; i < 132; i++) {
      const m = new THREE.Mesh(i % 2 === 0 ? octGeo : sphGeo, burstMats[i % burstMats.length]);
      m.visible = false;
      scene.add(m);
      particlePool.push(m);
    }
    shockwavePool = [];
    for (let i = 0; i < 12; i++) {
      const m = new THREE.Mesh(
        ringGeo,
        new THREE.MeshBasicMaterial({ color:0xFFD93D, side:THREE.DoubleSide, transparent:true, opacity:0.95 })
      );
      m.rotation.x = -Math.PI/2;
      m.visible = false;
      scene.add(m);
      shockwavePool.push(m);
    }
    dustPool = [];
    for (let i = 0; i < 16; i++) {
      const m = new THREE.Mesh(
        dustGeo,
        new THREE.MeshBasicMaterial({ color:0xFFFDF5, transparent:true, opacity:0.65 })
      );
      m.visible = false;
      scene.add(m);
      dustPool.push(m);
    }
  }

  /* 3D Cartoonic Particle Explosion + Expanding Shockwave Ring (Zero-Allocation Pool) */
  function spawnBurst3D(x, z){
    if (!mode3D || !scene) return;
    for(let i=0;i<22;i++){
      if (!particlePool.length) break;
      const m = particlePool.pop();
      m.position.set(x, 1.2, z);
      m.rotation.set(0, 0, 0);
      m.scale.setScalar(1);
      m.visible = true;
      const ang = (i/22)*Math.PI*2 + Math.random()*0.4;
      const spd = 3.2 + Math.random()*4.2;
      particles.push({
        mesh:m, vx:Math.cos(ang)*spd, vy:4.5+Math.random()*4.5, vz:Math.sin(ang)*spd,
        life:0.95+Math.random()*0.35, maxLife:1.2
      });
    }
    if (shockwavePool.length) {
      const ring = shockwavePool.pop();
      ring.position.set(x, 0.14, z);
      ring.scale.setScalar(1);
      ring.material.opacity = 0.95;
      ring.visible = true;
      shockwaves.push({ mesh:ring, life:0.65, maxLife:0.65 });
    }
  }

  function spawnDust3D(x, z){
    if (!mode3D || !scene || !dustPool.length) return;
    const m = dustPool.pop();
    m.position.set(x+(Math.random()-0.5)*0.4, 0.2, z+(Math.random()-0.5)*0.4);
    m.scale.setScalar(0.8);
    m.material.opacity = 0.65;
    m.visible = true;
    dustPuffs.push({ mesh:m, life:0.45, maxLife:0.45 });
  }

  function spawnOrbs(){
    if (mode3D && scene) {
      orbs.forEach(o=>{
        if (!o.mesh) return;
        scene.remove(o.mesh);
        o.mesh.traverse(ch=>{
          // Keep cached _badgeTexCache textures & shared orbBaseGeo alive!
          if (ch.material) ch.material.dispose();
        });
      });
    }
    orbs = [];
    const chosen = hooks.pickAdventureLetters(12);
    missionL = chosen[0];
    hooks.onMissionChange(missionL);

    const spots = [
      [-8, 16], [12, -10], [-26, 2], [22, 8], [-12, 46], [16, 46],
      [0, -34], [0, 52], [32, -8], [36, 16], [-32, 20], [26, -46]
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
          orbBaseGeo,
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

  function angleDiff(a, b){
    let d = a - b;
    while (d > Math.PI) d -= Math.PI * 2;
    while (d < -Math.PI) d += Math.PI * 2;
    return d;
  }

  function isOnPondBridge(x, z){
    const bx = POND_POS.x - 5.6, bz = POND_POS.z + 6.8;
    const dx = x - bx, dz = z - bz;
    const c = Math.cos(-0.6), s = Math.sin(-0.6);
    const lx = dx * c - dz * s;
    const lz = dx * s + dz * c;
    return Math.abs(lx) < 1.55 && Math.abs(lz) < 5.0;
  }

  // Solid, impassable fence & structure collision resolver (smooth sliding push-out)
  function resolveWorldCollisions(x, z, r){
    let cx = x, cz = z;

    // 1. All 8 Zoo Animal Enclosures — solid 360° circular fences
    for (let i = 0; i < enclosureColliders.length; i++) {
      const enc = enclosureColliders[i];
      const dx = cx - enc.x, dz = cz - enc.z;
      const d = Math.hypot(dx, dz);
      const minR = enc.r + r;
      if (d < minR) {
        const nx = d > 0.001 ? dx / d : Math.cos(enc.faceAng);
        const nz = d > 0.001 ? dz / d : Math.sin(enc.faceAng);
        cx = enc.x + nx * minR;
        cz = enc.z + nz * minR;
      }
    }

    // 2. Outer Zoo Perimeter Fence — solid circular wall EXCEPT at wide SE Arch Gate
    const zdx = cx - ZOO_POS.x, zdz = cz - ZOO_POS.z;
    const zd = Math.hypot(zdx, zdz);
    const wallThick = 0.78;
    if (Math.abs(zd - ZOO_POS.r) < wallThick) {
      const ang = Math.atan2(zdz, zdx);
      if (Math.abs(angleDiff(ang, ZOO_GATE_ANG)) >= ZOO_GATE_HALF) {
        const targetR = zd < ZOO_POS.r ? (ZOO_POS.r - wallThick) : (ZOO_POS.r + wallThick);
        const nx = zd > 0.001 ? zdx / zd : 1;
        const nz = zd > 0.001 ? zdz / zd : 0;
        cx = ZOO_POS.x + nx * targetR;
        cz = ZOO_POS.z + nz * targetR;
      }
    }

    // 3. Zoo Arch Gate Pillars
    for (let i = 0; i < gatePillars.length; i++) {
      const p = gatePillars[i];
      const dx = cx - p.x, dz = cz - p.z;
      const d = Math.hypot(dx, dz);
      const minR = p.r + r;
      if (d < minR && d > 0.001) {
        cx = p.x + (dx / d) * minR;
        cz = p.z + (dz / d) * minR;
      }
    }

    // 4. Central Zoo Fountain
    {
      const dx = cx - ZOO_POS.x, dz = cz - ZOO_POS.z;
      const d = Math.hypot(dx, dz);
      const minR = 3.25 + r;
      if (d < minR && d > 0.001) {
        cx = ZOO_POS.x + (dx / d) * minR;
        cz = ZOO_POS.z + (dz / d) * minR;
      }
    }

    // 5. House body (keeps front welcome mat / door freely approachable)
    {
      const dx = cx - HOUSE_POS.x, dz = cz - HOUSE_POS.z;
      const d = Math.hypot(dx, dz);
      const minR = 2.45 + r;
      if (d < minR && d > 0.001) {
        cx = HOUSE_POS.x + (dx / d) * minR;
        cz = HOUSE_POS.z + (dz / d) * minR;
      }
    }

    // 6. Deep Pond water (shore wading & wooden bridge stay walkable!)
    if (!isOnPondBridge(cx, cz)) {
      const dx = cx - POND_POS.x, dz = cz - POND_POS.z;
      const d = Math.hypot(dx, dz);
      const minR = POND_POS.r - 2.2;
      if (d < minR && d > 0.001) {
        cx = POND_POS.x + (dx / d) * minR;
        cz = POND_POS.z + (dz / d) * minR;
      }
    }

    // 7. Outer Island Boundary
    const rad = Math.hypot(cx, cz);
    if (rad > WORLD_R - 0.8) {
      cx *= (WORLD_R - 0.8) / rad;
      cz *= (WORLD_R - 0.8) / rad;
    }
    return { x: cx, z: cz };
  }

  function applyTapTarget(wx, wz){
    pendingFenceGreet = null;
    let tx = wx, tz = wz;
    const dist = Math.hypot(tx, tz);
    if (dist > WORLD_R - 1.0) { tx *= (WORLD_R - 1.0)/dist; tz *= (WORLD_R - 1.0)/dist; }

    // Smart Tap-to-View: if toddler taps INSIDE any animal enclosure, redirect smoothly to exterior viewing spot!
    for (let i = 0; i < enclosureColliders.length; i++) {
      const enc = enclosureColliders[i];
      const d = Math.hypot(tx - enc.x, tz - enc.z);
      if (d < enc.r + 0.9) {
        const dx = ale.x - enc.x, dz = ale.z - enc.z;
        const da = Math.hypot(dx, dz);
        if (da > 0.5 && da < enc.r + 6.5) {
          tx = enc.x + (dx / da) * (enc.r + 1.15);
          tz = enc.z + (dz / da) * (enc.r + 1.15);
        } else {
          tx = enc.viewX;
          tz = enc.viewZ;
        }
        pendingFenceGreet = enc.animalDef.kind;
        break;
      }
    }

    // Push tap targets out of solid fountain / house core so Ale never scrapes walls
    const res = resolveWorldCollisions(tx, tz, 0.7);
    ale.tx = res.x; ale.tz = res.z;
    if (targetRing) { targetRing.position.set(res.x, 0.08, res.z); targetRing.visible = true; }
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
        applyTapTarget(_hitVec.x, _hitVec.z);
      }
    } else if (fbCanvas) {
      const scale = Math.min(r.width, r.height) / 26;
      const wx = ale.x + (e.clientX - r.left - r.width/2) / scale;
      const wz = ale.z + (e.clientY - r.top - r.height/2) / (scale * 0.78);
      applyTapTarget(wx, wz);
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
      if (rainGroup && rainInstMesh && mode3D) {
        rainGroup.position.set(ale.x, 0, ale.z);
        for (let i = 0; i < rainDrops.length; i++) {
          const rd = rainDrops[i];
          rd.y -= rd.spd * dt;
          if (rd.y < 0.2) {
            rd.y = 16 + Math.random() * 6;
            rd.x = (Math.random() - 0.5) * 38;
            rd.z = (Math.random() - 0.5) * 38;
          }
          _dummy.position.set(rd.x, rd.y, rd.z);
          _dummy.rotation.set(0, 0, 0.08);
          _dummy.scale.set(1, 1, 1);
          _dummy.updateMatrix();
          rainInstMesh.setMatrixAt(i, _dummy.matrix);
        }
        rainInstMesh.instanceMatrix.needsUpdate = true;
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
      const speed = ale.boostT > 0 ? 12.5 : 8.8;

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

      const resolved = resolveWorldCollisions(ale.x + ale.vx * dt, ale.z + ale.vz * dt, 0.65);
      ale.x = resolved.x;
      ale.z = resolved.z;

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

    // Zoo Park entrance visit check (cleanly right at the Grand Zoo Arch Gate!)
    if (!uiBusy && zooVisitCd <= 0) {
      const dGate = Math.hypot(ale.x - ZOO_GATE_POS.x, ale.z - ZOO_GATE_POS.z);
      if (dGate < 5.0) {
        zooVisitCd = 55.0;
        spawnBurst3D(ZOO_GATE_POS.x, ZOO_GATE_POS.z);
        showFloatMsg('🦁 Selamat datang di Taman Zoo! 🐘');
        hooks.onEnterZoo && hooks.onEnterZoo();
      }
    }

    // Reactive Windmill spin-up when Ale walks near
    if (windmillSparkCd > 0) windmillSparkCd -= dt;
    if (windmillBoostT > 0) windmillBoostT = Math.max(0, windmillBoostT - dt);
    if (!blocked && Math.hypot(ale.x - WINDMILL_POS.x, ale.z - WINDMILL_POS.z) < 5.2) {
      windmillBoostT = 3.2;
      if (windmillSparkCd <= 0) {
        windmillSparkCd = 6.0;
        spawnBurst3D(WINDMILL_POS.x, WINDMILL_POS.z);
        showFloatMsg('🌬️ Wuuush! Kincir Angin! ✨');
      }
    }

    // Interactive Giant Rainbow Arch (0, -62 — 16u clear of huruf portal!)
    if (rainbowVisitCd > 0) rainbowVisitCd -= dt;
    if (!blocked && !uiBusy && rainbowVisitCd <= 0) {
      if (Math.abs(ale.x - RAINBOW_POS.x) < 9.0 && Math.abs(ale.z - RAINBOW_POS.z) < 4.5) {
        rainbowVisitCd = 28.0;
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
      if (a.hopT > 0) a.hopT = Math.max(0, a.hopT - dt * 2.4);
      if (a.reactT > 0) a.reactT = Math.max(0, a.reactT - dt * 0.85);
      const dAle = a.def.inZoo
        ? Math.hypot(ale.x - a.homeX, ale.z - a.homeZ)
        : Math.hypot(ale.x - a.x, ale.z - a.z);

      const greetDist = a.def.inZoo ? ((a.def.encR || ZOO_ENC_R) + 2.2) : 3.2;
      const isTapTarget = a.def.inZoo && pendingFenceGreet === a.def.kind && dAle < greetDist + 0.6;
      if (!blocked && (dAle < greetDist || isTapTarget) && (a.followT <= 0 && a.followCd <= 0 || isTapTarget)) {
        if (isTapTarget) pendingFenceGreet = null;
        a.followT = a.def.inZoo ? 1.8 : 2.2;
        a.followCd = a.def.inZoo ? 6.5 : 5.0;
        a.hopT = 1;
        a.reactT = 1;
        if (!uiBusy && (a.cooldown <= 0 || isTapTarget)) {
          a.cooldown = 6.0;
          spawnBurst3D(a.x, a.z);
          if (globalAnimalSayCd <= 0 || isTapTarget) {
            globalAnimalSayCd = 3.2;
            showFloatMsg(`${a.def.emo} ${a.def.name}!`);
            hooks.onGreetAnimal(a.def, { allowPopup: isTapTarget || !a.def.inZoo || dAle < (a.def.encR || ZOO_ENC_R) + 1.5 });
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
      } else if (a.def.inZoo) {
        if (a.followT > 0) a.followT = Math.max(0, a.followT - dt);
        // Strictly clamp roaming inside fence radius (kr - bodyR - 0.85) so animals NEVER clip fences!
        const maxRoam = Math.max(1.0, (a.def.encR || ZOO_ENC_R) - (a.def.bodyR || 1.0) - 0.85);
        if (a.reactT > 0.15) {
          // Turn warmly toward Ale at the fence without leaving enclosure
          const angToAle = Math.atan2(ale.z - a.homeZ, ale.x - a.homeX);
          tx = a.homeX + Math.cos(angToAle) * (maxRoam * 0.68);
          tz = a.homeZ + Math.sin(angToAle) * (maxRoam * 0.68);
          spd = 2.6;
        } else {
          tx = a.homeX + Math.cos(clockT * 0.45 + a.ph) * maxRoam * 0.72;
          tz = a.homeZ + Math.sin(clockT * 0.45 + a.ph) * maxRoam * 0.72;
          spd = 1.6;
        }
      } else {
        if (a.followT > 0) a.followT = Math.max(0, a.followT - dt);
        const roamR = 2.6;
        tx = a.homeX + Math.cos(clockT * 0.55 + a.ph) * roamR;
        tz = a.homeZ + Math.sin(clockT * 0.55 + a.ph) * roamR;
        spd = 2.4;
      }

      const dx = tx - a.x, dz = tz - a.z;
      const dist = Math.hypot(dx, dz);
      if (dist > 0.15) {
        const step = Math.min(dist, spd * dt);
        a.x += (dx / dist) * step;
        a.z += (dz / dist) * step;
        a.mesh.rotation.y = Math.atan2(dx, dz);
      } else if (a.def.inZoo && a.reactT > 0) {
        a.mesh.rotation.y = Math.atan2(ale.x - a.x, ale.z - a.z);
      }

      // Species-specific 3D signature greeting animations!
      const rt = a.reactT;
      let extraY = Math.sin(a.hopT * Math.PI) * (a.def.kind === 'cicak' ? 0.55 : 0.85);
      a.mesh.rotation.z = 0;
      if (rt > 0) {
        const sWave = Math.sin(rt * Math.PI * 3);
        if (a.def.kind === 'elephant' && a.parts.trunkGroup) {
          a.parts.trunkGroup.rotation.x = -Math.sin(rt * Math.PI) * 0.85;
        } else if (a.def.kind === 'giraffe' && a.parts.neckGroup) {
          a.parts.neckGroup.rotation.x = Math.sin(rt * Math.PI) * 0.42;
        } else if (a.def.kind === 'lion' && a.parts.maneGroup) {
          a.parts.maneGroup.rotation.z = sWave * 0.22;
          extraY = Math.abs(Math.sin(rt * Math.PI * 2)) * 0.95;
        } else if (a.def.kind === 'panda' && a.parts.head) {
          a.parts.head.rotation.z = sWave * 0.25;
        } else if (a.def.kind === 'penguin') {
          a.mesh.rotation.z = sWave * 0.28;
          if (a.parts.wings) {
            a.parts.wings[0].rotation.z = 0.35 + Math.abs(sWave) * 0.5;
            a.parts.wings[1].rotation.z = -0.35 - Math.abs(sWave) * 0.5;
          }
        } else if (a.def.kind === 'flamingo') {
          a.mesh.rotation.y += dt * 7.5;
          extraY = Math.sin(rt * Math.PI) * 0.45;
        } else if (a.def.kind === 'monkey') {
          extraY = Math.abs(Math.sin(rt * Math.PI * 2)) * 1.35;
          a.mesh.rotation.y += dt * 8.0;
        } else if (a.def.kind === 'zebra') {
          extraY = Math.abs(Math.sin(rt * Math.PI * 3)) * 0.65;
        }
      } else {
        if (a.parts.trunkGroup) a.parts.trunkGroup.rotation.x = 0;
        if (a.parts.neckGroup) a.parts.neckGroup.rotation.x = 0;
        if (a.parts.maneGroup) a.parts.maneGroup.rotation.z = 0;
        if (a.parts.head) a.parts.head.rotation.z = 0;
      }

      a.mesh.position.x = a.x;
      a.mesh.position.z = a.z;
      a.mesh.position.y = extraY;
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
          if (v.x > ROAD_HALF_LEN - 2) v.x = -(ROAD_HALF_LEN - 2);
          if (v.x < -(ROAD_HALF_LEN - 2)) v.x = ROAD_HALF_LEN - 2;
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
      trailHidden = false;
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
    } else if (!trailHidden) {
      trailHidden = true;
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

    // Update 3D particles (return expired meshes to zero-GC pools)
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
      if (pt.life <= 0) { pt.mesh.visible = false; particlePool.push(pt.mesh); particles.splice(i, 1); }
    }
    for (let i = shockwaves.length - 1; i >= 0; i--) {
      const sw = shockwaves[i];
      sw.life -= dt;
      const k = 1 - sw.life / sw.maxLife;
      sw.mesh.scale.setScalar(1 + k * 4.5);
      sw.mesh.material.opacity = Math.max(0, 1 - k);
      if (sw.life <= 0) { sw.mesh.visible = false; shockwavePool.push(sw.mesh); shockwaves.splice(i, 1); }
    }
    for (let i = dustPuffs.length - 1; i >= 0; i--) {
      const dp = dustPuffs[i];
      dp.life -= dt;
      dp.mesh.position.y += 0.9 * dt;
      const k = dp.life / dp.maxLife;
      dp.mesh.scale.setScalar(1.3 - k * 0.5);
      dp.mesh.material.opacity = Math.max(0, k * 0.55);
      if (dp.life <= 0) { dp.mesh.visible = false; dustPool.push(dp.mesh); dustPuffs.splice(i, 1); }
    }
  }

  function buildMiniMapBg(S, isRain){
    const c = document.createElement('canvas');
    c.width = S; c.height = S;
    const ctx = c.getContext('2d');
    const R = S/2 - 4, k = R / (WORLD_R + 2.0);

    ctx.beginPath(); ctx.arc(S/2, S/2, R, 0, Math.PI*2);
    ctx.fillStyle = isRain ? 'rgba(116,184,150,0.9)' : 'rgba(139,224,123,0.9)';
    ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = '#ffffff'; ctx.stroke();

    // Zoo Park on Mini-Map
    ctx.beginPath();
    ctx.arc(S/2 + ZOO_POS.x*k, S/2 + ZOO_POS.z*k, ZOO_POS.r*k, 0, Math.PI*2);
    ctx.fillStyle = 'rgba(248,227,168,0.65)'; ctx.fill();
    ctx.lineWidth = 1.5; ctx.strokeStyle = '#C98A52'; ctx.stroke();

    // Road, Pond & Crocodile Swamp on Mini-Map
    const roadMapHalf = Math.min(ROAD_HALF_LEN, WORLD_R - 4);
    ctx.fillStyle = 'rgba(60,66,82,0.85)';
    ctx.fillRect(S/2 - roadMapHalf*k, S/2 + (ROAD_Z - ROAD_HALF_W)*k, roadMapHalf*2*k, ROAD_HALF_W*2*k);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(S/2 - 2.4*k, S/2 + (ROAD_Z - ROAD_HALF_W)*k, 4.8*k, ROAD_HALF_W*2*k);

    ctx.beginPath(); ctx.arc(S/2 + POND_POS.x*k, S/2 + POND_POS.z*k, POND_POS.r*k, 0, Math.PI*2);
    ctx.fillStyle = 'rgba(61,166,255,0.9)'; ctx.fill();

    ctx.beginPath(); ctx.arc(S/2 + SWAMP_POS.x*k, S/2 + SWAMP_POS.z*k, SWAMP_POS.r*k, 0, Math.PI*2);
    ctx.fillStyle = 'rgba(46,125,75,0.92)'; ctx.fill();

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
    return c;
  }

  function renderMiniMap(){
    if (!miniCtx || !miniCanvas) return;
    const S = miniCanvas.width, R = S/2 - 4, k = R / (WORLD_R + 2.0);
    if (!miniBgSunny || miniBgSunny.width !== S) {
      miniBgSunny = buildMiniMapBg(S, false);
      miniBgRainy = buildMiniMapBg(S, true);
    }
    const ctx = miniCtx;
    ctx.clearRect(0, 0, S, S);
    ctx.drawImage(weather.raining ? miniBgRainy : miniBgSunny, 0, 0);

    // Ale's House marker (pulses gold when raining!)
    ctx.beginPath();
    ctx.arc(S/2 + HOUSE_POS.x*k, S/2 + HOUSE_POS.z*k, weather.raining ? 5.5 : 4.0, 0, Math.PI*2);
    ctx.fillStyle = weather.raining ? '#FFD93D' : '#FF7EB6';
    ctx.fill();
    ctx.lineWidth = 1.5; ctx.strokeStyle = '#ffffff'; ctx.stroke();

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

    // Smooth top-down follow camera (slightly wider default for expanded world)
    const camY = zoomFar ? 32.0 : 17.5;
    const camZOff = zoomFar ? 26.0 : 14.5;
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
      if (cl.position.x > 92) cl.position.x = -92;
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
    if (windmillBlades) windmillBlades.rotation.z -= (windmillBoostT > 0 ? 0.085 : 0.022);
    if (balloonGroup) balloonGroup.position.y = Math.sin(clockT * 0.8) * 1.2;
    if (targetRing && targetRing.visible) targetRing.scale.setScalar(1 + Math.sin(clockT*8)*0.16);

    // Animate Zoo Fountain droplets (higher joyful spray when Ale is near!)
    if (fountainDrops.length) {
      const nearFnt = Math.hypot(ale.x - ZOO_POS.x, ale.z - ZOO_POS.z) < 7.5;
      const sprayH = nearFnt ? 2.1 : 1.25;
      for (let i = 0; i < fountainDrops.length; i++) {
        const fd = fountainDrops[i];
        const t = (clockT * (nearFnt ? 1.55 : 1.05) + fd.ph) % 1;
        const r = 0.25 + t * 1.85;
        const y = 1.9 + Math.sin(t * Math.PI) * sprayH - t * 1.1;
        fd.mesh.position.set(Math.cos(fd.ang) * r, Math.max(0.65, y), Math.sin(fd.ang) * r);
        fd.mesh.scale.setScalar(1 - t * 0.45);
      }
    }
    if (elephantRipple) {
      const rp = (clockT * 0.7) % 1;
      elephantRipple.scale.setScalar(0.55 + rp * 1.25);
      elephantRipple.material.opacity = (1 - rp) * 0.65;
    }
    for (let i = 0; i < zooBuntingFlags.length; i++) {
      const fl = zooBuntingFlags[i];
      fl.mesh.rotation.z = Math.sin(clockT * 3.5 + fl.ph) * 0.22;
    }
    for (let i = 0; i < chimneyPuffs.length; i++) {
      const cp = chimneyPuffs[i];
      const t = (clockT * 0.38 + cp.ph) % 1;
      cp.mesh.position.set(1.1 + Math.sin(t * 4) * 0.25, 5.1 + t * 2.8, -0.5 + t * 0.35);
      cp.mesh.scale.setScalar(0.6 + t * 1.1);
    }

    // Texel-snapped directional shadow frustum following Ale (sharp + high FPS)
    if (sunLight) {
      const sx = Math.round(ale.x / shadowTexel) * shadowTexel;
      const sz = Math.round(ale.z / shadowTexel) * shadowTexel;
      sunLight.target.position.set(sx, 0, sz);
      sunLight.position.set(sx + 24, 42, sz + 20);
      sunLight.target.updateMatrixWorld();
    }

    renderer.render(scene, camera);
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
  }

  function loop(ts){
    if (!active) return;
    const dt = Math.min(0.05, prevTs ? (ts - prevTs)/1000 : 0.016);
    prevTs = ts;
    stepLogic(dt);
    if (mode3D) render3D(); else renderFallback2D();
    miniMapAcc += dt;
    if (miniMapAcc >= 0.055) { miniMapAcc = 0; renderMiniMap(); }
    rafId = requestAnimationFrame(loop);
  }

  function handleResize(){
    if (!stageEl || !active) return;
    const w = stageEl.clientWidth || 400, h = stageEl.clientHeight || 380;
    if (mode3D && renderer && camera) {
      camera.aspect = w/h; camera.updateProjectionMatrix(); renderer.setSize(w, h, false);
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
      if (typeof ResizeObserver !== 'undefined' && stageEl) {
        new ResizeObserver(() => { if (active) handleResize(); }).observe(stageEl);
      }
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
      requestAnimationFrame(() => requestAnimationFrame(handleResize));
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
      ale.x = HOUSE_DOOR_POS.x + 2.4;
      ale.z = HOUSE_DOOR_POS.z + 2.6;
      ale.tx = null; ale.tz = null;
      houseEnterCd = 7.0;
      if (targetRing) targetRing.visible = false;
      if (weather.raining) endRain(true);
    },
    walkToHouse(){
      inHouse = false;
      ale.tx = HOUSE_DOOR_POS.x;
      ale.tz = HOUSE_DOOR_POS.z;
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
    resize(){
      handleResize();
      requestAnimationFrame(() => requestAnimationFrame(handleResize));
    },
    getCollected(){ return collectedCount; },
    getMission(){ return missionL; }
  };
})();
