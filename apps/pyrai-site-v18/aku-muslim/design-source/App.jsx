import React, { useState, useEffect, useMemo } from 'react';
import {
  Moon,
  Sun,
  Compass,
  BookOpen,
  CheckCircle2,
  Circle,
  Play,
  Pause,
  SkipForward,
  SkipBack,
  Calculator,
  MapPin,
  Clock,
  Sparkles,
  Heart,
  Star,
  Download,
  ChevronRight,
  Menu,
  X,
  Volume2,
  ShieldCheck,
  Award,
  Smartphone,
  ArrowUpRight,
  RefreshCw,
} from 'lucide-react';

// ==========================================
// DATA SIMULASI & KONSTANTA (HYDROGEN LOADER STYLE)
// ==========================================

const CITIES_PRAYER_DATA = {
  Jakarta: {
    region: 'DKI Jakarta, Indonesia',
    qibla: 295.1,
    times: {
      Subuh: '04:18',
      Dzuhur: '11:46',
      Ashar: '15:08',
      Maghrib: '17:55',
      Isya: '19:08',
    },
  },
  Bandung: {
    region: 'Jawa Barat, Indonesia',
    qibla: 295.3,
    times: {
      Subuh: '04:15',
      Dzuhur: '11:43',
      Ashar: '15:05',
      Maghrib: '17:53',
      Isya: '19:06',
    },
  },
  Surabaya: {
    region: 'Jawa Timur, Indonesia',
    qibla: 294.0,
    times: {
      Subuh: '03:54',
      Dzuhur: '11:22',
      Ashar: '14:44',
      Maghrib: '17:32',
      Isya: '18:45',
    },
  },
  Yogyakarta: {
    region: 'DI Yogyakarta, Indonesia',
    qibla: 294.7,
    times: {
      Subuh: '04:03',
      Dzuhur: '11:31',
      Ashar: '14:53',
      Maghrib: '17:41',
      Isya: '18:54',
    },
  },
  Makkah: {
    region: 'Makkah Al-Mukarramah, KSA',
    qibla: 0.0,
    times: {
      Subuh: '05:12',
      Dzuhur: '12:18',
      Ashar: '15:32',
      Maghrib: '17:58',
      Isya: '19:28',
    },
  },
};

const DAILY_VERSES = [
  {
    id: 1,
    surah: 'QS. Al-Insyirah : 5-6',
    reciter: 'Mishary Rashid Alafasy',
    duration: '0:42',
    arabic: 'فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ۝ إِنَّ مَعَ الْعُسْرِ يُسْرًا',
    latin: "Fa inna ma'al-'usri yusraa. Inna ma'al-'usri yusraa.",
    translation:
      'Maka sesungguhnya beserta kesulitan ada kemudahan. Sesungguhnya beserta kesulitan itu ada kemudahan.',
  },
  {
    id: 2,
    surah: 'QS. Al-Baqarah : 286',
    reciter: 'Abdul Rahman Al-Sudais',
    duration: '0:55',
    arabic: 'لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا',
    latin: "Laa yukallifullaahu nafsan illaa wus'ahaa.",
    translation:
      'Allah tidak membebani seseorang melainkan sesuai dengan kesanggupannya.',
  },
  {
    id: 3,
    surah: 'QS. Ar-Ra’d : 28',
    reciter: 'Saad Al-Ghamdi',
    duration: '0:48',
    arabic: 'أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ',
    latin: "Alaa bidzikrillaahi tathma'innul quluub.",
    translation:
      'Ingatlah, hanya dengan mengingat Allah hati menjadi tenteram.',
  },
];

const POPULAR_SURAHS = [
  {
    number: 1,
    name: 'Al-Fatihah',
    meaning: 'Pembukaan',
    verses: 7,
    type: 'Makkiyah',
    sampleArabic: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ۝ الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ',
    sampleTrans: 'Dengan nama Allah Yang Maha Pengasih, Maha Penyayang. Segala puji bagi Allah, Tuhan seluruh alam.',
  },
  {
    number: 18,
    name: 'Al-Kahfi',
    meaning: 'Penghuni Gua',
    verses: 110,
    type: 'Makkiyah',
    sampleArabic: 'الْحَمْدُ لِلَّهِ الَّذِي أَنزَلَ عَلَىٰ عَبْدِهِ الْكِتَابَ وَلَمْ يَجْعَل لَّهُ عِوَجًا',
    sampleTrans: 'Segala puji bagi Allah yang telah menurunkan Kitab (Al-Qur’an) kepada hamba-Nya dan Dia tidak menjadikannya bengkok.',
  },
  {
    number: 67,
    name: 'Al-Mulk',
    meaning: 'Kerajaan',
    verses: 30,
    type: 'Makkiyah',
    sampleArabic: 'تَبَارَكَ الَّذِي بِيَدِهِ الْمُلْكُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ',
    sampleTrans: 'Mahasuci Allah yang menguasai (segala) kerajaan, dan Dia Mahakuasa atas segala sesuatu.',
  },
  {
    number: 55,
    name: 'Ar-Rahman',
    meaning: 'Yang Maha Pengasih',
    verses: 78,
    type: 'Madaniyah',
    sampleArabic: 'الرَّحْمَٰنُ ۝ عَلَّمَ الْقُرْآنَ ۝ خَلَقَ الْإِنسَانَ',
    sampleTrans: '(Allah) Yang Maha Pengasih, Yang telah mengajarkan Al-Qur’an. Dia menciptakan manusia.',
  },
];

const TESTIMONIALS = [
  {
    name: 'Aisyah Putri Rahmadani',
    role: 'Product Designer • Jakarta',
    quote:
      'Desainnya sangat menenangkan mata, bebas iklan yang mengganggu kekhusyukan, dan fitur tracker ibadahnya benar-benar membantu menjaga konsistensi sholat tepat waktu.',
    rating: 5,
  },
  {
    name: 'Muhammad Farhan Hakim',
    role: 'Software Engineer • Bandung',
    quote:
      'Sebagai pekerja remote, pengingat adzan dan mode tajwid warna di Aku Muslim jadi teman harian terbaik di laptop maupun ponsel. Ringan dan super cepat!',
    rating: 5,
  },
  {
    name: 'Ustadz Hilman Fauzi, Lc.',
    role: 'Pembina Kajian & Dakwah Digital',
    quote:
      'Ikhtiar luar biasa menghadirkan teknologi modern yang mempermudah umat berinteraksi dengan Al-Qur’an dan menghitung zakat dengan akurat.',
    rating: 5,
  },
];

// ==========================================
// KOMPONEN POLA GEOMETRIS ISLAMI (SVG BACKGROUND)
// ==========================================

const IslamicPatternSVG = ({ className = '' }) => (
  <svg
    className={className}
    width="100%"
    height="100%"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <defs>
      <pattern
        id="islamic-star-grid"
        width="80"
        height="80"
        patternUnits="userSpaceOnUse"
      >
        <path
          d="M40 0 L50 30 L80 40 L50 50 L40 80 L30 50 L0 40 L30 30 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.75"
        />
        <circle
          cx="40"
          cy="40"
          r="14"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.6"
        />
        <rect
          x="26"
          y="26"
          width="28"
          height="28"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.5"
          transform="rotate(45 40 40)"
        />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#islamic-star-grid)" />
  </svg>
);

// ==========================================
// KOMPONEN UTAMA: APP
// ==========================================

