import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Heart, Volume2, VolumeX, Lock, 
  Sparkles, Zap, ShieldCheck 
} from "lucide-react";
import confetti from "canvas-confetti";

/* ========================================================================
   CONFIGURATION & TEXTS
   ======================================================================== */
const MUSIC_URL = "https://files.catbox.moe/b9v7de.mp3"; 

const TEXTS = {
  // PHASE 1: KAGUM
  intro: {
    line1: "Di tengah bisingnya semesta...",
    line2: "Ada satu cahaya yang selalu bikin aku noleh.",
    button: "Cari Cahayanya"
  },

  // PHASE 2: PRANK
  prank: {
    msg: "Sistem mendeteksi bidadari. Konfirmasi: Kamu Jihan?"
  },

  // PHASE 3: TRAUMA
  trauma: [
    "Jihan, aku tau di balik tawa renyahmu itu, ada peran anak kecil yang sering nahan nangis.",
    "Ada rasa percaya yang hancur karena dia... orang yang dulu sempat kamu panggil 'rumah'.",
    "Sakit banget kan, Han? Dikhianati sama tempat kita bersandar? Ditinggal pas lagi butuh-butuhnya?",
    "Aku tau seberat apa langkah kakimu waktu harus nyari 'obat' buat lukamu sendirian...",
    "Waktu kamu harus pura-pura kuat di tempat baru, padahal hatimu lagi berantakan."
  ],

  // PHASE 4: HEBAT (SAVAGE / BADDIE VERSION)
  pride: [
    "Tapi coba liat dirimu sekarang.",
    "Mereka dan dunia pikir kamu bakal hancur waktu ditinggal? Sorry ya, Jihan terlalu keren buat itu.",
    "Luka kemarin ngga bikin kamu lemah. Itu justru bikin kamu naik ke level yang ngga akan pernah bisa mereka gapai lagi.",
    "16 + 1 ini adalah waktu balas dendam terbaikmu",
    "Kamu tetap hidup, tetap cantik, dan mereka cuma masa lalu yang berisik."
  ],

  // PHASE 5: CINTA
  love: {
    main: "Mulai Sekarang, Aku Rumahmu.",
    sub: "Dunia boleh jahat. Orang lain boleh pergi. Tapi aku di sini, dan aku ngga akan ke mana-mana. Izinin aku ngejagain kamu dari semua luka itu ya?",
    lyrics: "I don't wanna look at anything else now that I saw you."
  }
};

export default function RollercoasterJourney() {
  const [stage, setStage] = useState(0); 
  const [isPlaying, setIsPlaying] = useState(false); 
  const audioRef = useRef(null);

  const playMusic = () => {
    if (audioRef.current) {
      audioRef.current.volume = 0.8; 
      audioRef.current.play()
        .then(() => setIsPlaying(true))
        .catch(e => console.log("Audio play failed:", e));
    }
  };

  const startExperience = () => {
    playMusic();
    setStage(1);
  };

  const toggleAudio = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans overflow-hidden relative selection:bg-rose-500">
      
      <audio ref={audioRef} src={MUSIC_URL} loop />

      <div className="fixed top-5 right-5 z-50 mix-blend-difference">
        <button onClick={toggleAudio} className="p-3 bg-white/10 rounded-full backdrop-blur-md hover:bg-white/20 transition-all border border-white/20">
          {isPlaying ? <Volume2 className="text-rose-400" /> : <VolumeX className="text-gray-400" />}
        </button>
      </div>

      <AnimatePresence mode="wait">
        {stage === 0 && <StageIntro onNext={startExperience} />}
        {stage === 1 && <StagePrank onNext={() => setStage(2)} />}
        {stage === 2 && <StageTrauma onNext={() => setStage(3)} />}
        {stage === 3 && <StagePride onNext={() => setStage(4)} />}
        {stage === 4 && <StageLove />}
      </AnimatePresence>

    </div>
  );
}

/* ========================================================================
   STAGE 1: KAGUM (Intro)
   ======================================================================== */
