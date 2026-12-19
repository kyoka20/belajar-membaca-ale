const COLORS=['#FF6B6B','#FF9F43','#4CC38A','#4D96FF','#9B72F2','#FF7EB6','#F7B32B','#2EC4B6'];

/* Setiap huruf A-Z punya 4-6 kosakata ramah anak 3 tahun! (H default = Hujan, Harimau sampingan) */
const LETTER_BANK=[
 ['A',[['Ale','@ale'],['Ayam','🐔'],['Apel','🍎'],['Anggur','🍇'],['Awan','☁️'],['Api','🔥']]],
 ['B',[['Bola','⚽'],['Baju','👕'],['Bebek','🦆'],['Bintang','⭐'],['Burung','🐦'],['Bunga','🌸']]],
 ['C',[['Cicak','🦎'],['Ceri','🍒'],['Cumi','🦑'],['Cokelat','🍫'],['Cangkir','☕'],['Cacing','🪱']]],
 ['D',[['Domba','🐑'],['Dino','🦕'],['Donat','🍩'],['Dadu','🎲'],['Daun','🍃'],['Drum','🥁']]],
 ['E',[['Ember','🪣'],['Es krim','🍦'],['Elang','🦅'],['Ekor','🦊'],['Emas','🪙']]],
 ['F',[['Foto','📷'],['Flamingo','🦩'],['Feri','⛴️'],['Film','🎬'],['Fluit','🪈']]],
 ['G',[['Gajah','🐘'],['Gigi','🦷'],['Gitar','🎸'],['Gula','#gula'],['Gelas','🥛'],['Gunung','⛰️']]],
 ['H',[['Hujan','🌧️'],['Harimau','🐯'],['Hati','❤️'],['Helikopter','🚁'],['Hiu','🦈'],['Hadiah','🎁']]],
 ['I',[['Ikan','🐟'],['Itik','🐥'],['Ibu','👩'],['Iguana','🦎'],['Intan','💎']]],
 ['J',[['Jeruk','🍊'],['Jerapah','🦒'],['Jagung','🌽'],['Jam','⏰'],['Jari','☝️'],['Jaket','🧥']]],
 ['K',[['Kucing','🐱'],['Kupu-kupu','🦋'],['Kelinci','🐰'],['Kue','🎂'],['Kuda','🐴'],['Kado','🎁']]],
 ['L',[['Lebah','🐝'],['Lampu','💡'],['Lumba-lumba','🐬'],['Labu','🎃'],['Laba-laba','🕷️'],['Lolipop','🍭']]],
 ['M',[['Mobil','🚗'],['Monyet','🐒'],['Mangga','🥭'],['Madu','🍯'],['Matahari','☀️'],['Melon','🍈']]],
 ['N',[['Nanas','🍍'],['Naga','🐉'],['Nasi','🍚'],['Nyamuk','🦟'],['Nada','🎵']]],
 ['O',[['Ombak','🌊'],['Obor','🔥'],['Onta','🐪'],['Obat','💊'],['Onde','🍡']]],
 ['P',[['Pisang','🍌'],['Panda','🐼'],['Pesawat','✈️'],['Payung','☂️'],['Pelangi','🌈'],['Paus','🐋']]],
 ['Q',[['Quokka','🐹'],['Qori','📖'],['Quran','📗']]],
 ['R',[['Rumah','🏠'],['Roket','🚀'],['Roti','🍞'],['Rusa','🦌'],['Robot','🤖'],['Roda','🛞']]],
 ['S',[['Sapi','🐄'],['Singa','🦁'],['Semangka','🍉'],['Susu','🥛'],['Siput','🐌'],['Sepeda','🚲']]],
 ['T',[['Topi','👒'],['Tupai','🐿️'],['Truk','🚚'],['Tomat','🍅'],['Tikus','🐭'],['Telur','🥚']]],
 ['U',[['Ular','🐍'],['Udang','🦐'],['Ulat','🐛'],['Ubur-ubur','🪼'],['Uang','💰']]],
 ['V',[['Vas','🏺'],['Violin','🎻'],['Van','🚐'],['Vampir','🧛'],['Voli','🏐']]],
 ['W',[['Wortel','🥕'],['Wajan','🍳'],['Wayang','🎭'],['Wafel','🧇'],['Warna','🎨']]],
 ['X',[['Xilofon','🎶'],['X-ray','🦴'],['Xenia','🚗']]],
 ['Y',[['Yoyo','🪀'],['Yoghurt','🥛'],['Yak','🐃'],['Yuyu','🦀']]],
 ['Z',[['Zebra','🦓'],['Zaitun','🫒'],['Zodiak','✨'],['Zigzag','⚡']]]
];
const LETTERS=LETTER_BANK.map(([L,ws])=>[L,ws[0][0],ws[0][1]]);
const VOWELS=['A','I','U','E','O'];
const ALES=['ale.jpg','ale2.jpg','ale3.jpg','ale4.jpg','ale5.jpg','ale6.jpg','ale7.jpg','ale8.jpg','ale9.jpg','ale10.jpg','ale11.jpg','ale12.jpg','ale13.jpg','ale14.jpg','ale15.jpg','ale16.jpg','ale17.jpg','ale18.jpg','ale19.jpg','ale20.jpg'];
const aleImg=()=>'images/'+ALES[Math.floor(Math.random()*ALES.length)];

const ART={
 meja:`<svg viewBox="0 0 100 100"><ellipse cx="50" cy="90" rx="40" ry="5" fill="#000" opacity=".12"/><rect x="16" y="44" width="8" height="44" rx="3" fill="#A0522D"/><rect x="76" y="44" width="8" height="44" rx="3" fill="#A0522D"/><rect x="28" y="46" width="6" height="34" rx="3" fill="#8B4513"/><rect x="66" y="46" width="6" height="34" rx="3" fill="#8B4513"/><rect x="18" y="44" width="64" height="7" fill="#8B4513"/><path d="M10 34h80l-6 10H16z" fill="#C97A3F"/><rect x="8" y="28" width="84" height="8" rx="4" fill="#E0954F"/><path d="M18 31h30M56 31h18" stroke="#F4B676" stroke-width="2" stroke-linecap="round"/><rect x="40" y="16" width="20" height="12" rx="3" fill="#4D96FF"/><path d="M60 19c6 0 6 7 0 7" stroke="#4D96FF" stroke-width="3" fill="none"/></svg>`,
 tahu:`<svg viewBox="0 0 100 100"><ellipse cx="50" cy="84" rx="42" ry="8" fill="#fff" stroke="#ddd" stroke-width="2"/><g><path d="M14 52l20-10 20 8v22l-20 10-20-8z" fill="#E8A33D"/><path d="M14 52l20 8 20-10-20-8z" fill="#F6C766"/><path d="M34 60v22l20-10V50z" fill="#D18A26"/></g><g><path d="M48 46l20-10 20 8v22l-20 10-20-8z" fill="#E8A33D"/><path d="M48 46l20 8 20-10-20-8z" fill="#F6C766"/><path d="M68 54v22l20-10V44z" fill="#D18A26"/></g><g><path d="M30 34l20-10 20 8v20l-20 10-20-8z" fill="#EFB24C"/><path d="M30 34l20 8 20-10-20-8z" fill="#FAD885"/><path d="M50 42v20l20-10V32z" fill="#DA962F"/></g><circle cx="40" cy="30" r="1.6" fill="#fff" opacity=".8"/><circle cx="58" cy="28" r="1.4" fill="#fff" opacity=".8"/></svg>`,
 gula:`<svg viewBox="0 0 100 100"><ellipse cx="50" cy="88" rx="38" ry="6" fill="#000" opacity=".1"/><g stroke="#C9D6EA" stroke-width="1.5"><path d="M14 62l18-8 18 8v20l-18 8-18-8z" fill="#fff"/><path d="M14 62l18 8 18-8-18-8z" fill="#F4F8FF"/><path d="M32 70v20l18-8V62z" fill="#E3EBF7"/><path d="M50 62l18-8 18 8v20l-18 8-18-8z" fill="#fff"/><path d="M50 62l18 8 18-8-18-8z" fill="#F4F8FF"/><path d="M68 70v20l18-8V62z" fill="#E3EBF7"/><path d="M32 36l18-8 18 8v20l-18 8-18-8z" fill="#fff"/><path d="M32 36l18 8 18-8-18-8z" fill="#F4F8FF"/><path d="M50 44v20l18-8V36z" fill="#E3EBF7"/></g><path d="M80 14l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#FFD93D"/><path d="M18 22l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#FF7EB6"/></svg>`
};
const art=k=>ART[k]?ART[k].replace('<svg ','<svg style="width:1.2em;height:1.2em;vertical-align:-.15em;overflow:visible" '):'';
const pic=(e,px=110)=>e==='@ale'?`<img class="face" src="${aleImg()}" alt="Ale" style="width:${px}px;height:${px}px">`:(e&&e[0]==='#'?art(e.slice(1)):e);

const CONS=['b','c','d','f','g','h','j','k','l','m','n','p','r','s','t','v','w','y'];
/* Kosakata 2 suku kata yang diperbanyak (110+ kata ramah balita!) */
const WORDS=[
 ['Ale','@ale',['A','le']],
 ['mama','👩'],['papa','👨'],['susu','🥛'],['pipi','😊'],['bobo','😴'],
 ['buku','📕'],['bola','⚽'],['kaki','🦶'],['mata','👁️'],['sapi','🐄'],
 ['topi','👒'],['roti','🍞'],['kuda','🐴'],['baju','👕'],['batu','🪨'],
 ['meja','#meja'],['nasi','🍚'],['gigi','🦷'],['lima','🖐️'],['kopi','☕'],
 ['paku','🔩'],['palu','🔨'],['dasi','👔'],['rusa','🦌'],['sawi','🥬'],['labu','🎃'],
 ['bulu','🪶'],['kaca','🪞'],['pita','🎀'],['kado','🎁'],['kota','🏙️'],['peta','🗺️'],
 ['kuku','💅'],['muka','😀'],['bayi','👶'],['ratu','👸'],['raja','🤴'],['sapu','🧹'],
 ['foto','📷'],['dadu','🎲'],['yoyo','🪀'],['keju','🧀'],['madu','🍯'],['kiwi','🥝'],
 ['soda','🥤'],['sate','🍢'],['kera','🐒'],['cumi','🦑'],['pena','🖊️'],['sofa','🛋️'],
 ['jari','☝️'],['bumi','🌍'],['toko','🏪'],['pagi','🌅'],
 ['babi','🐷'],['naga','🐉'],['kura','🐢'],['kupu','🦋'],['dino','🦕'],['bolu','🍰'],
 ['soto','🍜'],['kari','🍛'],['ceri','🍒'],['cabe','🌶️'],['teko','🫖'],['tahu','#tahu'],
 ['gula','#gula'],['roda','🛞'],['kayu','🪵'],['padi','🌾'],['tali','🪢'],['hati','❤️'],
 ['kano','🛶'],['lagu','🎵'],['lava','🌋'],['guru','🧑‍🏫'],['peri','🧚'],['koki','🧑‍🍳'],['duri','🌵'],
 /* Tambahan kosakata baru yang playful */
 ['biru','🔵'],['baru','✨'],['beo','🦜'],['bisa','💪'],['busa','🫧'],
 ['dadu','🎲'],['dagu','😊'],['dara','🕊️'],['desa','🏡'],['dosa','🙈'],
 ['kado','🎁'],['koki','🧑‍🍳'],['kuda','🐴'],['kuku','💅'],['kera','🐒'],
 ['laba','🕷️'],['lada','🌶️'],['lidi','🥢'],['lima','🖐️'],['lupa','🤔'],
 ['madu','🍯'],['mami','👩'],['misi','🧭'],['momo','🍑'],['muka','😀'],
 ['nada','🎶'],['naga','🐉'],['nasi','🍚'],['nila','🐟'],['nona','👧'],
 ['padi','🌾'],['papi','👨'],['peri','🧚'],['pipa','🪈'],['puri','🏰'],
 ['raja','🤴'],['rapi','✨'],['ratu','👸'],['roda','🛞'],['rusa','🦌'],
 ['saku','👖'],['sapi','🐄'],['sate','🍢'],['siku','💪'],['susu','🥛'],
 ['tali','🪢'],['tamu','🙋'],['tari','💃'],['tebu','🎋'],['tisu','🧻'],
 ['tuna','🐟'],['tuas','🕹️'],['tugu','🗼'],['tuli','👂'],['tuba','🎺'],
 ['bata','🧱'],['biji','🌱'],['bima','🦸'],['bola','⚽'],['bubu','🧺'],
 ['dina','👧'],['dini','🌅'],['dudu','🪑'],['kaki','🦶'],['kayu','🪵'],
 ['kilo','⚖️'],['kini','⏰'],['kode','🔐'],['koma','✏️'],['kuli','👷'],
 ['laci','🗄️'],['lalu','➡️'],['lama','⏳'],['lari','🏃'],['luka','🩹'],
 ['maju','🚀'],['malu','😳'],['mani','📿'],['mari','👋'],['mati','💤'],
 ['mini','🤏'],['misa','🔔'],['mode','👗'],['muda','🌱'],['mula','🏁'],
 ['nana','👧'],['nini','👵'],['nota','🧾'],['nusa','🏝️'],['paha','🍗'],
 ['pala','🌰'],['papa','👨'],['paru','🫁'],['paus','🐋'],['peka','💡'],
 ['peta','🗺️'],['pita','🎀'],['pola','🎨'],['poni','👧'],['pupa','🐛'],
 ['rama','🦋'],['rasi','✨'],['rata','📏'],['ribu','💰'],['riuh','🎉'],
 ['roba','🤖'],['rugi','😢'],['rupa','🪞'],['sagu','🥣'],['sapa','👋'],
 ['sari','🍯'],['sawi','🥬'],['seda','🎀'],['seni','🎨'],['sisa','🍽️'],
 ['sore','🌇'],['suka','💖'],['tahu','#tahu'],['tapa','🧘'],['tata','📦'],
 ['teko','🫖'],['tema','🎭'],['tiga','3️⃣'],['tipi','⛺'],['toko','🏪']
];
// Deduplicate WORDS by lowercase word
const UNIQUE_WORDS=[];
const _seenW=new Set();
for(const w of WORDS){const k=w[0].toLowerCase();if(!_seenW.has(k)){_seenW.add(k);UNIQUE_WORDS.push(w);}}
const color=i=>COLORS[i%COLORS.length];

/* ---------- Suara (suara Google Translate / robotic kesukaan Ale!) ---------- */
const IS_IOS=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
let voice=null, VOICES=[];
const FEM=/damayanti|gadis|female|wanita|perempuan|google bahasa indonesia|id-id-x-idc|id-id-x-ide|id-id-x-dfz/i;
const MALE=/ardi|\bmale|pria|laki|id-id-x-idd/i;
function pickVoice(){
  const vs=speechSynthesis.getVoices?speechSynthesis.getVoices():[];
  VOICES=vs.filter(v=>/^id(-|_)/i.test(v.lang)||/indones/i.test(v.name));
  const rank=v=>{const n=v.name+' '+(v.voiceURI||'');return (FEM.test(n)?0:MALE.test(n)?2:1)+(v.localService?0:.1);};
  VOICES.sort((a,b)=>rank(a)-rank(b));
  let saved='';try{saved=localStorage.getItem('voice')||''}catch(e){}
  voice=VOICES.find(v=>saved&&(v.voiceURI===saved||v.name===saved))||VOICES[0]||null;
  const b=document.getElementById('voiceBtn');
  if(b)b.textContent=(navigator.onLine!==false)?'🗣️ Suara: Google ID':`🗣️ Suara: ${voice?shortV(voice):'Google ID'}${VOICES.length>1?' ↻':''}`;
}
const shortV=v=>v.name.replace(/microsoft|google|online|\(natural\)|bahasa|indonesian?|\(indonesia\)/gi,'').replace(/[-–]\s*$/,'').trim()||v.name;
if('speechSynthesis' in window){pickVoice();speechSynthesis.onvoiceschanged=pickVoice;}
let toastShown=false, speakingN=0;

// Reusable HTMLAudioElement untuk suara Google Translate TTS (andal di iPhone & tembus silent switch!)
const gAudio=new Audio();
gAudio.playsInline=true;
gAudio.preload='auto';
let gAudioSeq=0, gAudioUnlocked=false, gAudioDone=null;
const SILENT_WAV='data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';
function stopSpeak(){
  gAudioSeq++;
  try{gAudio.pause();}catch(e){}
  if(gAudioDone){const fn=gAudioDone;gAudioDone=null;fn();}
  if('speechSynthesis' in window){try{speechSynthesis.cancel();}catch(e){}}
}
function cleanTTS(t){
  return String(t||'').replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu,'').replace(/\s+/g,' ').trim().slice(0,190);
}
function playGoogleTTS(text,opts={}){
  const q=cleanTTS(text);
  if(!q)return Promise.resolve(true);
  return new Promise(res=>{
    if(!opts.queue){
      gAudioSeq++;
      if(gAudioDone){const fn=gAudioDone;gAudioDone=null;fn();}
    }
    const seq=++gAudioSeq;
    const rate=Math.max(0.75,Math.min(1.12,(opts.rate||0.88)+0.08));
    const url='https://translate.googleapis.com/translate_tts?ie=UTF-8&tl=id&client=gtx&q='+encodeURIComponent(q);
    let fin=false, timer=null, loadTimer=null, started=false;
    const finish=(ok)=>{
      if(fin)return;fin=true;clearTimeout(timer);clearTimeout(loadTimer);
      if(gAudioDone===cancelFinish)gAudioDone=null;
      speakingN=Math.max(0,speakingN-1);
      res(ok);
    };
    const cancelFinish=()=>finish(true);
    gAudioDone=cancelFinish;
    speakingN++;
    gAudio.onplaying=()=>{started=true;clearTimeout(loadTimer);};
    gAudio.onended=()=>finish(true);
    gAudio.onerror=()=>finish(false);
    gAudio.onloadedmetadata=()=>{try{gAudio.playbackRate=rate;}catch(e){}};
    try{
      gAudio.src=url;
      gAudio.playbackRate=rate;
      const p=gAudio.play();
      if(p&&typeof p.then==='function'){
        p.then(()=>{if(seq===gAudioSeq)try{gAudio.playbackRate=rate;}catch(e){}}).catch(()=>finish(false));
      }
      // Jika offline / jaringan macet >1.5 detik, langsung fallback ke suara offline perangkat!
      loadTimer=setTimeout(()=>{if(!started){try{gAudio.pause();}catch(e){}finish(false);}},1500);
      timer=setTimeout(()=>finish(true),Math.max(3800,q.length*115));
    }catch(e){finish(false);}
  });
}
function say(text,opts={}){
  return new Promise(res=>{
    const fallbackNative=()=>{
      // Fallback 1: Native Android APK TextToSpeech bridge (saat offline di APK)
      if(window.AndroidTTS&&typeof window.AndroidTTS.speak==='function'){
        try{
          speakingN++;
          window.AndroidTTS.speak(String(text), Number(opts.rate||0.85), 1.15, !opts.queue);
          const dur=Math.max(900,Math.min(3400,String(text).length*78));
          setTimeout(()=>{speakingN=Math.max(0,speakingN-1);res();},dur);
          return;
        }catch(e){}
      }
      // Fallback 2: Web SpeechSynthesis (dengan jeda kecil setelah cancel agar tidak bisu di Android Chrome)
      if(!('speechSynthesis' in window)){if(!toastShown){toastShown=true;toast('Perangkat ini belum mendukung suara 😊');}return res();}
      try{
        if(!voice)pickVoice();
        const doSpeak=()=>{
          const u=new SpeechSynthesisUtterance(text);
          u.lang='id-ID'; if(voice)u.voice=voice;
          u.rate=opts.rate||0.82; u.pitch=1.15;
          window._lastUtt=u;
          let fin=false;const end=()=>{if(fin)return;fin=true;speakingN=Math.max(0,speakingN-1);res();};
          u.onend=end; u.onerror=end;
          if(speechSynthesis.paused) speechSynthesis.resume();
          speakingN++;
          speechSynthesis.speak(u);
          setTimeout(end,Math.max(3500,text.length*110));
        };
        if(!opts.queue&&(speechSynthesis.speaking||speechSynthesis.pending)){
          speechSynthesis.cancel();
          setTimeout(doSpeak,45);
        }else{
          doSpeak();
        }
      }catch(e){res();}
    };
    // Prioritaskan suara Google Translate ID ("suara cewek robot" kesukaan Ale) di SEMUA perangkat (Android, iPhone, PC) saat online!
    if(navigator.onLine!==false){
      playGoogleTTS(text,opts).then(ok=>{if(ok)res(); else fallbackNative();});
      return;
    }
    fallbackNative();
  });
}
function toast(m){const t=document.getElementById('toast');t.textContent=m;t.style.display='block';clearTimeout(t._h);t._h=setTimeout(()=>t.style.display='none',3200);}
const NAMA={A:'a',B:'be',C:'ce',D:'de',E:'e',F:'ef',G:'ge',H:'ha',I:'i',J:'je',K:'ka',L:'el',M:'em',N:'en',O:'o',P:'pe',Q:'ki',R:'er',S:'es',T:'te',U:'u',V:'fe',W:'we',X:'eks',Y:'ye',Z:'zet'};
const wait=ms=>new Promise(r=>setTimeout(r,ms));

/* ---------- Bintang ---------- */
let stars=0; try{stars=+localStorage.getItem('stars')||0}catch(e){}
const starEl=document.getElementById('starCount'); starEl.textContent=stars;
function addStar(n=1){stars+=n;starEl.textContent=stars;try{localStorage.setItem('stars',stars)}catch(e){};updAdvHeroStats();}
function confetti(){
  const c=document.getElementById('confetti');const em=['⭐','🎉','🌟','🎈','💖','🦋'];
  for(let i=0;i<24;i++){const s=document.createElement('i');s.textContent=em[i%em.length];
    s.style.left=Math.random()*100+'vw';s.style.animationDelay=Math.random()*.4+'s';c.appendChild(s);setTimeout(()=>s.remove(),2200);}
}

/* ---------- Tabs (4 tab rapi: Huruf, Suku Kata, Main, Koleksi) ---------- */
function exitAdvFullscreen(){
  const w=document.getElementById('advWrap');
  if(w&&w.classList.contains('full')){
    w.classList.remove('full');
    const btn=document.getElementById('advFullBtn');
    if(btn&&typeof ICON_FULL_ENTER==='string'){
      btn.innerHTML=ICON_FULL_ENTER;
      btn.setAttribute('aria-label','Layar penuh 3D');
    }
  }
}
function switchTab(id){
  exitAdvFullscreen();
  if(typeof closeEventPopup==='function')closeEventPopup();
  const pt=document.getElementById('party');if(pt)pt.classList.remove('on');
  stopSpeak();
  document.querySelectorAll('#tabs button').forEach(x=>x.classList.toggle('on',x.dataset.t===id));
  document.querySelectorAll('main section').forEach(s=>s.classList.toggle('on',s.id===id));
  tone(900,0,.04,'sine',.08);
  if(id==='main'){
    if(advOpen){
      window.Adventure3D&&window.Adventure3D.start();
    } else if(!qInit||(Q&&Q.arena)){
      newQ();qInit=true;
    }
  }else{
    if(typeof arenaStop==='function')arenaStop();
    window.Adventure3D&&window.Adventure3D.stop();
  }
  if(id==='koleksi')renderKol();
  window.scrollTo({top:0,behavior:'smooth'});
}
document.querySelectorAll('#tabs button').forEach(b=>b.onclick=()=>switchTab(b.dataset.t));