export default function App() {
  // Tema: Default Light Mode (Soft Cream) dengan toggle ke Dark Slate
  const [darkMode, setDarkMode] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [downloadModalOpen, setDownloadModalOpen] = useState(false);

  // State Widget Jadwal Sholat
  const [selectedCity, setSelectedCity] = useState('Jakarta');
  const [countdownText, setCountdownText] = useState('01:42:18');
  const [nextPrayerName, setNextPrayerName] = useState('Dzuhur');

  // State Widget Ayat Harian & Mini Audio Player
  const [verseIndex, setVerseIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioProgress, setAudioProgress] = useState(32);

  // State Bento Grid Interaktif
  const [tajwidColorEnabled, setTajwidColorEnabled] = useState(true);
  const [compassHeading, setCompassHeading] = useState(295);
  const [dailyHabits, setDailyHabits] = useState([
    { id: 'subuh', label: 'Sholat Subuh Berjamaah', done: true },
    { id: 'dzikir', label: 'Dzikir Pagi & Al-Ma’tsurat', done: true },
    { id: 'tilawah', label: 'Tilawah 1 Juz / 4 Halaman', done: true },
    { id: 'dzuhur', label: 'Sholat Dzuhur Tepat Waktu', done: false },
    { id: 'sedekah', label: 'Sedekah Subuh / Harian', done: false },
  ]);

  // State Interactive App Showcase (Phone Mockup)
  const [activeShowcaseTab, setActiveShowcaseTab] = useState('quran');
  const [selectedSurah, setSelectedSurah] = useState(POPULAR_SURAHS[0]);
  const [monthlyIncome, setMonthlyIncome] = useState(12500000);
  const [otherIncome, setOtherIncome] = useState(1500000);

  // Hitung mundur live realistis berdasarkan waktu nyata & jadwal kota
  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date();
      const cityTimes = CITIES_PRAYER_DATA[selectedCity].times;
      const prayerEntries = Object.entries(cityTimes);

      let targetDate = null;
      let upcomingName = 'Subuh';

      for (const [name, timeStr] of prayerEntries) {
        const [hours, minutes] = timeStr.split(':').map(Number);
        const candidate = new Date(now);
        candidate.setHours(hours, minutes, 0, 0);

        if (candidate > now) {
          targetDate = candidate;
          upcomingName = name;
          break;
        }
      }

      // Jika semua sholat hari ini sudah lewat, targetkan Subuh besok
      if (!targetDate) {
        const [subuhH, subuhM] = cityTimes.Subuh.split(':').map(Number);
        targetDate = new Date(now);
        targetDate.setDate(targetDate.getDate() + 1);
        targetDate.setHours(subuhH, subuhM, 0, 0);
        upcomingName = 'Subuh';
      }

      const diffMs = Math.max(0, targetDate - now);
      const hrs = String(Math.floor(diffMs / (1000 * 60 * 60))).padStart(2, '0');
      const mins = String(Math.floor((diffMs / (1000 * 60)) % 60)).padStart(2, '0');
      const secs = String(Math.floor((diffMs / 1000) % 60)).padStart(2, '0');

      setNextPrayerName(upcomingName);
      setCountdownText(`${hrs}:${mins}:${secs}`);
    };

    updateCountdown();
    const timer = setInterval(updateCountdown, 1000);
    return () => clearInterval(timer);
  }, [selectedCity]);

  // Simulasi Progress Audio Player
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setAudioProgress((prev) => {
        if (prev >= 100) {
          setIsPlaying(false);
          return 0;
        }
        return prev + 1;
      });
    }, 350);
    return () => clearInterval(interval);
  }, [isPlaying]);

  // Kalkulasi Tracker Ibadah
  const completedCount = dailyHabits.filter((h) => h.done).length;
  const habitPercentage = Math.round((completedCount / dailyHabits.length) * 100);

  const toggleHabit = (id) => {
    setDailyHabits((prev) =>
      prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item))
    );
  };

  // Kalkulasi Zakat Penghasilan (Nishab setara 85gr emas / tahun ≈ Rp 7.140.000/bulan)
  const nishabBulanan = 7140000;
  const totalPenghasilan = (Number(monthlyIncome) || 0) + (Number(otherIncome) || 0);
  const wajibZakat = totalPenghasilan >= nishabBulanan;
  const nilaiZakat = wajibZakat ? Math.round(totalPenghasilan * 0.025) : 0;

  const formatRupiah = (num) =>
    new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(num);

  const currentVerse = DAILY_VERSES[verseIndex];

  const handleNextVerse = () => {
    setVerseIndex((prev) => (prev + 1) % DAILY_VERSES.length);
    setAudioProgress(0);
  };

  const handlePrevVerse = () => {
    setVerseIndex((prev) => (prev - 1 + DAILY_VERSES.length) % DAILY_VERSES.length);
    setAudioProgress(0);
  };

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-500 font-sans selection:bg-amber-500 selection:text-white ${
        darkMode
          ? 'bg-[#090D16] text-slate-100'
          : 'bg-[#FAF9F6] text-slate-900'
      }`}
    >
      {/* Google Fonts untuk tipografi modern + kaligrafi Arab */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        body {
          font-family: 'Plus Jakarta Sans', sans-serif;
        }
        .font-arabic {
          font-family: 'Amiri', serif;
        }
        @keyframes pulseWave {
          0%, 100% { transform: scaleY(0.35); }
          50% { transform: scaleY(1); }
        }
        .animate-wave-1 { animation: pulseWave 0.9s ease-in-out infinite; }
        .animate-wave-2 { animation: pulseWave 0.65s ease-in-out infinite 0.15s; }
        .animate-wave-3 { animation: pulseWave 0.8s ease-in-out infinite 0.3s; }
        .animate-wave-4 { animation: pulseWave 0.7s ease-in-out infinite 0.1s; }
      `}</style>

      {/* Ambient Background Glows & Pola Geometris Islami */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div
          className={`absolute -top-32 -left-32 w-[520px] h-[520px] rounded-full blur-[130px] transition-opacity duration-500 ${
            darkMode ? 'bg-emerald-900/35' : 'bg-emerald-600/12'
          }`}
        />
        <div
          className={`absolute top-1/3 -right-32 w-[460px] h-[460px] rounded-full blur-[130px] transition-opacity duration-500 ${
            darkMode ? 'bg-amber-600/15' : 'bg-amber-500/12'
          }`}
        />
        <div
          className={`absolute inset-0 ${
            darkMode ? 'text-emerald-400/[0.035]' : 'text-emerald-900/[0.04]'
          }`}
        >
          <IslamicPatternSVG />
        </div>
      </div>

      {/* ==========================================
          1. NAVBAR STICKY & GLASSMORPHISM
      ========================================== */}
      <header
        className={`sticky top-0 z-50 backdrop-blur-xl border-b transition-colors duration-300 ${
          darkMode
            ? 'bg-[#090D16]/80 border-slate-800/80'
            : 'bg-[#FAF9F6]/85 border-emerald-900/10'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Brand Logo */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-3 group"
          >
            <div className="relative w-11 h-11 rounded-2xl bg-gradient-to-br from-[#064E3B] via-[#042F2E] to-emerald-800 flex items-center justify-center shadow-lg shadow-emerald-950/30 border border-amber-500/30 group-hover:scale-105 transition-transform">
              <Moon className="w-5 h-5 text-amber-400 fill-amber-400/20" />
              <Sparkles className="w-3 h-3 text-amber-300 absolute top-2 right-2" />
            </div>
            <div>
              <span className="text-xl font-extrabold tracking-tight flex items-center gap-1.5">
                Aku <span className="text-emerald-600 dark:text-emerald-400">Muslim</span>
              </span>
              <p
                className={`text-[11px] font-medium tracking-wider uppercase ${
                  darkMode ? 'text-slate-400' : 'text-slate-500'
                }`}
              >
                Islamic Super-App
              </p>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold">
            {[
              { label: 'Jadwal Sholat', target: 'hero-widgets' },
              { label: 'Fitur Utama', target: 'bento-features' },
              { label: 'Al-Qur’an & Zakat', target: 'app-showcase' },
              { label: 'Komunitas', target: 'social-proof' },
            ].map((item) => (
              <button
                key={item.target}
                onClick={() => scrollToSection(item.target)}
                className={`transition-colors hover:text-amber-500 ${
                  darkMode ? 'text-slate-300' : 'text-slate-700'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Actions: Dark Mode Toggle & CTA */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setDarkMode(!darkMode)}
              aria-label="Toggle Dark/Light Mode"
              className={`p-2.5 rounded-xl border transition-all duration-300 hover:scale-105 ${
                darkMode
                  ? 'bg-slate-900/90 border-slate-700 text-amber-400 hover:border-amber-500/50'
                  : 'bg-white border-emerald-900/15 text-emerald-900 hover:border-emerald-700/40 shadow-sm'
              }`}
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            <button
              onClick={() => setDownloadModalOpen(true)}
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-[#064E3B] to-[#042F2E] hover:from-emerald-800 hover:to-emerald-950 border border-amber-500/40 shadow-lg shadow-emerald-950/25 transition-all hover:-translate-y-0.5 active:translate-y-0"
            >
              <span>Mulai Ibadah</span>
              <ArrowUpRight className="w-4 h-4 text-amber-400" />
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`md:hidden p-2.5 rounded-xl border ${
                darkMode
                  ? 'border-slate-800 bg-slate-900 text-slate-200'
                  : 'border-slate-200 bg-white text-slate-800'
              }`}
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Navigation */}
        {mobileMenuOpen && (
          <div
            className={`md:hidden px-4 pt-3 pb-6 border-b space-y-3 ${
              darkMode
                ? 'bg-[#090D16] border-slate-800'
                : 'bg-[#FAF9F6] border-emerald-900/10'
            }`}
          >
            {[
              { label: 'Jadwal Sholat', target: 'hero-widgets' },
              { label: 'Fitur Utama', target: 'bento-features' },
              { label: 'Al-Qur’an & Zakat', target: 'app-showcase' },
              { label: 'Komunitas', target: 'social-proof' },
            ].map((item) => (
              <button
                key={item.target}
                onClick={() => scrollToSection(item.target)}
                className="block w-full text-left py-2.5 px-3 rounded-lg font-semibold text-sm hover:bg-emerald-600/10"
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setDownloadModalOpen(true);
              }}
              className="w-full py-3 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-[#064E3B] to-[#042F2E] border border-amber-500/30"
            >
              Mulai Ibadah Sekarang
            </button>
          </div>
        )}
      </header>

      {/* ==========================================
          2. HERO SECTION & LIVE WIDGETS
      ========================================== */}
      <main className="relative z-10">
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 lg:pt-20 lg:pb-28">
          <div className="text-center max-w-4xl mx-auto mb-14">
            {/* Spiritual Badge */}
            <div
              className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-6 border backdrop-blur-md ${
                darkMode
                  ? 'bg-emerald-950/60 border-emerald-700/50 text-emerald-300'
                  : 'bg-emerald-900/5 border-emerald-800/15 text-emerald-900'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping" />
              <span>Ekosistem Gaya Hidup & Produktivitas Muslim Modern</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15] mb-6">
              Temani Setiap Langkah{' '}
              <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-amber-500 bg-clip-text text-transparent">
                Ibadahmu di Era Modern.
              </span>
            </h1>

            <p
              className={`text-base sm:text-lg lg:text-xl max-w-2xl mx-auto leading-relaxed mb-9 ${
                darkMode ? 'text-slate-300' : 'text-slate-600'
              }`}
            >
              Satu platform terpadu yang memadukan ketenangan spiritual dan presisi teknologi—mulai dari jadwal adzan akurat, Al-Qur’an tajwid interaktif, kompas kiblat, hingga kalkulator zakat otomatis.
            </p>

            {/* Primary & Secondary CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => setDownloadModalOpen(true)}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl font-bold text-white bg-gradient-to-r from-[#064E3B] via-emerald-800 to-[#042F2E] hover:shadow-xl hover:shadow-emerald-900/30 border border-amber-500/40 flex items-center justify-center gap-3 transition-all hover:-translate-y-0.5"
              >
                <Download className="w-5 h-5 text-amber-400" />
                <span>Unduh Aplikasi Gratis</span>
              </button>

              <button
                onClick={() => scrollToSection('app-showcase')}
                className={`w-full sm:w-auto px-8 py-4 rounded-2xl font-bold border flex items-center justify-center gap-2 transition-all hover:-translate-y-0.5 ${
                  darkMode
                    ? 'bg-slate-900/80 border-slate-700 text-slate-100 hover:bg-slate-800'
                    : 'bg-white border-emerald-900/15 text-emerald-950 hover:bg-emerald-50/60 shadow-sm'
                }`}
              >
                <span>Coba Simulasi Fitur</span>
                <ChevronRight className="w-5 h-5 text-amber-500" />
              </button>
            </div>
          </div>

          {/* LIVE INTERACTIVE HERO WIDGETS GRID */}
          <div
            id="hero-widgets"
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
          >
            {/* WIDGET A: JADWAL SHOLAT REAL-TIME & COUNTDOWN (7 Kolom) */}
            <div
              className={`lg:col-span-7 rounded-3xl p-6 sm:p-8 border backdrop-blur-xl transition-all shadow-xl ${
                darkMode
                  ? 'bg-slate-900/75 border-slate-800 shadow-black/40'
                  : 'bg-white/90 border-emerald-900/10 shadow-emerald-950/5'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-dashed border-emerald-800/20">
                <div>
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 mb-1">
                    <Clock className="w-4 h-4" />
                    <span>Jadwal Sholat Real-Time</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-emerald-600" />
                    <span>{CITIES_PRAYER_DATA[selectedCity].region}</span>
                  </h2>
                </div>

                {/* City Selector Pills */}
                <div className="flex flex-wrap gap-1.5">
                  {Object.keys(CITIES_PRAYER_DATA).map((city) => (
                    <button
                      key={city}
                      onClick={() => setSelectedCity(city)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                        selectedCity === city
                          ? 'bg-emerald-800 text-white shadow-md shadow-emerald-900/25 ring-1 ring-amber-400/50'
                          : darkMode
                          ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                          : 'bg-emerald-900/5 text-emerald-950 hover:bg-emerald-900/10'
                      }`}
                    >
                      {city}
                    </button>
                  ))}
                </div>
              </div>

              {/* Countdown Banner */}
              <div className="my-6 p-5 rounded-2xl bg-gradient-to-r from-[#064E3B] via-[#042F2E] to-emerald-950 text-white flex flex-col sm:flex-row items-center justify-between gap-4 border border-amber-500/30 relative overflow-hidden">
                <div className="relative z-10">
                  <p className="text-xs uppercase tracking-widest text-emerald-200/80 font-semibold">
                    Menuju Waktu Sholat Berikutnya
                  </p>
                  <div className="flex items-baseline gap-3 mt-1">
                    <span className="text-2xl sm:text-3xl font-extrabold text-amber-400">
                      {nextPrayerName}
                    </span>
                    <span className="text-sm text-emerald-100">
                      ({CITIES_PRAYER_DATA[selectedCity].times[nextPrayerName]} Waktu Setempat)
                    </span>
                  </div>
                </div>

                <div className="relative z-10 text-center sm:text-right bg-black/25 px-5 py-3 rounded-xl border border-white/10 backdrop-blur-md">
                  <p className="text-[11px] uppercase tracking-wider text-amber-300/90 font-semibold">
                    Hitung Mundur
                  </p>
                  <p className="text-2xl sm:text-3xl font-mono font-extrabold tracking-wider text-white">
                    -{countdownText}
                  </p>
                </div>
              </div>

              {/* 5 Waktu Sholat Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                {Object.entries(CITIES_PRAYER_DATA[selectedCity].times).map(
                  ([prayer, time]) => {
                    const isNext = prayer === nextPrayerName;
                    return (
                      <div
                        key={prayer}
                        className={`p-3.5 rounded-2xl border text-center transition-all ${
                          isNext
                            ? 'bg-amber-500/15 border-amber-500 ring-2 ring-amber-500/20 scale-[1.03]'
                            : darkMode
                            ? 'bg-slate-800/60 border-slate-700/70'
                            : 'bg-[#FAF9F6] border-emerald-900/10'
                        }`}
                      >
                        <p
                          className={`text-xs font-bold uppercase tracking-wider mb-1 ${
                            isNext
                              ? 'text-amber-600 dark:text-amber-400'
                              : darkMode
                              ? 'text-slate-400'
                              : 'text-slate-500'
                          }`}
                        >
                          {prayer}
                        </p>
                        <p className="text-lg sm:text-xl font-extrabold">{time}</p>
                        {isNext && (
                          <span className="inline-block mt-1 px-2 py-0.5 text-[10px] font-bold rounded-full bg-amber-500 text-slate-950">
                            Berikutnya
                          </span>
                        )}
                      </div>
                    );
                  }
                )}
              </div>
            </div>

            {/* WIDGET B: AYAT HARIAN & MINI AUDIO MURATTAL PLAYER (5 Kolom) */}
            <div
              className={`lg:col-span-5 rounded-3xl p-6 sm:p-8 border backdrop-blur-xl flex flex-col justify-between shadow-xl relative overflow-hidden ${
                darkMode
                  ? 'bg-gradient-to-b from-slate-900/90 to-[#042F2E]/70 border-slate-800 shadow-black/40'
                  : 'bg-gradient-to-b from-white to-emerald-50/70 border-emerald-900/10 shadow-emerald-950/5'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/25">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Ayat Pilihan Hari Ini</span>
                  </span>
                  <span className="text-xs font-bold text-emerald-700 dark:text-emerald-300">
                    {currentVerse.surah}
                  </span>
                </div>

                {/* Arabic Verse */}
                <p
                  dir="rtl"
                  className="font-arabic text-2xl sm:text-3xl leading-[2.1] text-right my-4 text-emerald-950 dark:text-amber-100"
                >
                  {currentVerse.arabic}
                </p>

                <p className="text-xs italic font-medium text-emerald-700 dark:text-emerald-400 mb-2">
                  "{currentVerse.latin}"
                </p>

                <p
                  className={`text-sm leading-relaxed ${
                    darkMode ? 'text-slate-300' : 'text-slate-600'
                  }`}
                >
                  {currentVerse.translation}
                </p>
              </div>

              {/* Interactive Mini Audio Player */}
              <div
                className={`mt-6 p-4 rounded-2xl border ${
                  darkMode
                    ? 'bg-slate-950/70 border-slate-800'
                    : 'bg-white border-emerald-900/10 shadow-sm'
                }`}
              >
                <div className="flex items-center justify-between text-xs mb-2.5">
                  <div className="flex items-center gap-2">
                    <Volume2 className="w-4 h-4 text-amber-500" />
                    <span className="font-bold truncate max-w-[170px]">
                      {currentVerse.reciter}
                    </span>
                  </div>

                  {/* Equalizer Wave Animation */}
                  <div className="flex items-end gap-0.5 h-4">
                    {[1, 2, 3, 4].map((bar) => (
                      <span
                        key={bar}
                        className={`w-1 rounded-full bg-emerald-500 transition-all ${
                          isPlaying ? `h-4 animate-wave-${bar}` : 'h-1.5 opacity-40'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Progress Bar */}
                <div
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const pct = Math.round(((e.clientX - rect.left) / rect.width) * 100);
                    setAudioProgress(Math.min(100, Math.max(0, pct)));
                  }}
                  className="w-full h-1.5 rounded-full bg-emerald-900/15 dark:bg-slate-800 cursor-pointer overflow-hidden mb-3"
                >
                  <div
                    className="h-full bg-gradient-to-r from-emerald-600 to-amber-500 transition-all duration-300"
                    style={{ width: `${audioProgress}%` }}
                  />
                </div>

                {/* Controls */}
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono opacity-60">
                    {isPlaying ? 'Memutar Murattal...' : 'Siap Diputar'}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={handlePrevVerse}
                      aria-label="Ayat Sebelumnya"
                      className="p-2 rounded-xl hover:bg-emerald-600/10 transition-colors"
                    >
                      <SkipBack className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setIsPlaying(!isPlaying)}
                      aria-label={isPlaying ? 'Jeda' : 'Putar'}
                      className="w-10 h-10 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-white flex items-center justify-center shadow-md shadow-emerald-950/30 transition-transform active:scale-95"
                    >
                      {isPlaying ? (
                        <Pause className="w-4 h-4 fill-white" />
                      ) : (
                        <Play className="w-4 h-4 fill-white ml-0.5" />
                      )}
                    </button>
                    <button
                      onClick={handleNextVerse}
                      aria-label="Ayat Berikutnya"
                      className="p-2 rounded-xl hover:bg-emerald-600/10 transition-colors"
                    >
                      <SkipForward className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==========================================
            3. BENTO GRID FITUR UTAMA
        ========================================== */}
        <section
          id="bento-features"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
        >
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-extrabold uppercase tracking-widest text-amber-600 dark:text-amber-400">
              Fitur Unggulan Terintegrasi
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold mt-2 mb-4">
              Semua Kebutuhan Ibadah dalam Satu Genggaman
            </h2>
            <p className={darkMode ? 'text-slate-400' : 'text-slate-600'}>
              Dirancang dengan presisi tinggi dan antarmuka bebas distraksi agar fokus ibadah Anda tetap terjaga sepanjang hari.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* BENTO CARD 1: AL-QUR'AN DIGITAL & TAJWID WARNA (7 Kolom) */}
            <div
              className={`md:col-span-7 rounded-3xl p-7 border transition-all hover:shadow-xl group ${
                darkMode
                  ? 'bg-slate-900/70 border-slate-800 hover:border-emerald-700/60'
                  : 'bg-white border-emerald-900/10 hover:border-emerald-700/30 shadow-sm'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-900/10 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 flex items-center justify-center">
                    <BookOpen className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">Al-Qur’an Digital & Tajwid</h3>
                    <p className="text-xs opacity-70">Rasm Utsmani, Tafsir Kemenag & Tajwid Warna</p>
                  </div>
                </div>

                {/* Toggle Tajwid Warna */}
                <button
                  onClick={() => setTajwidColorEnabled(!tajwidColorEnabled)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all ${
                    tajwidColorEnabled
                      ? 'bg-emerald-800 text-white border-emerald-700'
                      : 'bg-transparent border-slate-400/40 opacity-75'
                  }`}
                >
                  {tajwidColorEnabled ? '● Tajwid Warna: Aktif' : '○ Tajwid Warna: Nonaktif'}
                </button>
              </div>

              <p
                className={`text-sm mb-6 leading-relaxed ${
                  darkMode ? 'text-slate-300' : 'text-slate-600'
                }`}
              >
                Baca Al-Qur’an lebih mudah dengan penanda hukum bacaan berwarna interaktif (Ghunnah, Ikhfa, Mad, Qalqalah) serta mode malam yang ramah di mata.
              </p>

              {/* Interactive Tajwid Preview Box */}
              <div
                className={`p-5 rounded-2xl border ${
                  darkMode
                    ? 'bg-slate-950/80 border-slate-800'
                    : 'bg-[#FAF9F6] border-emerald-900/10'
                }`}
              >
                <p dir="rtl" className="font-arabic text-2xl sm:text-3xl text-right leading-loose">
                  <span>إِنَّا أَعْطَيْنَاكَ </span>
                  <span
                    className={
                      tajwidColorEnabled ? 'text-emerald-500 font-bold' : ''
                    }
                  >
                    الْكَوْثَرَ
                  </span>
                  <span> ۝ فَصَلِّ لِرَبِّكَ </span>
                  <span
                    className={
                      tajwidColorEnabled ? 'text-amber-500 font-bold' : ''
                    }
                  >
                    وَانْحَرْ
                  </span>
                </p>
                {tajwidColorEnabled && (
                  <div className="flex flex-wrap gap-3 mt-3 pt-3 border-t border-slate-500/15 text-[11px] font-semibold">
                    <span className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                      Alif Lam Qamariyah
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                      Idzhar Halqi
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* BENTO CARD 2: KOMPAS KIBLAT PRESISI (5 Kolom) */}
            <div
              className={`md:col-span-5 rounded-3xl p-7 border transition-all hover:shadow-xl flex flex-col justify-between ${
                darkMode
                  ? 'bg-slate-900/70 border-slate-800 hover:border-amber-500/40'
                  : 'bg-white border-emerald-900/10 hover:border-amber-500/40 shadow-sm'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-amber-500/15 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                    <Compass className="w-6 h-6" />
                  </div>
                  <button
                    onClick={() =>
                      setCompassHeading((prev) => (prev === 295 ? 295.4 : 295))
                    }
                    className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 hover:bg-amber-500/20 transition-colors"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Kalibrasi</span>
                  </button>
                </div>

                <h3 className="text-xl font-bold mb-1">Kompas Kiblat Presisi</h3>
                <p
                  className={`text-sm ${
                    darkMode ? 'text-slate-300' : 'text-slate-600'
                  }`}
                >
                  Arah Ka’bah akurat di mana pun Anda berada menggunakan sensor magnetometer & GPS.
                </p>
              </div>

              {/* Visual Interactive Compass */}
              <div className="my-5 flex items-center justify-center">
                <div className="relative w-36 h-36 rounded-full border-4 border-emerald-800/30 dark:border-emerald-500/30 flex items-center justify-center bg-gradient-to-b from-emerald-900/5 to-amber-500/10">
                  <span className="absolute top-1.5 text-[10px] font-extrabold opacity-60">N</span>
                  <span className="absolute bottom-1.5 text-[10px] font-extrabold opacity-60">S</span>
                  <span className="absolute left-2 text-[10px] font-extrabold opacity-60">W</span>
                  <span className="absolute right-2 text-[10px] font-extrabold opacity-60">E</span>

                  {/* Needle pointing to 295 deg NW */}
                  <div
                    className="w-24 h-24 flex items-center justify-center transition-transform duration-700 ease-out"
                    style={{ transform: `rotate(${compassHeading}deg)` }}
                  >
                    <div className="w-1.5 h-20 rounded-full bg-gradient-to-t from-slate-400 via-emerald-600 to-amber-500 relative">
                      <div className="w-3.5 h-3.5 rounded-full bg-amber-500 border-2 border-white shadow absolute -top-1.5 -left-1" />
                    </div>
                  </div>

                  <div className="absolute w-8 h-8 rounded-full bg-[#042F2E] text-amber-400 text-[10px] font-bold flex items-center justify-center border border-amber-400/50 shadow">
                    {compassHeading}°
                  </div>
                </div>
              </div>
            </div>

            {/* BENTO CARD 3: TRACKER IBADAH HARIAN INTERAKTIF (6 Kolom) */}
            <div
              className={`md:col-span-6 rounded-3xl p-7 border transition-all hover:shadow-xl ${
                darkMode
                  ? 'bg-slate-900/70 border-slate-800 hover:border-emerald-700/60'
                  : 'bg-white border-emerald-900/10 hover:border-emerald-700/30 shadow-sm'
              }`}
            >
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h3 className="text-xl font-bold">Tracker Ibadah Harian</h3>
                  <p className="text-xs opacity-70">Klik item di bawah untuk simulasi progres harian</p>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">
                    {habitPercentage}%
                  </span>
                  <p className="text-[11px] font-semibold opacity-65">
                    {completedCount}/{dailyHabits.length} Tercapai
                  </p>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="w-full h-2.5 rounded-full bg-emerald-950/10 dark:bg-slate-800 mb-5 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-emerald-600 to-amber-500 transition-all duration-500"
                  style={{ width: `${habitPercentage}%` }}
                />
              </div>

              {/* Interactive Checklist */}
              <div className="space-y-2.5">
                {dailyHabits.map((habit) => (
                  <button
                    key={habit.id}
                    onClick={() => toggleHabit(habit.id)}
                    className={`w-full flex items-center justify-between p-3 rounded-xl border text-left transition-all ${
                      habit.done
                        ? darkMode
                          ? 'bg-emerald-950/40 border-emerald-700/50 text-emerald-200'
                          : 'bg-emerald-900/5 border-emerald-700/25 text-emerald-950'
                        : darkMode
                        ? 'bg-slate-800/40 border-slate-800 text-slate-400'
                        : 'bg-[#FAF9F6] border-slate-200/80 text-slate-600'
                    }`}
                  >
                    <span
                      className={`text-sm font-semibold ${
                        habit.done ? 'line-through opacity-80' : ''
                      }`}
                    >
                      {habit.label}
                    </span>
                    {habit.done ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                    ) : (
                      <Circle className="w-5 h-5 opacity-40 shrink-0" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* BENTO CARD 4: KALKULATOR ZAKAT & SEDEKAH OTOMATIS (6 Kolom) */}
            <div
              className={`md:col-span-6 rounded-3xl p-7 border transition-all hover:shadow-xl flex flex-col justify-between bg-gradient-to-br from-[#064E3B] via-[#042F2E] to-slate-950 text-white border-amber-500/30`}
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-400/30 text-amber-400 flex items-center justify-center mb-5">
                  <Calculator className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold mb-2">
                  Kalkulator Zakat & Sedekah Otomatis
                </h3>
                <p className="text-sm text-emerald-100/85 leading-relaxed mb-6">
                  Hitung kewajiban Zakat Penghasilan, Zakat Maal, maupun Zakat Emas secara instan sesuai standar Nishab BAZNAS terkini, lengkap dengan pengingat haul tahunan.
                </p>

                <div className="grid grid-cols-2 gap-3 mb-6">
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                    <p className="text-xs text-emerald-200/75">Standar Nishab</p>
                    <p className="text-lg font-extrabold text-amber-400 mt-0.5">
                      85 gr Emas
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                    <p className="text-xs text-emerald-200/75">Kadar Zakat</p>
                    <p className="text-lg font-extrabold text-white mt-0.5">
                      2,5% Bersih
                    </p>
                  </div>
                </div>
              </div>

              <button
                onClick={() => {
                  setActiveShowcaseTab('zakat');
                  scrollToSection('app-showcase');
                }}
                className="w-full py-3.5 px-5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-sm flex items-center justify-center gap-2 transition-all shadow-lg shadow-black/25"
              >
                <span>Buka Simulasi Kalkulator Zakat</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>

        {/* ==========================================
            4. INTERACTIVE APP SHOWCASE (TAB SWITCHER + LIVE PHONE MOCKUP)
        ========================================== */}
        <section
          id="app-showcase"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
        >
          <div
            className={`rounded-[2.5rem] p-6 sm:p-10 lg:p-14 border backdrop-blur-xl ${
              darkMode
                ? 'bg-slate-900/75 border-slate-800'
                : 'bg-white border-emerald-900/10 shadow-xl shadow-emerald-950/5'
            }`}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Left Column: Controls & Explanations */}
              <div className="lg:col-span-6 space-y-6">
                <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold bg-emerald-800/10 dark:bg-emerald-500/15 text-emerald-800 dark:text-emerald-300">
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>Pratinjau Aplikasi Interaktif</span>
                </span>

                <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight">
                  Rasakan Pengalaman Aplikasi Secara Langsung
                </h2>

                <p
                  className={`text-base leading-relaxed ${
                    darkMode ? 'text-slate-300' : 'text-slate-600'
                  }`}
                >
                  Pilih modul di bawah ini untuk mencoba langsung antarmuka aplikasi <strong>Aku Muslim</strong> di layar ponsel sebelah kanan—mulai dari membaca surah pilihan hingga menghitung zakat penghasilan Anda.
                </p>

                {/* Tab Switcher Buttons */}
                <div className="space-y-3 pt-2">
                  {[
                    {
                      id: 'quran',
                      title: 'Al-Qur’an & Terjemahan',
                      desc: 'Akses cepat surah pilihan dengan khat jelas & terjemahan Bahasa Indonesia.',
                      icon: BookOpen,
                    },
                    {
                      id: 'tracker',
                      title: 'Statistik & Tracker Sholat',
                      desc: 'Pantau grafik konsistensi ibadah pekanan Anda secara visual.',
                      icon: CheckCircle2,
                    },
                    {
                      id: 'zakat',
                      title: 'Kalkulator Zakat Real-Time',
                      desc: 'Masukkan nominal penghasilan dan lihat hasil perhitungan zakat 2,5% seketika.',
                      icon: Calculator,
                    },
                  ].map((tab) => {
                    const IconComponent = tab.icon;
                    const active = activeShowcaseTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveShowcaseTab(tab.id)}
                        className={`w-full text-left p-4 rounded-2xl border transition-all flex items-start gap-4 ${
                          active
                            ? 'bg-gradient-to-r from-[#064E3B] to-[#042F2E] text-white border-amber-500/50 shadow-lg'
                            : darkMode
                            ? 'bg-slate-800/50 border-slate-800 hover:bg-slate-800'
                            : 'bg-[#FAF9F6] border-emerald-900/10 hover:bg-emerald-50/70'
                        }`}
                      >
                        <div
                          className={`p-3 rounded-xl shrink-0 ${
                            active
                              ? 'bg-amber-500 text-slate-950'
                              : 'bg-emerald-800/10 text-emerald-700 dark:text-emerald-400'
                          }`}
                        >
                          <IconComponent className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="font-bold text-base">{tab.title}</h4>
                          <p
                            className={`text-xs mt-1 leading-relaxed ${
                              active
                                ? 'text-emerald-100/85'
                                : darkMode
                                ? 'text-slate-400'
                                : 'text-slate-600'
                            }`}
                          >
                            {tab.desc}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right Column: Interactive Smartphone Mockup */}
              <div className="lg:col-span-6 flex justify-center">
                <div
                  className={`w-full max-w-[380px] rounded-[2.75rem] p-3.5 border-[6px] shadow-2xl transition-colors ${
                    darkMode
                      ? 'bg-slate-950 border-slate-800 shadow-black/70'
                      : 'bg-slate-900 border-slate-800 shadow-emerald-950/20'
                  }`}
                >
                  {/* Phone Screen */}
                  <div
                    className={`rounded-[2.1rem] overflow-hidden min-h-[540px] flex flex-col justify-between ${
                      darkMode
                        ? 'bg-[#090D16] text-slate-100'
                        : 'bg-[#FAF9F6] text-slate-900'
                    }`}
                  >
                    {/* Phone Top Bar */}
                    <div>
                      <div className="bg-gradient-to-r from-[#064E3B] to-[#042F2E] text-white px-5 pt-4 pb-5">
                        <div className="w-16 h-1.5 bg-white/25 rounded-full mx-auto mb-4" />
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-[11px] text-emerald-200">Assalamu’alaikum,</p>
                            <p className="font-bold text-sm">Hamba Allah • {selectedCity}</p>
                          </div>
                          <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-500 text-slate-950">
                            {nextPrayerName} {CITIES_PRAYER_DATA[selectedCity].times[nextPrayerName]}
                          </span>
                        </div>
                      </div>

                      {/* TAB CONTENT 1: AL-QUR'AN */}
                      {activeShowcaseTab === 'quran' && (
                        <div className="p-5 space-y-4">
                          <div className="flex items-center justify-between">
                            <h4 className="font-extrabold text-sm">Surah Pilihan</h4>
                            <span className="text-[11px] text-amber-600 dark:text-amber-400 font-bold">
                              Klik surah untuk membaca
                            </span>
                          </div>

                          <div className="grid grid-cols-2 gap-2">
                            {POPULAR_SURAHS.map((surah) => (
                              <button
                                key={surah.number}
                                onClick={() => setSelectedSurah(surah)}
                                className={`p-2.5 rounded-xl border text-left transition-all ${
                                  selectedSurah.number === surah.number
                                    ? 'bg-emerald-800 text-white border-amber-400/50 shadow'
                                    : darkMode
                                    ? 'bg-slate-900 border-slate-800 hover:border-slate-700'
                                    : 'bg-white border-emerald-900/10 hover:bg-emerald-50'
                                }`}
                              >
                                <div className="flex items-center justify-between text-[10px] opacity-75">
                                  <span>#{surah.number}</span>
                                  <span>{surah.verses} Ayat</span>
                                </div>
                                <p className="font-bold text-xs mt-0.5">{surah.name}</p>
                              </button>
                            ))}
                          </div>

                          {/* Selected Surah Reader Card */}
                          <div
                            className={`p-4 rounded-2xl border ${
                              darkMode
                                ? 'bg-slate-900/90 border-slate-800'
                                : 'bg-white border-emerald-900/10 shadow-sm'
                            }`}
                          >
                            <div className="flex items-center justify-between pb-2 mb-3 border-b border-slate-500/15">
                              <span className="font-bold text-xs text-emerald-600 dark:text-emerald-400">
                                QS. {selectedSurah.name} ({selectedSurah.meaning})
                              </span>
                              <span className="text-[10px] px-2 py-0.5 rounded bg-amber-500/15 text-amber-600 dark:text-amber-400 font-semibold">
                                {selectedSurah.type}
                              </span>
                            </div>
                            <p
                              dir="rtl"
                              className="font-arabic text-xl leading-[2] text-right mb-3"
                            >
                              {selectedSurah.sampleArabic}
                            </p>
                            <p className="text-xs leading-relaxed opacity-80">
                              "{selectedSurah.sampleTrans}"
                            </p>
                          </div>
                        </div>
                      )}

                      {/* TAB CONTENT 2: TRACKER SHOLAT */}
                      {activeShowcaseTab === 'tracker' && (
                        <div className="p-5 space-y-4">
                          <div className="flex items-center justify-between">
                            <h4 className="font-extrabold text-sm">Progres Pekanan</h4>
                            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                              88% Konsisten
                            </span>
                          </div>

                          {/* Weekly Bar Chart */}
                          <div
                            className={`p-4 rounded-2xl border ${
                              darkMode
                                ? 'bg-slate-900 border-slate-800'
                                : 'bg-white border-emerald-900/10'
                            }`}
                          >
                            <div className="flex items-end justify-between h-28 gap-2 pt-2">
                              {[
                                { day: 'Sen', val: 100 },
                                { day: 'Sel', val: 80 },
                                { day: 'Rab', val: 100 },
                                { day: 'Kam', val: 100 },
                                { day: 'Jum', val: 100 },
                                { day: 'Sab', val: 60 },
                                { day: 'Min', val: habitPercentage },
                              ].map((bar) => (
                                <div
                                  key={bar.day}
                                  className="flex-1 flex flex-col items-center gap-1.5"
                                >
                                  <div className="w-full h-20 bg-emerald-900/10 dark:bg-slate-800 rounded-lg flex items-end overflow-hidden">
                                    <div
                                      className="w-full bg-gradient-to-t from-emerald-700 to-amber-500 rounded-lg transition-all duration-500"
                                      style={{ height: `${bar.val}%` }}
                                    />
                                  </div>
                                  <span className="text-[10px] font-bold opacity-70">
                                    {bar.day}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Quick Habit Toggle Inside Phone */}
                          <div className="space-y-2">
                            <p className="text-xs font-bold opacity-75">Checklist Hari Ini:</p>
                            {dailyHabits.slice(0, 3).map((item) => (
                              <button
                                key={item.id}
                                onClick={() => toggleHabit(item.id)}
                                className={`w-full p-2.5 rounded-xl border text-xs font-semibold flex items-center justify-between ${
                                  darkMode
                                    ? 'bg-slate-900 border-slate-800'
                                    : 'bg-white border-emerald-900/10'
                                }`}
                              >
                                <span>{item.label}</span>
                                {item.done ? (
                                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                                ) : (
                                  <Circle className="w-4 h-4 opacity-40" />
                                )}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* TAB CONTENT 3: KALKULATOR ZAKAT REAL-TIME */}
                      {activeShowcaseTab === 'zakat' && (
                        <div className="p-5 space-y-4">
                          <div>
                            <h4 className="font-extrabold text-sm">
                              Kalkulator Zakat Penghasilan
                            </h4>
                            <p className="text-[11px] opacity-70">
                              Nishab bulanan: {formatRupiah(nishabBulanan)}
                            </p>
                          </div>

                          <div className="space-y-3">
                            <div>
                              <label className="block text-[11px] font-bold mb-1">
                                Penghasilan Bulanan (Rp)
                              </label>
                              <input
                                type="number"
                                min="0"
                                step="500000"
                                value={monthlyIncome}
                                onChange={(e) => setMonthlyIncome(e.target.value)}
                                className={`w-full px-3.5 py-2.5 rounded-xl border text-sm font-bold focus:outline-none focus:ring-2 focus:ring-amber-500 ${
                                  darkMode
                                    ? 'bg-slate-900 border-slate-700 text-white'
                                    : 'bg-white border-emerald-900/15 text-slate-900'
                                }`}
                              />
                            </div>

                            <div>
                              <label className="block text-[11px] font-bold mb-1">
                                Bonus / Penghasilan Lain (Rp)
                              </label>
                              <input
                                type="number"
                                min="0"
                                step="250000"
                                value={otherIncome}
                                onChange={(e) => setOtherIncome(e.target.value)}
                                className={`w-full px-3.5 py-2.5 rounded-xl border text-sm font-bold focus:outline-none focus:ring-2 focus:ring-amber-500 ${
                                  darkMode
                                    ? 'bg-slate-900 border-slate-700 text-white'
                                    : 'bg-white border-emerald-900/15 text-slate-900'
                                }`}
                              />
                            </div>
                          </div>

                          {/* Zakat Result Card */}
                          <div className="p-4 rounded-2xl bg-gradient-to-br from-[#064E3B] to-[#042F2E] text-white border border-amber-500/40">
                            <div className="flex items-center justify-between text-xs mb-1">
                              <span className="text-emerald-200">Status Kewajiban:</span>
                              <span
                                className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                                  wajibZakat
                                    ? 'bg-amber-500 text-slate-950'
                                    : 'bg-white/15 text-white'
                                }`}
                              >
                                {wajibZakat ? 'Wajib Zakat' : 'Belum Mencapai Nishab'}
                              </span>
                            </div>

                            <p className="text-[11px] text-emerald-200/80 mt-2">
                              Zakat 2,5% per Bulan:
                            </p>
                            <p className="text-2xl font-extrabold text-amber-400">
                              {formatRupiah(nilaiZakat)}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Phone Bottom Nav Simulation */}
                    <div
                      className={`px-6 py-3 border-t flex items-center justify-around text-[10px] font-bold ${
                        darkMode
                          ? 'bg-slate-950 border-slate-800 text-slate-400'
                          : 'bg-white border-slate-200 text-slate-500'
                      }`}
                    >
                      <button
                        onClick={() => setActiveShowcaseTab('quran')}
                        className={`flex flex-col items-center gap-1 ${
                          activeShowcaseTab === 'quran' ? 'text-emerald-600 dark:text-amber-400' : ''
                        }`}
                      >
                        <BookOpen className="w-4 h-4" />
                        <span>Qur’an</span>
                      </button>
                      <button
                        onClick={() => setActiveShowcaseTab('tracker')}
                        className={`flex flex-col items-center gap-1 ${
                          activeShowcaseTab === 'tracker' ? 'text-emerald-600 dark:text-amber-400' : ''
                        }`}
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Tracker</span>
                      </button>
                      <button
                        onClick={() => setActiveShowcaseTab('zakat')}
                        className={`flex flex-col items-center gap-1 ${
                          activeShowcaseTab === 'zakat' ? 'text-emerald-600 dark:text-amber-400' : ''
                        }`}
                      >
                        <Calculator className="w-4 h-4" />
                        <span>Zakat</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==========================================
            5. SOCIAL PROOF, STATISTIK DAMPAK & TESTIMONI
        ========================================== */}
        <section
          id="social-proof"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
        >
          {/* Impact Counters */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16">
            {[
              {
                value: '500K+',
                label: 'Pengguna Aktif Harian',
                sub: 'Tersebar di seluruh Indonesia & mancanegara',
                icon: Heart,
              },
              {
                value: '12 Juta+',
                label: 'Ayat Al-Qur’an Dibaca',
                sub: 'Setiap bulan melalui fitur tilawah & tadabbur',
                icon: BookOpen,
              },
              {
                value: '4.9 ★',
                label: 'Rating Kepuasan Umat',
                sub: 'Di App Store & Google Play Store',
                icon: Award,
              },
            ].map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div
                  key={idx}
                  className={`p-7 rounded-3xl border text-center transition-all hover:-translate-y-1 ${
                    darkMode
                      ? 'bg-slate-900/70 border-slate-800'
                      : 'bg-white border-emerald-900/10 shadow-sm'
                  }`}
                >
                  <div className="w-12 h-12 rounded-2xl bg-amber-500/15 text-amber-600 dark:text-amber-400 flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-6 h-6" />
                  </div>
                  <p className="text-3xl sm:text-4xl font-extrabold text-emerald-700 dark:text-emerald-400">
                    {stat.value}
                  </p>
                  <p className="font-bold text-base mt-1">{stat.label}</p>
                  <p className="text-xs opacity-65 mt-1">{stat.sub}</p>
                </div>
              );
            })}
          </div>

          {/* Testimonials */}
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-extrabold mb-3">
              Dipercaya oleh Ribuan Muslim & Asatidz
            </h2>
            <p className={darkMode ? 'text-slate-400' : 'text-slate-600'}>
              Cerita nyata bagaimana Aku Muslim membantu menjaga ritme ibadah di tengah kesibukan modern.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((item, idx) => (
              <div
                key={idx}
                className={`p-6 rounded-3xl border flex flex-col justify-between ${
                  darkMode
                    ? 'bg-slate-900/65 border-slate-800'
                    : 'bg-white border-emerald-900/10 shadow-sm'
                }`}
              >
                <div>
                  <div className="flex items-center gap-1 text-amber-500 mb-4">
                    {Array.from({ length: item.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-500" />
                    ))}
                  </div>
                  <p
                    className={`text-sm leading-relaxed mb-6 ${
                      darkMode ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    "{item.quote}"
                  </p>
                </div>
                <div className="pt-4 border-t border-slate-500/15">
                  <p className="font-bold text-sm">{item.name}</p>
                  <p className="text-xs opacity-65">{item.role}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ==========================================
            6. BANNER CTA PENUTUP
        ========================================== */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
          <div className="relative rounded-[2.5rem] p-8 sm:p-14 bg-gradient-to-br from-[#064E3B] via-[#042F2E] to-slate-950 text-white overflow-hidden border border-amber-500/35 shadow-2xl">
            <div className="absolute inset-0 text-amber-400/[0.07] pointer-events-none">
              <IslamicPatternSVG />
            </div>

            <div className="relative z-10 max-w-3xl mx-auto text-center">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-400/30 mb-6">
                <ShieldCheck className="w-4 h-4" />
                <span>100% Gratis • Bebas Iklan Mengganggu • Privasi Terjaga</span>
              </span>

              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-5">
                Mulai Perjalanan Hijrah & Produktivitas Ibadahmu Hari Ini
              </h2>

              <p className="text-emerald-100/85 text-base sm:text-lg mb-9 max-w-2xl mx-auto">
                Bergabung bersama ratusan ribu Muslim lainnya yang menjadikan teknologi sebagai jembatan menuju ketenangan hati dan kedisiplinan ibadah.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button
                  onClick={() => setDownloadModalOpen(true)}
                  className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-sm flex items-center justify-center gap-2.5 shadow-xl transition-all hover:-translate-y-0.5"
                >
                  <Download className="w-5 h-5" />
                  <span>Unduh untuk iOS & Android</span>
                </button>
                <button
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white/10 hover:bg-white/15 text-white font-bold text-sm border border-white/20 transition-all"
                >
                  Kembali ke Atas
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ==========================================
          7. FOOTER LENGKAP
      ========================================== */}
      <footer
        className={`border-t py-14 relative z-10 ${
          darkMode
            ? 'bg-[#060911] border-slate-800/80 text-slate-400'
            : 'bg-white border-emerald-900/10 text-slate-600'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-10 border-b border-slate-500/15">
            <div className="md:col-span-2 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#064E3B] to-[#042F2E] flex items-center justify-center border border-amber-500/30">
                  <Moon className="w-5 h-5 text-amber-400" />
                </div>
                <span
                  className={`text-xl font-extrabold ${
                    darkMode ? 'text-white' : 'text-slate-900'
                  }`}
                >
                  Aku <span className="text-emerald-600 dark:text-emerald-400">Muslim</span>
                </span>
              </div>
              <p className="text-sm max-w-md leading-relaxed">
                Platform gaya hidup Islami modern yang dirancang untuk mendampingi ibadah harian umat Muslim dengan teknologi yang estetis, cepat, dan terpercaya.
              </p>
            </div>

            <div>
              <h4
                className={`font-bold text-sm mb-4 ${
                  darkMode ? 'text-white' : 'text-slate-900'
                }`}
              >
                Fitur Platform
              </h4>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <button onClick={() => scrollToSection('hero-widgets')} className="hover:text-amber-500">
                    Jadwal Sholat & Adzan
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('bento-features')} className="hover:text-amber-500">
                    Al-Qur’an & Tajwid Warna
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('bento-features')} className="hover:text-amber-500">
                    Kompas Kiblat Presisi
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('app-showcase')} className="hover:text-amber-500">
                    Kalkulator Zakat Digital
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4
                className={`font-bold text-sm mb-4 ${
                  darkMode ? 'text-white' : 'text-slate-900'
                }`}
              >
                Informasi & Bantuan
              </h4>
              <ul className="space-y-2.5 text-sm">
                <li>Tentang Aku Muslim</li>
                <li>Metodologi Hisab & Kemenag</li>
                <li>Kebijakan Privasi</li>
                <li>Hubungi Tim Dakwah Digital</li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
            <p>© {new Date().getFullYear()} Aku Muslim Digital Indonesia. Seluruh hak cipta dilindungi.</p>
            <p className="font-medium text-emerald-700 dark:text-emerald-400">
              Dibangun dengan niat tulus untuk kemaslahatan umat.
            </p>
          </div>
        </div>
      </footer>

      {/* ==========================================
          MODAL UNDUH / PRATINJAU APLIKASI
      ========================================== */}
      {downloadModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm">
          <div
            className={`max-w-md w-full rounded-3xl p-7 border shadow-2xl relative ${
              darkMode
                ? 'bg-slate-900 border-slate-700 text-white'
                : 'bg-white border-emerald-900/15 text-slate-900'
            }`}
          >
            <button
              onClick={() => setDownloadModalOpen(false)}
              aria-label="Tutup Modal"
              className="absolute top-5 right-5 p-2 rounded-xl hover:bg-slate-500/10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#064E3B] to-[#042F2E] text-amber-400 flex items-center justify-center mb-5 border border-amber-500/30">
              <Moon className="w-7 h-7" />
            </div>

            <h3 className="text-2xl font-extrabold mb-2">
              Mulai Gunakan Aku Muslim
            </h3>
            <p
              className={`text-sm mb-6 leading-relaxed ${
                darkMode ? 'text-slate-300' : 'text-slate-600'
              }`}
            >
              Pilih platform perangkat Anda untuk mengunduh aplikasi <strong>Aku Muslim v2.4</strong> secara gratis tanpa iklan.
            </p>

            <div className="space-y-3">
              <button
                onClick={() => setDownloadModalOpen(false)}
                className="w-full py-3.5 px-5 rounded-2xl bg-emerald-800 hover:bg-emerald-700 text-white font-bold text-sm flex items-center justify-between transition-colors"
              >
                <span>Unduh di Google Play Store (Android)</span>
                <Download className="w-4 h-4 text-amber-400" />
              </button>
              <button
                onClick={() => setDownloadModalOpen(false)}
                className="w-full py-3.5 px-5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white border border-slate-700 font-bold text-sm flex items-center justify-between transition-colors"
              >
                <span>Unduh di Apple App Store (iOS)</span>
                <Download className="w-4 h-4 text-amber-400" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}