function StageIntro({ onNext }) {
  return (
    <motion.div 
      exit={{ opacity: 0, scale: 1.5, filter: "blur(20px)" }}
      transition={{ duration: 1.5 }}
      className="h-screen flex flex-col items-center justify-center relative bg-[url('https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?q=80&w=2072&auto=format&fit=crop')] bg-cover bg-center"
    >
      <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />
      
      <div className="relative z-10 text-center px-6">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 2 }}
          className="text-4xl md:text-6xl font-serif text-rose-100 mb-6"
        >
          {TEXTS.intro.line1}
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2, duration: 2 }}
          className="text-xl md:text-2xl text-rose-200/80 mb-12"
        >
          {TEXTS.intro.line2}
        </motion.p>

        <motion.button
          initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 4 }}
          onClick={onNext}
          className="group relative px-8 py-4 bg-white text-black rounded-full font-bold tracking-widest hover:bg-rose-500 hover:text-white transition-all duration-500 shadow-[0_0_30px_rgba(255,255,255,0.5)]"
        >
          <span className="flex items-center gap-2">
            {TEXTS.intro.button} <Sparkles size={18} className="animate-spin-slow" />
          </span>
        </motion.button>
      </div>
    </motion.div>
  );
}

/* ========================================================================
   STAGE 2: PRANK (Kesel)
   ======================================================================== */
function StagePrank({ onNext }) {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [attempts, setAttempts] = useState(0);
  const [message, setMessage] = useState(TEXTS.prank.msg);

  const moveButton = () => {
    const x = Math.random() * 200 - 100; 
    const y = Math.random() * 200 - 100;
    setPos({ x, y });
    setAttempts(prev => prev + 1);

    if (attempts === 2) setMessage("Eits, ngga kena 😜");
    if (attempts === 5) setMessage("Kok lambat banget sih? 🤣");
    if (attempts === 8) setMessage("Ayo usaha lagi dong! Lemah amat.");
    if (attempts === 12) setMessage("Yaudah deh nyerah aja...");
  };

  const [showSkip, setShowSkip] = useState(false);
  useEffect(() => {
    if (attempts > 15) setShowSkip(true);
  }, [attempts]);

  return (
    <motion.div 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, x: -1000 }}
      className="h-screen bg-rose-50 flex flex-col items-center justify-center text-rose-900 p-6 relative overflow-hidden"
    >
      <div className="absolute top-10 left-10 opacity-20"><Lock size={100} /></div>
      
      <h2 className="text-3xl font-bold mb-4 animate-bounce text-center">{message}</h2>
      <p className="mb-12 text-rose-400">Klik tombol di bawah buat masuk (Kalau bisa 😝)</p>

      <div className="relative w-64 h-64 flex items-center justify-center">
        <motion.button
          animate={{ x: pos.x, y: pos.y }}
          transition={{ type: "spring", stiffness: 500, damping: 20 }}
          onMouseEnter={moveButton} 
          onTouchStart={moveButton} 
          onClick={moveButton}      
          className="px-8 py-4 bg-rose-600 text-white font-bold rounded-xl shadow-xl flex items-center gap-2 cursor-pointer absolute z-20"
        >
          <Zap size={20} fill="yellow" /> AKU JIHAN!
        </motion.button>
      </div>

      {showSkip && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-12 text-center z-10">
          <p className="text-sm text-gray-500 mb-2">Kesel ya? Wkwkwk.</p>
          <button onClick={onNext} className="text-rose-600 border-b-2 border-rose-600 font-bold hover:text-rose-800 transition-colors">
            Iya maaf, klik sini buat lanjut (Beneran)
          </button>
        </motion.div>
      )}
    </motion.div>
  );
}

/* ========================================================================
   STAGE 3: TRAUMA (Sedih & Lambat)
   ======================================================================== */
function StageTrauma({ onNext }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < TEXTS.trauma.length) {
      const timer = setTimeout(() => {
        setIndex(prev => prev + 1);
      }, 8500); 
      return () => clearTimeout(timer);
    }
  }, [index]);

  return (
    <motion.div 
      initial={{ opacity: 0, backgroundColor: "#fff" }} 
      animate={{ opacity: 1, backgroundColor: "#000" }} 
      exit={{ opacity: 0 }}
      transition={{ duration: 2 }}
      className="h-screen flex flex-col items-center justify-center p-8 text-center"
    >
      <div className="max-w-2xl">
        <AnimatePresence mode="wait">
          {index < TEXTS.trauma.length ? (
            <motion.p
              key={index}
              initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -20, filter: "blur(10px)" }}
              transition={{ duration: 1.5 }}
              className="text-xl md:text-3xl font-serif text-gray-300 leading-loose italic"
            >
              "{TEXTS.trauma[index]}"
            </motion.p>
          ) : (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <p className="text-gray-500 mb-8 text-sm">...tapi itu semua sudah berlalu.</p>
              <button onClick={onNext} className="px-6 py-2 border border-gray-700 text-gray-400 rounded-full hover:bg-white hover:text-black transition-all">
                Hapus Air Mata
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <div className="fixed inset-0 pointer-events-none opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
    </motion.div>
  );
}