/* ---------- Huruf (Unified A-Z + Multi-word tap card) ---------- */
let cur=0, wordIdx=0;
function renderGrid(){
  const g=document.getElementById('grid');g.innerHTML='';
  LETTER_BANK.forEach(([L,ws],i)=>{
    const b=document.createElement('button');
    b.className='tile'+(VOWELS.includes(L)?' vowel':'')+(i===cur?' active':'');
    b.style.background=color(i);
    b.innerHTML=`${L}<small>${ws[0][1]==='@ale'?pic(ws[0][1],38):ws[0][1]}</small>`;
    b.onclick=()=>{
      cur=i;wordIdx=0;showBig(true);renderGrid();
      document.getElementById('bigCard').scrollIntoView({behavior:'smooth',block:'nearest'});
    };
    g.appendChild(b);
  });
}
let spellSeq=0;
function triggerIconFx(word){
  const e=document.getElementById('bigE');
  const fx=document.getElementById('emoFx');
  if(!e||!fx)return;
  const low=(word||'').toLowerCase();
  const t=ANIM_OF[low]||'bnc';
  const cls=t==='rain'?'fx-rain':['fly','fly2'].includes(t)?'fx-fly':['roll','spin','yoyo'].includes(t)?'fx-roll':['roar','thud'].includes(t)?'fx-roar':['swim'].includes(t)?'fx-swim':['love','shine','magic','music','hot'].includes(t)?'fx-beat':'fx-pop';
  e.className='emo';void e.offsetWidth;e.classList.add(cls);
  clearTimeout(e._fxT);e._fxT=setTimeout(()=>e.className='emo',820);
  if(low==='pelangi')triggerRainbowShow(false);
  sfx(t);
  fx.innerHTML='';
  const syms=t==='rain'?['💧','💦','💧','💦','💧','💦']:t==='love'?['💖','💕','✨','💗','💖']:t==='music'?['🎵','🎶','✨','🎵','🎶']:t==='swim'?['🫧','💦','🫧','✨','💦']:t==='roar'?['💥','⚡','✨','💥']:['fly','fly2','drive'].includes(t)?['💨','✨','⭐','💫']:['✨','⭐','🌟','💫','🎉'];
  syms.forEach((s,i)=>{
    const p=document.createElement('span');
    p.className='emoP'+(t==='rain'?' rain':'');
    p.textContent=s;
    if(t==='rain'){
      p.style.setProperty('--x',((i-2.5)*28+(Math.random()*10-5))+'px');
      p.style.animationDelay=(i*.09)+'s';
    }else{
      const ang=(i/syms.length)*Math.PI*2+Math.random()*.4;
      const dist=68+Math.random()*36;
      p.style.setProperty('--x',(Math.cos(ang)*dist)+'px');
      p.style.setProperty('--y',(Math.sin(ang)*dist)+'px');
      p.style.setProperty('--r',(Math.random()*90-45)+'deg');
      p.style.animationDelay=(i*.04)+'s';
    }
    fx.appendChild(p);
  });
}
function showBig(speak, withFx=false){
  spellSeq++;
  const [L,ws]=LETTER_BANK[cur];
  const idx=wordIdx%ws.length;
  const [word,emo]=ws[idx];
  const c=color(cur);
  const elL=document.getElementById('bigL');
  elL.innerHTML=`${L}<span class="lo">${L.toLowerCase()}</span>`;
  elL.style.color=c;
  const e=document.getElementById('bigE');
  e.innerHTML=pic(emo,124);
  document.getElementById('bigW').innerHTML=`<b style="color:${c}">${word[0]}</b>${word.slice(1)}`;
  const chips=document.getElementById('wordDots');
  chips.innerHTML='';
  ws.forEach(([w,em],k)=>{
    const btn=document.createElement('button');
    btn.type='button';
    btn.className=k===idx?'on':'';
    btn.title=w;
    btn.setAttribute('aria-label',w);
    btn.innerHTML=em==='@ale'?pic(em,34):(em[0]==='#'?art(em.slice(1)):em);
    btn.onclick=(ev)=>{
      ev.stopPropagation();
      wordIdx=k;
      tone(820+k*90,0,.07,'triangle',.1);
      showBig(true,true);
    };
    chips.appendChild(btn);
  });
  if(withFx)triggerIconFx(word);
  else{e.className='emo';void e.offsetWidth;}
  if(speak)say(`${NAMA[L]}! ${NAMA[L]}, untuk ${word}!`);
}
async function spellCurrentWord(){
  const seq=++spellSeq;
  stopSpeak();
  const [L,ws]=LETTER_BANK[cur];
  const [word]=ws[wordIdx%ws.length];
  const c=color(cur);
  const wEl=document.getElementById('bigW');
  const chars=[...word];
  wEl.innerHTML=chars.map((ch,i)=>`<span class="sp" data-i="${i}" style="${i===0?'color:'+c:''}">${ch}</span>`).join('');
  for(let i=0;i<chars.length;i++){
    if(seq!==spellSeq)return;
    const ch=chars[i].toUpperCase();
    if(!NAMA[ch])continue;
    const sp=wEl.querySelector(`[data-i="${i}"]`);
    if(sp)sp.classList.add('lit');
    tone(520+i*65,0,.08,'triangle',.1);
    await say(NAMA[ch],{rate:.76,queue:true});
    if(sp)sp.classList.remove('lit');
  }
  if(seq!==spellSeq)return;
  triggerIconFx(word);
  await say(word,{rate:.84,queue:true});
}
document.getElementById('bigE').onclick=(ev)=>{
  ev.stopPropagation();
  const [L,ws]=LETTER_BANK[cur];
  const [word]=ws[wordIdx%ws.length];
  triggerIconFx(word);
  say(`${NAMA[L]}! ${word}!`);
};
document.getElementById('bigCard').onclick=(ev)=>{
  if(ev.target.closest('button,#bigE'))return;
  const ws=LETTER_BANK[cur][1];
  wordIdx=(wordIdx+1)%ws.length;
  tone(820+wordIdx*90,0,.08,'triangle',.11);
  showBig(true,true);
};
document.getElementById('sayL').onclick=()=>showBig(true,true);
document.getElementById('spellL').onclick=spellCurrentWord;
document.getElementById('prevL').onclick=()=>{cur=(cur-1+LETTER_BANK.length)%LETTER_BANK.length;wordIdx=0;showBig(true,true);renderGrid();};
document.getElementById('nextL').onclick=()=>{cur=(cur+1)%LETTER_BANK.length;wordIdx=0;showBig(true,true);renderGrid();};
renderGrid();showBig(false,false);

/* ---------- Suku kata (terhubung ke contoh kata bergambar!) ---------- */
let cons='b', activeSyl='ba', sylExIdx=0;
const VLOW=['a','i','u','e','o'];
function wordsForSyl(sy){
  const list=UNIQUE_WORDS.filter(w=>w[0].toLowerCase().startsWith(sy));
  if(list.length)return list;
  // fallback from LETTER_BANK
  const fb=LETTER_BANK.flatMap(([,ws])=>ws).filter(([w])=>w.toLowerCase().startsWith(sy));
  return fb.length?fb:[[sy+'!', '✨']];
}
function renderSylWord(sy, speak=false){
  const list=wordsForSyl(sy);
  const item=list[sylExIdx%list.length];
  const [w,e]=item;
  document.getElementById('swEmo').innerHTML=pic(e,68);
  const low=w.toLowerCase();
  const hi=low.startsWith(sy)?`<b>${w.slice(0,2)}</b>-${w.slice(2)}`:w;
  document.getElementById('swWord').innerHTML=hi;
  document.getElementById('swSub').textContent=list.length>1?'Ketuk gambar untuk contoh kata lain 👆':'Ketuk gambar untuk mendengar 🔊';
  if(speak)say(`${sy}! Seperti ${w}!`,{rate:.78});
}
function renderCons(){
  const r=document.getElementById('consRow');r.innerHTML='';
  CONS.forEach(c=>{
    const b=document.createElement('button');b.className=c===cons?'on':'';
    b.textContent=c.toUpperCase()+c;
    b.onclick=()=>{cons=c;activeSyl=c+'a';sylExIdx=0;renderCons();renderSyl();say(NAMA[c.toUpperCase()]);};
    r.appendChild(b);
  });
}
function renderSyl(){
  const s=document.getElementById('syl');s.innerHTML='';
  VLOW.forEach((v,i)=>{
    const sy=cons+v;
    const b=document.createElement('button');b.style.background=color(i+CONS.indexOf(cons));
    b.className=sy===activeSyl?'on':'';
    b.textContent=sy;
    b.onclick=()=>{
      if(activeSyl===sy)sylExIdx++;else{activeSyl=sy;sylExIdx=0;}
      document.getElementById('formula').innerHTML=`<span class="c">${cons}</span> + <span class="v">${v}</span> = ${sy}`;
      renderSyl();renderSylWord(sy,true);
    };
    s.appendChild(b);
  });
  const v=activeSyl[1]||'a';
  document.getElementById('formula').innerHTML=`<span class="c">${cons}</span> + <span class="v">${v}</span> = ${activeSyl}`;
  renderSylWord(activeSyl,false);
}
document.getElementById('sylWordCard').onclick=()=>{
  sylExIdx++;tone(880,0,.08,'triangle',.12);renderSylWord(activeSyl,true);
};
document.getElementById('sayAllSyl').onclick=async()=>{
  stopSpeak();
  const btns=[...document.querySelectorAll('#syl button')];
  for(const b of btns){b.style.transform='scale(1.12)';await say(b.textContent,{rate:.72,queue:true});b.style.transform='';}
};
renderCons();renderSyl();

/* Header avatar */
setInterval(()=>{const h=document.querySelector('#hello img');if(h)h.src=aleImg();},6000);
document.getElementById('hello').onclick=()=>{document.querySelector('#hello img').src=aleImg();confetti();say('Halo Ale! Ayo kita belajar membaca!');};

/* ---------- Main & Belajar Adaptif ---------- */
let mode='huruf', qInit=false, locked=false, Q=null, streak=0, guardUntil=0, mix=false;
let advOpen=true, fromAdv=false;
const shuffle=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const PRAISE=['Hebat!','Pintar sekali!','Wah, benar!','Keren!','Mantap!','Luar biasa!'];
const STICK=['⭐','🌟','🎉','🎈','💖','🦄','🌈','🍭','🎊','✨','🧁','🐣'];
const EASYC=['b','m','p','d','s','k'];
const PLAIN=UNIQUE_WORDS.filter(w=>!w[2]);
const BAGS={};
function draw(key,arr){let b=BAGS[key];
  if(!b||!b.length||b.src!==arr.length){const last=b&&b.last;b=shuffle(arr.slice());b.src=arr.length;
    if(last!==undefined&&b.length>1&&b[b.length-1]===last){b.unshift(b.pop());}BAGS[key]=b;}
  const x=b.pop();b.last=x;return x;}
const SYLC=['b','m','p','d','s','k','l','n','t','r','g','j'];
const ALLSYL=SYLC.flatMap(c=>VLOW.map(v=>c+v));
const ORDER=['A','I','U','E','O','B','M','P','D','S','K','L','N','T','R','G','J','H','C','Y','W','F','Z','V','Q','X'];
let MAST={};try{MAST=JSON.parse(localStorage.getItem('mast'))||{}}catch(e){}
const saveM=()=>{try{localStorage.setItem('mast',JSON.stringify(MAST))}catch(e){}};
const lv=L=>{const m=MAST[L];if(!m)return 0;return (m.f-m.b)>=3?2:1;};
const score=L=>{const m=MAST[L];return m?Math.max(0,Math.min(3,m.f-m.b)):0;};
function unlockedL(){return ORDER.slice();}
function pool(){const u=unlockedL();return LETTERS.filter(l=>u.includes(l[0]));}
let lastPick='', pendingMaster=null;
function pickL(arr,not=[]){arr=arr.filter(L=>!not.includes(L));if(!arr.length)return null;
  const w=arr.map(L=>L===lastPick?0.05:(lv(L)===2?1:3));let r=Math.random()*w.reduce((a,b)=>a+b,0);
  for(let i=0;i<arr.length;i++){r-=w[i];if(r<=0){lastPick=arr[i];return arr[i];}}lastPick=arr[arr.length-1];return lastPick;}
function record(L,first){
  if(!L||!NAMA[L])return;const before=lv(L);
  const m=MAST[L]||(MAST[L]={f:0,b:0,ok:0});m.ok++;if(first===true)m.f++;else if(first===false)m.b++;saveM();
  if(before<2&&lv(L)===2)pendingMaster=L;
}
const sylHTML=s=>s.map(x=>`<span>${x}</span>`).join('');
const sylsOf=w=>w[2]||[w[0].slice(0,2),w[0].slice(2,4)];

/* Bunyi efek */
let AC=null;
function getAC(){
  AC=AC||new (window.AudioContext||window.webkitAudioContext)();
  if(AC.state==='suspended') AC.resume().catch(()=>{});
  return AC;
}
function unlockIOSAudio(){
  try{
    const a=getAC();
    const b=a.createBuffer(1,1,22050), s=a.createBufferSource();
    s.buffer=b; s.connect(a.destination); s.start(0);
  }catch(e){}
  if(!gAudioUnlocked&&!gAudio.src){
    gAudioUnlocked=true;
    try{
      gAudio.src=SILENT_WAV;
      const p=gAudio.play();
      if(p&&typeof p.catch==='function')p.catch(()=>{});
    }catch(e){}
  }
}
document.addEventListener('touchstart',unlockIOSAudio,{once:true,passive:true});
document.addEventListener('pointerdown',unlockIOSAudio,{once:true,passive:true});
function tone(f,t,d,type='triangle',v=.18){try{const a=getAC();
  const o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.value=f;o.connect(g);g.connect(a.destination);
  const s=a.currentTime+t;g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(v,s+.02);g.gain.exponentialRampToValueAtTime(.001,s+d);o.start(s);o.stop(s+d+.05);}catch(e){}}
const tada=()=>{const k=Math.pow(2,Math.min(Math.max(streak-1,0),7)/12);[523,659,784,1047].forEach((f,i)=>tone(f*k,i*.11,i===3?.6:.2));};
function swoosh(){try{const a=getAC();const o=a.createOscillator(),g=a.createGain(),t=a.currentTime;
  o.type='sine';o.frequency.setValueAtTime(300,t);o.frequency.exponentialRampToValueAtTime(1100,t+.14);
  g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.001,t+.16);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+.18);}catch(e){}}
const boop=()=>{tone(300,0,.18,'sine',.15);tone(220,.12,.25,'sine',.15);};
const popS=()=>tone(900,0,.08,'square',.08);

/* Animasi objek yang diperkaya untuk kosakata baru */
const ANIM_OF={};
Object.entries({
  rain:'hujan awan',
  fly2:'roket maju',
  run:'kuda sapi rusa kera domba gajah harimau kucing zebra ayam quokka babi kelinci monyet panda singa tupai jerapah onta lari tikus yak flamingo',
  drive:'mobil truk van feri sepeda xenia',
  swim:'ikan cumi ombak kano paus lumba-lumba udang tuna nila bebek itik hiu ubur-ubur yuyu',
  fly:'lebah kupu kupu-kupu naga elang beo dara pesawat helikopter rama burung nyamuk',
  slither:'ular cicak kura ulat laba laba-laba cacing siput iguana',
  roll:'bola labu dadu roda tomat semangka voli',
  yoyo:'yoyo',open:'peta buku qori quran',
  eat:'roti nasi keju madu kiwi sate jeruk nanas pisang wortel sawi soto kari ceri tahu gula bolu apel anggur cokelat donat mangga kue jagung zaitun momo paha sagu melon lolipop wafel onde telur es krim',
  drink:'susu kopi soda teko yoghurt cangkir gelas obat',
  wear:'topi pita dasi baju ratu raja payung mode poni jaket',
  gift:'kado hadiah',hammer:'palu paku',sweep:'sapu',stomp:'kaki',blink:'mata',
  shine:'gigi kuku kaca bintang lampu baru rapi rasi matahari pelangi intan emas uang zodiak zigzag',
  wave:'lima jari sapa mari',
  love:'mama papa mami papi ibu bayi muka pipi ale hati suka bunga',
  sleep:'bobo mati',spin:'bumi',rise:'pagi dini sore',grow:'kota toko rumah duri padi desa puri biji gunung daun',
  flash:'foto film',write:'pena guru warna',thud:'batu meja sofa vas ember kayu bata robot',
  float:'bulu busa',music:'xilofon lagu gitar violin nada tuba drum fluit',
  roar:'dino harimau singa vampir',hot:'cabe lava obor api',magic:'peri',cook:'koki wajan',swing:'tali'
}).forEach(([k,v])=>v.split(' ').forEach(w=>ANIM_OF[w]=k));
const OVERRIDE={kuda:'🐎',ratu:'👑',raja:'👑',cicak:'🦎',ayam:'🐓',kucing:'🐈',sapi:'🐄',domba:'🐑'};

function scatter(sym,n,cls,spread){let h='';for(let i=0;i<n;i++){const a=(i/n)*Math.PI*2+Math.random()*.5,d=spread*(0.7+Math.random()*.5);
  h+=`<span class="ex ${cls}" style="left:calc(50% - 22px);top:calc(50% - 22px);--x:${Math.cos(a)*d}px;--y:${Math.sin(a)*d}px;--r:${Math.random()*60-30}deg;animation-delay:${(i*.08).toFixed(2)}s">${Array.isArray(sym)?sym[i%sym.length]:sym}</span>`;}return h;}

function objAnim(obj){
  if(!obj)return null;
  const w=(obj.w||'').toLowerCase(),W=obj.w;
  if(obj.cicak)return {type:'cicak',html:`<div class="objbox"><div class="fx">Hap hap hap! 😋</div></div>`,speak:'Hap, hap, hap! Cicak kenyang!',wear:null,extra:null,after:cicakParty};
  const isAle=obj.e==='@ale';
  const type=isAle?'love':(ANIM_OF[w]||'bounce');
  const e=isAle?`<img class="face" src="${aleImg()}" style="width:120px;height:120px">`:pic(OVERRIDE[w]||obj.e);
  let html='',fx='Hore!',speak='',wear=null,extra=null;
  switch(type){
    case 'rain':html=`<div class="ob bnc">${e}</div>`+[0,1,2,3,4,5].map(i=>`<span class="ex up" style="left:${14+i*14}%;top:18%;--r:0deg;animation-delay:${i*.14}s">💧</span>`).join('');fx='Tik tik tik! 💧';speak=`Tik tik tik, bunyi ${W}!`;break;
    case 'run':html=`<div class="ob mvL"><span class="gal">${e}</span><span class="dust">💨</span></div>`;fx='Wuusss! 💨';speak=`${W} berlari!`;break;
    case 'drive':html=`<div class="ob mvL" style="animation-duration:1.1s"><span class="gal" style="animation-duration:.12s">${e}</span><span class="dust">💨</span></div>`;fx='Brum brum! 💨';speak=`${W} melaju!`;break;
    case 'swim':html=`<div class="ob mvL" style="animation-duration:2.2s;animation-iteration-count:1"><span class="wav">${e}</span><span class="dust">💦</span></div>`;fx='Blub blub! 💦';speak=`${W} berenang!`;break;
    case 'slither':html=`<div class="ob mvL" style="animation-duration:2.2s;animation-iteration-count:1"><span class="wig">${e}</span></div>`;fx='Sssss! 〰️';speak=`${W} merayap!`;break;
    case 'fly2':html=`<div class="ob rise"><span class="gal" style="animation-duration:.12s">${e}</span></div>`+scatter(['⭐','✨','🌟'],8,'out',130);fx='Meluncur! 🌙';speak='Meluncur ke langit!';break;
    case 'fly':html=`<div class="ob fly"><span class="flap">${e}</span></div>`;fx='Nguuung! ✨';speak=`${W} terbang!`;break;
    case 'roll':html=`<div class="ob roll">${e}</div>`;fx='Gelinding! 🌀';speak=`${W} menggelinding!`;break;
    case 'yoyo':html=`<div class="ob yoyo">${e}</div>`;fx='Naik turun! ↕️';speak='Naik, turun!';break;
    case 'open':html=`<div class="ob open">${e}</div>`+scatter(['A','B','C','✨'],6,'out',110);fx='Ayo membaca! 📖';speak=`${W} dibuka!`;break;
    case 'eat':html=`<div class="ob"><span class="nom">${e}</span></div><div class="ob late" style="animation-delay:1.9s">😋</div>`;fx='Nyam nyam! 😋';speak=`Nyam nyam, ${W}! Enak!`;break;
    case 'drink':html=`<div class="ob drink">${e}</div><div class="ob late" style="animation-delay:1.9s;margin-left:40px;font-size:70px">😋</div>`;fx='Glek glek! 🥤';speak=`Glek glek, ${W}! Segar!`;break;
    case 'wear':wear=(OVERRIDE[w]||obj.e);extra=(w==='dasi'||w==='baju')?'neck':'';html=`<div class="ob late" style="font-size:80px">🪞</div>`+scatter('✨',6,'out',100);fx='Cocok! 😍';speak=`Ale pakai ${W}! Cantik!`;break;
    case 'gift':html=`<div class="ob gift">${e}</div><div class="ob late" style="animation-delay:1.25s">🧸</div>`+scatter(['🎉','⭐','🎈'],8,'out',130);fx='Surprise! 🎉';speak='Hore, ada hadiah!';break;
    case 'hammer':html=`<div class="ob nail" style="font-size:80px;margin-top:-20px">🔩</div><div class="ob ham" style="margin:-120px 0 0 -30px;font-size:90px">🔨</div>`;fx='Tok! Tok! 💥';speak='Tok, tok, tok!';break;
    case 'sweep':html=`<div class="ob sweep">${e}</div>`;fx='Srek srek! 🧹';speak='Sapu, sapu, bersih!';break;
    case 'stomp':for(let i=0;i<7;i++)html+=`<span class="ex stp" style="left:${6+i*13}%;top:${i%2?55:30}%;--r:${i%2?15:-15}deg;animation-delay:${i*.25}s">👣</span>`;fx='Jalan jalan! 👣';speak='Kaki jalan, jalan!';break;
    case 'blink':html=`<div class="ob blink">${e}</div>`;fx='Kedip kedip! 😉';speak='Mata kedip, kedip!';break;
    case 'shine':html=`<div class="ob beat">${e}</div>`+[0,90,180,270].map(a=>`<span class="orb" style="--a:${a}deg">✨</span>`).join('');fx='Kinclong! ✨';speak=`${W} bersinar!`;break;
    case 'wave':html=`<div class="ob wh">${e}</div>`;fx='Dadah! 👋';speak='Dadah, dadah!';break;
    case 'love':html=`<div class="ob beat">${e}</div>`+[...Array(7)].map((_,i)=>`<span class="ex up" style="left:${10+i*12}%;top:60%;--r:${i%2?20:-20}deg;animation-delay:${i*.15}s">${['💖','💕','💗'][i%3]}</span>`).join('');fx=isAle?'Itu Ale! 💖':'Sayang! 💖';speak=isAle?'Itu Ale! Ale sayang!':`Sayang ${W}!`;break;
    case 'sleep':html=`<div class="ob sway">${e}</div>`+[0,1,2].map(i=>`<span class="ex up" style="left:62%;top:30%;--r:10deg;animation-delay:${i*.5}s">💤</span>`).join('');fx='Zzzz... 😴';speak='Ssst, bobo dulu...';break;
    case 'spin':html=`<div class="ob spin">${e}</div>`;fx='Muter muter! 🌍';speak=`${W} berputar!`;break;
    case 'rise':html=`<div class="ob rise">${e}</div>`+scatter('✨',6,'out',110);fx='Cerah sekali! ☀️';speak=`${W}!`;break;
    case 'grow':html=`<div class="ob grow">${e}</div>`+scatter('✨',6,'out',110);fx='Wah, besar! 🤩';speak=`Wah, ${W}!`;break;
    case 'flash':html=`<div class="ob beat">${e}</div><div class="flashov"></div>`;fx='Cekrek! 📸';speak='Cekrek! Senyum!';break;
    case 'write':html=`<div class="ob write" style="font-size:90px">${e}</div>`;fx='Tulis tulis! ✏️';speak='Tulis, tulis!';break;
    case 'thud':html=`<div class="ob thud">${e}</div>`;fx='BUK! 💥';speak=`Buk! ${W}!`;extra='shake';break;
    case 'float':html=`<div class="ob fd">${e}</div>`;fx='Melayang... 🍃';speak=`${W} melayang!`;break;
    case 'music':html=`<div class="ob bnc">${e}</div>`+[...Array(5)].map((_,i)=>`<span class="ex up" style="left:${18+i*14}%;top:55%;--r:${i%2?25:-25}deg;animation-delay:${i*.2}s">🎵</span>`).join('');fx='Ting ting! 🎶';speak='Ting, ting, ting!';break;
    case 'roar':html=`<div class="ob thud">${e}</div>`;fx='Raaawr! 🦖';speak=`${W} mengaum! Raaawr!`;extra='shake';break;
    case 'hot':html=`<div class="ob beat">${e}</div>`;fx='Huh hah! 🔥';speak=`Wah, ${W}!`;break;
    case 'magic':html=`<div class="ob fly">${e}</div>`+scatter(['✨','⭐','🌟','🌸'],10,'out',140);fx='Tring! ✨';speak='Tring! Ajaib!';break;
    case 'cook':html=`<div class="ob bnc">${e}</div>`;fx='Masak masak! 🍳';speak='Masak makanan enak!';break;
    case 'swing':html=`<div class="ob sway" style="transform-origin:50% 0">${e}</div>`;fx='Ayun ayun! 🪢';speak=`${W}, ayun!`;break;
    default:html=`<div class="ob bnc">${e}</div>`;fx='Hore! 🎉';speak=`${W}!`;
  }
  return {type,html:`<div class="objbox">${html}<div class="fx">${fx}</div></div>`,speak,wear,extra};
}
function sfx(type){
  const T=(f,t,d,ty,v)=>tone(f,t,d,ty,v);
  switch(type){
    case 'rain':for(let i=0;i<6;i++)T(880-i*55+(i%2)*140,i*.09,.07,'sine',.09);break;
    case 'run':for(let i=0;i<8;i++)T(i%2?180:240,i*.16,.06,'square',.06);break;
    case 'drive':for(let i=0;i<8;i++)T(90+i*8,i*.06,.08,'sawtooth',.05);break;
    case 'roll':case 'yoyo':for(let i=0;i<7;i++)T(400+i*90,i*.08,.08,'sine',.08);break;
    case 'thud':T(80,.5,.35,'sine',.3);break;
    case 'eat':for(let i=0;i<3;i++)T(300,.5+i*.5,.07,'square',.06);break;
    case 'drink':for(let i=0;i<4;i++)T(500-i*60,.5+i*.25,.12,'sine',.1);break;
    case 'swim':for(let i=0;i<5;i++)T(700+Math.random()*400,i*.3,.07,'sine',.09);break;
    case 'gift':T(1047,1.2,.2);T(1319,1.3,.2);T(1568,1.4,.35);break;
    case 'music':[523,659,784,659,523,784].forEach((f,i)=>T(f*2,i*.18,.22,'sine',.1));break;
    case 'roar':T(90,.5,.5,'sawtooth',.1);T(60,.55,.35,'sine',.25);break;
    case 'magic':[1568,1760,2093,2349,2637].forEach((f,i)=>T(f,i*.09,.22,'sine',.08));break;
  }
}

