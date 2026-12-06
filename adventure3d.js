/* ===== Petualangan 3D Ale — Dunia Luas, Interaktif & Cartoonic =====
 * 5 Zona tematik, hewan 3D interaktif, jamur lompat, peti harta karun,
 * ledakan partikel 3D, mini-map, kamera dekat/luas, & fallback 2.5D otomatis.
 */
(function(){
  const WORLD_R = 32;
  const PORTALS = [
    { id:'huruf',  x: 0,    z:-22,  emo:'🔤', title:'Pulau Huruf',  sub:'Cari huruf seru!',       col:0xFF6B6B, hex:'#FF6B6B' },
    { id:'ikan',   x: 21,   z:-11,  emo:'🎣', title:'Danau Ikan',   sub:'Tangkap ikan huruf!',    col:0x4D96FF, hex:'#4D96FF' },
    { id:'balon',  x: 20,   z: 13,  emo:'🎈', title:'Taman Balon',  sub:'Pecahkan balon!',        col:0x9B72F2, hex:'#9B72F2' },
    { id:'nyamuk', x: 0,    z: 22,  emo:'🦎', title:'Rumah Cicak',  sub:'Bantu cicak makan!',     col:0x4CC38A, hex:'#4CC38A' },
    { id:'kado',   x:-20,   z: 13,  emo:'🎁', title:'Bukit Kado',   sub:'Buka kado misteri!',     col:0xFF7EB6, hex:'#FF7EB6' },
    { id:'jejak',  x:-21,   z:-11,  emo:'✍️', title:'Studio Tulis', sub:'Tulis MAMA, PAPA & kata!',col:0xFF9F43, hex:'#FF9F43' }
  ];

  const TRAMPOLINES = [
    { x: -11, z: -14, col:0xFF6B6B },
    { x:  12, z:  15, col:0x9B72F2 },
    { x: -12, z:  -3, col:0xFF9F43 }
  ];

  const CHEST_SPOTS = [
    { x: -14, z: -19 },
    { x:  16, z:  -2 },
    { x: -12, z:  18 }
  ];

  // Mini-Zoo + Hewan di sekitar area game (termasuk banyak Cicak di dekat Rumah Cicak!)
  const ANIMAL_DEFS = [
    // Mini-Zoo & teman pulau
    { name:'Domba',     L:'D', emo:'🐑', say:'Mbek! Halo Ale! Domba ikut jalan ya!',      x: -7,  z: -14, col:0xFFF8F0 },
    { name:'Kelinci',   L:'K', emo:'🐰', say:'Lompat lompat! Kelinci ikut Ale!',          x: -11, z: -11, col:0xFFE4EE },
    { name:'Sapi',      L:'S', emo:'🐄', say:'Mooo! Halo Ale! Ini Sapi di Mini Zoo!',     x: -6,  z: -18, col:0xF4F4F6 },
    { name:'Panda',     L:'P', emo:'🐼', say:'Halo Ale! Panda lucu ikut jalan!',          x: -13, z: -16, col:0xECEFF4 },
    { name:'Bebek',     L:'B', emo:'🦆', say:'Kwek kwek! Bebek ikut ke kolam ikan!',      x: 13,  z: -11, col:0xFFD93D },
    { name:'Kucing',    L:'K', emo:'🐱', say:'Meong! Kucing manis ikut Ale!',             x: -7,  z:  5,  col:0xFFB870 },
    { name:'Anak Ayam', L:'A', emo:'🐥', say:'Ciap ciap! Anak ayam ikut Ale!',            x:  8,  z:  5,  col:0xFFE066 },
    { name:'Kura-kura', L:'K', emo:'🐢', say:'Pelan-pelan, Kura-kura ikut Ale!',          x: 11,  z: -17, col:0x66BB6A },
    // Banyak Cicak lucu di sekitar area game Rumah Cicak (x:0, z:22)!
    { name:'Cicak',     L:'C', emo:'🦎', say:'Cicak-cicak di dinding! Cicak ikut Ale!',   x: -3.8, z: 19.2, col:0xDDB987, kind:'cicak' },
    { name:'Cicak',     L:'C', emo:'🦎', say:'Hihi! Banyak cicak ikut jalan sama Ale!',   x:  3.6, z: 19.5, col:0xCFA572, kind:'cicak' },
    { name:'Cicak',     L:'C', emo:'🦎', say:'Cicak hijau ikut Ale main!',                x: -4.2, z: 23.6, col:0x81C784, kind:'cicak' },
    { name:'Cicak',     L:'C', emo:'🦎', say:'Cicak kecil ikut Ale cari nyamuk!',         x:  4.2, z: 23.2, col:0xE5C79E, kind:'cicak' },
    { name:'Cicak',     L:'C', emo:'🦎', say:'Wah, teman cicak ikut Ale semua!',          x:  0.4, z: 17.5, col:0xC9A372, kind:'cicak' }
  ];

  const POND_POS = { x: 15.5, z: -14.5, r: 5.2 };
  const SWAMP_POS = { x: -21, z: 2.2, r: 4.5 };
  const ROAD_Z = 9.5;
  const ROAD_HALF_W = 1.9;

  // 3 Rute Berburu Harta Karun (~1 menit jelajah lintas zona pulau!)
  const TREASURE_ROUTES = [
    [
      { x: 11.5, z: -10.5, place:'dekat Kolam Ikan 🐟',   hint:'Ikuti garis merah ke dekat Kolam Ikan!' },
      { x: -8.5, z: -13.0, place:'dekat Mini Zoo 🐾',     hint:'Sekarang ikuti garis merah ke Mini Zoo!' },
      { x:  1.2, z:  14.8, place:'seberang Zebra Cross 🦓',hint:'Seberangi Zebra Cross dengan hati-hati menuju titik merah!' },
      { x: -13.5, z: 16.5, place:'Taman Selatan 💎',      hint:'Hampir sampai! Ikuti garis merah ke tanda silang X!' }
    ],
    [
      { x: -9.5, z: -12.5, place:'dekat Mini Zoo 🐾',     hint:'Ikuti garis merah ke dekat Mini Zoo!' },
      { x:  2.5, z: -19.5, place:'bawah Pelangi 🌈',      hint:'Wah seru! Ikuti garis merah ke bawah Pelangi!' },
      { x: 13.0, z:  -5.5, place:'dekat Kincir Angin 🌬️', hint:'Ikuti garis merah melewati Kincir Angin!' },
      { x: 13.5, z:  16.5, place:'Taman Balon 💎',        hint:'Sedikit lagi! Kejar tanda silang X harta karun!' }
    ],
    [
      { x:  0.5, z:  15.2, place:'seberang Jalan Raya 🚦', hint:'Seberangi Zebra Cross menuju petunjuk pertama!' },
      { x: 13.2, z:  14.5, place:'dekat Taman Balon 🎈',   hint:'Hebat! Ikuti garis merah ke dekat Taman Balon!' },
      { x: 12.0, z: -11.5, place:'tepi Kolam Ikan 🐟',     hint:'Lanjut ikuti garis merah ke tepi Kolam Ikan!' },
      { x: -12.5, z: -17.0, place:'Bukit Utara 💎',        hint:'Harta karun sudah dekat! Cari tanda silang X!' }
    ]
  ];

  let active = false, rafId = 0, mode3D = false, zoomFar = false;
  let hooks = null;
  let stageEl = null, portalPop = null, miniCanvas = null, miniCtx = null;
  let rainbowGroup = null, rainbowMats = [], rainbowShowT = 0, rainbowBurstCd = 0;

  const ale = {
    x: 0, z: 3, vx: 0, vz: 0, rot: 0, tx: null, tz: null,
    walkT: 0, jumpT: 0, jumpH: 1.2, spinT: 0, boostT: 0, nearPortal: null
  };
  const keys = {};
  let orbs = [];
  let missionL = 'A';
  let collectedCount = 0;

  // Three.js objects
  let renderer, scene, camera, raycaster, groundPlane;
  let aleGroup, aleParts = {}, targetRing, arrowGroup;
  let portalMeshes = [], butterflies = [], trees = [], clouds = [];
  let animals = [], chests = [], trampMeshes = [], particles = [], shockwaves = [], dustPuffs = [];
  let pondFishes = [], crocs = [], vehicles = [];
  let pondSplashCd = 0, swampWarnCd = 0, roadWarnCd = 0, zebraRewardCd = 0, globalAnimalSayCd = 0;
  let lastRoadSide = 0;
  // Treasure Hunt 3D state
  let mapScrollMesh = null, trailDots = [], clueMarker = null, treasureXMesh = null, finalChestMesh = null;
  let hunt = { active:false, routeIdx:-1, step:0, points:[], foundAt:0 };
  let fishMesh = null, windmillBlades = null, balloonGroup = null;
  let clockT = 0, prevTs = 0, stepSoundT = 0, dustT = 0;

  // Fallback 2D canvas
  let fbCanvas = null, fbCtx = null;

  function makeBadgeTex(text, bgHex, isGold){
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.clearRect(0, 0, 256, 256);

    // Outer glow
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

    // Glossy highlight arc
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

    // Pastel bead necklace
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
    const mat = new THREE.MeshStandardMaterial({ color:def.col, roughness:0.75 });
    const isCicak = def.kind === 'cicak';
    if (isCicak) {
      // Bentuk cicak lucu memanjang dengan ekor goyang
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.32, 12, 10), mat);
      body.scale.set(0.85, 0.45, 1.85); body.position.y = 0.22; body.castShadow = true; g.add(body);
      const hd = new THREE.Mesh(new THREE.SphereGeometry(0.26, 12, 10), mat);
      hd.scale.set(1.0, 0.65, 1.1); hd.position.set(0, 0.28, 0.58); g.add(hd);
      const tail = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.95, 8), mat);
      tail.rotation.x = -Math.PI/2; tail.position.set(0, 0.18, -0.82); g.add(tail);
      const eyeM = new THREE.MeshBasicMaterial({ color:0x1E1E2F });
      [-0.12, 0.12].forEach(ex=>{
        const e = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 8), eyeM);
        e.position.set(ex, 0.38, 0.72); g.add(e);
      });
    } else {
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.55, 14, 12), mat);
      body.scale.set(1, 0.85, 1.25); body.position.y = 0.55; body.castShadow = true; g.add(body);

      const hd = new THREE.Mesh(new THREE.SphereGeometry(0.38, 14, 12), mat);
      hd.position.set(0, 0.95, 0.55); hd.castShadow = true; g.add(hd);

      const eyeM = new THREE.MeshBasicMaterial({ color:0x222233 });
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

    // Floating emoji label above animal
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map:makeBadgeTex(def.emo, '#ffffff', false), transparent:true }));
    sp.scale.set(isCicak ? 0.92 : 1.1, isCicak ? 0.92 : 1.1, 1);
    sp.position.y = isCicak ? 1.35 : 2.0;
    g.add(sp);

    g.position.set(def.x, 0, def.z);
    scene.add(g);
    return {
      def, mesh:g,
      homeX:def.x, homeZ:def.z, x:def.x, z:def.z,
      ph:Math.random()*6.28, cooldown:0, hopT:0, followT:0,
      orbitOff:(Math.random()-0.5)*2.2
    };
  }

  function buildChest(spot){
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
      new THREE.CircleGeometry(1.05, 18),
      new THREE.MeshBasicMaterial({ color:0xFFD93D, transparent:true, opacity:0.35 })
    );
    glow.rotation.x = -Math.PI/2; glow.position.y = 0.04; g.add(glow);

    g.position.set(spot.x, 0, spot.z);
    scene.add(g);
    return { x:spot.x, z:spot.z, mesh:g, lidPivot, opened:false, openAnim:0, respawnT:0 };
  }

  function buildWorld3D(){
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x92DEFF);
    scene.fog = new THREE.Fog(0x92DEFF, 44, 86);

    const w = stageEl.clientWidth || 400, h = stageEl.clientHeight || 380;
    camera = new THREE.PerspectiveCamera(45, w/h, 0.5, 140);
    camera.position.set(0, 15.5, 14.5);

    renderer = new THREE.WebGLRenderer({ antialias:true, alpha:false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    stageEl.prepend(renderer.domElement);

    const hemi = new THREE.HemisphereLight(0xFFFDF5, 0x6BD98A, 0.95);
    scene.add(hemi);
    const sun = new THREE.DirectionalLight(0xFFF6DC, 0.9);
    sun.position.set(18, 32, 16);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    sun.shadow.camera.left = -36; sun.shadow.camera.right = 36;
    sun.shadow.camera.top = 36; sun.shadow.camera.bottom = -36;
    scene.add(sun);

    // Ocean
    const sea = new THREE.Mesh(
      new THREE.CircleGeometry(84, 48),
      new THREE.MeshStandardMaterial({ color:0x52C2FF, roughness:0.35 })
    );
    sea.rotation.x = -Math.PI/2; sea.position.y = -0.45; scene.add(sea);

    // Large sunny grassy island
    const island = new THREE.Mesh(
      new THREE.CylinderGeometry(WORLD_R + 1.5, WORLD_R + 3.2, 0.9, 56),
      new THREE.MeshStandardMaterial({ color:0x7CE382, roughness:0.85 })
    );
    island.position.y = -0.45; island.receiveShadow = true; scene.add(island);

    // Sandy beach ring
    const beach = new THREE.Mesh(
      new THREE.RingGeometry(WORLD_R + 0.2, WORLD_R + 2.8, 56),
      new THREE.MeshStandardMaterial({ color:0xFFE69E, roughness:0.9 })
    );
    beach.rotation.x = -Math.PI/2; beach.position.y = -0.02; scene.add(beach);

    // Biome tint patches (West Candy Meadow, East Lagoon Beach, South Sunny Farm, North Pastel Park)
    const biomePatches = [
      { x:-18, z: 0,  r:11, col:0x9CF0B2 },
      { x: 18, z:-2,  r:10, col:0xFFF0B5 },
      { x:  0, z: 18, r:11, col:0xA3E876 },
      { x:  0, z:-18, r:11, col:0x95EC9B }
    ];
    biomePatches.forEach(bp=>{
      const m = new THREE.Mesh(
        new THREE.CircleGeometry(bp.r, 28),
        new THREE.MeshStandardMaterial({ color:bp.col, roughness:0.92 })
      );
      m.rotation.x = -Math.PI/2; m.position.set(bp.x, 0.01, bp.z); m.receiveShadow = true;
      scene.add(m);
    });

    // Center sunny plaza + outer ring road + radial paths
    const plaza = new THREE.Mesh(
      new THREE.CircleGeometry(4.5, 32),
      new THREE.MeshStandardMaterial({ color:0xFFF3C4, roughness:0.9 })
    );
    plaza.rotation.x = -Math.PI/2; plaza.position.y = 0.025; plaza.receiveShadow = true; scene.add(plaza);

    const ringRoad = new THREE.Mesh(
      new THREE.RingGeometry(13.2, 15.0, 48),
      new THREE.MeshStandardMaterial({ color:0xFFEBAA, roughness:0.9 })
    );
    ringRoad.rotation.x = -Math.PI/2; ringRoad.position.y = 0.02; ringRoad.receiveShadow = true; scene.add(ringRoad);

    const pathMat = new THREE.MeshStandardMaterial({ color:0xFFEBAA, roughness:0.9 });
    PORTALS.forEach(p=>{
      const len = Math.hypot(p.x, p.z);
      const ang = Math.atan2(p.x, p.z);
      const path = new THREE.Mesh(new THREE.PlaneGeometry(1.9, len), pathMat);
      path.rotation.x = -Math.PI/2; path.rotation.z = -ang;
      path.position.set(p.x/2, 0.02, p.z/2); path.receiveShadow = true;
      scene.add(path);
    });

    // Cozy Pastel House of Ale near center-northwest
    const house = new THREE.Group();
    const wall = new THREE.Mesh(new THREE.BoxGeometry(3.2, 2.2, 2.8), new THREE.MeshStandardMaterial({ color:0xFFF3E2, roughness:0.7 }));
    wall.position.y = 1.1; wall.castShadow = true; house.add(wall);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(2.7, 1.9, 4), new THREE.MeshStandardMaterial({ color:0xFF7EB6, roughness:0.55 }));
    roof.position.y = 3.1; roof.rotation.y = Math.PI/4; roof.castShadow = true; house.add(roof);
    const door = new THREE.Mesh(new THREE.BoxGeometry(0.85, 1.3, 0.1), new THREE.MeshStandardMaterial({ color:0xFF9F43 }));
    door.position.set(0, 0.65, 1.42); house.add(door);
    house.position.set(-7.5, 0, -6.5);
    house.rotation.y = 0.45;
    scene.add(house);

    // Spinning Windmill near northeast
    const wm = new THREE.Group();
    const wmBase = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 1.25, 3.6, 12), new THREE.MeshStandardMaterial({ color:0xFFFFFF, roughness:0.6 }));
    wmBase.position.y = 1.8; wmBase.castShadow = true; wm.add(wmBase);
    const wmTop = new THREE.Mesh(new THREE.ConeGeometry(1.0, 1.1, 12), new THREE.MeshStandardMaterial({ color:0x4D96FF }));
    wmTop.position.y = 4.1; wm.add(wmTop);
    windmillBlades = new THREE.Group();
    windmillBlades.position.set(0, 3.2, 1.0);
    for(let i=0;i<4;i++){
      const bl = new THREE.Mesh(new THREE.BoxGeometry(0.32, 2.1, 0.08), new THREE.MeshStandardMaterial({ color:i%2?0xFFD93D:0xFF6B6B }));
      bl.position.y = 1.05;
      const piv = new THREE.Group(); piv.rotation.z = i*Math.PI/2; piv.add(bl);
      windmillBlades.add(piv);
    }
    wm.add(windmillBlades);
    wm.position.set(8.5, 0, -7.0); wm.rotation.y = -0.5;
    scene.add(wm);

    // Shimmering Blue Lagoon + Wooden Bridge + Interactive Jumping Colorful Fish + Lily Pads
    const pond = new THREE.Mesh(
      new THREE.CircleGeometry(POND_POS.r, 32),
      new THREE.MeshStandardMaterial({ color:0x3DA6FF, roughness:0.2, metalness:0.15 })
    );
    pond.rotation.x = -Math.PI/2; pond.position.set(POND_POS.x, 0.035, POND_POS.z); scene.add(pond);

    const pondRim = new THREE.Mesh(
      new THREE.RingGeometry(POND_POS.r - 0.1, POND_POS.r + 0.55, 32),
      new THREE.MeshStandardMaterial({ color:0xF4DF9B, roughness:0.9 })
    );
    pondRim.rotation.x = -Math.PI/2; pondRim.position.set(POND_POS.x, 0.03, POND_POS.z); scene.add(pondRim);

    // Lily pads & pink lotus flowers
    [[1.8,-1.5],[-2.1,1.6],[2.4,2.0],[-1.6,-2.2]].forEach(([ox,oz], idx)=>{
      const pad = new THREE.Mesh(new THREE.CircleGeometry(0.68, 16, 0.3, Math.PI*1.85), new THREE.MeshStandardMaterial({ color:0x3CB371, roughness:0.7 }));
      pad.rotation.x = -Math.PI/2; pad.rotation.z = idx*1.4;
      pad.position.set(POND_POS.x + ox, 0.06, POND_POS.z + oz); scene.add(pad);
      if (idx % 2 === 0) {
        const lotus = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.32, 7), new THREE.MeshStandardMaterial({ color:0xFF7EB6 }));
        lotus.position.set(POND_POS.x + ox, 0.18, POND_POS.z + oz); scene.add(lotus);
      }
    });

    const bridge = new THREE.Mesh(
      new THREE.BoxGeometry(2.2, 0.2, 6.4),
      new THREE.MeshStandardMaterial({ color:0xC98A52, roughness:0.8 })
    );
    bridge.position.set(17.5, 0.16, -12.5); bridge.rotation.y = 0.6; scene.add(bridge);

    // 6 Interactive Colorful 3D Fish in the pond
    pondFishes = [];
    const fCols = [0xFF9F43, 0xFF6B8B, 0xFFD93D, 0x4CC38A, 0x9B72F2, 0xFF5252];
    fCols.forEach((col, i)=>{
      const fg = new THREE.Group();
      const fMat = new THREE.MeshStandardMaterial({ color:col, roughness:0.35 });
      const fb = new THREE.Mesh(new THREE.SphereGeometry(0.38, 12, 10), fMat);
      fb.scale.set(0.7, 0.85, 1.45); fg.add(fb);
      const ft = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.45, 6), fMat);
      ft.rotation.x = Math.PI/2; ft.position.z = -0.58; fg.add(ft);
      const ang = (i / fCols.length) * Math.PI * 2;
      const rad = 1.6 + (i % 3) * 0.95;
      fg.position.set(POND_POS.x + Math.cos(ang)*rad, 0.16, POND_POS.z + Math.sin(ang)*rad);
      scene.add(fg);
      pondFishes.push({ mesh:fg, ang, rad, spd:0.75 + (i%3)*0.28, jumpT:0, ph:i*1.1 });
    });

    // Mini-Zoo Cozy Wooden Arch & Sign (near x:-9, z:-14)
    const zooGate = new THREE.Group();
    const postMat = new THREE.MeshStandardMaterial({ color:0xB87333, roughness:0.8 });
    [-2.0, 2.0].forEach(px=>{
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 2.8, 10), postMat);
      post.position.set(px, 1.4, 0); post.castShadow = true; zooGate.add(post);
    });
    const beam = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.42, 0.3), new THREE.MeshStandardMaterial({ color:0xFF9F43 }));
    beam.position.set(0, 2.75, 0); zooGate.add(beam);
    const zooSp = new THREE.Sprite(new THREE.SpriteMaterial({ map:makeBadgeTex('🐾', '#4CC38A', false), transparent:true }));
    zooSp.scale.set(1.65, 1.65, 1); zooSp.position.set(0, 3.6, 0); zooGate.add(zooSp);
    zooGate.position.set(-9.5, 0, -10.2); zooGate.rotation.y = 0.25;
    scene.add(zooGate);

    // Crocodile Swamp (Rawa-Rawa + Buaya untuk belajar berhati-hati!)
    const swamp = new THREE.Mesh(
      new THREE.CircleGeometry(SWAMP_POS.r, 28),
      new THREE.MeshStandardMaterial({ color:0x3A7D56, roughness:0.45 })
    );
    swamp.rotation.x = -Math.PI/2; swamp.position.set(SWAMP_POS.x, 0.036, SWAMP_POS.z); scene.add(swamp);
    const swampMud = new THREE.Mesh(
      new THREE.RingGeometry(SWAMP_POS.r - 0.15, SWAMP_POS.r + 0.75, 28),
      new THREE.MeshStandardMaterial({ color:0x7B6342, roughness:0.95 })
    );
    swampMud.rotation.x = -Math.PI/2; swampMud.position.set(SWAMP_POS.x, 0.03, SWAMP_POS.z); scene.add(swampMud);
    // Swamp reeds & warning sign
    for (let i = 0; i < 10; i++) {
      const ra = (i / 10) * Math.PI * 2;
      const rx = SWAMP_POS.x + Math.cos(ra) * (SWAMP_POS.r + 0.3);
      const rz = SWAMP_POS.z + Math.sin(ra) * (SWAMP_POS.r + 0.3);
      const reed = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.09, 1.35, 6), new THREE.MeshStandardMaterial({ color:0x2E6B3E }));
      reed.position.set(rx, 0.65, rz); scene.add(reed);
    }
    const warnSign = new THREE.Sprite(new THREE.SpriteMaterial({ map:makeBadgeTex('⚠️', '#FFD93D', false), transparent:true }));
    warnSign.scale.set(1.85, 1.85, 1); warnSign.position.set(SWAMP_POS.x + 3.8, 2.2, SWAMP_POS.z + 2.2); scene.add(warnSign);

    // 2 Patrolling 3D Crocodiles in the Swamp
    crocs = [];
    for (let i = 0; i < 2; i++) {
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
      crocs.push({ mesh:cg, ang:i*Math.PI, rad:1.9 + i*0.8, spd:0.55 + i*0.18, snapT:0 });
    }

    // Jalan Raya (Asphalt Road + Zebra Cross + Traffic Light + Cars & Motorcycles!)
    const road = new THREE.Mesh(
      new THREE.PlaneGeometry(52, ROAD_HALF_W * 2),
      new THREE.MeshStandardMaterial({ color:0x3C4252, roughness:0.85 })
    );
    road.rotation.x = -Math.PI/2; road.position.set(0, 0.04, ROAD_Z); road.receiveShadow = true; scene.add(road);
    // Sidewalk edges
    [-ROAD_HALF_W - 0.18, ROAD_HALF_W + 0.18].forEach(dz=>{
      const curb = new THREE.Mesh(new THREE.BoxGeometry(52, 0.1, 0.36), new THREE.MeshStandardMaterial({ color:0xD9DCE6 }));
      curb.position.set(0, 0.05, ROAD_Z + dz); scene.add(curb);
    });
    // Dashed center lines
    const dashMat = new THREE.MeshBasicMaterial({ color:0xFFFFFF });
    for (let dx = -23; dx <= 23; dx += 3.2) {
      if (Math.abs(dx) < 3.2) continue;
      const dash = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.16), dashMat);
      dash.rotation.x = -Math.PI/2; dash.position.set(dx, 0.052, ROAD_Z); scene.add(dash);
    }
    // Bright Zebra Cross at x = 0
    for (let iz = -1.35; iz <= 1.36; iz += 0.68) {
      const st = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 0.36), dashMat);
      st.rotation.x = -Math.PI/2; st.position.set(0, 0.056, ROAD_Z + iz); scene.add(st);
    }
    // Mini Traffic Light beside Zebra Cross
    const tlGroup = new THREE.Group();
    const tlPole = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 2.8, 8), new THREE.MeshStandardMaterial({ color:0x555B6E }));
    tlPole.position.y = 1.4; tlGroup.add(tlPole);
    const tlBox = new THREE.Mesh(new THREE.BoxGeometry(0.55, 1.2, 0.45), new THREE.MeshStandardMaterial({ color:0x2B2D42 }));
    tlBox.position.y = 2.6; tlGroup.add(tlBox);
    [0xFF5252, 0xFFD93D, 0x4CC38A].forEach((c, idx)=>{
      const l = new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 8), new THREE.MeshBasicMaterial({ color:c }));
      l.position.set(0, 2.95 - idx*0.35, 0.24); tlGroup.add(l);
    });
    tlGroup.position.set(2.8, 0, ROAD_Z - ROAD_HALF_W - 0.55); scene.add(tlGroup);

    // 3 Colorful Cars + 2 Motorcycles patrolling the road
    vehicles = [];
    const vehDefs = [
      { kind:'car',  col:0xFF5252, dir: 1, lane: ROAD_Z - 0.85, x:-20, spd:4.6, emo:'🚗' },
      { kind:'moto', col:0xFF9F43, dir: 1, lane: ROAD_Z - 0.85, x:  4, spd:5.8, emo:'🏍️' },
      { kind:'car',  col:0x4D96FF, dir:-1, lane: ROAD_Z + 0.85, x: 18, spd:4.9, emo:'🚙' },
      { kind:'moto', col:0x2EC4B6, dir:-1, lane: ROAD_Z + 0.85, x: -6, spd:6.1, emo:'🛵' },
      { kind:'car',  col:0xFFD93D, dir: 1, lane: ROAD_Z - 0.85, x: 15, spd:4.4, emo:'🚕' }
    ];
    const wheelMat = new THREE.MeshStandardMaterial({ color:0x222233, roughness:0.9 });
    vehDefs.forEach(vd=>{
      const vg = new THREE.Group();
      const vMat = new THREE.MeshStandardMaterial({ color:vd.col, roughness:0.35 });
      if (vd.kind === 'car') {
        const body = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.65, 1.15), vMat);
        body.position.y = 0.52; body.castShadow = true; vg.add(body);
        const cab = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.52, 0.98), new THREE.MeshStandardMaterial({ color:0xE3F4FF, roughness:0.2 }));
        cab.position.set(-0.1, 1.05, 0); vg.add(cab);
        [[-0.65,-0.58],[0.65,-0.58],[-0.65,0.58],[0.65,0.58]].forEach(([wx,wz])=>{
          const wh = new THREE.Mesh(new THREE.CylinderGeometry(0.28,0.28,0.18,12), wheelMat);
          wh.rotation.x = Math.PI/2; wh.position.set(wx, 0.28, wz); vg.add(wh);
        });
      } else {
        const body = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.45, 0.48), vMat);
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
    const balBall = new THREE.Mesh(new THREE.SphereGeometry(1.9, 18, 16), new THREE.MeshStandardMaterial({ color:0xFF6B6B, roughness:0.45 }));
    balBall.position.y = 7.2; balloonGroup.add(balBall);
    const balStripe = new THREE.Mesh(new THREE.TorusGeometry(1.88, 0.22, 10, 24), new THREE.MeshStandardMaterial({ color:0xFFD93D }));
    balStripe.rotation.x = Math.PI/2; balStripe.position.y = 7.2; balloonGroup.add(balStripe);
    const basket = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.7, 0.9), new THREE.MeshStandardMaterial({ color:0xC98A52 }));
    basket.position.y = 4.4; balloonGroup.add(basket);
    balloonGroup.position.set(-7, 0, -24);
    scene.add(balloonGroup);

    // Giant 7-Band Glowing Rainbow Arch + Fluffy Clouds
    rainbowGroup = new THREE.Group();
    rainbowMats = [];
    [0xFF5252, 0xFF9F43, 0xFFD93D, 0x4CC38A, 0x2EC4B6, 0x4D96FF, 0x9B72F2].forEach((col, i)=>{
      const mat = new THREE.MeshStandardMaterial({
        color:col, emissive:col, emissiveIntensity:0.22, roughness:0.32
      });
      rainbowMats.push(mat);
      const arc = new THREE.Mesh(new THREE.TorusGeometry(7.2 - i*0.32, 0.2, 10, 40, Math.PI), mat);
      rainbowGroup.add(arc);
    });
    const rbCloudMat = new THREE.MeshStandardMaterial({ color:0xFFFFFF, emissive:0xFFF5D6, emissiveIntensity:0.15, roughness:0.8 });
    [-7.0, 7.0].forEach(cx => {
      [0, -0.7, 0.7].forEach((ox, idx) => {
        const puff = new THREE.Mesh(new THREE.SphereGeometry(idx===0?1.35:0.95, 12, 10), rbCloudMat);
        puff.position.set(cx + ox, idx===0?0.6:0.35, 0);
        rainbowGroup.add(puff);
      });
    });
    rainbowGroup.position.set(0, 0, -27.5);
    scene.add(rainbowGroup);

    // Fluffy Trees & Giant Lollipop Candy Trees in West
    trees = [];
    const trunkMat = new THREE.MeshStandardMaterial({ color:0xB8734B, roughness:0.9 });
    const leafCols = [0x4CC38A, 0x3BB273, 0x66D68B];
    const candyCols = [0xFF7EB6, 0x9B72F2, 0xFFD93D, 0x4D96FF];
    const treeCoords = [
      [-10,-23],[10,-23],[-26,-3],[27,2],[-12,24],[12,24],[-24,-18],[25,18],
      [-18,8],[18,5],[-10,16],[10,-15],[-24,18],[24,-18],[6,26],[-6,26],
      [-26,-12],[26,10],[-17,-6],[16,18],[-8,-15],[9,18]
    ];
    treeCoords.forEach(([tx, tz], i)=>{
      const t = new THREE.Group();
      const isCandy = tx < -14;
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.36, isCandy?2.2:1.5, 10), isCandy?new THREE.MeshStandardMaterial({color:0xFFFFFF}):trunkMat);
      trunk.position.y = isCandy?1.1:0.75; trunk.castShadow = true; t.add(trunk);
      if (isCandy) {
        const pop = new THREE.Mesh(new THREE.SphereGeometry(1.15, 16, 14), new THREE.MeshStandardMaterial({ color:candyCols[i%4], roughness:0.35 }));
        pop.position.y = 2.6; pop.castShadow = true; t.add(pop);
      } else {
        const top1 = new THREE.Mesh(new THREE.SphereGeometry(1.15, 14, 12), new THREE.MeshStandardMaterial({ color:leafCols[i%3], roughness:0.75 }));
        top1.position.y = 2.1; top1.castShadow = true; t.add(top1);
        const top2 = new THREE.Mesh(new THREE.SphereGeometry(0.75, 12, 10), new THREE.MeshStandardMaterial({ color:0x8BE897, roughness:0.75 }));
        top2.position.set(0.4, 2.7, 0.25); t.add(top2);
      }
      t.position.set(tx, 0, tz);
      t.userData = { ph: Math.random()*6.28 };
      scene.add(t);
      trees.push(t);
    });

    // Flowers scattered across the huge island
    const flCols = [0xFF7EB6, 0xFFD93D, 0xFF6B6B, 0x9B72F2, 0xFFFFFF, 0x4D96FF];
    for(let i=0;i<60;i++){
      const ang = Math.random()*Math.PI*2;
      const rad = 5 + Math.random()*(WORLD_R - 7);
      const fl = new THREE.Mesh(
        new THREE.SphereGeometry(0.22, 8, 6),
        new THREE.MeshStandardMaterial({ color:flCols[i%flCols.length], roughness:0.6 })
      );
      fl.scale.set(1, 0.45, 1);
      fl.position.set(Math.cos(ang)*rad, 0.1, Math.sin(ang)*rad);
      scene.add(fl);
    }

    // Floating puffy clouds high in sky
    clouds = [];
    for(let i=0;i<7;i++){
      const cl = new THREE.Group();
      const cm = new THREE.MeshStandardMaterial({ color:0xFFFFFF, roughness:0.9 });
      [[-0.9,0,0,0.9],[0,0.3,0,1.2],[0.95,0,0,0.85]].forEach(([x,y,z,r])=>{
        const s = new THREE.Mesh(new THREE.SphereGeometry(r,10,8), cm);
        s.position.set(x,y,z); cl.add(s);
      });
      cl.position.set((Math.random()-0.5)*50, 12+Math.random()*4, (Math.random()-0.5)*46);
      cl.userData = { spd: 0.5 + Math.random()*0.6 };
      scene.add(cl);
      clouds.push(cl);
    }

    // Butterflies
    butterflies = [];
    for(let i=0;i<10;i++){
      const b = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.26, 0),
        new THREE.MeshStandardMaterial({ color:flCols[i%flCols.length], emissive:0xFFFFFF, emissiveIntensity:0.25 })
      );
      b.userData = { cx:(Math.random()-0.5)*34, cz:(Math.random()-0.5)*34, ph:i*1.1, r:2.2+Math.random()*2.5 };
      scene.add(b);
      butterflies.push(b);
    }

    // Bouncy Mushroom Trampolines!
    trampMeshes = [];
    TRAMPOLINES.forEach(tr=>{
      const g = new THREE.Group();
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.55, 0.65, 12), new THREE.MeshStandardMaterial({ color:0xFFF3E2 }));
      stem.position.y = 0.32; g.add(stem);
      const cap = new THREE.Mesh(new THREE.SphereGeometry(1.15, 16, 12, 0, Math.PI*2, 0, Math.PI*0.55), new THREE.MeshStandardMaterial({ color:tr.col, roughness:0.4 }));
      cap.position.y = 0.55; cap.castShadow = true; g.add(cap);
      // White spots on mushroom cap
      [[0.55,1.0,0.3],[-0.5,1.05,0.35],[0,1.15,-0.45]].forEach(([sx,sy,sz])=>{
        const dot = new THREE.Mesh(new THREE.SphereGeometry(0.18, 8, 8), new THREE.MeshBasicMaterial({ color:0xFFFFFF }));
        dot.position.set(sx, sy, sz); g.add(dot);
      });
      g.position.set(tr.x, 0, tr.z);
      scene.add(g);
      trampMeshes.push({ x:tr.x, z:tr.z, mesh:g, cooldown:0, bounceAnim:0 });
    });

    // Treasure Chests
    chests = CHEST_SPOTS.map(s=>buildChest(s));

    // Friendly 3D Animals
    animals = ANIMAL_DEFS.map(d=>buildCuteAnimal(d));

    // 6 Glowing 3D Mini-Game Portals
    portalMeshes = [];
    PORTALS.forEach((p, idx)=>{
      const g = new THREE.Group();
      g.position.set(p.x, 0, p.z);

      const pad = new THREE.Mesh(
        new THREE.CylinderGeometry(2.1, 2.3, 0.3, 28),
        new THREE.MeshStandardMaterial({ color:p.col, roughness:0.4 })
      );
      pad.position.y = 0.15; pad.receiveShadow = true; g.add(pad);

      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(2.25, 0.15, 10, 32),
        new THREE.MeshStandardMaterial({ color:0xFFD93D, emissive:0xFFB800, emissiveIntensity:0.4 })
      );
      ring.rotation.x = Math.PI/2; ring.position.y = 0.35; g.add(ring);

      const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: makeBadgeTex(p.emo, p.hex, true), transparent:true }));
      sprite.scale.set(2.8, 2.8, 1); sprite.position.y = 2.8; g.add(sprite);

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

    // Guiding arrow around Ale
    arrowGroup = new THREE.Group();
    const cone = new THREE.Mesh(
      new THREE.ConeGeometry(0.28, 0.65, 12),
      new THREE.MeshStandardMaterial({ color:0xFFD93D, emissive:0xFF9F43, emissiveIntensity:0.4 })
    );
    cone.rotation.x = Math.PI/2; cone.position.z = 1.65;
    arrowGroup.add(cone); arrowGroup.position.y = 0.5;
    scene.add(arrowGroup);

    // === TREASURE HUNT 3D OBJECTS (Peta Gulungan, Garis Merah Putus-Putus, Petunjuk & X Harta Karun) ===
    // 1. Gulungan Peta Harta Karun di dekat Plaza (bisa langsung diambil Ale!)
    mapScrollMesh = new THREE.Group();
    const scrollRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.15, 0.1, 8, 24),
      new THREE.MeshStandardMaterial({ color:0xFF3B30, emissive:0xFF3B30, emissiveIntensity:0.45 })
    );
    scrollRing.rotation.x = Math.PI/2; scrollRing.position.y = 0.14; mapScrollMesh.add(scrollRing);
    const scrollSp = new THREE.Sprite(new THREE.SpriteMaterial({ map:makeBadgeTex('🗺️', '#FFD93D', true), transparent:true }));
    scrollSp.scale.set(2.3, 2.3, 1); scrollSp.position.y = 2.0; mapScrollMesh.add(scrollSp);
    mapScrollMesh.position.set(5.2, 0, -2.5);
    scene.add(mapScrollMesh);

    // 2. Jalur Hint Merah Putus-Putus (22 garis/titik merah menyala di atas tanah 3D)
    trailDots = [];
    const trailMat = new THREE.MeshStandardMaterial({ color:0xFF2D2D, emissive:0xFF1E1E, emissiveIntensity:0.65, roughness:0.3 });
    for (let i = 0; i < 22; i++) {
      const dash = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.12, 0.85), trailMat);
      dash.visible = false;
      scene.add(dash);
      trailDots.push(dash);
    }

    // 3. Penanda Pos Petunjuk (cincin merah-emas + ikon kaca pembesar)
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

    // 4. Tanda Silang Merah Besar (X) + Peti Harta Karun Emas Raksasa
    treasureXMesh = new THREE.Group();
    const xMat = new THREE.MeshStandardMaterial({ color:0xFF2D2D, emissive:0xFF1E1E, emissiveIntensity:0.55 });
    [-Math.PI/4, Math.PI/4].forEach(rot => {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.14, 0.65), xMat);
      bar.rotation.y = rot; bar.position.y = 0.1; treasureXMesh.add(bar);
    });
    const xGlow = new THREE.Mesh(
      new THREE.RingGeometry(1.9, 2.35, 28),
      new THREE.MeshBasicMaterial({ color:0xFFD93D, side:THREE.DoubleSide, transparent:true, opacity:0.85 })
    );
    xGlow.rotation.x = -Math.PI/2; xGlow.position.y = 0.12; treasureXMesh.add(xGlow);
    const xSp = new THREE.Sprite(new THREE.SpriteMaterial({ map:makeBadgeTex('❌', '#FFF3C4', true), transparent:true }));
    xSp.scale.set(2.5, 2.5, 1); xSp.position.y = 2.6; treasureXMesh.add(xSp);
    treasureXMesh.visible = false;
    scene.add(treasureXMesh);

    finalChestMesh = buildChest({ x:0, z:0 });
    finalChestMesh.mesh.scale.setScalar(1.45);
    finalChestMesh.mesh.visible = false;

    aleGroup = buildAle3D();
    aleGroup.position.set(ale.x, 0, ale.z);
    scene.add(aleGroup);

    raycaster = new THREE.Raycaster();
    groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  }

  /* 3D Cartoonic Particle Explosion + Expanding Shockwave Ring */
  function spawnBurst3D(x, z, mainHex){
    if (!mode3D || !scene) return;
    const cols = [0xFFD93D, 0xFF6B6B, 0x4CC38A, 0x4D96FF, 0xFF7EB6, 0x9B72F2];
    for(let i=0;i<22;i++){
      const geo = i%2===0 ? new THREE.OctahedronGeometry(0.24, 0) : new THREE.SphereGeometry(0.18, 8, 8);
      const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({
        color: cols[i%cols.length], emissive: cols[i%cols.length], emissiveIntensity:0.35
      }));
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
      new THREE.RingGeometry(0.4, 0.85, 28),
      new THREE.MeshBasicMaterial({ color:0xFFD93D, side:THREE.DoubleSide, transparent:true, opacity:0.95 })
    );
    ring.rotation.x = -Math.PI/2; ring.position.set(x, 0.14, z);
    scene.add(ring);
    shockwaves.push({ mesh:ring, life:0.65, maxLife:0.65 });
  }

  function spawnDust3D(x, z){
    if (!mode3D || !scene) return;
    const m = new THREE.Mesh(
      new THREE.SphereGeometry(0.22, 8, 8),
      new THREE.MeshBasicMaterial({ color:0xFFFDF5, transparent:true, opacity:0.65 })
    );
    m.position.set(x+(Math.random()-0.5)*0.4, 0.2, z+(Math.random()-0.5)*0.4);
    scene.add(m);
    dustPuffs.push({ mesh:m, life:0.45, maxLife:0.45 });
  }

  function spawnOrbs(){
    if (mode3D && scene) orbs.forEach(o=>{ if(o.mesh) scene.remove(o.mesh); });
    orbs = [];
    const chosen = hooks.pickAdventureLetters(12);
    missionL = chosen[0];
    hooks.onMissionChange(missionL);

    const spots = [
      [-6,-8], [7,-8], [-11, 2], [11, 3], [-7, 10], [8, 10],
      [0,-14], [0, 14], [-15,-10], [15,-8], [-14, 12], [14, 12]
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

  function showFloatMsg(txt){
    if(!stageEl) return;
    const d = document.createElement('div');
    d.className = 'advFloatMsg';
    d.textContent = txt;
    stageEl.appendChild(d);
    setTimeout(()=>d.remove(), 1150);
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
    if(!stageEl) return;
    const r = stageEl.getBoundingClientRect();
    const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
    const ny = -((e.clientY - r.top) / r.height) * 2 + 1;

    if (mode3D && camera && raycaster) {
      raycaster.setFromCamera({ x: nx, y: ny }, camera);
      const hit = new THREE.Vector3();
      if (raycaster.ray.intersectPlane(groundPlane, hit)) {
        const dist = Math.hypot(hit.x, hit.z);
        if (dist > WORLD_R - 1.0) { hit.x *= (WORLD_R - 1.0)/dist; hit.z *= (WORLD_R - 1.0)/dist; }
        ale.tx = hit.x; ale.tz = hit.z;
        if (targetRing) { targetRing.position.set(hit.x, 0.08, hit.z); targetRing.visible = true; }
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
    let mx = 0, mz = 0;
    if (keys.ArrowLeft || keys.KeyA) mx -= 1;
    if (keys.ArrowRight || keys.KeyD) mx += 1;
    if (keys.ArrowUp || keys.KeyW) mz -= 1;
    if (keys.ArrowDown || keys.KeyS) mz += 1;

    if (ale.boostT > 0) ale.boostT = Math.max(0, ale.boostT - dt);
    const speed = ale.boostT > 0 ? 10.5 : 7.4;
    let moving = false;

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

    if (ale.jumpT > 0) ale.jumpT = Math.max(0, ale.jumpT - dt * 2.0);
    if (ale.spinT > 0) ale.spinT = Math.max(0, ale.spinT - dt * 2.2);

    const pickupLocked = hooks && hooks.isPickupLocked && hooks.isPickupLocked();

    // Letter Orbs (dikunci saat kartu huruf & animasi masih tampil agar tidak spam)
    if (!pickupLocked) {
      for (const o of orbs) {
        if (o.collected) continue;
        if (Math.hypot(ale.x - o.x, ale.z - o.z) < 1.75) {
          o.collected = true;
          if (o.mesh && scene) scene.remove(o.mesh);
          ale.jumpT = 1; ale.jumpH = 1.6; ale.spinT = 1;
          collectedCount++;
          const isMission = o.L === missionL;
          spawnBurst3D(o.x, o.z, o.colHex);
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
      if (tr.cooldown <= 0 && Math.hypot(ale.x - tr.x, ale.z - tr.z) < 1.55) {
        tr.cooldown = 1.6; tr.bounceAnim = 1;
        ale.jumpT = 1; ale.jumpH = 3.2; ale.spinT = 1; ale.boostT = 2.5;
        spawnBurst3D(tr.x, tr.z, '#FFD93D');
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
      } else if (!pickupLocked && Math.hypot(ale.x - ch.x, ale.z - ch.z) < 1.75) {
        ch.opened = true; ch.respawnT = 28;
        ale.jumpT = 1; ale.jumpH = 1.8; ale.spinT = 1;
        spawnBurst3D(ch.x, ch.z, '#FFD93D');
        hooks.onOpenChest();
        break;
      }
    }

    // Friendly 3D Animals & Cicaks — Follow Ale for 5 seconds once she comes close!
    if (globalAnimalSayCd > 0) globalAnimalSayCd -= dt;
    for (const a of animals) {
      if (a.cooldown > 0) a.cooldown -= dt;
      if (a.hopT > 0) a.hopT = Math.max(0, a.hopT - dt * 2.6);
      const dAle = Math.hypot(ale.x - a.x, ale.z - a.z);

      // Masuk radius dekat (< 5.0) -> aktifkan mode ikut selama 5 detik penuh!
      if (dAle < 5.0 && a.followT <= 0.15) {
        a.followT = 5.0;
        a.hopT = 1;
        if (a.cooldown <= 0) {
          a.cooldown = 6.5;
          spawnBurst3D(a.x, a.z, a.def.kind === 'cicak' ? '#4CC38A' : '#FF7EB6');
          showFloatMsg(`${a.def.emo} ${a.def.name} ikut!`);
          if (globalAnimalSayCd <= 0) {
            globalAnimalSayCd = 3.2;
            hooks.onGreetAnimal(a.def);
          }
        }
      }

      let tx, tz, spd;
      if (a.followT > 0) {
        a.followT = Math.max(0, a.followT - dt);
        // Tetap mengikuti Ale selama 5 detik walau Ale sudah keluar dari radius dekat!
        const angToAle = Math.atan2(a.z - ale.z, a.x - ale.x) + a.orbitOff * 0.25;
        const keepDist = a.def.kind === 'cicak' ? 1.85 : 2.35;
        tx = ale.x + Math.cos(angToAle) * keepDist;
        tz = ale.z + Math.sin(angToAle) * keepDist;
        spd = a.def.kind === 'cicak' ? 5.8 : 5.1;
        if (a.hopT <= 0 && dAle > keepDist + 0.5) a.hopT = 0.65;
      } else {
        tx = a.homeX + Math.cos(clockT * 0.55 + a.ph) * 2.1;
        tz = a.homeZ + Math.sin(clockT * 0.55 + a.ph) * 2.1;
        spd = 2.4;
      }

      const dx = tx - a.x, dz = tz - a.z;
      const dist = Math.hypot(dx, dz);
      if (dist > 0.15) {
        const step = Math.min(dist, spd * dt);
        a.x += (dx / dist) * step;
        a.z += (dz / dist) * step;
        const targetRot = Math.atan2(dx, dz);
        a.mesh.rotation.y = targetRot;
      }
      a.mesh.position.x = a.x;
      a.mesh.position.z = a.z;
      a.mesh.position.y = Math.sin(a.hopT * Math.PI) * (a.def.kind === 'cicak' ? 0.55 : 0.95);
    }

    // Interactive Fish Pond (Ikan mendekat & melompat senang saat Ale di tepi kolam!)
    if (pondSplashCd > 0) pondSplashCd -= dt;
    const dPond = Math.hypot(ale.x - POND_POS.x, ale.z - POND_POS.z);
    const nearPond = dPond < POND_POS.r + 3.0;
    for (const f of pondFishes) {
      f.ang += f.spd * dt * (nearPond ? 1.65 : 1.0);
      if (f.jumpT > 0) f.jumpT = Math.max(0, f.jumpT - dt * 1.9);
      let fx = POND_POS.x + Math.cos(f.ang) * f.rad;
      let fz = POND_POS.z + Math.sin(f.ang) * f.rad;
      if (nearPond) {
        // Ikan condong mendekat ke sisi tempat Ale berdiri
        const dirA = Math.atan2(ale.z - POND_POS.z, ale.x - POND_POS.x);
        fx += Math.cos(dirA) * 0.9;
        fz += Math.sin(dirA) * 0.9;
        if (f.jumpT <= 0 && Math.random() < dt * 1.1) {
          f.jumpT = 1;
          spawnBurst3D(fx, fz, '#7AD7FF');
        }
      }
      f.mesh.position.set(fx, 0.14 + Math.sin(f.jumpT * Math.PI) * 1.65, fz);
      f.mesh.rotation.y = -f.ang;
      f.mesh.rotation.x = f.jumpT > 0 ? Math.cos(f.jumpT * Math.PI) * -0.7 : 0;
    }
    if (nearPond && pondSplashCd <= 0) {
      pondSplashCd = 5.5;
      pondFishes.forEach(f => { f.jumpT = 1; });
      spawnBurst3D(POND_POS.x + (ale.x - POND_POS.x)*0.55, POND_POS.z + (ale.z - POND_POS.z)*0.55, '#52C2FF');
      showFloatMsg('🐟 Byur! Ikan melompat!');
      hooks.onPondSplash && hooks.onPondSplash();
    }

    // Crocodile Swamp (Rawa-Rawa + Buaya — edukasi hati-hati!)
    if (swampWarnCd > 0) swampWarnCd -= dt;
    for (const cr of crocs) {
      cr.ang += cr.spd * dt;
      if (cr.snapT > 0) cr.snapT = Math.max(0, cr.snapT - dt * 2.5);
      const cx = SWAMP_POS.x + Math.cos(cr.ang) * cr.rad;
      const cz = SWAMP_POS.z + Math.sin(cr.ang) * cr.rad;
      cr.mesh.position.set(cx, 0.08 + Math.sin(cr.snapT * Math.PI) * 0.45, cz);
      cr.mesh.rotation.y = -cr.ang;
    }
    const dSwamp = Math.hypot(ale.x - SWAMP_POS.x, ale.z - SWAMP_POS.z);
    if (dSwamp < SWAMP_POS.r + 0.55) {
      // Dorong Ale mundur dengan aman & lucu
      const nx = (ale.x - SWAMP_POS.x) / (dSwamp || 1);
      const nz = (ale.z - SWAMP_POS.z) / (dSwamp || 1);
      ale.x = SWAMP_POS.x + nx * (SWAMP_POS.r + 1.85);
      ale.z = SWAMP_POS.z + nz * (SWAMP_POS.r + 1.85);
      ale.tx = null; ale.tz = null;
      ale.jumpT = 1; ale.jumpH = 1.4;
      crocs.forEach(cr => { cr.snapT = 1; });
      if (swampWarnCd <= 0) {
        swampWarnCd = 4.5;
        spawnBurst3D(SWAMP_POS.x + nx * SWAMP_POS.r, SWAMP_POS.z + nz * SWAMP_POS.r, '#4CC38A');
        showFloatMsg('🐊 Awas Buaya! Hati-hati!');
        hooks.onSwampWarn && hooks.onSwampWarn();
      }
    }

    // Jalan Raya: Mobil & Motor + Zebra Cross Safety Learning!
    if (roadWarnCd > 0) roadWarnCd -= dt;
    if (zebraRewardCd > 0) zebraRewardCd -= dt;
    const onRoad = Math.abs(ale.z - ROAD_Z) < ROAD_HALF_W + 0.35;
    for (const v of vehicles) {
      if (v.brakeT > 0) {
        v.brakeT = Math.max(0, v.brakeT - dt);
      } else {
        const dv = Math.hypot(ale.x - v.x, ale.z - v.lane);
        if (onRoad && dv < 2.8) {
          // Rem otomatis (aman!) + klakson + Ale mundur ke trotoar
          v.brakeT = 1.8;
          ale.z = ale.z < ROAD_Z ? ROAD_Z - ROAD_HALF_W - 1.25 : ROAD_Z + ROAD_HALF_W + 1.25;
          ale.tx = null; ale.tz = null;
          ale.jumpT = 0.85; ale.jumpH = 1.1;
          if (roadWarnCd <= 0) {
            roadWarnCd = 4.2;
            spawnBurst3D(v.x, v.lane, '#FFD93D');
            showFloatMsg(`${v.emo} Tin-tin! Hati-hati!`);
            hooks.onRoadWarn && hooks.onRoadWarn(v.kind);
          }
        } else {
          v.x += v.dir * v.spd * dt;
          if (v.x > 26) v.x = -26;
          if (v.x < -26) v.x = 26;
        }
      }
      v.mesh.position.x = v.x;
      v.mesh.position.y = Math.sin(clockT * 14 + v.x) * 0.03;
    }
    // Deteksi menyeberang dengan aman lewat Zebra Cross (x sekitar 0)!
    const curSide = ale.z < ROAD_Z - ROAD_HALF_W - 0.3 ? -1 : (ale.z > ROAD_Z + ROAD_HALF_W + 0.3 ? 1 : 0);
    if (curSide !== 0) {
      if (lastRoadSide !== 0 && curSide !== lastRoadSide && Math.abs(ale.x) < 2.6 && zebraRewardCd <= 0) {
        zebraRewardCd = 22;
        spawnBurst3D(ale.x, ale.z, '#FFD93D');
        showFloatMsg('🦓 Pintar! Zebra Cross! +1 ⭐');
        hooks.onZebraSafe && hooks.onZebraSafe();
      }
      lastRoadSide = curSide;
    }

    // Road, Pond & Crocodile Swamp on Mini-Map
    ctx.fillStyle = 'rgba(60,66,82,0.85)';
    ctx.fillRect(S/2 - 25*k, S/2 + (ROAD_Z - ROAD_HALF_W)*k, 50*k, ROAD_HALF_W*2*k);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(S/2 - 2*k, S/2 + (ROAD_Z - ROAD_HALF_W)*k, 4*k, ROAD_HALF_W*2*k);

    ctx.beginPath(); ctx.arc(S/2 + POND_POS.x*k, S/2 + POND_POS.z*k, POND_POS.r*k, 0, Math.PI*2);
    ctx.fillStyle = 'rgba(61,166,255,0.9)'; ctx.fill();

    ctx.beginPath(); ctx.arc(S/2 + SWAMP_POS.x*k, S/2 + SWAMP_POS.z*k, SWAMP_POS.r*k, 0, Math.PI*2);
    ctx.fillStyle = 'rgba(46,125,75,0.92)'; ctx.fill();

    // Portals
    let foundPortal = null;
    for (const p of PORTALS) {
      if (Math.hypot(ale.x - p.x, ale.z - p.z) < 2.6) { foundPortal = p; break; }
    }
    if (foundPortal !== ale.nearPortal) {
      ale.nearPortal = foundPortal;
      updatePortalUI(foundPortal);
      if (foundPortal) { ale.jumpT = 0.7; ale.jumpH = 1.1; hooks.onNearPortal(foundPortal); }
    }

    // === TREASURE HUNT 3D UPDATE (Peta, Jalur Merah Putus-Putus, 3 Pos Petunjuk & Harta Karun X) ===
    if (mapScrollMesh) {
      mapScrollMesh.visible = !hunt.active;
      if (!hunt.active) {
        mapScrollMesh.rotation.y = clockT * 1.4;
        mapScrollMesh.position.y = Math.sin(clockT * 3) * 0.18;
        if (!pickupLocked && Math.hypot(ale.x - mapScrollMesh.position.x, ale.z - mapScrollMesh.position.z) < 2.1) {
          startHuntInternal(true);
        }
      }
    }

    if (hunt.active && hunt.points.length) {
      const targetPt = hunt.points[hunt.step];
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
          treasureXMesh.position.set(targetPt.x, 0, targetPt.z);
          const sc = 1 + Math.sin(clockT * 5) * 0.08;
          treasureXMesh.scale.set(sc, 1, sc);
        }
      }
      if (finalChestMesh) {
        finalChestMesh.mesh.visible = false;
      }

      // Jalur Hint Merah Putus-Putus mengalir dari Ale menuju Pos aktif!
      const dx = targetPt.x - ale.x, dz = targetPt.z - ale.z;
      const dist = Math.hypot(dx, dz);
      const ang = Math.atan2(dx, dz);
      const spacing = 1.75;
      const flow = (clockT * 2.4) % spacing;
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

      // Cek apakah Ale sudah sampai di Pos Petunjuk / Tanda X!
      if (!pickupLocked && dist < 2.25) {
        if (!isFinal) {
          const foundStep = hunt.step + 1;
          const nextPt = hunt.points[hunt.step + 1];
          hunt.step++;
          ale.jumpT = 1; ale.jumpH = 1.7; ale.spinT = 1;
          spawnBurst3D(targetPt.x, targetPt.z, '#FF3B30');
          spawnBurst3D(targetPt.x, targetPt.z, '#FFD93D');
          showFloatMsg(`🗺️ Petunjuk ${foundStep}/3! ✨`);
          hooks.onTreasureClue && hooks.onTreasureClue(foundStep, hunt.points.length - 1, targetPt, nextPt);
        } else {
          // HARTA KARUN DITEMUKAN!!
          hunt.active = false;
          trailDots.forEach(d => { d.visible = false; });
          if (clueMarker) clueMarker.visible = false;
          if (treasureXMesh) treasureXMesh.visible = false;
          if (finalChestMesh) {
            finalChestMesh.mesh.position.set(targetPt.x, 0, targetPt.z);
            finalChestMesh.mesh.visible = true;
            finalChestMesh.lidPivot.rotation.x = -1.25;
            setTimeout(()=>{ if (finalChestMesh) finalChestMesh.mesh.visible = false; }, 5500);
          }
          ale.jumpT = 1; ale.jumpH = 2.4; ale.spinT = 1.6;
          ['#FFD93D','#FF5252','#4CC38A','#4D96FF','#FF7EB6'].forEach((c, i)=>{
            spawnBurst3D(targetPt.x + Math.cos(i*1.25)*1.8, targetPt.z + Math.sin(i*1.25)*1.8, c);
          });
          showFloatMsg('💎 HARTA KARUN! +5 ⭐');
          hooks.onTreasureWin && hooks.onTreasureWin(targetPt);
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
        const rbCols = ['#FF5252','#FF9F43','#FFD93D','#4CC38A','#4D96FF','#9B72F2','#FF7EB6'];
        const col = rbCols[Math.floor(Math.random() * rbCols.length)];
        spawnBurst3D(ale.x + (Math.random()-0.5)*7, ale.z + (Math.random()-0.5)*7, col);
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
      if (sw.life <= 0) { scene.remove(sw.mesh); shockwaves.splice(i, 1); }
    }
    for (let i = dustPuffs.length - 1; i >= 0; i--) {
      const dp = dustPuffs[i];
      dp.life -= dt;
      dp.mesh.position.y += 0.9 * dt;
      const k = dp.life / dp.maxLife;
      dp.mesh.scale.setScalar(1.3 - k * 0.5);
      dp.mesh.material.opacity = Math.max(0, k * 0.55);
      if (dp.life <= 0) { scene.remove(dp.mesh); dustPuffs.splice(i, 1); }
    }
  }

  function renderMiniMap(){
    if (!miniCtx || !miniCanvas) return;
    const S = miniCanvas.width, R = S/2 - 4, k = R / (WORLD_R + 1.5);
    const ctx = miniCtx;
    ctx.clearRect(0, 0, S, S);

    ctx.beginPath(); ctx.arc(S/2, S/2, R, 0, Math.PI*2);
    ctx.fillStyle = 'rgba(124,227,130,0.88)'; ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = '#ffffff'; ctx.stroke();

    // Road, Pond & Crocodile Swamp on Mini-Map
    ctx.fillStyle = 'rgba(60,66,82,0.85)';
    ctx.fillRect(S/2 - 25*k, S/2 + (ROAD_Z - ROAD_HALF_W)*k, 50*k, ROAD_HALF_W*2*k);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(S/2 - 2*k, S/2 + (ROAD_Z - ROAD_HALF_W)*k, 4*k, ROAD_HALF_W*2*k);

    ctx.beginPath(); ctx.arc(S/2 + POND_POS.x*k, S/2 + POND_POS.z*k, POND_POS.r*k, 0, Math.PI*2);
    ctx.fillStyle = 'rgba(61,166,255,0.9)'; ctx.fill();

    ctx.beginPath(); ctx.arc(S/2 + SWAMP_POS.x*k, S/2 + SWAMP_POS.z*k, SWAMP_POS.r*k, 0, Math.PI*2);
    ctx.fillStyle = 'rgba(46,125,75,0.92)'; ctx.fill();

    // Portals
    PORTALS.forEach(p=>{
      ctx.beginPath(); ctx.arc(S/2 + p.x*k, S/2 + p.z*k, 4.2, 0, Math.PI*2);
      ctx.fillStyle = p.hex; ctx.fill();
    });

    // Uncollected orbs
    orbs.forEach(o=>{
      if(o.collected) return;
      const isM = o.L === missionL;
      ctx.beginPath(); ctx.arc(S/2 + o.x*k, S/2 + o.z*k, isM?4.5:2.5, 0, Math.PI*2);
      ctx.fillStyle = isM ? '#FFD93D' : '#ffffff'; ctx.fill();
    });

    // Treasure Hunt Red Dashed Path on Mini-Map!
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
      ctx.fillStyle = '#FF2D2D';
      ctx.font = '700 11px sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('✕', S/2 + fin.x*k, S/2 + fin.z*k);
      ctx.restore();
    }

    // Ale dot
    ctx.beginPath(); ctx.arc(S/2 + ale.x*k, S/2 + ale.z*k, 5, 0, Math.PI*2);
    ctx.fillStyle = '#FF3D8B'; ctx.fill();
    ctx.lineWidth = 2; ctx.strokeStyle = '#ffffff'; ctx.stroke();
  }

  function render3D(){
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
    const camY = zoomFar ? 23.5 : 14.5;
    const camZOff = zoomFar ? 19.5 : 12.2;
    camera.position.x += (ale.x - camera.position.x) * 0.08;
    camera.position.z += (ale.z + camZOff - camera.position.z) * 0.08;
    camera.position.y += (camY - camera.position.y) * 0.08;
    camera.lookAt(ale.x, 0.5, ale.z);

    // Orbs (redup lembut saat jeda kunci aktif)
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

    if (targetOrb && arrowGroup) {
      arrowGroup.visible = true;
      arrowGroup.position.set(ale.x, 0.45, ale.z);
      arrowGroup.rotation.y = Math.atan2(targetOrb.x - ale.x, targetOrb.z - ale.z);
    } else if (arrowGroup) arrowGroup.visible = false;

    portalMeshes.forEach(pm=>{
      const d = pm.userData;
      d.sprite.position.y = 2.8 + Math.sin(clockT*2.4 + d.ph)*0.22;
      d.ring.scale.setScalar(1 + Math.sin(clockT*3 + d.ph)*0.07);
    });
    trees.forEach(t=>{ t.rotation.z = Math.sin(clockT*1.6 + t.userData.ph)*0.035; });
    clouds.forEach(cl=>{
      cl.position.x += cl.userData.spd * 0.02;
      if (cl.position.x > 36) cl.position.x = -36;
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
    if (balloonGroup) balloonGroup.position.y = Math.sin(clockT * 0.8) * 1.1;
    if (fishMesh) {
      const fph = (clockT * 1.4) % (Math.PI*2);
      const jump = Math.max(0, Math.sin(fph));
      fishMesh.position.y = -0.15 + jump * 1.4;
      fishMesh.rotation.z = Math.cos(fph) * 0.6;
    }
    if (targetRing && targetRing.visible) targetRing.scale.setScalar(1 + Math.sin(clockT*8)*0.16);

    renderer.render(scene, camera);
    renderMiniMap();
  }

  function renderFallback2D(){
    if (!fbCanvas || !fbCtx) return;
    const w = fbCanvas.width, h = fbCanvas.height, ctx = fbCtx;
    const scale = Math.min(w, h) / (zoomFar ? 34 : 24);
    const toScr = (wx, wz) => [w/2 + (wx - ale.x)*scale, h/2 + (wz - ale.z)*scale*0.78];

    ctx.fillStyle = '#52C2FF'; ctx.fillRect(0, 0, w, h);
    const [ix, iz] = toScr(0, 0);
    ctx.beginPath(); ctx.ellipse(ix, iz, (WORLD_R+2)*scale, (WORLD_R+2)*scale*0.78, 0, 0, Math.PI*2);
    ctx.fillStyle = '#FFE69E'; ctx.fill();
    ctx.beginPath(); ctx.ellipse(ix, iz, WORLD_R*scale, WORLD_R*scale*0.78, 0, 0, Math.PI*2);
    ctx.fillStyle = '#7CE382'; ctx.fill();

    PORTALS.forEach(p=>{
      const [px, pz] = toScr(p.x, p.z);
      ctx.beginPath(); ctx.ellipse(px, pz, 2.1*scale, 1.6*scale, 0, 0, Math.PI*2);
      ctx.fillStyle = p.hex; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = '#FFD93D'; ctx.stroke();
      ctx.font = '32px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(p.emo, px, pz - 14);
    });
    orbs.forEach(o=>{
      if(o.collected) return;
      const [ox, oz] = toScr(o.x, o.z);
      ctx.beginPath(); ctx.arc(ox, oz - 8, 22, 0, Math.PI*2);
      ctx.fillStyle = o.colHex; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = '#fff'; ctx.stroke();
      ctx.fillStyle = '#fff'; ctx.font = '700 24px Fredoka, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(o.L, ox, oz - 7);
    });
    const [ax, az] = toScr(ale.x, ale.z);
    ctx.beginPath(); ctx.arc(ax, az - 4, 20, 0, Math.PI*2); ctx.fillStyle = '#FF7EB6'; ctx.fill();
    ctx.beginPath(); ctx.arc(ax, az - 18, 16, 0, Math.PI*2); ctx.fillStyle = '#FFE0C4'; ctx.fill();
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
      hunt.foundAt = Date.now();
      ale.tx = null; ale.tz = null;
      ale.jumpT = 0.85; ale.jumpH = 1.4;
      if (mode3D) spawnBurst3D(ale.x, ale.z, '#FFD93D');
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

      let dragging = false;
      stageEl.addEventListener('pointerdown', e=>{
        if (e.target.closest('.advPortalPop,.advCardPop,.advMiniBtns,.advMapBtn,.tMapModal')) return;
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
      cancelAnimationFrame(rafId);
      ale.tx = null; ale.tz = null;
      if (ale.nearPortal) {
        // Geser sedikit dari portal agar saat kembali ke 3D tidak langsung ketutup popup lagi
        const dx = ale.x - ale.nearPortal.x, dz = ale.z - ale.nearPortal.z;
        const d = Math.hypot(dx, dz) || 1;
        if (d < 5.2) { ale.x = ale.nearPortal.x + (dx / d) * 5.6; ale.z = ale.nearPortal.z + (dz / d) * 5.6; }
        ale.nearPortal = null;
      }
      updatePortalUI(null);
    },
    toggleZoom(){ zoomFar = !zoomFar; return zoomFar; },
    rainbowShow(){
      rainbowShowT = 6.5; rainbowBurstCd = 0;
      ale.jumpT = 1; ale.jumpH = 2.0; ale.spinT = 1.2;
      if (mode3D) {
        ['#FF5252','#FF9F43','#FFD93D','#4CC38A','#4D96FF','#9B72F2'].forEach((c, i) => {
          spawnBurst3D(ale.x + Math.cos(i*1.05)*2.5, ale.z + Math.sin(i*1.05)*2.5, c);
        });
        showFloatMsg('🌈 Pelangi Cantik! ✨');
      }
    },
    startTreasureHunt(){ return startHuntInternal(true); },
    getTreasureState(){
      return {
        active: hunt.active,
        step: hunt.step,
        totalClues: hunt.points.length ? hunt.points.length - 1 : 3,
        points: hunt.points,
        aleX: ale.x, aleZ: ale.z,
        worldR: WORLD_R,
        pond: POND_POS,
        swamp: SWAMP_POS,
        roadZ: ROAD_Z,
        portals: PORTALS
      };
    },
    resize: handleResize,
    getCollected(){ return collectedCount; },
    getMission(){ return missionL; }
  };
})();