/* ========================================================================
   STAGE 4: HEBAT (Bergilir / Sequential) - UPDATE
   ======================================================================== */
function StagePride({ onNext }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < TEXTS.pride.length) {
      // 5 detik per kalimat (sedikit lebih cepat dari trauma biar semangat)
      const timer = setTimeout(() => {
        setIndex(prev => prev + 1);
      }, 6000); 
      return () => clearTimeout(timer);
    }
  }, [index]);

  return (
    <motion.div 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 1.2 }}
      className="h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-t from-slate-900 to-slate-800"
    >
      <ShieldCheck className="text-emerald-400 mb-6 w-20 h-20 animate-pulse" />
      
      <div className="space-y-6 max-w-2xl text-center">
        <AnimatePresence mode="wait">
          {index < TEXTS.pride.length ? (
            <motion.p
              key={index}
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.8 }}
              className={`text-xl md:text-3xl font-light leading-relaxed ${index === TEXTS.pride.length - 1 ? "text-emerald-300 font-bold" : "text-slate-300"}`}
            >
              {TEXTS.pride[index]}
            </motion.p>
          ) : (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <p className="text-slate-400 mb-8 text-lg italic">Kamu pemenangnya, Jihan.</p>
                <motion.button
                    onClick={onNext}
                    className="bg-emerald-500/20 text-emerald-300 px-8 py-3 rounded-full hover:bg-emerald-500 hover:text-white transition-all shadow-lg shadow-emerald-900/50"
                >
                    Ada satu hal lagi...
                </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

/* ========================================================================
   STAGE 5: CINTA
   ======================================================================== */
function StageLove() {
  const triggerConfetti = () => {
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };
    const randomInRange = (min, max) => Math.random() * (max - min) + min;

    const interval = setInterval(function() {
      const timeLeft = animationEnd - Date.now();
      if (timeLeft <= 0) return clearInterval(interval);
      const particleCount = 50 * (timeLeft / duration);
      confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
      confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
    }, 250);
  };

  useEffect(() => { triggerConfetti(); }, []);

  return (
    <motion.div 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }}
      className="h-screen flex flex-col items-center justify-center p-6 bg-rose-950 text-center overflow-hidden relative"
    >
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-rose-500/30"
            initial={{ y: "100vh", x: Math.random() * 100 + "vw" }}
            animate={{ y: "-10vh" }}
            transition={{ duration: Math.random() * 5 + 5, repeat: Infinity, delay: Math.random() * 5 }}
          >
            <Heart size={Math.random() * 50 + 20} fill="currentColor" />
          </motion.div>
        ))}
      </div>

      <div className="relative z-10 bg-white/10 backdrop-blur-xl p-10 md:p-16 rounded-[3rem] border border-rose-500/30 shadow-[0_0_50px_rgba(244,63,94,0.3)]">
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="mb-8 inline-block"
        >
          <Heart size={80} className="text-rose-500 fill-rose-500 drop-shadow-xl" />
        </motion.div>
        
        <h1 className="text-4xl md:text-6xl font-serif text-white mb-6 leading-tight">{TEXTS.love.main}</h1>
        <p className="text-rose-200 text-lg md:text-xl leading-relaxed max-w-xl mx-auto">{TEXTS.love.sub}</p>
        <p className="text-rose-400 font-serif italic text-lg mt-4">"{TEXTS.love.lyrics}"</p>

        <div className="mt-12 space-y-2">
            <p className="text-sm text-rose-400/70 uppercase tracking-widest">Happy Birthday, Jihan.</p>
            <p className="text-xs text-rose-500/50">Dibuat dengan seluruh hati oleh Hilmi.</p>
        </div>
        
        <button onClick={triggerConfetti} className="mt-8 px-6 py-2 rounded-full bg-rose-600 text-white text-sm hover:scale-105 transition-transform">
            Ledakkan Cinta Lagi ❤️
        </button>
      </div>
    </motion.div>
  );
}