/* Celebrate (dipercepat LOCK jadi 1500ms & tap mana saja setelah siap) */
function celebrate(ans,speakTxt,obj,title,soft){
  return new Promise(res=>{
    if(soft){streak=0;tone(659,0,.15);tone(784,.12,.3);title=title||'ITU DIA!';}
    else{streak++;addStar();tada();confetti();}
    const big=!soft&&streak%5===0;
    const pr=soft?rnd(['Nah, ini jawabannya!','Sekarang ingat ya!']):big?`SUPER! ${streak} kali benar!`:rnd(PRAISE);
    const pt=document.getElementById('party');
    const A=objAnim(obj);
    pt.classList.remove('shake');
    const sayAns=ans&&NAMA[ans]?NAMA[ans]:(ans&&/^[A-Za-z]{2,8}$/.test(ans)?ans:'');
    const nm=pendingMaster;pendingMaster=null;
    pt.innerHTML=`<div class="yes">${title||'BENAR!'}</div><div class="pw"><img src="${aleImg()}" alt="Ale">${A&&A.wear?`<span class="wear ${A.extra||''}">${A.wear}</span>`:''}</div><div class="msg">${pr}</div>${ans?`<div class="ans">${ans}</div>`:''}${nm?`<div class="newm">🏅 Huruf ${nm} sudah hafal!</div>`:''}${A?A.html:''}`;
    if(nm)setTimeout(()=>{tone(1568,0,.15);tone(2093,.12,.3);},800);
    if(A&&A.after)A.after(pt);
    if(A){sfx(A.type);if(A.extra==='shake'){pt.offsetHeight;pt.classList.add('shake');}}
    const n=soft?3:big?34:(A?10:16);
    for(let i=0;i<n;i++){const s=document.createElement('div');s.className='stk';s.textContent=rnd(STICK);
      const a=Math.random()*Math.PI*2,d=130+Math.random()*240;
      s.style.setProperty('--x',Math.cos(a)*d+'px');s.style.setProperty('--y',Math.sin(a)*d+'px');s.style.setProperty('--r',(Math.random()*360-180)+'deg');
      s.style.animationDelay=Math.random()*.25+'s';pt.appendChild(s);}
    const LOCK=1500;
    pt.insertAdjacentHTML('beforeend',`<button class="nextBtn" id="nextBtn"><span class="fill" style="animation-duration:${LOCK}ms"></span><span class="lbl">${sayAns?`🗣️ Ayo bilang: ${ans}!`:'⏳ Tunggu ya…'}</span></button>`);
    pt.classList.add('on');
    let done=false;const close=()=>{if(done)return;done=true;pt.classList.remove('on');guardUntil=Date.now()+600;res();};
    const nb=pt.querySelector('#nextBtn');
    pt.onclick=e=>{
      e.stopPropagation();
      if(nb.classList.contains('ready')){close();return;}
      const im=pt.querySelector('.pw img');if(im){im.classList.remove('nudge');im.offsetHeight;im.classList.add('nudge');}
    };
    const sp=say(`${big?'Super! ':''}${pr.replace(/SUPER! .*/,'Kamu hebat sekali!')} ${speakTxt||''} ${A?A.speak:soft?'':'Ale pintar!'}${nm?` Hore! Huruf ${NAMA[nm]} sudah hafal!`:''}${sayAns?` Ayo bilang: ${sayAns}!`:''}`);
    Promise.all([sp,wait(LOCK)]).then(()=>{if(!done){nb.classList.add('ready');nb.querySelector('.lbl').textContent='👉 Lanjut!';}});
    Promise.all([sp,wait(A?3600:2800)]).then(()=>setTimeout(close,sayAns?1400:600));
    setTimeout(close,11000);
    updStreak();
  });
}
function updStreak(){document.getElementById('streak').textContent=streak>1?`🔥 ${streak}`:'';}
function stamp(b,sym){const m=document.createElement('span');m.className='mark';m.textContent=sym;b.appendChild(m);return m;}
function bubble(b,txt){const r=b.getBoundingClientRect();const d=document.createElement('div');d.className='bubble';d.textContent=txt;
  d.style.left=(r.left+r.width/2)+'px';d.style.top=(r.top)+'px';document.body.appendChild(d);setTimeout(()=>d.remove(),1300);}
function boing(){try{const a=getAC();const t=a.currentTime;
  [[520,180,0],[400,140,.22]].forEach(([f1,f2,dt])=>{const o=a.createOscillator(),g=a.createGain();o.type='square';
    o.frequency.setValueAtTime(f1,t+dt);o.frequency.exponentialRampToValueAtTime(f2,t+dt+.2);
    g.gain.setValueAtTime(.08,t+dt);g.gain.exponentialRampToValueAtTime(.001,t+dt+.22);o.connect(g);g.connect(a.destination);o.start(t+dt);o.stop(t+dt+.25);});}catch(e){}}
function wrong(b){guardUntil=Date.now()+900;boing();if(navigator.vibrate)try{navigator.vibrate(100)}catch(e){}
  streak=0;updStreak();b.classList.add('wrong');const m=stamp(b,'❌');
  bubble(b,rnd(['Ups! 🙈','Bukan itu 😜','Oops! 🙊','Eits! 🤭']));
  const q=document.querySelector('.q');q.classList.remove('oops');q.offsetHeight;q.classList.add('oops');
  if(Q&&Q.susun)setTimeout(()=>{b.classList.remove('wrong');m.remove();},700);
  document.getElementById('fb').textContent=rnd(['Coba lagi yuk! 💪','Hampir! 🤏','Ayo coba lagi! 🙌']);
  if(Q){Q.missAny=true;Q.miss=(Q.miss||0)+1;if(Q.miss>=2&&showHint()){say('Lihat yang bersinar ya! '+Q.speak);return;}}
  say(rnd(['Ups, bukan itu. Coba lagi yuk!','Hampir! Ayo coba lagi!','Oops! Coba yang lain!']));}
function showHint(){
  let el=null;
  if(Q.susun){const need=Q.sy[Q.step];el=[...document.querySelectorAll('#opts button')].find(b=>b.dataset.lab===need&&!b.disabled);}
  else el=document.querySelector('#opts button[data-ok="1"]');
  if(el){el.classList.add('hintme');return true;}return false;}
document.addEventListener('pointerdown',e=>{if(!e.target.closest('button,.it'))return;
  for(let i=0;i<5;i++){const s=document.createElement('div');s.className='spark';s.textContent=rnd(['✨','⭐','💫']);
    const a=Math.random()*Math.PI*2,d=28+Math.random()*36;s.style.left=e.clientX-10+'px';s.style.top=e.clientY-12+'px';
    s.style.setProperty('--x',Math.cos(a)*d+'px');s.style.setProperty('--y',Math.sin(a)*d+'px');s.style.setProperty('--r',(Math.random()*180)+'deg');
    document.body.appendChild(s);setTimeout(()=>s.remove(),700);}});

/* ===== Cicak & Nyamuk (disesuaikan untuk fokus balita 3 tahun: 6 nyamuk, 2 wave x 3, lebih pelan) ===== */
const MOS_SVG=`<svg class="ms" viewBox="0 0 90 66"><g stroke="#3A3042" stroke-width="1.6" fill="none" stroke-linecap="round"><path d="M40 40l-8 14-6 4"/><path d="M46 42l-2 16-6 6"/><path d="M52 42l6 14 8 4"/><path d="M36 26l-6-12-6-4"/><path d="M34 27l-12-8"/></g><g class="wg"><ellipse cx="48" cy="16" rx="11" ry="17" fill="#E3F4FF" opacity=".85" stroke="#9CC9E8" stroke-width="1.5"/><ellipse cx="60" cy="19" rx="9" ry="14" fill="#E3F4FF" opacity=".75" stroke="#9CC9E8" stroke-width="1.5"/></g><ellipse cx="64" cy="36" rx="18" ry="9" fill="#6E5D78" transform="rotate(14 64 36)"/><path d="M56 30l-3 13M64 32l-3 13M72 35l-3 12" stroke="#4A3F55" stroke-width="2.5" stroke-linecap="round"/><circle cx="45" cy="34" r="9.5" fill="#5C4C68"/><circle cx="31" cy="32" r="8.5" fill="#5C4C68"/><circle cx="29" cy="30" r="5" fill="#fff"/><circle cx="28" cy="30.5" r="2.8" fill="#2E2A4A"/><circle cx="27" cy="29.3" r="1" fill="#fff"/><path d="M23 35L5 42" stroke="#3A3042" stroke-width="2.2" stroke-linecap="round"/><circle cx="33" cy="37" r="1.8" fill="#FF9DBB" opacity=".8"/></svg>`;
const CICAK_SVG=`<svg viewBox="0 0 120 170"><g class="tailw"><path d="M60 120C66 140 72 152 60 164C50 172 40 170 36 182" stroke="#C9A372" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M60 120C66 140 72 152 60 164C50 172 40 170 36 182" stroke="#E6CB9E" stroke-width="5" fill="none" stroke-linecap="round" stroke-dasharray="6 7"/></g><g stroke="#C9A372" stroke-width="8" stroke-linecap="round" fill="none"><path d="M47 72Q30 66 20 52"/><path d="M73 72Q90 66 100 52"/><path d="M47 112Q28 118 18 132"/><path d="M73 112Q92 118 102 132"/></g><g fill="#C9A372"><circle cx="15" cy="47" r="4.5"/><circle cx="22" cy="44" r="4.5"/><circle cx="14" cy="55" r="4.5"/><circle cx="105" cy="47" r="4.5"/><circle cx="98" cy="44" r="4.5"/><circle cx="106" cy="55" r="4.5"/><circle cx="12" cy="134" r="4.5"/><circle cx="18" cy="140" r="4.5"/><circle cx="13" cy="127" r="4.5"/><circle cx="108" cy="134" r="4.5"/><circle cx="102" cy="140" r="4.5"/><circle cx="107" cy="127" r="4.5"/></g><g class="belly"><ellipse cx="60" cy="94" rx="18" ry="34" fill="#DDB987"/><ellipse cx="60" cy="96" rx="9" ry="24" fill="#EED7AE"/><circle cx="53" cy="82" r="2.6" fill="#B88F5C"/><circle cx="67" cy="90" r="3" fill="#B88F5C"/><circle cx="55" cy="106" r="2.6" fill="#B88F5C"/><circle cx="66" cy="116" r="2.2" fill="#B88F5C"/></g><path d="M60 8C78 8 84 30 80 46C77 58 70 64 60 64C50 64 43 58 40 46C36 30 42 8 60 8z" fill="#DDB987"/><g class="eyeL"><circle cx="44" cy="32" r="8.5" fill="#fff" stroke="#B88F5C" stroke-width="2"/><circle cx="45" cy="32" r="5" fill="#2E2A4A"/><circle cx="46.5" cy="30" r="1.8" fill="#fff"/></g><g class="eyeR"><circle cx="76" cy="32" r="8.5" fill="#fff" stroke="#B88F5C" stroke-width="2"/><circle cx="75" cy="32" r="5" fill="#2E2A4A"/><circle cx="76.5" cy="30" r="1.8" fill="#fff"/></g><circle cx="48" cy="48" r="4.5" fill="#FF9DBB" opacity=".6"/><circle cx="72" cy="48" r="4.5" fill="#FF9DBB" opacity=".6"/><circle class="cheek" cx="45" cy="47" r="8" fill="#EED7AE"/><circle class="cheek" cx="75" cy="47" r="8" fill="#EED7AE"/><path d="M53 52Q60 57 67 52" stroke="#8A6A40" stroke-width="2.5" fill="none" stroke-linecap="round"/><circle cx="56" cy="14" r="1.4" fill="#8A6A40"/><circle cx="64" cy="14" r="1.4" fill="#8A6A40"/></svg>`;
const LAMP_SVG=`<svg class="lamp" viewBox="0 0 64 110"><line x1="32" y1="0" x2="32" y2="40" stroke="#6B5B4B" stroke-width="3"/><circle class="glow" cx="32" cy="78" r="30" fill="#FFE58A" opacity=".45"/><path d="M14 58Q32 34 50 58z" fill="#FF9F43"/><rect x="26" y="38" width="12" height="8" rx="2" fill="#6B5B4B"/><circle cx="32" cy="66" r="11" fill="#FFF6C2" stroke="#FFD93D" stroke-width="2"/></svg>`;
function slurp(){try{const a=getAC();const t=a.currentTime,o=a.createOscillator(),g=a.createGain();o.type='sine';
  o.frequency.setValueAtTime(300,t);o.frequency.exponentialRampToValueAtTime(1400,t+.18);o.frequency.exponentialRampToValueAtTime(250,t+.45);
  g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(.16,t+.05);g.gain.exponentialRampToValueAtTime(.001,t+.48);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+.5);}catch(e){}}
function buzz(){try{const a=getAC();const t=a.currentTime,o=a.createOscillator(),l=a.createOscillator(),lg=a.createGain(),g=a.createGain();
  o.type='sawtooth';o.frequency.value=520+Math.random()*120;l.frequency.value=28;lg.gain.value=30;l.connect(lg);lg.connect(o.frequency);
  g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(.02,t+.08);g.gain.exponentialRampToValueAtTime(.001,t+.5);o.connect(g);g.connect(a.destination);o.start(t);l.start(t);o.stop(t+.52);l.stop(t+.52);}catch(e){}}
function moveMos(it,dt){
  const W=AR.W,H=AR.H,maxY=H-200;
  it.turn-=dt;if(it.turn<=0){it.turn=.7+Math.random()*.9;const a=Math.random()*6.28,s=(45+Math.random()*65)*(1+(AR.hits||0)/(AR.q.need||6)*.35);it.tvx=Math.cos(a)*s;it.tvy=Math.sin(a)*s*.65;}
  if(!it.leaving)for(const o of AR.items){if(o===it||o.dead)continue;const dx=it.x-o.x,dy=it.y-o.y,d=Math.hypot(dx,dy)||1;if(d<95){const f=(95-d)*6*dt;it.vx+=dx/d*f*5;it.vy+=dy/d*f*5;}}
  if(it.leaving){it.vy-=420*dt;}
  else{it.vx+=(it.tvx-it.vx)*dt*2.2;it.vy+=(it.tvy-it.vy)*dt*2.2;}
  it.x+=it.vx*dt;it.y+=it.vy*dt;
  if(!it.leaving){
    if(it.x>-5&&it.x<W-it.w+5)it.inside=true;
    if(it.inside){if(it.x<0){it.x=0;it.vx=Math.abs(it.vx);it.tvx=Math.abs(it.tvx);}if(it.x>W-it.w){it.x=W-it.w;it.vx=-Math.abs(it.vx);it.tvx=-Math.abs(it.tvx);}}
    if(it.y<34){it.y=34;it.vy=Math.abs(it.vy);it.tvy=Math.abs(it.tvy);}
    if(it.y>maxY){it.y=maxY;it.vy=-Math.abs(it.vy);it.tvy=-Math.abs(it.tvy);}
    if(it.t>it.life)it.leaving=true;
  }
  if(it.ms)it.ms.classList.toggle('flip',it.vx>0);
  return it.leaving&&it.y<-110;
}
function cicakAim(tx,ty){const c=AR.el.querySelector('.cicak');const px=AR.W/2,py=AR.H-48;
  const a=Math.atan2(tx-px,-(ty-py));const deg=Math.max(-80,Math.min(80,a*180/Math.PI));const r=deg*Math.PI/180;
  if(c)c.style.transform=`rotate(${deg}deg)`;return {x:px+82*Math.sin(r),y:py-82*Math.cos(r)};}
function cicakCatch(it,txt){
  const el=AR.el,c=el.querySelector('.cicak');const tx=it.cx,ty=it.cy;
  it.n.classList.add('caught');
  const m=cicakAim(tx,ty);
  const dx=tx-m.x,dy=ty-m.y,len=Math.hypot(dx,dy),ang=Math.atan2(dy,dx)*180/Math.PI;
  const tg=document.createElement('div');tg.className='tongue';tg.style.left=m.x+'px';tg.style.top=m.y+'px';tg.style.width=len+'px';
  el.appendChild(tg);slurp();
  const R=`rotate(${ang}deg)`;
  tg.animate([{transform:R+' scaleX(0)'},{transform:R+' scaleX(1)',offset:.35},{transform:R+' scaleX(1)',offset:.48},{transform:R+' scaleX(0)'}],{duration:580,easing:'ease-in-out',fill:'forwards'}).onfinish=()=>tg.remove();
  const from=it.n.style.transform;
  setTimeout(()=>{it.n.animate([{transform:from},{transform:`translate(${m.x-it.w/2}px,${m.y-it.h/2}px) scale(.25)`}],{duration:300,easing:'ease-in',fill:'forwards'});},260);
  setTimeout(()=>{it.n.style.opacity=0;if(c){c.classList.remove('gulp');c.offsetHeight;c.classList.add('gulp');}tone(180,0,.08,'square',.1);
    const h=document.createElement('div');h.className='hapfx';h.textContent=txt||rnd(['HAP!','NYAM!','HAP HAP!']);h.style.left=m.x+'px';h.style.top=(m.y-40)+'px';el.appendChild(h);setTimeout(()=>h.remove(),950);},580);
  setTimeout(()=>{if(c&&AR&&AR.el===el){c.classList.remove('gulp');c.style.transform='';}},1000);
}
function cicakParty(pt){
  const box=pt.querySelector('.objbox');if(!box)return;const W=box.clientWidth||window.innerWidth,H=box.clientHeight||200;
  const c=document.createElement('div');c.className='cicak pcicak';c.innerHTML=CICAK_SVG;const cx=W/2-60,cy=H-140;c.style.left=cx+'px';c.style.top=cy+'px';c.style.setProperty('--fat',1);box.appendChild(c);
  const px=W/2,py=cy+96,span=Math.min(150,W/2-50);
  const pos=[[-span,-20],[span*.6,-50],[0,-70],[span,10],[-span*.6,40]];
  const ms=pos.map(([dx,dy],i)=>{const m=document.createElement('div');m.className='pmos'+(dx>0?'':' flip');m.innerHTML=MOS_SVG;
    const x=px+dx-45,y=py-140+dy;m.style.left=x+'px';m.style.top=y+'px';m.style.animationDelay=(i*.13)+'s';box.appendChild(m);return {m,x:x+45,y:y+33};});
  ms.forEach((o,i)=>setTimeout(()=>{if(!box.isConnected)return;
    const a=Math.atan2(o.x-px,-(o.y-py));const deg=Math.max(-85,Math.min(85,a*180/Math.PI));const r=deg*Math.PI/180;c.style.transform=`rotate(${deg}deg)`;
    const mx=px+82*Math.sin(r),my=py-82*Math.cos(r);const dx=o.x-mx,dy=o.y-my,len=Math.hypot(dx,dy),ang=Math.atan2(dy,dx)*180/Math.PI;
    const tg=document.createElement('div');tg.className='tongue';tg.style.left=mx+'px';tg.style.top=my+'px';tg.style.width=len+'px';box.appendChild(tg);slurp();
    const R=`rotate(${ang}deg)`;tg.animate([{transform:R+' scaleX(0)'},{transform:R+' scaleX(1)',offset:.4},{transform:R+' scaleX(0)'}],{duration:420,easing:'ease-in-out',fill:'forwards'}).onfinish=()=>tg.remove();
    setTimeout(()=>{o.m.style.animation='none';o.m.animate([{transform:'none'},{transform:`translate(${mx-o.x}px,${my-o.y}px) scale(.2)`}],{duration:220,easing:'ease-in',fill:'forwards'});},160);
    setTimeout(()=>{o.m.remove();c.classList.remove('gulp');c.offsetHeight;c.classList.add('gulp');c.style.setProperty('--fat',1+(i+1)*.1);
      const h=document.createElement('div');h.className='hapfx';h.textContent=['HAP!','NYAM!','SLURP!','HAP!','KENYANG!'][i];h.style.left=mx+'px';h.style.top=(my-30)+'px';box.appendChild(h);setTimeout(()=>h.remove(),900);},400);
  },350+i*460));
}
function nyamWave(q){
  record(q.L,!q.waveMiss);q.waveMiss=false;
  const letters=[...new Set(pool().map(l=>l[0]))];const old=q.L;q.L=pickL(letters,[old])||old;q.ans=q.L;q.item=rnd(itemsOf(q.L));
  q.speak=`Sekarang tangkap nyamuk huruf ${NAMA[q.L]}!`;
  const tg=document.getElementById('target');tg.innerHTML=`<span style="color:var(--green)">${q.L}</span>`;tg.style.animation='none';tg.offsetHeight;tg.style.animation='jelly .6s';
  AR.items.forEach(i=>{if(i.dead)return;i.ok=i.data.label===q.L;i.n.classList.remove('hintme');if(!i.ok)i.n.classList.remove('gold');});AR.miss=0;
  const b=document.createElement('div');b.className='wavefx';b.innerHTML=`Sekarang huruf <b>${q.L}</b>!`;AR.el.appendChild(b);setTimeout(()=>b.remove(),1650);
  guardUntil=Date.now()+900;tone(784,.2,.12);tone(988,.32,.12);tone(1319,.44,.22);
  setTimeout(()=>{if(Q===q)say(q.speak);},500);
}
function cicakNo(){const c=AR&&AR.el.querySelector('.cicak');if(!c)return;c.classList.remove('no');c.offsetHeight;c.classList.add('no');setTimeout(()=>c.classList.remove('no'),500);}

/* ===== Arena ===== */
const ITEMS=[
  ...LETTER_BANK.flatMap(([L,ws])=>ws.map(([w,e])=>({L,w,e}))),
  ...PLAIN.map(w=>({L:w[0][0].toUpperCase(),w:w[0][0].toUpperCase()+w[0].slice(1),e:w[1]}))
];
const itemsOf=L=>ITEMS.filter(i=>i.L===L);
let AR=null;
function arenaStop(){if(window.AstronotGame)window.AstronotGame.stop();if(AR){AR.done=true;cancelAnimationFrame(AR.raf);AR=null;}const a=document.getElementById('arena');if(a){a.innerHTML='';a.className='arena';}}
function arenaStart(q){
  arenaStop();
  const el=document.getElementById('arena');el.className='arena on '+(q.arena==='fish'?'sea':q.arena==='bub'?'bubl':q.arena==='nyam'?'room':'');
  let deco='';
  if(q.arena==='fish')deco='<span class="deco" style="left:4%;bottom:0">🌿</span><span class="deco" style="left:30%;bottom:-6px">🪸</span><span class="deco" style="right:22%;bottom:0">🌿</span><span class="deco" style="right:3%;bottom:-4px">🐚</span>';
  else if(q.arena==='nyam')deco=LAMP_SVG+'<span class="wallspot" style="left:8%;top:30%;width:60px;height:40px"></span><span class="wallspot" style="right:20%;top:58%;width:40px;height:28px"></span><div class="cicak">'+CICAK_SVG+'</div>';
  else if(q.arena==='bal')deco='<span class="cloud" style="top:12%">☁️</span><span class="cloud" style="top:40%;animation-delay:-9s">☁️</span>';
  else deco='<span class="cloud" style="top:20%;animation-duration:24s">🌈</span>';
  el.innerHTML=deco+`<div class="prog" id="prog"></div>`;
  AR={q,items:[],hits:0,last:0,prev:0,raf:0,done:false,W:el.clientWidth||320,H:el.clientHeight||360,el};
  updProg();
  for(let i=0;i<(q.arena==='fish'?2:q.arena==='nyam'?4:3);i++)spawn(i===0,i);
  AR.raf=requestAnimationFrame(loop);
}
window.addEventListener('resize',()=>{if(AR&&AR.el){AR.W=AR.el.clientWidth||AR.W;AR.H=AR.el.clientHeight||AR.H;}});
function updProg(){const p=document.getElementById('prog');if(!p||!AR)return;
  if(AR.q.arena==='nyam'){p.innerHTML=`<span class="nbar"><i style="width:${AR.hits/AR.q.need*100}%"></i></span><b>${AR.hits}/${AR.q.need}</b>`;return;}
  p.innerHTML=[...Array(AR.q.need)].map((_,i)=>i<AR.hits?'<span class="got">⭐</span>':'☆').join(' ');}
