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
    { id:'jejak',  x:-21,   z:-11,  emo:'✍️', title:'Studio Tulis', sub:'Tulis huruf pakai jari!',col:0xFF9F43, hex:'#FF9F43' }
  ];

  const TRAMPOLINES = [
    { x: -11, z: -14, col:0xFF6B6B },
    { x:  12, z:  15, col:0x9B72F2 },
    { x: -15, z:   2, col:0xFF9F43 }
  ];

  const CHEST_SPOTS = [
    { x: -14, z: -19 },
    { x:  16, z:  -2 },
    { x: -12, z:  18 }
  ];

  const ANIMAL_DEFS = [
    { name:'Domba',   L:'D', emo:'🐑', say:'Mbek! Halo Ale! Ini Domba, huruf D!',   x: -4, z: 14, col:0xFFF8F0 },
    { name:'Kelinci', L:'K', emo:'🐰', say:'Lompat lompat! Ini Kelinci, huruf K!', x:  8, z: 12, col:0xFFE4EE },
    { name:'Bebek',   L:'B', emo:'🦆', say:'Kwek kwek! Ini Bebek, huruf B!',       x: 15, z:-15, col:0xFFD93D },
    { name:'Kucing',  L:'K', emo:'🐱', say:'Meong! Halo Ale! Ini Kucing, huruf K!',x: -9, z:  8, col:0xFFB870 }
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
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.55, 14, 12), mat);
    body.scale.set(1, 0.85, 1.25); body.position.y = 0.55; body.castShadow = true; g.add(body);

    const hd = new THREE.Mesh(new THREE.SphereGeometry(0.38, 14, 12), mat);
    hd.position.set(0, 0.95, 0.55); hd.castShadow = true; g.add(hd);

    const eyeM = new THREE.MeshBasicMaterial({ color:0x222233 });
    [-0.14, 0.14].forEach(ex=>{
      const e = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 8), eyeM);
      e.position.set(ex, 1.0, 0.88); g.add(e);
    });

    // Cute ears
    const earH = def.name==='Kelinci' ? 0.55 : 0.22;
    [-0.18, 0.18].forEach(ex=>{
      const ear = new THREE.Mesh(new THREE.CapsuleGeometry ? new THREE.CylinderGeometry(0.08,0.09,earH,8) : new THREE.CylinderGeometry(0.08,0.09,earH,8), mat);
      ear.position.set(ex, 1.25 + earH*0.25, 0.5); g.add(ear);
    });

    // Floating emoji label above animal
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map:makeBadgeTex(def.emo, '#ffffff', false), transparent:true }));
    sp.scale.set(1.1, 1.1, 1); sp.position.y = 2.0; g.add(sp);

    g.position.set(def.x, 0, def.z);
    scene.add(g);
    return { def, mesh:g, cx:def.x, cz:def.z, ph:Math.random()*6.28, cooldown:0, hopT:0 };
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

    // Shimmering Blue Lagoon + Wooden Bridge + Jumping Fish
    const pond = new THREE.Mesh(
      new THREE.CircleGeometry(5.2, 28),
      new THREE.MeshStandardMaterial({ color:0x4DA8FF, roughness:0.22, metalness:0.12 })
    );
    pond.rotation.x = -Math.PI/2; pond.position.set(15.5, 0.035, -14.5); scene.add(pond);

    const bridge = new THREE.Mesh(
      new THREE.BoxGeometry(2.2, 0.2, 6.4),
      new THREE.MeshStandardMaterial({ color:0xC98A52, roughness:0.8 })
    );
    bridge.position.set(17.5, 0.16, -12.5); bridge.rotation.y = 0.6; scene.add(bridge);

    fishMesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.42, 12, 10),
      new THREE.MeshStandardMaterial({ color:0xFF9F43, roughness:0.4 })
    );
    fishMesh.scale.set(1.4, 0.9, 0.7);
    fishMesh.position.set(14.8, 0.2, -15.2);
    scene.add(fishMesh);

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

    // Friendly 3D Animals
    for (const a of animals) {
      if (a.cooldown > 0) a.cooldown -= dt;
      if (a.hopT > 0) a.hopT = Math.max(0, a.hopT - dt * 2.5);
      const ax = a.cx + Math.cos(clockT*0.45 + a.ph) * 2.2;
      const az = a.cz + Math.sin(clockT*0.45 + a.ph) * 2.2;
      a.mesh.position.x = ax; a.mesh.position.z = az;
      a.mesh.position.y = Math.sin(a.hopT * Math.PI) * 1.1;
      a.mesh.rotation.y = Math.atan2(-Math.sin(clockT*0.45+a.ph), Math.cos(clockT*0.45+a.ph));
      if (a.cooldown <= 0 && Math.hypot(ale.x - ax, ale.z - az) < 2.0) {
        a.cooldown = 4.5; a.hopT = 1;
        spawnBurst3D(ax, az, '#FF7EB6');
        showFloatMsg(`${a.def.emo} ${a.def.name}!`);
        hooks.onGreetAnimal(a.def);
      }
    }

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

  window.Adventure3D = {
    PORTALS,
    init(stage, popEl, miniEl, cbHooks){
      stageEl = stage; portalPop = popEl; miniCanvas = miniEl;
      miniCtx = miniEl ? miniEl.getContext('2d') : null;
      hooks = cbHooks;

      let dragging = false;
      stageEl.addEventListener('pointerdown', e=>{
        if (e.target.closest('.advPortalPop,.advCardPop,.advMiniBtns')) return;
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
    resize: handleResize,
    getCollected(){ return collectedCount; },
    getMission(){ return missionL; }
  };
})();