function spawn(forceOk,idx){
  const q=AR.q,W=AR.W,H=AR.H;
  const okOnScreen=AR.items.filter(i=>i.ok&&!i.dead).length;
  const ok=forceOk||(okOnScreen===0)||Math.random()<.42;
  const d=q.gen(ok);
  const it={ok,data:d,dead:false,ph:Math.random()*6.28,t:0};
  const n=document.createElement('div');n.className='it '+q.arena;
  if(q.arena==='bal'){
    const c=rnd(COLORS);
    n.innerHTML=`<span class="in" style="background:${c};color:#fff">${d.label}</span>`;
    it.w=92;it.h=150;it.x=freeX(it.w);it.y=H+20+(idx||0)*80;it.vy=-(H+180)/(7+Math.random()*2.5);it.vx=0;
  }else if(q.arena==='bub'){
    n.innerHTML=`<span class="in">${pic(d.e,70)}</span>`;
    it.w=118;it.h=118;it.x=freeX(it.w);it.y=H+20+(idx||0)*90;it.vy=-(H+150)/(8.5+Math.random()*3);it.vx=0;
  }else if(q.arena==='nyam'){
    n.innerHTML=`<span class="in">${MOS_SVG}<span class="fl">${d.label}</span></span>`;if(d.gold)n.classList.add('gold');
    const left=Math.random()<.5;it.w=90;it.h=84;it.x=left?-90-(idx||0)*30:W+10+(idx||0)*30;it.y=40+Math.random()*Math.max(60,H-250);
    it.vx=(left?1:-1)*(68+Math.random()*45);it.vy=0;it.tvx=it.vx;it.tvy=(Math.random()-.5)*45;it.turn=.9+Math.random();
    it.life=ok?18+Math.random()*4:10+Math.random()*5;
    if(Math.random()<.4)buzz();
  }else{
    const dir=Math.random()<.5?1:-1;const lanes=[.14,.42,.70];
    const used=AR.items.filter(i=>!i.dead).map(i=>i.lane);const free=lanes.filter(l=>!used.includes(l));const lane=rnd(free.length?free:lanes);
    n.innerHTML=`<span class="in"><span class="fe ${dir>0?'flip':''}">${rnd(['🐟','🐠','🐡'])}</span><span class="fl">${d.label}</span></span>`;
    it.w=100;it.h=90;it.lane=lane;it.dir=dir;it.x=dir>0?-110-(idx||0)*120:W+10+(idx||0)*120;it.y=lane*AR.H;it.vx=dir*(W+220)/(7.5+Math.random()*3);it.vy=0;
  }
  if(ok&&AR.miss>=2)n.classList.add('hintme');
  if(q.arena==='nyam')it.ms=n.querySelector('.ms');
  n.addEventListener('pointerdown',ev=>{ev.preventDefault();hit(it);});
  it.n=n;AR.el.appendChild(n);AR.items.push(it);place(it);
}
function freeX(w){const W=AR.W,cols=Math.max(2,Math.floor(W/(w+12))),cw=W/cols;
  const busy=AR.items.filter(i=>!i.dead&&i.y>AR.H-260).map(i=>Math.floor((i.x+i.w/2)/cw));
  const free=[...Array(cols).keys()].filter(c=>!busy.includes(c));const c=free.length?rnd(free):rnd([...Array(cols).keys()]);
  return Math.max(0,Math.min(W-w,c*cw+(cw-w)/2+(Math.random()*16-8)));}
function place(it){
  let x=it.x,y=it.y;
  if(AR&&AR.q.arena==='nyam'){x+=Math.sin(it.t*10+it.ph)*3;y+=Math.sin(it.t*13+it.ph)*4;it.cx=x+it.w/2;it.cy=y+30;it.n.style.transform=`translate(${x}px,${y}px)`;return;}
  if(it.data&&AR&&AR.q.arena!=='fish')x+=Math.sin(it.t*1.6+it.ph)*16;
  else y+=Math.sin(it.t*2.4+it.ph)*10;
  it.cx=x+it.w/2;it.cy=y+45;
  it.n.style.transform=`translate(${x}px,${y}px)`;
}
function loop(ts){
  if(!AR||AR.done)return;
  const dt=Math.min(.05,AR.prev?(ts-AR.prev)/1000:0);AR.prev=ts;
  for(const it of AR.items){if(it.dead)continue;it.t+=dt;
    if(AR.q.arena==='nyam'){const o=moveMos(it,dt);place(it);if(o){it.dead=true;it.n.remove();}continue;}
    it.x+=it.vx*dt;it.y+=it.vy*dt;place(it);
    const out=AR.q.arena==='fish'?(it.dir>0?it.x>AR.W+20:it.x<-130):it.y<-170;
    if(out){it.dead=true;it.n.remove();}}
  AR.items=AR.items.filter(i=>!i.dead||i.n.isConnected);
  const alive=AR.items.filter(i=>!i.dead).length;
  if(ts-AR.last>AR.q.every&&alive<AR.q.max){AR.last=ts;spawn(false);}
  if(!AR.items.some(i=>i.ok&&!i.dead)&&ts-AR.last>500){AR.last=ts;spawn(true);}
  AR.raf=requestAnimationFrame(loop);
}
function shards(x,y,c){for(let i=0;i<10;i++){const s=document.createElement('div');s.className='shard';s.style.background=c||rnd(COLORS);
  const a=i/10*6.28;s.style.left=x+'px';s.style.top=y+'px';s.style.setProperty('--x',Math.cos(a)*60+'px');s.style.setProperty('--y',Math.sin(a)*60+'px');s.style.setProperty('--r','0deg');
  AR.el.appendChild(s);setTimeout(()=>s.remove(),650);}}
function plus(x,y,txt){const d=document.createElement('div');d.className='plus';d.textContent=txt;d.style.left=x+'px';d.style.top=y+'px';AR.el.appendChild(d);setTimeout(()=>d.remove(),1200);}
function hit(it){
  if(!AR||AR.done||it.dead||Date.now()<guardUntil||listening())return;
  const q=AR.q;it.dead=true;
  if(it.ok){
    const prevHits=AR.hits;AR.hits=Math.min(q.need,AR.hits+(q.arena==='nyam'&&it.data.gold?2:1));AR.miss=0;AR.items.forEach(i=>i.n.classList.remove('hintme'));updProg();
    let ntxt=null;if(q.arena==='nyam'){const now=Date.now();AR.combo=(now-(AR.lastHit||0)<2600)?(AR.combo||1)+1:1;AR.lastHit=now;
      ntxt=it.data.gold?'BONUS +2!':AR.combo>=2?`COMBO x${AR.combo}!`:null;
      const c=AR.el.querySelector('.cicak');if(c)setTimeout(()=>c.style.setProperty('--fat',1+AR.hits/q.need*.5),580);}
    if(q.arena==='fish'){it.n.classList.add('catch');for(let i=0;i<4;i++)tone(600+i*150,i*.05,.08,'sine',.1);}
    else if(q.arena==='nyam'){cicakCatch(it,ntxt);if(it.data.gold)setTimeout(()=>{shards(it.cx,it.cy,'#FFD93D');tada();},280);}
    else{it.n.classList.add('pop');popS();tone(1200,.05,.1,'triangle',.12);shards(it.cx,it.cy,q.arena==='bal'?it.n.querySelector('.in').style.background:null);}
    if(q.arena!=='nyam')plus(it.cx,it.cy-30,q.plus(it.data));say(q.hitSay(it.data));
    AR.lastData=it.data;
    setTimeout(()=>it.n.remove(),q.arena==='nyam'?950:800);
    if(q.arena==='nyam'&&AR.hits<q.need&&Math.floor(AR.hits/q.wave)>Math.floor(prevHits/q.wave))setTimeout(()=>{if(Q===q&&AR&&!AR.done)nyamWave(q);},650);
    if(AR.hits>=q.need){
      record(q.L,!(q.arena==='nyam'?q.waveMiss:q.anyMiss));
      AR.done=true;const fin=AR;
      setTimeout(async()=>{if(Q!==q)return;await celebrate(q.ans,q.winOf(fin.lastData),q.objOf(fin.lastData),q.title||null,(q.missN||0)>=(q.softAt||2));if(Q===q)newQ();},800);
    }
  }else{
    guardUntil=Date.now()+800;AR.miss=(AR.miss||0)+1;q.anyMiss=true;q.waveMiss=true;AR.combo=0;q.missN=(q.missN||0)+1;
    if(AR.miss>=2)AR.items.forEach(i=>{if(i.ok&&!i.dead)i.n.classList.add('hintme');});
    boing();it.n.classList.add('nope');const m=document.createElement('span');m.className='mark';m.textContent='❌';it.n.querySelector('.in').appendChild(m);
    plus(it.cx,it.cy-30,rnd(['Ups! 🙈','Bukan! 😜','Eits! 🤭']));
    say(q.missSay(it.data));if(q.arena==='nyam')cicakNo();
    setTimeout(()=>it.n.remove(),850);
  }
}

/* Membuat soal mini-game */
function makeQ(){
  if(mode==='huruf'){
    const p=pool();const pl=pickL(p.map(l=>l[0]));const a=p.find(l=>l[0]===pl);const opts=shuffle([a,...shuffle(p.filter(l=>l!==a)).slice(0,2)]);
    return {L:a[0],ask:'Mana huruf…',target:`<span style="color:${color(LETTERS.indexOf(a))}">${a[0]}</span>`,
      obj:{e:a[2],w:a[1]},speak:`Mana huruf ${NAMA[a[0]]}?`,opts:opts.map(l=>({label:l[0],ok:l===a})),ans:a[0],win:`Itu huruf ${NAMA[a[0]]}, untuk ${a[1]}.`};
  }
  if(mode==='gambar'){
    const L=pickL(unlockedL().filter(x=>itemsOf(x).length));const a=rnd(itemsOf(L));
    const others=shuffle([...new Set(pool().map(l=>l[0]))].filter(x=>x!==L)).slice(0,2);
    return {L,obj:{e:a.e,w:a.w},ask:`${a.w} dimulai huruf apa?`,target:pic(a.e,110),speak:`${a.w}. ${a.w} dimulai huruf apa?`,
      opts:shuffle([L,...others]).map(x=>({label:x,ok:x===L})),ans:L,win:`Itu huruf ${NAMA[L]}, untuk ${a.w}.`};
  }
  if(mode==='balon'){
    const s=draw('syl',stars<15?ALLSYL.filter(x=>EASYC.includes(x[0])):ALLSYL);
    const others=ALLSYL.filter(x=>x!==s&&(x[0]===s[0]||x[1]===s[1]||Math.random()<.2));
    const word=PLAIN.find(w=>w[0].startsWith(s));
    return {arena:'bal',need:3,every:1500,max:5,ask:'Pecahkan balon…',target:`<span style="color:var(--purple)">${s}</span>`,
      speak:`Pecahkan semua balon, ${s}!`,ans:s,opts:[],
      gen:ok=>({label:ok?s:rnd(others)}),plus:d=>`${d.label}! ⭐`,hitSay:d=>d.label,missSay:d=>`Ups, itu ${d.label}`,
      winOf:()=>word?`${s}, seperti ${word[0]}!`:`Itu ${s}!`,objOf:()=>word?{e:word[1],w:word[0]}:null};
  }
  if(mode==='gelembung'){
    const letters=[...new Set(pool().map(l=>l[0]))].filter(L=>itemsOf(L).length);
    const L=pickL(letters);const mine=itemsOf(L),rest=ITEMS.filter(i=>i.L!==L);
    return {L,arena:'bub',need:3,every:1700,max:5,ask:'Pecahkan gelembung huruf…',target:`<span style="color:${color(LETTERS.findIndex(l=>l[0]===L))}">${L}</span>`,
      speak:`Pecahkan gelembung yang dimulai huruf ${NAMA[L]}!`,ans:L,opts:[],
      gen:ok=>ok?rnd(mine):rnd(rest),plus:d=>`${d.w}! ⭐`,hitSay:d=>`${d.w}! ${NAMA[L]}!`,missSay:d=>`Ups, itu ${d.w}`,
      winOf:d=>`${NAMA[L]}, untuk ${d.w}!`,objOf:d=>({e:d.e,w:d.w})};
  }
  if(mode==='ikan'){
    const letters=[...new Set(pool().map(l=>l[0]))];const L=pickL(letters);
    const others=letters.filter(x=>x!==L);const item=rnd(itemsOf(L));
    return {L,arena:'fish',need:4,every:1600,max:4,ask:'Tangkap ikan huruf…',target:`<span style="color:var(--blue)">${L}</span>`,
      speak:`Tangkap ikan huruf ${NAMA[L]}!`,ans:L,opts:[],
      gen:ok=>({label:ok?L:rnd(others)}),plus:()=>'Dapat! 🎣',hitSay:()=>`${NAMA[L]}! Dapat!`,missSay:d=>`Ups, itu ${NAMA[d.label]}`,
      winOf:()=>`Itu huruf ${NAMA[L]}, untuk ${item.w}!`,objOf:()=>({e:item.e,w:item.w})};
  }
  if(mode==='nyamuk'){
    const letters=[...new Set(pool().map(l=>l[0]))];const L=pickL(letters);
    const q={L,arena:'nyam',need:6,wave:3,softAt:4,every:1100,max:6,item:rnd(itemsOf(L)),title:'CICAK KENYANG!',
      ask:'Cicak lapar! Tangkap nyamuk huruf…',target:`<span style="color:var(--green)">${L}</span>`,
      speak:`Cicak lapar! Bantu cicak tangkap nyamuk huruf ${NAMA[L]}!`,ans:L,opts:[],
      plus:()=>'Hap!',missSay:d=>`Ups, itu ${NAMA[d.label]}`,
      objOf:()=>({cicak:true,e:'',w:'cicak'})};
    q.gen=ok=>({label:ok?q.L:rnd(letters.filter(x=>x!==q.L)),gold:ok&&Math.random()<.18});
    q.hitSay=d=>d.gold?`Wah, nyamuk emas! ${NAMA[q.L]}!`:`Hap! ${NAMA[q.L]}!`;
    q.winOf=()=>`Hore! Cicak kenyang sekali! Ale hebat!`;
    return q;
  }
  if(mode==='kado'){
    const letters=[...new Set(pool().map(l=>l[0]))];const L=pickL(letters);const item=rnd(itemsOf(L));
    const opts=shuffle([L,...shuffle(letters.filter(x=>x!==L)).slice(0,2)]);
    return {L,kado:true,item,ask:'Buka kado huruf…',target:`<span style="color:var(--pink)">${L}</span>`,
      speak:`Kado mana yang huruf ${NAMA[L]}? Ayo buka!`,cls:'gifts',
      opts:opts.map(x=>({label:`<span class="gbox">🎁</span><span class="glab">${x}</span>`,ok:x===L})),ans:item.w,
      win:`Huruf ${NAMA[L]}, isinya ${item.w}!`,obj:{e:item.e,w:item.w}};
  }
  if(mode==='memori'){
    const av=[...new Set(pool().map(l=>l[0]))].filter(L=>itemsOf(L).length);const letters=[];
    while(letters.length<3){const x=pickL(av,letters);if(!x)break;letters.push(x);}
    const cards=[];
    letters.forEach(L=>{const it=rnd(itemsOf(L));
      cards.push({type:'L',L,face:`<b style="color:${color(LETTERS.findIndex(l=>l[0]===L))}">${L}</b>`});
      cards.push({type:'P',L,w:it.w,e:it.e,face:pic(it.e,72)});});
    return {memo:true,n:3,cards:shuffle(cards),open:[],pairs:0,ask:'Cari pasangannya!',target:'🔤 ➕ 🖼️',
      speak:'Buka dua kartu. Cari huruf dan gambarnya!',opts:[],cls:'memo',ans:letters.join(' ')};
  }
  if(mode==='jejak'){
    return makeTraceQ();
  }
  if(mode==='astronot'){
    const letters=[...new Set(pool().map(l=>l[0]))];const L=pickL(letters);
    const others=letters.filter(x=>x!==L);const item=rnd(itemsOf(L));
    return {L,astro:true,waves:2,perWave:3,others,planetIdx:astroPlanetIdx,item,cls:'astro',
      ask:'Astronot Ale! Cari bintang huruf…',target:L,
      speak:`Astronot Ale! Ayo terbang bebas di galaksi! Cari bintang huruf ${NAMA[L]}!`,opts:[],ans:L,
      win:`Hore! Roket Astronot Ale meluncur! Ale pintar sekali!`,obj:{e:item.e,w:item.w}};
  }
  if(mode==='suku'){
    const s=draw('syl',stars<15?ALLSYL.filter(x=>EASYC.includes(x[0])):ALLSYL),c=s[0],v=s[1];
    const set=new Set([s,c+rnd(VLOW.filter(x=>x!==v)),rnd(SYLC.filter(x=>x!==c))+v]);
    return {ask:'Mana yang dibaca…',target:`<span style="color:var(--purple)">${s}</span>`,
      speak:`Mana yang dibaca, ${s}?`,opts:shuffle([...set]).map(x=>({label:x,ok:x===s})),ans:s,win:`Itu ${s}!`,cls:'two'};
  }
  if(mode==='sukugambar'){
    const w=draw('sg',PLAIN);const s=w[0].slice(0,2);
    const others=shuffle([...new Set(PLAIN.map(x=>x[0].slice(0,2)).filter(x=>x!==s))]).slice(0,2);
    return {obj:{e:w[1],w:w[0]},ask:`${w[0]} dimulai dengan…`,target:pic(w[1],110),speak:`${w[0]}. ${w[0]} dimulai dengan apa?`,
      opts:shuffle([s,...others]).map(x=>({label:x,ok:x===s})),ans:w[0],win:`${s}, ${w[0]}!`,cls:'two'};
  }
  if(mode==='baca'){
    const w=draw('baca',UNIQUE_WORDS);const others=shuffle(UNIQUE_WORDS.filter(x=>x!==w&&x[1]!==w[1])).slice(0,2);
    return {obj:{e:w[1],w:w[0]},ask:'Gambar yang mana?',target:`<span class="sylw">${sylHTML(sylsOf(w))}</span>`,
      speak:'Coba baca. Gambar yang mana?',hint:()=>speakEja(w),
      opts:shuffle([w,...others]).map(x=>({label:pic(x[1],78),ok:x===w})),ans:w[0],win:`${w[0]}!`,cls:'pics'};
  }
  if(mode==='susun'){
    const w=draw('susun',UNIQUE_WORDS);const sy=sylsOf(w);
    const extra=rnd([...new Set(PLAIN.flatMap(x=>sylsOf(x)))].filter(x=>!sy.includes(x)));
    return {susun:true,obj:{e:w[1],w:w[0]},w,sy,ask:'Susun katanya!',target:pic(w[1],110),speak:`Ayo susun, ${w[0]}!`,
      opts:shuffle([...sy,extra]).map(x=>({label:x})),ans:w[0],win:`${w[0]}!`,cls:'two'};
  }
}
async function speakEja(w){const sy=sylsOf(w);for(const s of sy)await say(s,{rate:.72,queue:true});await say(w[0],{queue:true});}

function pickMix(){const base=['astronot','huruf','memori','gambar','gelembung','ikan','nyamuk','kado','jejak'];
  const adv=['balon','suku','sukugambar','susun','baca'];const n=ORDER.filter(L=>lv(L)===2).length;
  const list=n>=8?base.concat(adv):base;let x;do{x=rnd(list)}while(x===mode&&list.length>1);return x;}

let astroPlanetIdx=0;
function newQ(){
  if(mix)mode=pickMix();
  locked=false;arenaStop();stopTraceLoop();Q=makeQ();
  const qb=document.getElementById('qBox');
  if(qb){qb.classList.toggle('traceMode',!!Q.trace);qb.classList.toggle('astroMode',!!Q.astro);}
  document.getElementById('fb').textContent='';
  document.getElementById('ask').textContent=Q.ask;
  const tg=document.getElementById('target');tg.innerHTML=Q.target;tg.style.animation='none';tg.offsetHeight;tg.style.animation='jelly .6s';
  const sl=document.getElementById('slots');sl.classList.toggle('on',!!Q.susun);sl.innerHTML='';
  if(Q.susun){Q.step=0;Q.sy.forEach(()=>{const d=document.createElement('div');d.className='slot';sl.appendChild(d);});}
  const o=document.getElementById('opts');o.className='opts '+(Q.cls||'');o.innerHTML='';
  tg.classList.toggle('idle',mode==='gambar'||mode==='sukugambar');
  if(Q.arena){o.style.display='none';arenaStart(Q);askQ();return;}else{o.style.display='';arenaStop();}
  if(Q.memo){Q.cards.forEach((c,i)=>{const b=document.createElement('button');b.classList.add('in');b.style.animationDelay=(i*.07)+'s';
      b.innerHTML=`<span class="card"><span class="bk">⭐</span><span class="fr">${c.face}</span></span>`;
      b.onclick=()=>memoTap(b,c);o.appendChild(b);});askQ();return;}
  if(Q.trace){buildTrace(o);say(Q.speak);return;}
  if(Q.astro&&window.AstronotGame){
    const q=Q;
    window.AstronotGame.start(o,q,{
      aleImg,say,addStar,record,nama:L=>NAMA[L]||L,
      nextLetter:prevL=>{
        const letters=[...new Set(pool().map(l=>l[0]))];
        const L=pickL(letters,[prevL])||prevL;
        return {L,others:letters.filter(x=>x!==L)};
      },
      onExit:()=>{
        if(fromAdv){openAdventure(true,wasAdvFull);return;}
        document.getElementById('qBox')?.classList.add('hide');
        document.querySelectorAll('[data-m]').forEach(x=>x.classList.remove('on'));
      },
      onWin:async(winL,anyMiss,nextPlanet)=>{
        if(Q!==q||advOpen)return;
        astroPlanetIdx=nextPlanet;
        const winItem=rnd(itemsOf(winL))||q.item;
        await celebrate(winL,`Hore! Roket Astronot Ale meluncur! Huruf ${NAMA[winL]}, untuk ${winItem.w}!`,{e:winItem.e,w:winItem.w},'ROKET MELUNCUR! 🚀',false);
        if(Q!==q||advOpen)return;
        if(fromAdv){openAdventure(true,wasAdvFull);return;}
        newQ();
      }
    });
    say(q.speak);
    return;
  }
  Q.opts.forEach((x,i)=>{const b=document.createElement('button');b.style.background=color(i*3+1);b.innerHTML=x.label;
    if(x.ok)b.dataset.ok='1';b.dataset.lab=x.label;
    b.classList.add('in');b.style.animationDelay=(i*.08)+'s';
    b.onclick=()=>pick(b,x);o.appendChild(b);});
  askQ();
}

/* Listen lock diperpendek ke 1100ms agar Ale tidak mengira layar macet */
function askQ(){if(Q.hint&&locked===false&&Q._asked){Q.hint();return;}
  const q=Q,first=!q._asked;q._asked=true;const sp=say(q.speak);
  if(first){q.listen=true;const o=document.getElementById('opts'),a=document.getElementById('arena');o.classList.add('listen');a.classList.add('listen');
    Promise.race([sp,wait(1100)]).then(()=>{if(Q!==q)return;q.listen=false;o.classList.remove('listen');a.classList.remove('listen');tone(1319,0,.05,'sine',.05);});}}
const listening=()=>Q&&Q.listen;

async function pick(b,x){
  if(locked||Date.now()<guardUntil||listening())return;
  if(b.classList.contains('wrong'))return;
  const q=Q;
  if(q.susun){
    const need=q.sy[q.step];
    if(x.label===need&&!b.disabled){
      popS();say(need,{rate:.72});const slot=document.querySelectorAll('#slots .slot')[q.step];
      slot.textContent=need;slot.style.background=color(q.step*3+1);slot.classList.add('filled');
      b.style.visibility='hidden';b.disabled=true;b.classList.remove('hintme');q.step++;q.miss=0;
      if(q.step===q.sy.length){locked=true;await wait(650);if(Q!==q||advOpen)return;await celebrate(q.ans,q.win,q.obj,null,!!q.missAny);if(Q===q&&!advOpen)newQ();}
    }else wrong(b);
    return;
  }
  if(q.kado){
    const g=b.querySelector('.gbox');
    if(x.ok){record(q.L,!q.miss);locked=true;g.classList.add('reveal');g.innerHTML=pic(q.item.e,90);tone(1047,0,.15);tone(1319,.1,.15);tone(1568,.2,.3);
      await wait(900);if(Q!==q||advOpen)return;await celebrate(q.ans,q.win,q.obj,null,!!q.missAny);if(Q===q&&!advOpen)newQ();}
    else{g.style.animation='none';g.textContent=rnd(['🧦','💨','🥔','🫙']);wrong(b);}
    return;
  }
  if(x.ok){
    record(q.L,!q.miss);
    locked=true;b.classList.add('right');stamp(b,'✅');tone(880,0,.12);tone(1320,.1,.2);
    await wait(280);if(Q!==q||advOpen)return;
    await celebrate(q.ans,q.win,q.obj,null,!!q.missAny);if(Q===q&&!advOpen)newQ();
  }else wrong(b);
}
document.getElementById('repeatQ').onclick=askQ;
document.getElementById('target').onclick=()=>{const t=document.getElementById('target');t.style.animation='none';t.offsetHeight;t.style.animation='jelly .6s';askQ();};

/* ===== Studio Menulis Tactile & Hidup (Sensor Jari Real + Karakter Hidup + Tanpa Sudden Pop-out!) ===== */
let traceCat='keluarga', traceInk='rainbow', traceAlphaIdx=0, traceFamIdx=0, traceNumIdx=0, traceRaf=0;
try{
  traceCat=localStorage.getItem('traceCat')||'keluarga';
  traceInk=localStorage.getItem('traceInk')||'rainbow';
  traceAlphaIdx=Math.max(0,parseInt(localStorage.getItem('traceAlphaIdx')||'0',10)||0);
}catch(e){}
function stopTraceLoop(){if(traceRaf){cancelAnimationFrame(traceRaf);traceRaf=0;}}

const TRACE_WORDS={
  keluarga:[
    ['ALE','@ale'],['MAMA','👩'],['PAPA','👨'],['IBU','👩'],
    ['AYAH','👨'],['NENEK','👵'],['KAKEK','👴'],['ADEK','👶']
  ],
  kata:[
    ['HUJAN','🌧️'],['PELANGI','🌈'],['BOLA','⚽'],['SUSU','🥛'],
    ['BUKU','📕'],['KADO','🎁'],['IKAN','🐟'],['CICAK','🦎'],
    ['SAPI','🐄'],['KUDA','🐴'],['KUCING','🐱'],['ROTI','🍞'],
    ['TOPI','👒'],['MOBIL','🚗'],['RUMAH','🏠'],['APEL','🍎'],
    ['MATA','👁️'],['KAKI','🦶']
  ],
  angka:[
    ['1','☝️','satu'],['2','✌️','dua'],['3','🤟','tiga'],['4','🍀','empat'],['5','🖐️','lima'],
    ['6','🎲','enam'],['7','🌈','tujuh'],['8','🐙','delapan'],['9','🎈','sembilan'],['10','🙌','sepuluh']
  ]
};
const NUM_NAME={'0':'nol','1':'satu','2':'dua','3':'tiga','4':'empat','5':'lima','6':'enam','7':'tujuh','8':'delapan','9':'sembilan','10':'sepuluh'};
const charSpeak=ch=>NAMA[ch]||NUM_NAME[ch]||ch;
const ALPHA_AZ=[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'];

/* Helper pembentuk kurva halus (0..1 normalized space) untuk setiap huruf A-Z & angka 0-9 */
function tArc(cx,cy,rx,ry,a0,a1,n=22){
  const p=[];for(let i=0;i<=n;i++){const a=a0+(a1-a0)*(i/n);p.push([cx+Math.cos(a)*rx,cy+Math.sin(a)*ry]);}return p;
}
function tCubic(p0,p1,p2,p3,n=20){
  const p=[];for(let i=0;i<=n;i++){const t=i/n,u=1-t;
    p.push([u*u*u*p0[0]+3*u*u*t*p1[0]+3*u*t*t*p2[0]+t*t*t*p3[0],u*u*u*p0[1]+3*u*u*t*p1[1]+3*u*t*t*p2[1]+t*t*t*p3[1]]);}
  return p;
}
function tLine(pts){return pts;}

const TRACE_STROKES={
  A:[tLine([[.50,.14],[.20,.86]]),tLine([[.50,.14],[.80,.86]]),tLine([[.30,.62],[.70,.62]])],
  B:[tLine([[.26,.14],[.26,.86]]),[[.26,.14],...tCubic([.26,.14],[.74,.12],[.74,.50],[.26,.50],18)],[[.26,.50],...tCubic([.26,.50],[.78,.48],[.78,.88],[.26,.86],18)]],
  C:[tArc(.54,.50,.31,.36,-.65,-Math.PI*2+.65,28)],
  D:[tLine([[.25,.14],[.25,.86]]),[[.25,.14],...tCubic([.25,.14],[.82,.12],[.82,.88],[.25,.86],24)]],
  E:[tLine([[.27,.14],[.27,.86]]),tLine([[.27,.14],[.74,.14]]),tLine([[.27,.50],[.66,.50]]),tLine([[.27,.86],[.74,.86]])],
  F:[tLine([[.28,.14],[.28,.86]]),tLine([[.28,.14],[.74,.14]]),tLine([[.28,.50],[.66,.50]])],
  G:[tArc(.52,.50,.30,.36,-.65,-Math.PI*2+.55,26),tLine([[.78,.68],[.78,.52],[.52,.52]])],
  H:[tLine([[.25,.14],[.25,.86]]),tLine([[.75,.14],[.75,.86]]),tLine([[.25,.50],[.75,.50]])],
  I:[tLine([[.50,.14],[.50,.86]])],
  J:[tLine([[.64,.14],[.64,.64]]).concat(tArc(.46,.64,.18,.22,0,Math.PI*.9,16))],
  K:[tLine([[.26,.14],[.26,.86]]),tLine([[.74,.14],[.26,.52],[.76,.86]])],
  L:[tLine([[.28,.14],[.28,.86],[.74,.86]])],
  M:[tLine([[.18,.86],[.18,.14],[.50,.58],[.82,.14],[.82,.86]])],
  N:[tLine([[.24,.86],[.24,.14],[.76,.86],[.76,.14]])],
  O:[tArc(.50,.50,.30,.36,-Math.PI/2,Math.PI*1.5,32)],
  P:[tLine([[.26,.14],[.26,.86]]),[[.26,.14],...tCubic([.26,.14],[.80,.12],[.80,.54],[.26,.52],20)]],
  Q:[tArc(.50,.50,.29,.35,-Math.PI/2,Math.PI*1.5,30),tLine([[.58,.66],[.80,.88]])],
  R:[tLine([[.26,.14],[.26,.86]]),[[.26,.14],...tCubic([.26,.14],[.78,.12],[.78,.52],[.26,.50],20)],tLine([[.52,.50],[.76,.86]])],
  S:[tCubic([.72,.24],[.64,.10],[.26,.12],[.28,.31],16).concat(tCubic([.28,.31],[.30,.50],[.74,.48],[.74,.69],16)).concat(tCubic([.74,.69],[.74,.88],[.32,.88],[.24,.74],14))],
  T:[tLine([[.20,.16],[.80,.16]]),tLine([[.50,.16],[.50,.86]])],
  U:[tLine([[.25,.14],[.25,.58]]).concat(tArc(.50,.58,.25,.28,Math.PI,0,18)).concat([[.75,.14]])],
  V:[tLine([[.20,.14],[.50,.86],[.80,.14]])],
  W:[tLine([[.14,.14],[.30,.86],[.50,.36],[.70,.86],[.86,.14]])],
  X:[tLine([[.22,.14],[.78,.86]]),tLine([[.78,.14],[.22,.86]])],
  Y:[tLine([[.20,.14],[.50,.50],[.80,.14]]),tLine([[.50,.50],[.50,.86]])],
  Z:[tLine([[.22,.16],[.78,.16],[.22,.84],[.78,.84]])],
  '0':[tArc(.50,.50,.26,.36,-Math.PI/2,Math.PI*1.5,30)],
  '1':[tLine([[.36,.28],[.52,.14],[.52,.86]])],
  '2':[tCubic([.26,.32],[.26,.10],[.76,.10],[.74,.34],16).concat(tCubic([.74,.34],[.72,.54],[.26,.70],[.26,.86],16)).concat([[.76,.86]])],
  '3':[tCubic([.28,.24],[.36,.10],[.74,.10],[.72,.30],14).concat(tCubic([.72,.30],[.70,.45],[.56,.49],[.44,.49],10)).concat(tCubic([.44,.49],[.58,.49],[.76,.55],[.74,.70],12)).concat(tCubic([.74,.70],[.72,.88],[.34,.88],[.26,.75],12))],
  '4':[tLine([[.64,.86],[.64,.14],[.22,.62],[.78,.62]])],
  '5':[tLine([[.72,.15],[.30,.15],[.28,.46]]).concat(tCubic([.28,.46],[.38,.36],[.76,.40],[.74,.65],16)).concat(tCubic([.74,.65],[.72,.88],[.34,.88],[.26,.76],12))],
  '6':[tCubic([.68,.20],[.46,.08],[.24,.26],[.24,.58],18).concat(tArc(.49,.64,.25,.22,Math.PI,-Math.PI,24))],
  '7':[tLine([[.24,.16],[.76,.16],[.42,.86]])],
  '8':[tArc(.50,.31,.21,.17,Math.PI/2,-Math.PI*1.5,22).concat(tArc(.50,.67,.24,.19,-Math.PI/2,Math.PI*1.5,24))],
  '9':[tArc(.50,.36,.24,.21,0,Math.PI*2,24).concat(tCubic([.74,.36],[.74,.74],[.54,.88],[.30,.80],16))]
};

function traceHaptic(pat){try{if(navigator.vibrate)navigator.vibrate(pat);}catch(_){}}

function makeTraceQ(){
  if(traceCat==='huruf'){
    const L=ALPHA_AZ[traceAlphaIdx%ALPHA_AZ.length];
    const items=itemsOf(L);
    const it=items.length?rnd(items):{e:'⭐',w:L};
    return {
      trace:true,traceCat,L,chars:[L],word:L,emo:it.e,wordLabel:it.w,
      ask:'',target:'',
      speak:`Huruf ${NAMA[L]}!`,
      opts:[],cls:'trace',ans:L,win:`Hore! Huruf ${NAMA[L]}!`,obj:{e:it.e,w:it.w}
    };
  }
  if(traceCat==='angka'){
    const it=TRACE_WORDS.angka[traceNumIdx%TRACE_WORDS.angka.length];
    traceNumIdx=(traceNumIdx+1)%TRACE_WORDS.angka.length;
    const chars=[...it[0]];
    return {
      trace:true,traceCat,L:it[0],chars,word:it[0],emo:it[1],wordLabel:it[2],
      ask:'',target:'',
      speak:`Angka ${it[2]}!`,
      opts:[],cls:'trace',ans:it[0],win:`Angka ${it[2]}! Pintar!`,obj:{e:it[1],w:it[2]}
    };
  }
  const list=TRACE_WORDS[traceCat]||TRACE_WORDS.keluarga;
  const it=traceCat==='keluarga'
    ? (list[(traceFamIdx++)%list.length])
    : draw('tr_'+traceCat,list);
  const word=it[0], emo=it[1], chars=[...word];
  const niceWord=word[0]+word.slice(1).toLowerCase();
  return {
    trace:true,traceCat,L:chars[0],chars,word,emo,wordLabel:niceWord,
    ask:'',target:'',
    speak:`${niceWord}! Huruf ${charSpeak(chars[0])}!`,
    opts:[],cls:'trace',ans:word,win:`Hore! ${niceWord}!`,obj:{e:emo,w:niceWord}
  };
}

function buildTrace(o){
  stopTraceLoop();
  const q=Q;
  const cssW=Math.min(Math.max(280,(o.clientWidth||340)-4),420);
  const cssH=Math.round(cssW*0.96);
  const dpr=Math.min(window.devicePixelRatio||1,2);
  const catBtns=[
    ['keluarga','👨‍👩‍👧'],
    ['huruf','🔤 A-Z'],
    ['kata','🌈'],
    ['angka','🔢']
  ].map(([k,lab])=>`<button type="button" class="pill${traceCat===k?' on':''}" data-tcat="${k}">${lab}</button>`).join('');
  const inkBtns=[
    ['rainbow',''],
    ['#EF4444','#EF4444'],
    ['#F97316','#F97316'],
    ['#22C55E','#22C55E'],
    ['#3B82F6','#3B82F6'],
    ['#A855F7','#A855F7']
  ].map(([k,bg])=>`<button type="button" class="tInkBtn${k==='rainbow'?' rb':''}${traceInk===k?' on':''}" data-ink="${k}"${bg?` style="background:${bg}"`:''} aria-label="Warna"></button>`).join('');

  o.innerHTML=`
    <div class="tbox">
      <div class="tTopRow">
        <div class="tCats">${catBtns}</div>
      </div>
      <div class="tStageHead">
        <button type="button" class="tBuddy" id="tBuddy" aria-label="Karakter">
          <span class="tbFace">${pic(q.emo,66)}</span>
          <span class="tbSparks" id="tbSparks"></span>
        </button>
        <div class="tWordRow" id="tWordRow"></div>
      </div>
      <div class="tPadWrap" id="tPadWrap">
        <canvas id="tc" style="width:${cssW}px;height:${cssH}px"></canvas>
        <div class="tStarPop" id="tStarPop" aria-hidden="true"></div>
      </div>
      <div class="tDock">
        <div class="tInks">${inkBtns}</div>
        <div class="tbtns">
          <button type="button" class="tActBtn" id="tClr" aria-label="Hapus">🧽</button>
          <button type="button" class="tActBtn demo" id="tDemo" aria-label="Contoh">✨</button>
          <button type="button" class="tActBtn next" id="tSkip" aria-label="Lanjut">➡️</button>
        </div>
      </div>
    </div>`;

  o.querySelectorAll('[data-tcat]').forEach(b=>{
    b.onclick=()=>{
      traceCat=b.dataset.tcat;
      try{localStorage.setItem('traceCat',traceCat);}catch(e){}
      tone(840,0,.06,'sine',.09);
      newQ();
    };
  });
  o.querySelectorAll('[data-ink]').forEach(b=>{
    b.onclick=()=>{
      traceInk=b.dataset.ink;
      try{localStorage.setItem('traceInk',traceInk);}catch(e){}
      o.querySelectorAll('[data-ink]').forEach(x=>x.classList.toggle('on',x===b));
      tone(740,0,.05,'sine',.08);
    };
  });

  const cv=o.querySelector('#tc');
  cv.width=Math.round(cssW*dpr);
  cv.height=Math.round(cssH*dpr);
  const cx=cv.getContext('2d');
  const buddy=o.querySelector('#tBuddy');
  const buddySparks=o.querySelector('#tbSparks');
  const starPop=o.querySelector('#tStarPop');

  const W=cssW, H=cssH;
  const BR=Math.max(24,Math.round(W*0.072));
  const HIT_R=Math.max(46,Math.round(W*0.165)); // ramah jari balita 3 tahun
  const NOTES=[523,587,659,784,880,1047,1175,1319];

  let idx=0, curChar=q.chars[0], col=color(0);
  let strokes=[], sIdx=0;
  let drawing=false, pointerPt=null, pointerVel=0, lastPt=null, lastTime=0;
  let hue=0, lastChimeStep=-1, charDone=false, wordDone=false;
  let demoMode=false, demoT=0, beckonT=0;
  let particles=[];

  function spawnBuddySpark(sym){
    if(!buddySparks)return;
    const s=document.createElement('span');
    s.className='tbSp';
    s.textContent=sym||rnd(['✨','💖','⭐','🎵']);
    s.style.left=(20+Math.random()*60)+'%';
    buddySparks.appendChild(s);
    setTimeout(()=>s.remove(),800);
  }
  buddy.onclick=()=>{
    buddy.classList.remove('hop');buddy.offsetHeight;buddy.classList.add('hop');
    const aType=ANIM_OF[(q.wordLabel||'').toLowerCase()]||'bnc';
    sfx(aType);
    spawnBuddySpark('💖');
    say(q.wordLabel||charSpeak(curChar),{rate:.82});
  };

  function renderWordRow(){
    const row=o.querySelector('#tWordRow');
    if(!row)return;
    row.innerHTML=q.chars.map((ch,i)=>{
      const cls=i<idx?'done':(i===idx?'cur':'');
      return `<button type="button" class="tChar ${cls}" data-ci="${i}">${ch}${i<idx?'<em>★</em>':''}</button>`;
    }).join('');
    row.querySelectorAll('.tChar').forEach(b=>{
      b.onclick=()=>{
        const ch=q.chars[+b.dataset.ci];
        b.style.animation='none';b.offsetHeight;b.style.animation='jelly .45s';
        say(charSpeak(ch),{rate:.8});
      };
    });
  }

  /* Resample setiap stroke menjadi titik-titik berjarak seragam agar sensor jari super halus */
  function resampleStroke(normPts){
    const raw=normPts.map(([nx,ny])=>[nx*W,ny*H]);
    if(raw.length<2)return raw;
    const out=[raw[0]];
    const step=Math.max(4,W/90);
    for(let i=1;i<raw.length;i++){
      const a=raw[i-1],b=raw[i];
      const d=Math.hypot(b[0]-a[0],b[1]-a[1]);
      const n=Math.max(1,Math.ceil(d/step));
      for(let k=1;k<=n;k++){
        const t=k/n;
        out.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]);
      }
    }
    return out;
  }

  function setupChar(i){
    idx=i;curChar=q.chars[idx];charDone=false;drawing=false;pointerPt=null;demoMode=false;
    const li=LETTERS.findIndex(l=>l[0]===curChar);
    col=color(li>=0?li:idx*2+1);
    const defs=TRACE_STROKES[curChar]||TRACE_STROKES.A;
    strokes=defs.map(pts=>({pts:resampleStroke(pts),prog:0,done:false}));
    sIdx=0;lastChimeStep=-1;
    renderWordRow();
    cv.classList.remove('slideIn');cv.offsetHeight;cv.classList.add('slideIn');
  }

  function inkStyle(tRatio){
    if(traceInk==='rainbow')return `hsl(${(hue+tRatio*160)%360},90%,56%)`;
    return traceInk;
  }

  function addParticles(x,y,n=4,burst=false){
    for(let i=0;i<n;i++){
      const ang=Math.random()*Math.PI*2;
      const sp=burst?(2.4+Math.random()*5.2):(0.7+Math.random()*2.3);
      particles.push({
        x,y,vx:Math.cos(ang)*sp,vy:Math.sin(ang)*sp-(burst?1.8:0.6),
        r:burst?(4+Math.random()*5):(2.5+Math.random()*3.5),
        life:1,decay:burst?0.022:0.042,
        c:traceInk==='rainbow'?`hsl(${Math.random()*360},92%,60%)`:traceInk,
        star:burst&&Math.random()>0.35
      });
    }
  }

  /* Proyeksi titik jari ke stroke aktif (sensor magnetis ramah anak 3 tahun) */
  function projectFinger(px,py){
    const st=strokes[sIdx];
    if(!st)return null;
    const pts=st.pts, total=pts.length-1;
    const curI=Math.floor(st.prog*total);
    // Hanya cari ke depan dalam jendela wajar agar tidak loncat balik atau melompati tikungan tajam
    const lo=Math.max(0,curI-4);
    const hi=Math.min(total,curI+Math.max(18,Math.floor(total*0.32)));
    let bestI=curI, bestD=Infinity;
    for(let i=lo;i<=hi;i++){
      const d=Math.hypot(pts[i][0]-px,pts[i][1]-py);
      if(d<bestD){bestD=d;bestI=i;}
    }
    return {bestI,bestD,pt:pts[bestI],total};
  }

  function drawStarShape(c,x,y,r,fill){
    c.save();c.translate(x,y);c.fillStyle=fill;c.beginPath();
    for(let i=0;i<5;i++){
      const a=-Math.PI/2+i*Math.PI*2/5;
      const a2=a+Math.PI/5;
      c[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r);
      c.lineTo(Math.cos(a2)*r*0.45,Math.sin(a2)*r*0.45);
    }
    c.closePath();c.fill();c.restore();
  }

  function strokePolyline(pts, endFrac, width, strokeStyle, dash, alpha=1){
    if(!pts||pts.length<2)return;
    const maxI=Math.max(1,Math.min(pts.length-1,Math.floor((pts.length-1)*endFrac)));
    cx.save();
    cx.globalAlpha=alpha;
    cx.lineCap='round';cx.lineJoin='round';cx.lineWidth=width;
    cx.strokeStyle=strokeStyle;
    if(dash)cx.setLineDash(dash);
    cx.beginPath();
    cx.moveTo(pts[0][0],pts[0][1]);
    for(let i=1;i<maxI;i++){
      const mx=(pts[i][0]+pts[i+1][0])/2, my=(pts[i][1]+pts[i+1][1])/2;
      cx.quadraticCurveTo(pts[i][0],pts[i][1],mx,my);
    }
    cx.lineTo(pts[maxI][0],pts[maxI][1]);
    cx.stroke();
    cx.restore();
  }

  function updateBuddyMotion(){
    if(!buddy)return;
    if(drawing&&pointerPt){
      const dx=(pointerPt[0]/W-0.5)*14;
      const dy=(pointerPt[1]/H-0.5)*8;
      const rot=(pointerPt[0]/W-0.5)*12;
      buddy.style.transform=`translate(${dx.toFixed(1)}px,${dy.toFixed(1)}px) rotate(${rot.toFixed(1)}deg) scale(1.07)`;
    }else{
      buddy.style.transform='';
    }
  }

  async function finishStroke(){
    const st=strokes[sIdx];
    st.prog=1;st.done=true;
    const endPt=st.pts[st.pts.length-1];
    addParticles(endPt[0],endPt[1],14,true);
    traceHaptic([16,30,24]);
    tone(NOTES[Math.min(7,sIdx+4)],0,.13,'triangle',.12);
    spawnBuddySpark('⭐');
    buddy.classList.remove('hop');buddy.offsetHeight;buddy.classList.add('hop');

    if(sIdx<strokes.length-1){
      sIdx++;lastChimeStep=-1;drawing=false;pointerPt=null;updateBuddyMotion();
      return;
    }
    // Seluruh huruf selesai!
    charDone=true;drawing=false;pointerPt=null;updateBuddyMotion();
    for(const s of strokes){
      const m=s.pts[Math.floor(s.pts.length/2)];
      addParticles(m[0],m[1],10,true);
    }
    if(NAMA[curChar])record(curChar,null);
    tone(784,0,.11,'triangle',.13);tone(1047,.09,.18,'triangle',.14);
    traceHaptic([24,40,35]);

    if(idx<q.chars.length-1){
      locked=true;
      renderWordRow();
      await wait(680);
      if(Q!==q||advOpen)return;
      setupChar(idx+1);
      locked=false;
      say(charSpeak(q.chars[idx]),{rate:.85});
      return;
    }

    // Seluruh kata / huruf selesai — selebrasi LEMBUT & HIDUP di dalam stage (TANPA sudden pop-out tengah layar!)
    wordDone=true;locked=true;
    idx=q.chars.length;
    renderWordRow();
    addStar(1);
    if(traceCat==='huruf'){
      traceAlphaIdx=(traceAlphaIdx+1)%ALPHA_AZ.length;
      try{localStorage.setItem('traceAlphaIdx',String(traceAlphaIdx));}catch(e){}
    }
    if(starPop){
      starPop.innerHTML='<span>⭐ +1</span>';
      starPop.classList.remove('on');starPop.offsetHeight;starPop.classList.add('on');
    }
    buddy.classList.remove('dance');buddy.offsetHeight;buddy.classList.add('dance');
    spawnBuddySpark('🎉');spawnBuddySpark('🌟');
    confetti();
    tada();
    if(q.word==='PELANGI')triggerRainbowShow(false);
    await say(q.win,{rate:.86});
    await wait(520);
    if(Q===q&&!advOpen)newQ();
  }

  function handlePoint(px,py,isDown){
    if(charDone||wordDone||locked||demoMode)return;
    const now=performance.now();
    if(lastPt&&now>lastTime){
      const d=Math.hypot(px-lastPt[0],py-lastPt[1]);
      pointerVel=Math.min(1,d/28);
    }
    lastPt=[px,py];lastTime=now;
    const proj=projectFinger(px,py);
    if(!proj)return;

    if(proj.bestD<=HIT_R){
      const st=strokes[sIdx];
      const nextProg=proj.bestI/proj.total;
      if(isDown){
        // Izinkan mulai dari dekat ujung titik aktif
        if(nextProg<=st.prog+0.26){
          drawing=true;
          traceHaptic(6);
          tone(NOTES[0],0,.06,'sine',.07);
        }else{
          // Jari menyentuh jauh dari titik hijau → titik hijau bergoyang ramah memanggil jari!
          beckonT=1;
          tone(440,0,.05,'sine',.05);
          return;
        }
      }
      if(!drawing)return;
      pointerPt=proj.pt;
      updateBuddyMotion();
      if(nextProg>st.prog){
        st.prog=Math.min(1,nextProg);
        hue=(hue+4)%360;
        addParticles(proj.pt[0],proj.pt[1],2,false);
        const step=Math.min(7,Math.floor(st.prog*7));
        if(step>lastChimeStep){
          lastChimeStep=step;
          tone(NOTES[step],0,.08,'sine',.07);
          traceHaptic(5);
          if(step%3===1)spawnBuddySpark('✨');
        }
        // Auto-selesai lembut saat mencapai 85% stroke agar balita tidak kesulitan di ujung!
        if(st.prog>=0.85){
          finishStroke();
        }
      }
    }else if(isDown){
      beckonT=1;
      tone(420,0,.05,'sine',.05);
    }
  }

  const toCanvasPt=e=>{
    const r=cv.getBoundingClientRect();
    return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height];
  };
  cv.onpointerdown=e=>{
    if(charDone||wordDone||locked)return;
    e.preventDefault();
    try{cv.setPointerCapture(e.pointerId);}catch(_){}
    const [px,py]=toCanvasPt(e);
    handlePoint(px,py,true);
  };
  cv.onpointermove=e=>{
    if(!drawing)return;
    e.preventDefault();
    const evs=e.getCoalescedEvents?e.getCoalescedEvents():[e];
    for(const ev of evs){
      const [px,py]=toCanvasPt(ev);
      handlePoint(px,py,false);
    }
  };
  const stopDraw=()=>{drawing=false;pointerPt=null;lastPt=null;updateBuddyMotion();};
  cv.onpointerup=stopDraw;cv.onpointercancel=stopDraw;

  o.querySelector('#tClr').onclick=()=>{
    if(wordDone)return;
    swoosh();
    setupChar(idx);
  };
  o.querySelector('#tSkip').onclick=()=>{
    tone(780,0,.07,'triangle',.1);
    if(traceCat==='huruf'){
      traceAlphaIdx=(traceAlphaIdx+1)%ALPHA_AZ.length;
      try{localStorage.setItem('traceAlphaIdx',String(traceAlphaIdx));}catch(e){}
    }
    newQ();
  };
  o.querySelector('#tDemo').onclick=()=>{
    if(charDone||wordDone||demoMode)return;
    demoMode=true;demoT=0;drawing=false;pointerPt=null;
    tone(660,0,.07,'sine',.09);
    say(charSpeak(curChar),{rate:.82});
  };

  /* 60fps Render Loop — halus, hidup, dan responsif sentuhan */
  function frame(ts){
    if(Q!==q||!document.body.contains(cv)){stopTraceLoop();return;}
    cx.setTransform(dpr,0,0,dpr,0,0);
    cx.clearRect(0,0,W,H);

    // 1. Garis tengah halus 40% opacity seperti buku tulis
    cx.save();
    cx.strokeStyle='rgba(148,163,184,0.32)';
    cx.lineWidth=2.5;cx.setLineDash([10,10]);
    cx.beginPath();cx.moveTo(22,H*0.5);cx.lineTo(W-22,H*0.5);cx.stroke();
    cx.restore();

    // 2. Garis putus-putus panduan 40% opacity untuk semua stroke
    for(let i=0;i<strokes.length;i++){
      const st=strokes[i];
      strokePolyline(st.pts,1,BR*0.38,'#64748B',[11,11],0.4);
    }

    // 3. Stroke yang sudah digambar / sedang digambar dengan tinta krayon hidup
    for(let i=0;i<strokes.length;i++){
      const st=strokes[i];
      if(st.prog>0){
        const dynamicW=BR*(1.05-(i===sIdx&&drawing?pointerVel*0.18:0));
        if(charDone){cx.save();cx.shadowColor=col;cx.shadowBlur=18;}
        strokePolyline(st.pts,st.prog,dynamicW,inkStyle(i*0.33),null,1);
        if(charDone)cx.restore();
      }
    }

    // 4. Animasi Demo (Bintang pemandu meluncur di sepanjang stroke)
    if(demoMode){
      demoT+=0.014;
      const totS=strokes.length;
      const curS=Math.min(totS-1,Math.floor(demoT*totS));
      const localT=(demoT*totS)-curS;
      const st=strokes[curS];
      if(st){
        strokePolyline(st.pts,Math.min(1,localT),BR*0.75,col,null,0.45);
        const pi=Math.min(st.pts.length-1,Math.floor(localT*(st.pts.length-1)));
        const pt=st.pts[pi];
        drawStarShape(cx,pt[0],pt[1],17,'#FACC15');
      }
      if(demoT>=1.05)demoMode=false;
    }

    // 5. Titik Pemandu Hidup (Guide Bead hijau berdenyut + panah arah) di stroke aktif
    if(!charDone&&!demoMode&&strokes[sIdx]){
      const st=strokes[sIdx];
      const pi=Math.min(st.pts.length-1,Math.floor(st.prog*(st.pts.length-1)));
      const pt=st.pts[pi];
      const nextPt=st.pts[Math.min(st.pts.length-1,pi+6)];
      const ang=Math.atan2(nextPt[1]-pt[1],nextPt[0]-pt[0]);
      const pulse=1+Math.sin(ts*0.007)*0.14+(beckonT>0?Math.sin(beckonT*18)*0.25:0);
      if(beckonT>0)beckonT=Math.max(0,beckonT-0.04);

      // Halo bernapas lembut
      cx.save();
      cx.beginPath();
      cx.arc(pt[0],pt[1],(BR*0.95)*pulse,0,Math.PI*2);
      cx.fillStyle=drawing?'rgba(250,204,21,0.34)':'rgba(34,197,94,0.22)';
      cx.fill();
      cx.restore();

      // Lingkaran pemandu hijau + panah arah putih
      cx.save();
      cx.translate(pt[0],pt[1]);
      cx.scale(pulse,pulse);
      cx.beginPath();
      cx.arc(0,0,BR*0.58,0,Math.PI*2);
      cx.fillStyle=drawing?'#F59E0B':'#22C55E';
      cx.fill();
      cx.lineWidth=3.5;cx.strokeStyle='#FFFFFF';cx.stroke();
      cx.rotate(ang);
      cx.fillStyle='#FFFFFF';
      cx.beginPath();
      cx.moveTo(6,0);cx.lineTo(-4,-5.5);cx.lineTo(-4,5.5);cx.closePath();
      cx.fill();
      cx.restore();
    }

    // 6. Partikel percikan hidup di ujung jari & saat huruf selesai
    for(let i=particles.length-1;i>=0;i--){
      const p=particles[i];
      p.x+=p.vx;p.y+=p.vy;p.vy+=0.08;p.life-=p.decay;
      if(p.life<=0){particles.splice(i,1);continue;}
      cx.save();cx.globalAlpha=Math.max(0,p.life);
      if(p.star)drawStarShape(cx,p.x,p.y,p.r*1.5,p.c);
      else{cx.fillStyle=p.c;cx.beginPath();cx.arc(p.x,p.y,p.r,0,Math.PI*2);cx.fill();}
      cx.restore();
    }

    traceRaf=requestAnimationFrame(frame);
  }

  setupChar(0);
  traceRaf=requestAnimationFrame(frame);
}

/* ===== Kartu Kembar ===== */
async function memoTap(b,c){
  if(locked||Date.now()<guardUntil||listening()||b.classList.contains('flip')||Q.open.length>=2)return;
  const q=Q;b.classList.add('flip');swoosh();
  say(c.type==='L'?NAMA[c.L]:c.w,{rate:.78});
  q.open.push({b,c});
  if(q.open.length<2)return;
  const [x,y]=q.open;
  if(x.c.L===y.c.L){
    q.open=[];q.pairs++;guardUntil=Date.now()+750;
    const it=x.c.type==='P'?x.c:y.c;q.last=it;record(it.L,null);
    await wait(500);if(Q!==q)return;
    x.b.classList.add('matched');y.b.classList.add('matched');tone(784,0,.12);tone(1047,.1,.2);
    await say(`${NAMA[it.L]}, untuk ${it.w}!`,{rate:.8});
    if(q.pairs===q.n&&Q===q){locked=true;await wait(250);await celebrate(q.ans,'Semua pasangan ketemu!',{e:it.e,w:it.w});if(Q===q)newQ();}
  }else{
    locked=true;await wait(1200);if(Q!==q)return;
    x.b.classList.remove('flip');y.b.classList.remove('flip');boop();q.open=[];locked=false;
    q.miss=(q.miss||0)+1;if(q.miss===2)say('Ingat-ingat ya, kartunya di mana!');
  }
}

/* ===== Petualangan 3D Integration & Game Categories ===== */
function updAdvHeroStats(){
  const el=document.getElementById('advHeroStat');
  if(el)el.textContent=`⭐ ${stars} · 🏅 ${ORDER.filter(L=>lv(L)===2).length}/26`;
  const advStar=document.getElementById('advStarHud');
  if(advStar)advStar.textContent=`⭐ ${stars}`;
}

let wasAdvFull=false;
function setAdvFullscreen(on){
  const w=document.getElementById('advWrap');
  const btn=document.getElementById('advFullBtn');
  if(!w)return;
  w.classList.toggle('full',!!on);
  if(btn){
    btn.innerHTML=on?ICON_FULL_BACK:ICON_FULL_ENTER;
    btn.setAttribute('aria-label',on?'Kembali dari layar penuh':'Layar penuh 3D');
    btn.setAttribute('title',on?'Kembali dari layar penuh':'Layar penuh 3D');
  }
  setTimeout(()=>window.Adventure3D&&window.Adventure3D.resize(),60);
}
function openAdventure(speak=true, restoreFull=false){
  advOpen=true;fromAdv=false;locked=false;
  const pt=document.getElementById('party');if(pt)pt.classList.remove('on');
  stopSpeak();
  arenaStop();
  stopTraceLoop();
  document.getElementById('advWrap').classList.add('on');
  document.getElementById('qBox').classList.add('hide');
  document.getElementById('backAdvBar').classList.remove('on');
  document.querySelector('.gCatRow')?.classList.remove('hide');
  document.getElementById('gmenu')?.classList.remove('hide');
  document.querySelectorAll('[data-m]').forEach(x=>x.classList.remove('on'));
  if(restoreFull)setAdvFullscreen(true);
  window.Adventure3D&&window.Adventure3D.start();
  if(speak){
    const m=window.Adventure3D?window.Adventure3D.getMission():'A';
    say(`Ayo berpetualang, Ale! Cari huruf ${NAMA[m]}!`);
  }
  if(!restoreFull)document.getElementById('advWrap').scrollIntoView({behavior:'smooth',block:'nearest'});
}

function openMiniGame(mId, launchedFromAdv=false, portalTitle=''){
  const w=document.getElementById('advWrap');
  wasAdvFull=launchedFromAdv&&!!(w&&w.classList.contains('full'));
  advOpen=false;fromAdv=launchedFromAdv;locked=false;
  exitAdvFullscreen();
  clearTimeout(advCardTimer);advCardLocked=false;
  document.getElementById('advCardPop')?.classList.remove('on');
  const pt=document.getElementById('party');if(pt)pt.classList.remove('on');
  stopSpeak();
  window.Adventure3D&&window.Adventure3D.stop();
  w.classList.remove('on');
  document.getElementById('qBox').classList.remove('hide');
  const bar=document.getElementById('backAdvBar');
  bar.classList.toggle('on',launchedFromAdv);
  document.querySelector('.gCatRow')?.classList.toggle('hide',launchedFromAdv);
  document.getElementById('gmenu')?.classList.toggle('hide',launchedFromAdv);
  if(launchedFromAdv){
    document.getElementById('backAdvTitle').textContent=`🗺️ Dari Petualangan: ${portalTitle}`;
  }
  mix=mId==='campur';if(!mix)mode=mId;
  document.querySelectorAll('[data-m]').forEach(x=>x.classList.toggle('on',x.dataset.m===mId));
  newQ();qInit=true;
  const targetScroll=launchedFromAdv?bar:document.getElementById('qBox');
  requestAnimationFrame(()=>targetScroll.scrollIntoView({behavior:'smooth',block:'start'}));
}

document.getElementById('advHeroStart').onclick=()=>openAdventure(true,true);
document.getElementById('backAdvBtn').onclick=()=>openAdventure(true,wasAdvFull);
const advStageEl=document.getElementById('advStage');
if(advStageEl){
  advStageEl.addEventListener('pointerdown',()=>{
    const g=advStageEl.querySelector('.advGuide');
    if(g)g.classList.add('hide');
  },{once:true});
}
const advRainBtnEl=document.getElementById('advRainBtn');
if(advRainBtnEl){
  advRainBtnEl.onclick=(e)=>{
    e.stopPropagation();
    tone(784,0,.08,'triangle',.12);
    if(window.Adventure3D&&window.Adventure3D.walkToHouse)window.Adventure3D.walkToHouse();
  };
}
document.getElementById('advRepeatMission').onclick=()=>{
  const m=window.Adventure3D?window.Adventure3D.getMission():'A';
  say(`Ayo cari huruf ${NAMA[m]} di pulau!`);
};

document.querySelectorAll('[data-m]').forEach(p=>p.onclick=()=>{
  tone(900,0,.04,'sine',.08);
  openMiniGame(p.dataset.m,false);
});
document.querySelectorAll('[data-gcat]').forEach(p=>p.onclick=()=>{
  const cat=p.dataset.gcat;
  document.querySelectorAll('[data-gcat]').forEach(x=>x.classList.toggle('on',x===p));
  document.querySelectorAll('#gmenu button').forEach(b=>{
    b.classList.toggle('hide',cat!=='all'&&b.dataset.cat!==cat);
  });
});

let advCardTimer=null, advCardLocked=false, advUnlockAt=0, advCardSeq=0;
function showAdvCartoonCard(L, word, emo, colHex, bonusTxt, praiseTxt, speechPromise){
  const pop=document.getElementById('advCardPop');
  if(!pop)return;
  const seq=++advCardSeq;
  clearTimeout(advCardTimer);
  advCardLocked=true;
  const openedAt=Date.now();
  const wLow=(word||'').toLowerCase();
  const aType=ANIM_OF[wLow]||'bnc';
  const emoCls=['roll','spin','yoyo'].includes(aType)?'anim-roll':['fly','fly2','swim'].includes(aType)?'anim-fly':['love','shine','flash','hot'].includes(aType)?'anim-beat':'anim-bnc';
  const sparks=['✨','⭐','🌟','💖','🎉','🎈'].map((s,i)=>{
    const ang=(i/6)*Math.PI*2;
    return `<span class="advCardSpark" style="left:50%;top:45%;--x:${Math.cos(ang)*115}px;--y:${Math.sin(ang)*95}px;--r:${i*45}deg">${s}</span>`;
  }).join('');
  const wordHtml=word&&word[0].toUpperCase()===L?`<b style="color:${colHex}">${word[0]}</b>${word.slice(1)}`:word;
  pop.innerHTML=`
    <div class="advCardInner" style="border-color:${colHex}">
      <div class="advCardRays"></div>
      ${sparks}
      <div class="advCardStar">${bonusTxt}</div>
      <div class="advCardBadge" style="background:${colHex}">${L}</div>
      <div><span class="advCardEmo ${emoCls}">${pic(emo,86)}</span></div>
      <div class="advCardWord">${wordHtml}!</div>
      <div class="advCardSub">${praiseTxt}</div>
    </div>`;
  pop.classList.add('on');
  sfx(aType);

  const finishCard=()=>{
    if(seq!==advCardSeq)return;
    clearTimeout(advCardTimer);
    pop.classList.remove('on');
    advCardLocked=false;
    advUnlockAt=Date.now()+450;
  };
  pop.onclick=()=>{
    if(Date.now()-openedAt<1400)return; // cegah tak sengaja tertutup saat baru muncul
    finishCard();
  };
  const spWait=speechPromise?Promise.race([speechPromise,wait(4500)]):Promise.resolve();
  Promise.all([wait(2500),spWait]).then(finishCard);
  advCardTimer=setTimeout(finishCard,5200);
}

const ICON_ZOOM_OUT='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="8" y1="11" x2="14" y2="11"/></svg>';
const ICON_ZOOM_IN='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>';
document.getElementById('advZoomBtn').onclick=()=>{
  if(!window.Adventure3D)return;
  const isFar=window.Adventure3D.toggleZoom();
  const zb=document.getElementById('advZoomBtn');
  zb.innerHTML=isFar?ICON_ZOOM_IN:ICON_ZOOM_OUT;
  zb.setAttribute('aria-label',isFar?'Kamera dekat':'Kamera luas');
  tone(780,0,.06,'sine',.08);
};
const ICON_FULL_ENTER='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>';
const ICON_FULL_BACK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>';
document.getElementById('advFullBtn').onclick=()=>{
  const w=document.getElementById('advWrap');
  setAdvFullscreen(!w.classList.contains('full'));
};
document.getElementById('advJumpGames').onclick=()=>{
  const el=document.querySelector('.gCatRow');
  if(el)el.scrollIntoView({behavior:'smooth',block:'start'});
};

/* ===== Nano Banana Pastel Event Illustration Popup & Cozy House Interior ===== */
const EV_GLOBAL_CD=12000;
const EV_KEY_CD={car:14000,moto:14000,croc:16000,zoo:60000,swim:45000,zebra:32000,rainbow:30000,trampoline:40000,cicak:35000};
const ZOO_ANIMAL_EV={
  elephant:{img:'images/events/ev_zoo_elephant.jpg', badge:'🐘 Gajah · Huruf G!',   btn:'💦 Seru!'},
  giraffe: {img:'images/events/ev_zoo_giraffe.jpg',  badge:'🦒 Jerapah · Huruf J!', btn:'🌿 Lucu!'},
  lion:    {img:'images/events/ev_zoo_lion.jpg',     badge:'🦁 Singa · Huruf S!',   btn:'✨ Gagah!'},
  panda:   {img:'images/events/ev_zoo_panda.jpg',    badge:'🐼 Panda · Huruf P!',   btn:'🎋 Gemes!'},
  zebra:   {img:'images/events/ev_zoo_zebra.jpg',    badge:'🦓 Zebra · Huruf Z!',   btn:'⭐ Keren!'},
  monkey:  {img:'images/events/ev_zoo_monkey.jpg',   badge:'🐒 Monyet · Huruf M!',  btn:'🍌 Hihi!'},
  penguin: {img:'images/events/ev_zoo_penguin.jpg',  badge:'🐧 Penguin · Huruf P!', btn:'❄️ Segar!'},
  flamingo:{img:'images/events/ev_zoo_flamingo.jpg', badge:'🦩 Flamingo · Huruf F!',btn:'🌸 Cantik!'}
};
let evLastGlobalAt=0;
const evLastKeyAt={};
let evCloseTimer=null, evFallbackTimer=null, evSlideTimer=null, evToyTimer=null, evSeq=0;

function isEventPopOpen(){
  const el=document.getElementById('advEventPop');
  return !!(el&&el.classList.contains('on'));
}
function closeEventPopup(){
  const el=document.getElementById('advEventPop');
  clearTimeout(evCloseTimer);clearTimeout(evFallbackTimer);
  clearTimeout(evSlideTimer);clearTimeout(evToyTimer);
  evCloseTimer=null;evFallbackTimer=null;evSlideTimer=null;evToyTimer=null;
  if(el){el.classList.remove('on');el.innerHTML='';}
}
function spawnEvFloat(layer,emo,count=3){
  if(!layer)return;
  const list=Array.isArray(emo)?emo:[emo];
  for(let i=0;i<count;i++){
    const sp=document.createElement('span');
    sp.className='evFloatEmo';
    sp.textContent=list[i%list.length];
    sp.style.left=(24+Math.random()*52)+'%';
    sp.style.setProperty('--dx',(Math.random()*70-35)+'px');
    sp.style.setProperty('--r',(Math.random()*40-20)+'deg');
    sp.style.animationDelay=(i*0.08)+'s';
    layer.appendChild(sp);
    setTimeout(()=>sp.remove(),1300);
  }
}
function showEventPopup(cfg){
  const el=document.getElementById('advEventPop');
  if(!el)return false;
  const now=Date.now();
  const isPriority=!!cfg.priority;
  const key=cfg.key||cfg.id||'ev';
  if(!isPriority){
    if(isEventPopOpen())return false;
    if(now-evLastGlobalAt<EV_GLOBAL_CD)return false;
    const kCd=cfg.cd!=null?cfg.cd:(EV_KEY_CD[key]||0);
    if(kCd&&now-(evLastKeyAt[key]||0)<kCd)return false;
    evLastGlobalAt=now;
    evLastKeyAt[key]=now;
  }
  closeEventPopup();
  const seq=++evSeq;
  const lockUntil=Date.now()+1100;
  const badgeCls=cfg.badgeCls?' '+cfg.badgeCls:'';
  const btnCls=cfg.btnCls?' '+cfg.btnCls:'';
  const slides=Array.isArray(cfg.slides)&&cfg.slides.length>1?cfg.slides:null;
  const initBadge=slides?(slides[0].badge||cfg.badge||''):(cfg.badge||'');
  const imgInner=slides
    ?slides.map((s,i)=>`<img class="evImg evSlide${i===0?' on evSlideZoomA':''}" data-si="${i}" src="${s.img}" alt="">`).join('')
    :`<img class="evImg kenburns" id="evImg" src="${cfg.img}" alt="">`;
  const dotsHtml=slides
    ?`<div class="evDots" id="evDots">${slides.map((_,i)=>`<button type="button" class="evDot${i===0?' on':''}" data-si="${i}" aria-label="Slide ${i+1}"></button>`).join('')}</div>`
    :'';
  const toyHtml=cfg.toys&&cfg.toys.length
    ?`<div class="evToyRow">${cfg.toys.map((t,i)=>`<button type="button" class="evToyBtn" data-ti="${i}">${t.label}</button>`).join('')}</div>`
    :'';
  const actHtml=cfg.showCloseBtn
    ?`<div class="evBtnRow"><button type="button" class="evBtn${btnCls}" id="evActBtn">${cfg.btnText||'👍 Oke!'}</button><button type="button" class="evCloseBtn" id="evCloseBtn" aria-label="Tutup">✕</button></div>`
    :`<button type="button" class="evBtn${btnCls}" id="evActBtn">${cfg.btnText||'👍 Oke!'}</button>`;

  el.innerHTML=`
    <div class="advEventCard">
      <div class="advEventInner">
        <div class="evBadge${badgeCls}" id="evBadge">${initBadge}</div>
        <div class="evImgWrap${slides?' slides':''}" id="evImgWrap">
          ${imgInner}
          <div class="evFxLayer" id="evFxLayer"></div>
        </div>
        ${dotsHtml}
        ${toyHtml}
        ${actHtml}
      </div>
    </div>`;
  el.classList.add('on');

  const fxLayer=el.querySelector('#evFxLayer');
  const imgEl=el.querySelector('#evImg');
  if(cfg.toys&&cfg.toys.length){
    el.querySelectorAll('.evToyBtn').forEach(b=>{
      b.onclick=(e)=>{
        e.stopPropagation();
        const t=cfg.toys[+b.dataset.ti];
        if(t&&t.onTap)t.onTap(fxLayer,imgEl);
      };
    });
  }

  let done=false;
  const finish=(fromBtn=false)=>{
    if(done||seq!==evSeq)return;
    done=true;
    closeEventPopup();
    if(fromBtn&&typeof cfg.onAction==='function')cfg.onAction();
    else if(!fromBtn&&typeof cfg.onClose==='function')cfg.onClose();
  };

  const actBtn=el.querySelector('#evActBtn');
  if(actBtn){
    actBtn.onclick=(e)=>{
      e.stopPropagation();
      if(!cfg.noLock&&Date.now()<lockUntil)return;
      finish(true);
    };
  }
  const closeBtn=el.querySelector('#evCloseBtn');
  if(closeBtn){
    closeBtn.onclick=(e)=>{
      e.stopPropagation();
      finish(false);
    };
  }
  el.onclick=(e)=>{
    if(e.target!==el)return;
    if(cfg.backdropClose===false)return;
    if(Date.now()<lockUntil)return;
    finish(false);
  };

  if(slides){
    const slideMs=cfg.slideMs||3000;
    const badgeEl=el.querySelector('#evBadge');
    const wrapEl=el.querySelector('#evImgWrap');
    const slideImgs=[...el.querySelectorAll('.evSlide')];
    const dotBtns=[...el.querySelectorAll('.evDot')];
    let curSlide=0;

    const goSlide=(idx, manual=false)=>{
      if(done||seq!==evSeq)return;
      clearTimeout(evSlideTimer);
      curSlide=((idx%slides.length)+slides.length)%slides.length;
      const s=slides[curSlide];
      const zoomCls=curSlide%2===0?'evSlideZoomA':'evSlideZoomB';
      slideImgs.forEach((im,k)=>{
        im.classList.remove('on','evSlideZoomA','evSlideZoomB');
        if(k===curSlide){
          void im.offsetWidth;
          im.classList.add('on',zoomCls);
        }
      });
      dotBtns.forEach((d,k)=>d.classList.toggle('on',k===curSlide));
      if(badgeEl&&s.badge){
        badgeEl.textContent=s.badge;
        badgeEl.classList.remove('pop');void badgeEl.offsetWidth;badgeEl.classList.add('pop');
      }
      if(manual)tone(720+curSlide*120,0,.07,'triangle',.1);
      if(s.speak)say(s.speak);
      if(curSlide<slides.length-1){
        evSlideTimer=setTimeout(()=>goSlide(curSlide+1,false),slideMs);
      }
    };

    if(wrapEl){
      wrapEl.onclick=(e)=>{
        e.stopPropagation();
        goSlide(curSlide+1,true);
      };
    }
    dotBtns.forEach(d=>{
      d.onclick=(e)=>{
        e.stopPropagation();
        goSlide(+d.dataset.si,true);
      };
    });
    goSlide(0,false);
    return true;
  }

  const sp=cfg.speak?say(cfg.speak):cfg.speakPromise;
  if(cfg.autoClose!==false){
    const autoAfter=Math.max(1100,cfg.autoDelay||1100);
    if(sp&&typeof sp.then==='function'){
      Promise.all([sp,wait(1300)]).then(()=>{
        if(seq!==evSeq||done)return;
        evCloseTimer=setTimeout(()=>finish(false),autoAfter);
      });
    }else{
      evCloseTimer=setTimeout(()=>finish(false),3600);
    }
    evFallbackTimer=setTimeout(()=>finish(false),8500);
  }
  return true;
}

function openCozyHouseModal(isRaining){
  if(isRaining){
    addStar(2);confetti();tada();
  }else{
    tone(659,0,.11,'triangle',.12);tone(880,.09,.16,'triangle',.12);
  }
  let lastToySay=0;
  const swapHouseImg=(imgEl, src, animCls)=>{
    if(!imgEl)return;
    clearTimeout(evToyTimer);
    imgEl.classList.remove('kenburns','evSwapPop','evSwapHug');
    imgEl.src=src;
    void imgEl.offsetWidth;
    imgEl.classList.add(animCls);
    evToyTimer=setTimeout(()=>{
      if(!imgEl.isConnected)return;
      imgEl.classList.remove('evSwapPop','evSwapHug');
      imgEl.src='images/events/ev_home.jpg';
      void imgEl.offsetWidth;
      imgEl.classList.add('kenburns');
    },3200);
  };
  showEventPopup({
    key:'home',
    priority:true,
    autoClose:false,
    backdropClose:false,
    noLock:true,
    badge:isRaining?'🏠 Aman di Rumah! +2 ⭐':'🏠 Rumah Ale!',
    badgeCls:'home',
    img:'images/events/ev_home.jpg',
    speak:isRaining?'Hore! Ale aman berteduh di rumah!':'Wah, rumah Ale nyaman sekali!',
    toys:[
      {
        label:'🥛 Susu',
        onTap:(fx,imgEl)=>{
          swapHouseImg(imgEl,'images/events/ev_home_milk.jpg','evSwapPop');
          sfx('drink');
          spawnEvFloat(fx,['💖','🥛','✨'],6);
          const now=Date.now();
          if(now-lastToySay>1200){lastToySay=now;say('Nyam nyam, susu hangat!');}
        }
      },
      {
        label:'🧸 Peluk',
        onTap:(fx,imgEl)=>{
          swapHouseImg(imgEl,'images/events/ev_home_hug.jpg','evSwapHug');
          tone(659,0,.11,'sine',.12);tone(880,.09,.15,'sine',.12);tone(1047,.18,.22,'sine',.1);
          spawnEvFloat(fx,['💖','🧸','🌟'],6);
          const now=Date.now();
          if(now-lastToySay>1200){lastToySay=now;say('Peluk boneka lucu!');}
        }
      }
    ],
    btnText:'🚪 Keluar Rumah',
    onAction:()=>{
      tone(784,0,.08,'triangle',.11);tone(1047,.07,.14,'triangle',.1);
      if(window.Adventure3D&&window.Adventure3D.exitHouse)window.Adventure3D.exitHouse();
    }
  });
}

if(window.Adventure3D){
  window.Adventure3D.init(
    document.getElementById('advStage'),
    document.getElementById('advPortalPop'),
    document.getElementById('advMini'),
    {
      getLetters:()=>LETTERS,
      getLetterWord:(L)=>{
        const entry=LETTER_BANK.find(x=>x[0]===L);
        if(entry){const pick=rnd(entry[1]);return {word:pick[0],emo:pick[1]};}
        return {word:L,emo:'⭐'};
      },
      pickAdventureLetters:(n)=>{
        const out=[];
        const all=unlockedL();
        while(out.length<n&&out.length<all.length){
          const L=pickL(all,out);
          if(!L)break;
          out.push(L);
        }
        return out;
      },
      colorOf:(L)=>color(Math.max(0,LETTERS.findIndex(x=>x[0]===L))),
      stepTone:()=>tone(260+Math.random()*60,0,.03,'sine',.04),
      onMissionChange:(L)=>{
        document.getElementById('advQuest').innerHTML=`🎯 Cari huruf <b style="color:var(--red);font-size:20px">${L}</b>`;
      },
      isPickupLocked:()=>advCardLocked||Date.now()<advUnlockAt||isEventPopOpen(),
      onCollectLetter:(o,isMission,cnt)=>{
        record(o.L,true);
        addStar(isMission?2:1);
        confetti();
        tada();
        document.getElementById('advFoundHud').textContent=`🔤 ${cnt}`;
        const sp=say(isMission?`Hore! Ketemu huruf ${NAMA[o.L]}, untuk ${o.word}!`:`${NAMA[o.L]}, untuk ${o.word}!`);
        showAdvCartoonCard(
          o.L, o.word, o.emo, o.colHex,
          isMission?'+2 ⭐ MISI!':'+1 ⭐',
          isMission?'Hore! Misi Selesai! 🎉':rnd(['Hebat, Ale! 🌟','Pintar! 💖','Keren! ✨']),
          sp
        );
      },
      onBounceToy:()=>{
        tone(380,0,.08,'sine',.14);tone(640,.06,.12,'sine',.14);tone(960,.12,.18,'triangle',.12);
        if(!showEventPopup({
          key:'trampoline',
          badge:'🍄 Boing! Lompat Tinggi!',
          badgeCls:'zoo',
          img:'images/events/ev_trampoline.jpg',
          btnText:'✨ Wihii!',
          speak:'Boing! Hore, Ale lompat tinggi di jamur trampolin!'
        })){
          say('Boing! Hore, lompat tinggi!');
        }
      },
      onOpenChest:()=>{
        const entry=rnd(LETTER_BANK);
        const [w,e]=rnd(entry[1]);
        const colHex=color(LETTER_BANK.indexOf(entry));
        addStar(3);confetti();tada();
        const sp=say(`Wah, harta karun! Huruf ${NAMA[entry[0]]}, untuk ${w}!`);
        showAdvCartoonCard(entry[0], w, e, colHex, '+3 ⭐ PETI!', 'Harta Karun! 🎁✨', sp);
      },
      onGreetAnimal:(def, opts)=>{
        tone(660,0,.09,'triangle',.12);tone(880,.08,.12,'triangle',.12);
        const allowPopup = !(opts && opts.allowPopup === false);
        const zEv=def&&def.inZoo?ZOO_ANIMAL_EV[def.kind]:null;
        if(zEv){
          if(!allowPopup || !showEventPopup({
            key:'zoo_'+def.kind,
            cd:45000,
            badge:zEv.badge,
            badgeCls:'zoo',
            img:zEv.img,
            btnText:zEv.btn,
            speak:def.say
          })){
            say(def.say);
          }
          return;
        }
        if(def&&def.kind==='cicak'){
          if(!showEventPopup({
            key:'cicak',
            badge:'🦎 Cicak di Dinding!',
            badgeCls:'zoo',
            img:'images/events/ev_cicak.jpg',
            btnText:'🦎 Hihi!',
            speak:def.say
          })){
            say(def.say);
          }
          return;
        }
        say(def.say);
      },
      onPondSplash:()=>{
        for(let i=0;i<5;i++)tone(650+i*110,i*.06,.08,'sine',.1);
        showEventPopup({
          id:'swim',
          badge:'🐟 Berenang & Ikan!',
          badgeCls:'rain',
          img:'images/events/ev_swim.jpg',
          btnText:'💦 Seru!',
          btnCls:'blue',
          speak:'Byur! Ale berenang sama ikan-ikan!'
        });
      },
      onSwampWarn:()=>{
        if(showEventPopup({
          key:'croc',
          badge:'🐊 Awas Buaya!',
          badgeCls:'warn',
          img:'images/events/ev_croc.jpg',
          btnText:'👍 Oke!',
          speak:'Eits! Ada buaya! Jangan dekat-dekat ya!'
        })){
          boing();
        }
      },
      onRoadWarn:(kind)=>{
        const isMoto=kind==='moto';
        if(showEventPopup({
          key:isMoto?'moto':'car',
          badge:isMoto?'🏍️ Awas Motor Ngebut!':'🚗 Awas Mobil Bahaya!',
          badgeCls:'warn',
          img:isMoto?'images/events/ev_moto.jpg':'images/events/ev_car.jpg',
          btnText:'⚠️ Hati-hati!',
          speak:isMoto
            ?'Tin-tin! Awas motor ngebut, bahaya! Jangan main di jalan raya, lewat zebra cross ya!'
            :'Tin-tin! Awas mobil besar, bahaya! Jangan main di jalan raya, lewat zebra cross ya!'
        })){
          if(isMoto){
            tone(760,0,.09,'sawtooth',.11);tone(920,0,.09,'sawtooth',.09);
            tone(760,.13,.11,'sawtooth',.11);tone(920,.13,.11,'sawtooth',.09);
          }else{
            tone(420,0,.15,'sawtooth',.12);tone(530,0,.15,'sawtooth',.10);
            tone(420,.20,.18,'sawtooth',.12);tone(530,.20,.18,'sawtooth',.10);
          }
        }
      },
      onRainStart:()=>{
        document.getElementById('advRainBtn')?.classList.add('on');
        if(showEventPopup({
          key:'rain',
          priority:true,
          badge:'🌧️ Hujan! Ke Rumah!',
          badgeCls:'rain',
          img:'images/events/ev_rain.jpg',
          btnText:'🏠 Lari ke Rumah!',
          btnCls:'blue',
          speak:'Hujan turun! Ayo berteduh ke rumah Ale!',
          onAction:()=>{
            if(window.Adventure3D&&window.Adventure3D.walkToHouse)window.Adventure3D.walkToHouse();
          }
        })){
          sfx('rain');
        }
      },
      onRainSoaked:()=>{
        if(showEventPopup({
          key:'soaked',
          priority:true,
          badge:'🌧️ Ale Kehujanan!',
          badgeCls:'rain',
          img:'images/events/ev_soaked.jpg',
          btnText:'🏠 Lari ke Rumah!',
          btnCls:'blue',
          speak:'Hatsyi! Ale kehujanan! Ayo cepat berteduh ke rumah!',
          onAction:()=>{
            if(window.Adventure3D&&window.Adventure3D.walkToHouse)window.Adventure3D.walkToHouse();
          }
        })){
          sfx('rain');
        }
      },
      onRainEnd:(sheltered)=>{
        document.getElementById('advRainBtn')?.classList.remove('on');
        if(sheltered){
          say('Hujan sudah reda! Lihat, ada pelangi!');
          triggerRainbowShow(false);
        }else{
          say('Hujan sudah reda! Matahari muncul lagi!');
        }
      },
      onEnterHouse:(info)=>{
        openCozyHouseModal(!!(info&&info.isRaining));
      },
      onEnterZoo:()=>{
        if(showEventPopup({
          key:'zoo',
          badge:'🦁 Kebun Binatang!',
          badgeCls:'zoo',
          img:'images/events/ev_zoo.jpg',
          btnText:'🐾 Seru!',
          speak:'Wah, Kebun Binatang Ale! Banyak hewan lucu!'
        })){
          sfx('magic');
        }
      },
      onRainbowVisit:()=>{
        addStar(1);confetti();playRainbowFanfare();
        if(!showEventPopup({
          key:'rainbow',
          badge:'🌈 Pelangi Cantik! +1 ⭐',
          badgeCls:'gold',
          img:'images/events/ev_rainbow.jpg',
          btnText:'✨ Ajaib!',
          btnCls:'gold',
          speak:'Wah, pelangi cantik warna-warni! Ale dapat bintang!'
        })){
          say('Wah, pelangi cantik warna-warni! Ale dapat bintang!');
        }
      },
      onZebraSafe:()=>{
        addStar(1);tada();confetti();
        if(!showEventPopup({
          id:'zebra',
          badge:'🦓 Pintar! Zebra Cross!',
          badgeCls:'zoo',
          img:'images/events/ev_zebra.jpg',
          btnText:'⭐ Hebat!',
          speak:'Pintar, Ale! Menyeberang di zebra cross dengan aman! Dapat bintang!'
        })){
          say('Pintar, Ale! Menyeberang di zebra cross dengan aman! Dapat bintang!');
        }
      },
      onRocketLaunchpad:()=>{
        tone(523,0,.1,'triangle',.12);tone(659,.08,.1,'triangle',.12);tone(784,.16,.14,'triangle',.12);tone(1047,.26,.22,'triangle',.12);
        showEventPopup({
          key:'rocket',
          priority:true,
          autoClose:false,
          noLock:true,
          slideMs:3000,
          showCloseBtn:true,
          badgeCls:'gold',
          btnCls:'gold',
          btnText:'👨‍🚀 Main Astronot!',
          slides:[
            {img:'images/events/ev_rocket_1.jpg', badge:'🚀 Siap ke Bulan!',   speak:'Wah, Roket Astronot Ale! Tiga, dua, satu!'},
            {img:'images/events/ev_rocket_2.jpg', badge:'✨ Meluncur! Wush!',  speak:'Wush! Roket meluncur tinggi ke langit!'},
            {img:'images/events/ev_rocket_3.jpg', badge:'🌕 Sampai di Bulan!', speak:'Hore! Astronot Ale sampai di Bulan!'}
          ],
          onAction:()=>openMiniGame('astronot',true,'Galaksi Ale')
        });
      },
      onTreasureStart:(firstPt)=>{
        updMapBtn();
        playRainbowFanfare();
        openTreasureMap(true);
        say(`Hore! Ale dapat peta harta karun! ${firstPt.hint}`);
      },
      onTreasureClue:(foundStep, totalClues, pt, nextPt)=>{
        updMapBtn();
        const entry=rnd(LETTER_BANK);
        const [w,e]=rnd(entry[1]);
        const colHex=color(LETTER_BANK.indexOf(entry));
        addStar(2);confetti();tada();
        const isLast=foundStep===totalClues;
        const sp=say(
          isLast
            ? `Hebat! Petunjuk terakhir ketemu! Huruf ${NAMA[entry[0]]}, untuk ${w}! Sekarang kejar harta karun emas!`
            : `Hore! Petunjuk ${foundStep} ketemu! Huruf ${NAMA[entry[0]]}, untuk ${w}! ${nextPt.hint}`
        );
        showAdvCartoonCard(
          entry[0], w, e, colHex,
          `💎 POS ${foundStep}/${totalClues}`,
          isLast?'Kejar Harta Karun 💎!':'Ikuti garis merah lagi! 🔴',
          sp
        );
      },
      onTreasureWin:()=>{
        updMapBtn();
        addStar(5);confetti();tada();
        playRainbowFanfare();
        triggerRainbowShow(false);
        showEventPopup({
          key:'treasure',
          priority:true,
          badge:'💎 +5 ⭐ Harta Karun!',
          badgeCls:'gold',
          img:'images/events/ev_treasure.jpg',
          btnText:'🎉 Hore!',
          btnCls:'gold',
          speak:'Horeee! Dapat Harta Karun Emas!'
        });
      },
      onNearPortal:(p)=>{
        tone(784,0,.08,'triangle',.1);tone(1047,.07,.14,'triangle',.1);
        say(`Wah, ${p.title}! Ketuk Main Sekarang!`);
      },
      launchMiniGame:(id,title)=>openMiniGame(id,true,title)
    }
  );
}
updAdvHeroStats();

/* ===== Koleksi huruf ===== */
function renderKol(){
  const u=unlockedL();const done=ORDER.filter(L=>lv(L)===2);const now=u.filter(L=>lv(L)<2);
  document.getElementById('kolAle').src=aleImg();
  document.getElementById('kolTitle').textContent=done.length?`Ale sudah hafal ${done.length} huruf!`:'Ayo kumpulkan huruf! 🏅';
  document.getElementById('kolSub').textContent=`${now.length} huruf sedang dipelajari · ⭐ ${stars} bintang`;
  const g=document.getElementById('kgrid');g.innerHTML='';
  ORDER.forEach(L=>{
    const b=document.createElement('button');
    const st=lv(L)===2?'done':'now';b.className='kt '+st;
    const sc=score(L);b.innerHTML=st==='done'?L:`${L}<small>${'●'.repeat(sc)}${'○'.repeat(3-sc)}</small>`;
    const it=LETTERS.find(l=>l[0]===L);
    b.onclick=()=>{b.style.transform='scale(1.12)';setTimeout(()=>b.style.transform='',220);say(`${NAMA[L]}, untuk ${it[1]}`);};
    g.appendChild(b);
  });
}

/* ===== Tombol tahan (gerbang orang tua 3 detik, anti-konflik tap singkat) ===== */
function holdBtn(el,fn,ms=3000,onShortTap=null){if(!el)return;let t=null,fired=false,down=false;
  const start=e=>{e.preventDefault();down=true;fired=false;el.classList.add('holding');
    t=setTimeout(()=>{fired=true;down=false;el.classList.remove('holding');fn();},ms);};
  const stop=()=>{if(!down)return;down=false;el.classList.remove('holding');clearTimeout(t);
    if(!fired&&onShortTap)onShortTap();};
  el.addEventListener('pointerdown',start);['pointerup','pointerleave','pointercancel'].forEach(x=>el.addEventListener(x,stop));
  el.addEventListener('contextmenu',e=>e.preventDefault());}

/* ===== Pengaturan Orang Tua & Screen Time Persisten (Default: 30 menit, delay 6 jam) ===== */
const ST_DEFAULTS={enabled:true,limitMin:30,coolHrs:6,usedSec:0,coolUntil:0};
let ST={...ST_DEFAULTS};
function loadST(){
  try{
    const raw=localStorage.getItem('ale_st_v1');
    if(raw)ST={...ST_DEFAULTS,...JSON.parse(raw)};
  }catch(e){}
}
function saveST(){try{localStorage.setItem('ale_st_v1',JSON.stringify(ST));}catch(e){}}
loadST();

let sessStars=stars;
function fmtRemain(ms){
  const totM=Math.max(1,Math.ceil(ms/60000));
  const h=Math.floor(totM/60),m=totM%60;
  return h>0?`${h} jam ${m} menit`:`${m} menit`;
}
function showRest(){
  arenaStop();
  if(typeof closeEventPopup==='function')closeEventPopup();
  window.Adventure3D&&window.Adventure3D.stop();
  stopSpeak();
  document.getElementById('restImg').src=aleImg();
  const got=Math.max(0,stars-sessStars);
  document.getElementById('restStars').textContent=got>0?`Hebat! Dapat ${got} ⭐ di sesi ini!`:`Total ⭐ ${stars} bintang!`;
  updRestCountdown();
  document.getElementById('rest').classList.add('on');
  [523,440,392,330].forEach((f,i)=>tone(f,i*.3,.45,'sine',.1));
  setTimeout(()=>say('Ale hebat hari ini! Sekarang waktunya istirahat dulu ya. Dadah!'),350);
}
function updRestCountdown(){
  const el=document.getElementById('restCool');if(!el)return;
  const rem=ST.coolUntil-Date.now();
  if(rem>0)el.textContent=`⏳ Main lagi dalam ${fmtRemain(rem)}`;
  else{
    ST.coolUntil=0;ST.usedSec=0;saveST();
    document.getElementById('rest').classList.remove('on');
  }
}
function updSettingsUI(){
  const tog=document.getElementById('stToggle');
  tog.textContent=ST.enabled?'Aktif':'Nonaktif';
  tog.classList.toggle('on',ST.enabled);
  document.querySelectorAll('[data-stmin]').forEach(b=>b.classList.toggle('on',+b.dataset.stmin===ST.limitMin));
  document.querySelectorAll('[data-stcool]').forEach(b=>b.classList.toggle('on',+b.dataset.stcool===ST.coolHrs));
  const usedMin=Math.floor(ST.usedSec/60);
  const remCool=ST.coolUntil-Date.now();
  document.getElementById('stStatus').textContent=remCool>0
    ?`Sedang jeda istirahat · sisa ${fmtRemain(remCool)}`
    :`Terpakai: ${usedMin} / ${ST.limitMin} menit · Jeda istirahat: ${ST.coolHrs} jam`;
}

// Screen time ticker (aktif setiap detik saat tab terlihat)
if(ST.enabled&&ST.coolUntil>Date.now())showRest();
setInterval(()=>{
  if(!ST.enabled)return;
  if(ST.coolUntil>0){
    if(Date.now()>=ST.coolUntil){
      ST.coolUntil=0;ST.usedSec=0;saveST();
      document.getElementById('rest').classList.remove('on');
    }else{
      updRestCountdown();
    }
    return;
  }
  if(document.visibilityState!=='visible'||document.getElementById('settingsModal').classList.contains('on'))return;
  ST.usedSec++;
  if(ST.usedSec%5===0)saveST();
  if(ST.usedSec>=ST.limitMin*60){
    ST.coolUntil=Date.now()+ST.coolHrs*3600000;
    ST.usedSec=0;
    saveST();
    showRest();
  }
},1000);

/* ===== Gerbang PIN Orang Tua (PIN tersembunyi: 131257) ===== */
const PARENT_PIN='131257';
const pinModal=document.getElementById('pinModal');
const pinDotsEl=document.getElementById('pinDots');
let pinVal='', pinOnOk=null;
function updPinDots(){
  pinDotsEl.querySelectorAll('i').forEach((d,i)=>d.classList.toggle('on',i<pinVal.length));
}
function askPin(title, onSuccess){
  pinVal=''; pinOnOk=onSuccess;
  document.getElementById('pinTitle').textContent=title||'🔒 PIN Orang Tua';
  pinDotsEl.classList.remove('err');
  updPinDots();
  pinModal.classList.add('on');
}
function closePin(){pinModal.classList.remove('on');pinVal='';pinOnOk=null;}
document.getElementById('closePin').onclick=closePin;
pinModal.onclick=e=>{if(e.target===pinModal)closePin();};
document.querySelectorAll('#pinPad button').forEach(b=>b.onclick=()=>{
  const k=b.dataset.k;
  if(k==='clr'){pinVal='';updPinDots();return;}
  if(k==='del'){pinVal=pinVal.slice(0,-1);updPinDots();return;}
  if(pinVal.length>=PARENT_PIN.length)return;
  pinVal+=k; tone(700+pinVal.length*60,0,.04,'sine',.07); updPinDots();
  if(pinVal.length===PARENT_PIN.length){
    if(pinVal===PARENT_PIN){
      const fn=pinOnOk;
      tone(880,0,.08,'triangle',.1);tone(1175,.07,.14,'triangle',.1);
      closePin();
      if(fn)fn();
    }else{
      boop();
      pinDotsEl.classList.remove('err');pinDotsEl.offsetHeight;pinDotsEl.classList.add('err');
      setTimeout(()=>{pinVal='';pinDotsEl.classList.remove('err');updPinDots();},420);
    }
  }
});

/* Settings modal controls */
const modal=document.getElementById('settingsModal');
function openSettings(){updSettingsUI();modal.classList.add('on');}
function closeSettings(){modal.classList.remove('on');}
document.getElementById('gearBtn').onclick=()=>askPin('⚙️ PIN Pengaturan Ortu',openSettings);
document.getElementById('closeSet').onclick=closeSettings;
modal.onclick=e=>{if(e.target===modal)closeSettings();};

document.getElementById('stToggle').onclick=()=>{ST.enabled=!ST.enabled;if(!ST.enabled)ST.coolUntil=0;saveST();updSettingsUI();};
document.querySelectorAll('[data-stmin]').forEach(b=>b.onclick=()=>{ST.limitMin=+b.dataset.stmin;saveST();updSettingsUI();});
document.querySelectorAll('[data-stcool]').forEach(b=>b.onclick=()=>{ST.coolHrs=+b.dataset.stcool;saveST();updSettingsUI();});
document.getElementById('stResetBtn').onclick=()=>{ST.usedSec=0;ST.coolUntil=0;saveST();updSettingsUI();toast('Timer screen time direset ⏱️');};

/* Mode Anak */
function kidOn(){
  closeSettings();
  document.body.classList.add('kid');sessStars=stars;
  switchTab('main');
  try{const d=document.documentElement;(d.requestFullscreen||d.webkitRequestFullscreen||(()=>{})).call(d)?.catch?.(()=>{});}catch(e){}
  say('Mode anak aktif! Ayo main, Ale!');
}
function kidOff(){document.body.classList.remove('kid');
  try{if(document.fullscreenElement)document.exitFullscreen();}catch(e){}}
document.getElementById('kidOnBtn').onclick=kidOn;
document.getElementById('kidOff').onclick=()=>askPin('🔓 PIN Keluar Mode Anak',()=>{kidOff();toast('Mode Anak dimatikan');});
document.getElementById('restPinBtn').onclick=()=>askPin('🔒 Buka Layar Istirahat',()=>{
  ST.coolUntil=0;ST.usedSec=0;saveST();
  document.getElementById('rest').classList.remove('on');
  toast('Layar istirahat dibuka oleh orang tua');
});
holdBtn(document.getElementById('kolReset'),()=>{MAST={};saveM();lastPick='';renderKol();updAdvHeroStats();toast('Progres huruf dimulai dari awal');},3000);
document.addEventListener('contextmenu',e=>{if(document.body.classList.contains('kid'))e.preventDefault();});

/* Musik latar */
let MUS=null, musOn=false;try{musOn=localStorage.getItem('mus')==='1'}catch(e){}
const MEL=[523,659,784,659,587,698,880,698,523,659,784,1047,988,784,698,587];
function musStart(){if(MUS)return;try{const a=getAC();
  const mg=a.createGain();mg.gain.value=.045;mg.connect(a.destination);MUS={g:mg,i:0};
  MUS.t=setInterval(()=>{const f=MEL[MUS.i++%MEL.length]/2;const o=a.createOscillator(),g=a.createGain(),s=a.currentTime;
    o.type='triangle';o.frequency.value=f;o.connect(g);g.connect(mg);g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(1,s+.02);
    g.gain.exponentialRampToValueAtTime(.001,s+.34);o.start(s);o.stop(s+.38);
    const busy=speakingN>0||document.getElementById('party').classList.contains('on');
    mg.gain.setTargetAtTime(busy?.007:.042,s,.08);},400);}catch(e){}}
function musStop(){if(!MUS)return;clearInterval(MUS.t);try{MUS.g.disconnect()}catch(e){}MUS=null;}
function updMus(){const b=document.getElementById('musBtn');if(b){b.textContent=musOn?'🎵 Musik: Nyala':'🎵 Musik: Mati';b.classList.toggle('on',musOn);}}
document.getElementById('musBtn').onclick=()=>{musOn=!musOn;try{localStorage.setItem('mus',musOn?'1':'0')}catch(e){}musOn?musStart():musStop();updMus();};
updMus();
document.getElementById('voiceBtn').onclick=()=>{pickVoice();
  if(IS_IOS){say('Halo Ale! Ayo belajar membaca!');toast('Memakai suara Google Bahasa Indonesia 🔊');return;}
  if(VOICES.length<2){say('Halo Ale! Ayo belajar membaca!');toast(VOICES.length?'HP ini hanya punya 1 suara Bahasa Indonesia.':'Memakai suara Google Bahasa Indonesia 🔊');return;}
  const i=VOICES.indexOf(voice);voice=VOICES[(i+1)%VOICES.length];
  try{localStorage.setItem('voice',voice.voiceURI||voice.name)}catch(e){}
  document.getElementById('voiceBtn').textContent=`🗣️ Suara: ${shortV(voice)} ↻`;
  say('Halo Ale! Ayo belajar membaca!');};
pickVoice();
if(musOn)document.addEventListener('pointerdown',()=>{if(musOn)musStart();},{once:true});

/* Panduan singkat Tambahkan ke Layar Utama khusus iPhone Safari (hilang otomatis saat sudah dipasang) */
(function initIOSHint(){
  const el=document.getElementById('iosHint');
  if(!el||!IS_IOS)return;
  const standalone=window.navigator.standalone===true||window.matchMedia('(display-mode: standalone)').matches;
  let dismissed=false;try{dismissed=localStorage.getItem('iosHintDismissed')==='1';}catch(e){}
  if(standalone||dismissed)return;
  el.hidden=false;
  const close=document.getElementById('iosHintClose');
  if(close)close.onclick=()=>{el.hidden=true;try{localStorage.setItem('iosHintDismissed','1');}catch(e){}};
})();

/* ===== Peta Harta Karun Interaktif (Visual, Hidup & Super Fun tanpa banyak tulisan!) ===== */
let tMapRaf=0, tMapFx=[], tMapPops=[], tMapBounces={}, tMapAleImg=null, tMapLastSay=0;
const tMapModalEl=document.getElementById('tMapModal');
const tMapCvEl=document.getElementById('tMapCanvas');
const tMapCtx=tMapCvEl?tMapCvEl.getContext('2d'):null;
let tMapOceanGrad=null, tMapOceanSize=0;
(function(){const im=new Image();im.onload=()=>{tMapAleImg=im;};im.src='images/ale.jpg';})();

function tMapSay(txt){
  const now=Date.now();
  if(now-tMapLastSay<2000)return;
  tMapLastSay=now;
  say(txt);
}
function updMapBtn(){
  const btn=document.getElementById('advMapBtn');
  const lbl=document.getElementById('advMapLbl');
  if(!btn||!lbl||!window.Adventure3D||!window.Adventure3D.getTreasureState)return;
  const st=window.Adventure3D.getTreasureState();
  btn.classList.toggle('active',!!st.active);
  lbl.textContent=st.active?`${st.step}/${st.totalClues}`:'Harta Karun';
}
function updTMapDots(st){
  const wrap=document.getElementById('tMapDots');
  if(!wrap||!st)return;
  const n=st.totalClues||2;
  let html=`<span class="tmDot ale">👧</span>`;
  for(let i=0;i<n;i++){
    const cls=i<st.step?'tmDot done':(i===st.step?'tmDot cur':'tmDot');
    html+=`<span class="tmArr">➜</span><span class="${cls}">⭐</span>`;
  }
  const cCls=st.step>=n?'tmDot chest cur':'tmDot chest';
  html+=`<span class="tmArr">➜</span><span class="${cCls}">💎</span>`;
  wrap.innerHTML=html;
}
function tMapBurst(x,y,cols,count=12){
  for(let i=0;i<count;i++){
    const a=Math.random()*Math.PI*2, sp=45+Math.random()*95;
    tMapFx.push({x,y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,r:3.5+Math.random()*4,col:cols[i%cols.length],life:0.65,max:0.65});
  }
}
function tMapPop(x,y,emo){
  tMapPops.push({x,y,emo,life:0.95,max:0.95});
}
function drawTreasureMap(){
  if(!tMapModalEl||!tMapModalEl.classList.contains('on')||!tMapCvEl||!tMapCtx||!window.Adventure3D)return;
  const st=window.Adventure3D.getTreasureState();
  const ctx=tMapCtx;
  const S=tMapCvEl.width, R=S*0.43, k=R/st.worldR, cx=S/2, cy=S/2;
  const toXY=(wx,wz)=>[cx+wx*k, cy+wz*k];
  const now=performance.now();
  const t=now*0.004;
  const dt=0.016;

  // Lautan biru cerah berombak hidup (gradient di-cache!)
  ctx.clearRect(0,0,S,S);
  if(!tMapOceanGrad||tMapOceanSize!==S){
    tMapOceanSize=S;
    const og=ctx.createRadialGradient(cx,cy,R*0.55,cx,cy,S*0.7);
    og.addColorStop(0,'#9CE4FF');og.addColorStop(1,'#4EB8F0');
    tMapOceanGrad=og;
  }
  ctx.fillStyle=tMapOceanGrad;ctx.fillRect(0,0,S,S);

  // Ombak animasi halus
  ctx.strokeStyle='rgba(255,255,255,0.52)';ctx.lineWidth=2.4;ctx.lineCap='round';
  for(let y=22;y<S;y+=48){
    const ox=Math.sin(t*0.9+y)*6;
    ctx.beginPath();ctx.arc(32+(y%26)+ox,y,10,0.2,Math.PI-0.2);ctx.stroke();
    ctx.beginPath();ctx.arc(S-34-(y%22)-ox,y+16,10,0.2,Math.PI-0.2);ctx.stroke();
  }

  // Pantai pasir & pulau hijau cerah
  ctx.beginPath();ctx.arc(cx,cy,R+8,0,Math.PI*2);ctx.fillStyle='#FFE099';ctx.fill();
  ctx.beginPath();ctx.arc(cx,cy,R,0,Math.PI*2);ctx.fillStyle='#8CE37D';ctx.fill();
  ctx.lineWidth=3.5;ctx.strokeStyle='#C68B45';ctx.stroke();

  // Kebun Binatang (pastel fenced patch at st.zoo)
  const zoo=st.zoo||{x:-9.5,z:-13.5,r:4.8};
  const [zx,zy]=toXY(zoo.x,zoo.z);
  const zr=Math.max(20,(zoo.r||4.8)*k);
  ctx.save();
  ctx.beginPath();ctx.arc(zx,zy,zr,0,Math.PI*2);
  ctx.fillStyle='#EAF9C8';ctx.fill();
  ctx.lineWidth=3;ctx.strokeStyle='#C68B45';ctx.setLineDash([6,4]);ctx.stroke();
  ctx.setLineDash([]);ctx.restore();

  // Rumah Ale (pastel yard at st.house)
  const house=st.house||{x:-7.5,z:-6.5};
  const [hx,hy]=toXY(house.x,house.z);
  ctx.save();
  ctx.beginPath();ctx.arc(hx,hy,16,0,Math.PI*2);
  ctx.fillStyle='rgba(255,232,216,0.92)';ctx.fill();
  ctx.lineWidth=2.2;ctx.strokeStyle='#fff';ctx.stroke();
  ctx.restore();

  // Jalan Raya & Zebra Cross bergaris jelas
  const [,ry]=toXY(0,st.roadZ);
  ctx.fillStyle='#525A6E';ctx.fillRect(cx-25*k,ry-8,50*k,16);
  ctx.fillStyle='#FFF';
  for(let syOff=-6;syOff<=4;syOff+=4){
    ctx.fillRect(cx-8,ry+syOff,16,2.3);
  }

  // Kolam Ikan & Rawa Buaya
  const [px,py]=toXY(st.pond.x,st.pond.z);
  ctx.beginPath();ctx.arc(px,py,st.pond.r*k,0,Math.PI*2);ctx.fillStyle='#4DA8FF';ctx.fill();
  const [sx,sy]=toXY(st.swamp.x,st.swamp.z);
  ctx.beginPath();ctx.arc(sx,sy,st.swamp.r*k,0,Math.PI*2);ctx.fillStyle='#3A8C5E';ctx.fill();

  // Landmark interaktif (memantul besar saat diketuk!)
  const landmarks=[
    {id:'fish',  x:px, y:py, emo:'🐟', sz:22},
    {id:'croc',  x:sx, y:sy, emo:'🐊', sz:22},
    {id:'zoo',   x:zx, y:zy, emo:'🦁', sz:24},
    {id:'home',  x:hx, y:hy, emo:'🏠', sz:23},
    {id:'zebra', x:cx, y:ry, emo:'🦓', sz:18}
  ];
  if(st.rocketPad&&typeof st.rocketPad.x==='number'){
    const [rkx,rky]=toXY(st.rocketPad.x,st.rocketPad.z);
    ctx.save();
    ctx.beginPath();ctx.arc(rkx,rky,14,0,Math.PI*2);
    ctx.fillStyle='rgba(254,240,138,0.88)';ctx.fill();
    ctx.lineWidth=2.2;ctx.strokeStyle='#fff';ctx.stroke();
    ctx.restore();
    landmarks.push({id:'rocket', x:rkx, y:rky, emo:'🚀', sz:22});
  }
  ctx.textAlign='center';ctx.textBaseline='middle';
  landmarks.forEach(lm=>{
    const b=tMapBounces[lm.id]||0;
    if(b>0)tMapBounces[lm.id]=Math.max(0,b-dt*2.4);
    const sc=1+Math.sin(b*Math.PI)*0.55;
    ctx.save();ctx.translate(lm.x,lm.y);ctx.scale(sc,sc);
    ctx.font=`${lm.sz}px sans-serif`;ctx.fillText(lm.emo,0,0);
    ctx.restore();
  });

  // Jalur Garis Merah Putus-Putus Beranimasi + Sparkle Runner menuju Peti Harta Karun!
  if(st.points&&st.points.length){
    const [ax,ay]=toXY(st.aleX,st.aleZ);
    const trail=[[ax,ay]];
    for(let i=st.step;i<st.points.length;i++){
      trail.push(toXY(st.points[i].x,st.points[i].z));
    }

    ctx.save();
    ctx.strokeStyle='#FF2D2D';ctx.lineWidth=5.5;ctx.lineCap='round';ctx.lineJoin='round';
    ctx.setLineDash([11,9]);ctx.lineDashOffset=-t*16;
    ctx.beginPath();
    ctx.moveTo(trail[0][0],trail[0][1]);
    for(let i=1;i<trail.length;i++)ctx.lineTo(trail[i][0],trail[i][1]);
    ctx.stroke();ctx.setLineDash([]);ctx.restore();

    // Animated glowing star/sparkle runner smoothly gliding along the red trail
    if(trail.length>=2){
      const segLens=[];
      let totalLen=0;
      for(let i=0;i<trail.length-1;i++){
        const d=Math.hypot(trail[i+1][0]-trail[i][0],trail[i+1][1]-trail[i][1]);
        segLens.push(d);totalLen+=d;
      }
      if(totalLen>8){
        const ptAt=(dist)=>{
          let rem=Math.max(0,Math.min(totalLen,dist));
          for(let i=0;i<segLens.length;i++){
            const l=segLens[i];
            if(rem<=l||i===segLens.length-1){
              const f=l>0?rem/l:0;
              return [trail[i][0]+(trail[i+1][0]-trail[i][0])*f, trail[i][1]+(trail[i+1][1]-trail[i][1])*f];
            }
            rem-=l;
          }
          return trail[trail.length-1];
        };
        const phase=(now*0.00038)%1;
        // Soft trailing sparkle dots
        for(let kIdx=3;kIdx>=1;kIdx--){
          const tp=(phase-kIdx*0.032+1)%1;
          const [tx,ty]=ptAt(tp*totalLen);
          ctx.save();
          ctx.globalAlpha=0.22*(4-kIdx);
          ctx.fillStyle='#FFE066';
          ctx.beginPath();ctx.arc(tx,ty,5-kIdx*0.8,0,Math.PI*2);ctx.fill();
          ctx.restore();
        }
        const [rx,ry2]=ptAt(phase*totalLen);
        ctx.save();
        const rg=ctx.createRadialGradient(rx,ry2,2,rx,ry2,15);
        rg.addColorStop(0,'rgba(255,245,157,0.98)');
        rg.addColorStop(0.55,'rgba(255,210,63,0.6)');
        rg.addColorStop(1,'rgba(255,210,63,0)');
        ctx.fillStyle=rg;
        ctx.beginPath();ctx.arc(rx,ry2,15,0,Math.PI*2);ctx.fill();
        ctx.font='18px sans-serif';ctx.fillText('✨',rx,ry2);
        ctx.restore();
      }
    }

    // Titik Pos & Peti Harta Karun Emas (SELALU terlihat bersinar sejak langkah 0!)
    st.points.forEach((pt,i)=>{
      const [wx,wy]=toXY(pt.x,pt.z);
      const isFinal=i===st.points.length-1;
      const done=i<st.step;
      const isCur=i===st.step;
      const b=tMapBounces['pt'+i]||0;
      if(b>0)tMapBounces['pt'+i]=Math.max(0,b-dt*2.4);

      if(isFinal){
        const glowPulse=1+Math.sin(t*2.4)*0.12+Math.sin(b*Math.PI)*0.38+(isCur?Math.sin(t*3.2)*0.08:0);
        ctx.save();ctx.translate(wx,wy);ctx.scale(glowPulse,glowPulse);
        // Unmistakable golden radial glow halo
        const gg=ctx.createRadialGradient(0,0,10,0,0,34);
        gg.addColorStop(0,'rgba(255,230,90,0.92)');
        gg.addColorStop(0.6,'rgba(255,184,0,0.45)');
        gg.addColorStop(1,'rgba(255,184,0,0)');
        ctx.fillStyle=gg;
        ctx.beginPath();ctx.arc(0,0,34,0,Math.PI*2);ctx.fill();
        // Golden medallion disc
        ctx.beginPath();ctx.arc(0,0,22,0,Math.PI*2);
        ctx.fillStyle='#FFE066';ctx.fill();
        ctx.lineWidth=3.5;ctx.strokeStyle='#FF9F1C';ctx.stroke();
        ctx.beginPath();ctx.arc(0,0,18.5,0,Math.PI*2);
        ctx.lineWidth=2;ctx.strokeStyle='#FFF8D6';ctx.stroke();
        ctx.font='25px sans-serif';ctx.fillText('💎',0,1);
        ctx.restore();
      }else{
        const pulse=(isCur?(1+Math.sin(t*2.8)*0.18):1)+Math.sin(b*Math.PI)*0.4;
        ctx.save();ctx.translate(wx,wy);ctx.scale(pulse,pulse);
        ctx.beginPath();ctx.arc(0,0,15,0,Math.PI*2);
        ctx.fillStyle=done?'#4CC38A':(isCur?'#FF3B30':'#FF9F43');ctx.fill();
        ctx.lineWidth=3;ctx.strokeStyle='#fff';ctx.stroke();
        ctx.font='16px sans-serif';ctx.fillStyle='#fff';
        ctx.fillText('⭐',0,1);
        ctx.restore();
      }
    });
  }

  // Avatar Foto Ale di Peta (berdenyut & bisa diketuk!)
  const [ax,ay]=toXY(st.aleX,st.aleZ);
  const ab=tMapBounces.ale||0;
  if(ab>0)tMapBounces.ale=Math.max(0,ab-dt*2.4);
  const asc=1+Math.sin(ab*Math.PI)*0.45;
  ctx.save();ctx.translate(ax,ay);ctx.scale(asc,asc);
  ctx.beginPath();ctx.arc(0,0,19+Math.sin(t*2.6)*2.5,0,Math.PI*2);
  ctx.fillStyle='rgba(255,126,182,0.42)';ctx.fill();
  ctx.save();
  ctx.beginPath();ctx.arc(0,0,15,0,Math.PI*2);ctx.clip();
  ctx.fillStyle='#FF3D8B';ctx.fillRect(-15,-15,30,30);
  if(tMapAleImg)ctx.drawImage(tMapAleImg,-15,-15,30,30);
  ctx.restore();
  ctx.lineWidth=3;ctx.strokeStyle='#fff';
  ctx.beginPath();ctx.arc(0,0,15,0,Math.PI*2);ctx.stroke();
  ctx.restore();

  // Partikel percikan & emoji melayang saat peta diketuk!
  if(tMapFx.length){
    for(const f of tMapFx){
      f.x+=f.vx*dt;f.y+=f.vy*dt;f.life-=dt;
      ctx.save();ctx.globalAlpha=Math.max(0,f.life/f.max);ctx.fillStyle=f.col;
      ctx.beginPath();ctx.arc(f.x,f.y,f.r,0,Math.PI*2);ctx.fill();ctx.restore();
    }
    tMapFx=tMapFx.filter(f=>f.life>0);
  }
  if(tMapPops.length){
    for(const p of tMapPops){
      p.y-=38*dt;p.life-=dt;
      ctx.save();ctx.globalAlpha=Math.min(1,p.life/0.35);
      ctx.font='28px sans-serif';ctx.fillText(p.emo,p.x,p.y);ctx.restore();
    }
    tMapPops=tMapPops.filter(p=>p.life>0);
  }

  tMapRaf=requestAnimationFrame(drawTreasureMap);
}
function openTreasureMap(fromStart=false){
  if(!window.Adventure3D)return;
  let st=window.Adventure3D.getTreasureState();
  if(!st.active){
    st=window.Adventure3D.startTreasureHunt(false);
    if(!fromStart){
      updMapBtn();
      playRainbowFanfare();
      say(`Hore! Ayo cari harta karun! ${st.points[0].hint}`);
    }
  }
  updTMapDots(st);
  document.getElementById('tMapModal').classList.add('on');
  cancelAnimationFrame(tMapRaf);
  drawTreasureMap();
}
function closeTreasureMap(){
  document.getElementById('tMapModal').classList.remove('on');
  cancelAnimationFrame(tMapRaf);
}
document.getElementById('advMapBtn').onclick=(e)=>{e.stopPropagation();openTreasureMap(false);};
document.getElementById('closeTMap').onclick=closeTreasureMap;
document.getElementById('tMapGo').onclick=()=>{
  closeTreasureMap();
  tone(880,0,.09,'triangle',.14);tone(1175,.08,.14,'triangle',.12);
  if(window.Adventure3D&&window.Adventure3D.guideToTreasure)window.Adventure3D.guideToTreasure();
  say('Ayo kejar harta karun! Ikuti garis merah!');
};
document.getElementById('tMapComp').onclick=(e)=>{
  e.stopPropagation();
  const c=e.currentTarget;
  c.classList.remove('spin');c.offsetHeight;c.classList.add('spin');
  tone(988,0,.08,'sine',.12);tone(1319,.07,.12,'sine',.12);
  tMapBurst(310,46,['#FFD93D','#FF7EB6','#67E8F9'],12);
};
document.getElementById('tMapModal').onclick=(e)=>{if(e.target.id==='tMapModal')closeTreasureMap();};
document.getElementById('tMapCanvas').addEventListener('pointerdown',(e)=>{
  e.preventDefault();
  if(!window.Adventure3D)return;
  const st=window.Adventure3D.getTreasureState();
  const cv=e.currentTarget, r=cv.getBoundingClientRect();
  const mx=(e.clientX-r.left)*(cv.width/r.width), my=(e.clientY-r.top)*(cv.height/r.height);
  const S=cv.width, R=S*0.43, k=R/st.worldR, cx=S/2, cy=S/2;
  const toXY=(wx,wz)=>[cx+wx*k, cy+wz*k];

  // 1. Ketuk avatar Ale!
  const [ax,ay]=toXY(st.aleX,st.aleZ);
  if(Math.hypot(mx-ax,my-ay)<34){
    tMapBounces.ale=1;
    tMapBurst(ax,ay,['#FF7EB6','#FFD93D','#fff'],14);
    tMapPop(ax,ay-18,'💖');
    tone(880,0,.09,'triangle',.13);tone(1319,.08,.14,'triangle',.12);
    tMapSay('Halo Ale! Ayo cari harta karun!');
    return;
  }

  // 2. Ketuk titik petunjuk atau peti harta karun!
  if(st.points&&st.points.length){
    let best=null, bestD=44;
    st.points.forEach((pt,i)=>{
      const [wx,wy]=toXY(pt.x,pt.z);
      const d=Math.hypot(mx-wx,my-wy);
      if(d<bestD){bestD=d;best={pt,i,wx,wy};}
    });
    if(best){
      const isFinal=best.i===st.points.length-1;
      tMapBounces['pt'+best.i]=1;
      tMapBurst(best.wx,best.wy,['#FFD93D','#FF6B6B','#4CC38A','#fff'],18);
      tMapPop(best.wx,best.wy-16,isFinal?'💎':'⭐');
      tone(780+best.i*120,0,.1,'triangle',.14);tone(1175+best.i*100,.08,.16,'sine',.12);
      tMapSay(isFinal?`Harta karun emas di ${best.pt.place}!`:best.pt.hint);
      return;
    }
  }

  // 3. Ketuk landmark pulau (ikan, buaya, kebun binatang, rumah, zebra cross)!
  const house=st.house||{x:-7.5,z:-6.5};
  const zoo=st.zoo||{x:-9.5,z:-13.5};
  const lms=[
    {id:'fish',  xy:toXY(st.pond.x,st.pond.z),   emo:'💦', speak:'Kolam ikan! Byur!',    sfx:'swim'},
    {id:'croc',  xy:toXY(st.swamp.x,st.swamp.z), emo:'🐊', speak:'Ada buaya!',           sfx:'roar'},
    {id:'zoo',   xy:toXY(zoo.x,zoo.z),           emo:'🐾', speak:'Kebun binatang Ale!',  sfx:'magic'},
    {id:'home',  xy:toXY(house.x,house.z),       emo:'🏠', speak:'Rumah Ale!',           sfx:'gift'},
    {id:'zebra', xy:toXY(0,st.roadZ),            emo:'🦓', speak:'Zebra cross!',         sfx:'music'}
  ];
  if(st.rocketPad&&typeof st.rocketPad.x==='number'){
    lms.push({id:'rocket', xy:toXY(st.rocketPad.x,st.rocketPad.z), emo:'🚀', speak:'Roket Astronot Ale!', sfx:'magic'});
  }
  for(const lm of lms){
    if(Math.hypot(mx-lm.xy[0],my-lm.xy[1])<34){
      tMapBounces[lm.id]=1;
      tMapBurst(lm.xy[0],lm.xy[1],['#FFD93D','#67E8F9','#FF7EB6','#4ADE80'],14);
      tMapPop(lm.xy[0],lm.xy[1]-16,lm.emo);
      sfx(lm.sfx);
      tMapSay(lm.speak);
      return;
    }
  }

  // 4. Ketuk lautan atau rumput pulau -> tetap responsif & seru!
  const distC=Math.hypot(mx-cx,my-cy);
  if(distC>R+4){
    tMapBurst(mx,my,['#FFFFFF','#BAE6FD','#38BDF8'],12);
    tMapPop(mx,my-10,rnd(['🐳','🐬','⛵','🐙']));
    popS();
  }else{
    tMapBurst(mx,my,['#FFD93D','#4ADE80','#FF7EB6'],10);
    tMapPop(mx,my-10,rnd(['🌸','🦋','⭐','🍄']));
    tone(660+Math.random()*320,0,.08,'sine',.1);
  }
});

/* ===== Spectacular Periodic Rainbow Show (favorit Ale!) ===== */
let rbActive=false, rbHideT=null;
function playRainbowFanfare(){
  const notes=[523.25,587.33,659.25,698.46,783.99,880,987.77,1046.5];
  notes.forEach((f,i)=>tone(f,i*.09,.24,'triangle',.13));
  tone(1318.5,.76,.45,'sine',.11);
  tone(1567.98,.84,.5,'sine',.11);
}
function triggerRainbowShow(withVoice=true){
  const el=document.getElementById('rainbowShow');
  if(!el||rbActive)return;
  if(document.getElementById('rest')?.classList.contains('on'))return;
  if(document.getElementById('settingsModal')?.classList.contains('on'))return;
  if(document.getElementById('pinModal')?.classList.contains('on'))return;
  if(withVoice&&document.getElementById('advEventPop')?.classList.contains('on'))return;
  if(document.getElementById('astroFull'))return;
  rbActive=true;
  clearTimeout(rbHideT);
  const bands=[
    ['#FF4D6D',200,18,0],
    ['#FF9F43',182,18,.08],
    ['#FFD93D',164,18,.16],
    ['#4CC38A',146,18,.24],
    ['#2EC4B6',128,18,.32],
    ['#4D96FF',110,18,.40],
    ['#9B72F2',92,18,.48]
  ];
  const paths=bands.map(([col,r,sw,dl])=>
    `<path class="rbBand" d="M ${220-r},220 A ${r},${r} 0 0,1 ${220+r},220" stroke="${col}" stroke-width="${sw}" style="animation-delay:${dl}s,${1.4+dl}s"/>`
  ).join('');
  el.innerHTML=`
    <div class="rbStage" id="rbStage">
      <div class="rbSun">☀️</div>
      <svg class="rbSvg" viewBox="0 0 440 236" aria-hidden="true">${paths}</svg>
      <div class="rbCloud l">☁️</div>
      <div class="rbCloud r">☁️</div>
      <div class="rbBanner">🌈 Pelangi Cantik! ✨</div>
    </div>`;
  el.classList.add('on');
  playRainbowFanfare();
  if(advOpen&&window.Adventure3D&&window.Adventure3D.rainbowShow){
    window.Adventure3D.rainbowShow();
  }
  const spSyms=['✨','⭐','🌟','🌈','🦋','💖','💫'];
  for(let i=0;i<22;i++){
    const s=document.createElement('i');
    s.className='rbSpark';
    s.textContent=spSyms[i%spSyms.length];
    s.style.left=(4+Math.random()*92)+'vw';
    s.style.setProperty('--dx',(Math.random()*90-45)+'px');
    s.style.setProperty('--d',(2.8+Math.random()*1.8)+'s');
    s.style.setProperty('--dl',(Math.random()*1.4)+'s');
    el.appendChild(s);
  }
  let bonusGiven=false;
  const st=document.getElementById('rbStage');
  if(st)st.onclick=()=>{
    playRainbowFanfare();
    confetti();
    if(!bonusGiven){
      bonusGiven=true;
      addStar(1);
      clearTimeout(rbHideT);
      el.classList.remove('on');
      el.innerHTML='';
      rbActive=false;
      showEventPopup({
        key:'rainbow_tap',
        priority:true,
        badge:'🌈 Pelangi Cantik! +1 ⭐',
        badgeCls:'gold',
        img:'images/events/ev_rainbow.jpg',
        btnText:'✨ Hore!',
        btnCls:'gold',
        speak:'Wah, pelangi cantik! Ale dapat bintang!'
      });
    }
  };
  if(withVoice&&speakingN===0&&!document.getElementById('party')?.classList.contains('on')){
    say('Wah! Lihat, ada pelangi cantik di langit, Ale!');
  }
  rbHideT=setTimeout(()=>{
    el.classList.remove('on');
    el.innerHTML='';
    rbActive=false;
  },6400);
}
(function scheduleRainbowShows(){
  // Kejutan pelangi pertama ~70 detik setelah main, lalu tiap 2,5 - 3,2 menit!
  const nextDelay=(first)=>first?70000:(150000+Math.floor(Math.random()*42000));
  function arm(first){
    setTimeout(()=>{
      if(!document.hidden&&!rbActive)triggerRainbowShow(true);
      arm(false);
    },nextDelay(first));
  }
  arm(true);
})();
