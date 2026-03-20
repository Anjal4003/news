'use client';

import { useState, useEffect, useRef, useCallback } from "react";

// ── Lucide-style SVG icon components ──────────────────────────────────────────
const SearchIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
  </svg>
);
const CameraIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/>
    <circle cx="12" cy="13" r="3"/>
  </svg>
);
const ClockIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
  </svg>
);
const TrendingIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>
  </svg>
);
const ZapIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
  </svg>
);
const PlusIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
  </svg>
);
const XIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);
const GlobeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/>
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
  </svg>
);
const MailIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
    <polyline points="22,6 12,13 2,6"/>
  </svg>
);
const FacebookIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);
const TwitterIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/>
  </svg>
);
const YoutubeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/>
    <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white"/>
  </svg>
);

// ── Seed data ──────────────────────────────────────────────────────────────────
const SEED_NEWS = [
  {
    id: 1, title: "प्रधानमन्त्रीले संसदमा विश्वासको मत लिए, सरकार बहुमतमा",
    titleEn: "Prime Minister Wins Confidence Vote, Government Secures Majority",
    category: "Politics", content: "काठमाडौं — प्रतिनिधिसभामा आज बहुमतको मत प्राप्त गर्दै सरकारले आफ्नो स्थिरता प्रमाणित गरेको छ। संसदमा भएको मतदानमा सरकारले २७३ मत प्राप्त गर्न सफल भयो।",
    image: "https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?w=1200&q=80",
    author: "Ramesh Sharma", time: "2 घण्टा अघि", views: "45.2K", breaking: true,
    createdAt: Date.now() - 7200000
  },
  {
    id: 2, title: "नेपालको GDP वृद्धिदर ५.८ प्रतिशत पुग्यो",
    titleEn: "Nepal's GDP Growth Rate Reaches 5.8 Percent",
    category: "Economy", content: "केन्द्रीय बैंकका अनुसार चालु आर्थिक वर्षमा नेपालको कुल गार्हस्थ उत्पादन ५.८ प्रतिशतले बढेको छ। पर्यटन र विप्रेषणमा आएको उछालले अर्थतन्त्रलाई टेवा पुर्‍याएको विज्ञहरूको भनाइ छ।",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80",
    author: "Sita Paudel", time: "४ घण्टा अघि", views: "28.1K", breaking: false,
    createdAt: Date.now() - 14400000
  },
  {
    id: 3, title: "राष्ट्रिय क्रिकेट टोली एसिया कपमा छनोट",
    titleEn: "National Cricket Team Qualifies for Asia Cup",
    category: "Sports", content: "नेपाली क्रिकेट टोलीले आज अफगानिस्तानलाई हराउँदै एसिया कपको मुख्य चरणमा प्रवेश गर्‍यो। यो नेपाली क्रिकेटको इतिहासमा एउटा ऐतिहासिक क्षण हो।",
    image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=800&q=80",
    author: "Bikram Thapa", time: "६ घण्टा अघि", views: "62.4K", breaking: false,
    createdAt: Date.now() - 21600000
  },
  {
    id: 4, title: "काठमाडौंमा नयाँ मेट्रो रेल परियोजना सुरु",
    titleEn: "New Metro Rail Project Begins in Kathmandu",
    category: "Tech", content: "काठमाडौं महानगरपालिकाले सहरी यातायातलाई सुधार गर्न मेट्रो रेल परियोजनाको भूमिपूजन गरेको छ। यो परियोजना २०२८ सम्म सम्पन्न हुने अनुमान छ।",
    image: "https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=800&q=80",
    author: "Anita KC", time: "८ घण्टा अघि", views: "19.7K", breaking: false,
    createdAt: Date.now() - 28800000
  },
  {
    id: 5, title: "हिमालयन फिल्म फेस्टिभलमा नेपाली चलचित्रले पुरस्कार जित्यो",
    titleEn: "Nepali Film Wins Award at Himalayan Film Festival",
    category: "Entertainment", content: "काठमाडौंमा आयोजित हिमालयन फिल्म फेस्टिभलमा 'माटोको माया' चलचित्रले उत्कृष्ट निर्देशकको पुरस्कार जित्यो। यस चलचित्रले आफ्नो सशक्त कथाले दर्शकको मन जित्न सफल भएको छ।",
    image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&q=80",
    author: "Priya Maharjan", time: "१० घण्टा अघि", views: "34.8K", breaking: false,
    createdAt: Date.now() - 36000000
  },
  {
    id: 6, title: "सगरमाथामा नयाँ आरोहण मार्ग पत्ता लाग्यो",
    titleEn: "New Climbing Route Discovered on Mount Everest",
    category: "World", content: "एउटा अन्तर्राष्ट्रिय पर्वतारोहण टोलीले सगरमाथाको उत्तर–पूर्वी ढाँडमा एउटा नयाँ आरोहण मार्ग पत्ता लगाएको छ। यो मार्ग पारम्परिक मार्गभन्दा बढी सुरक्षित मानिन्छ।",
    image: "https://images.unsplash.com/photo-1609220136736-443140cffec6?w=800&q=80",
    author: "Tenzing Gurung", time: "१ दिन अघि", views: "87.3K", breaking: false,
    createdAt: Date.now() - 86400000
  },
];

const CATEGORIES = ["All", "Politics", "Economy", "Sports", "Tech", "Entertainment", "World", "Health"];
const CATEGORY_NP: Record<string, string> = {
  All: "सबै", Politics: "राजनीति", Economy: "अर्थतन्त्र", Sports: "खेलकुद",
  Tech: "प्रविधि", Entertainment: "मनोरञ्जन", World: "विश्व", Health: "स्वास्थ्य"
};
const BREAKING_TICKER = [
  "प्रधानमन्त्रीले संसदमा विश्वासको मत लिए",
  "नेपालको GDP वृद्धिदर ५.८ प्रतिशत",
  "राष्ट्रिय क्रिकेट टोली एसिया कपमा",
  "काठमाडौंमा नयाँ मेट्रो रेल परियोजना",
  "सगरमाथामा नयाँ आरोहण मार्ग पत्ता",
];

const CLOUDINARY_CLOUD = "your_cloud_name";
const UPLOAD_PRESET = "news_upload";

// ── Utility ────────────────────────────────────────────────────────────────────
function formatTime(ts: number) {
  const diff = Date.now() - ts;
  const m = Math.floor(diff / 60000);
  if (m < 60) return `${m} मिनेट अघि`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h} घण्टा अघि`;
  return `${Math.floor(h / 24)} दिन अघि`;
}

interface NewsItem {
  id: number;
  title: string;
  titleEn: string;
  category: string;
  content: string;
  image: string;
  author: string;
  time: string;
  views: string;
  breaking: boolean;
  createdAt: number;
}

// ═══════════════════════════════════════════════════════════════════════════════
export default function NewsNepal() {
  const [news, setNews] = useState<NewsItem[]>(SEED_NEWS);
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [showCreator, setShowCreator] = useState(false);

  // Creator form state
  const [form, setForm] = useState({ title: "", titleEn: "", category: "Politics", content: "", image: "" });
  const [publishing, setPublishing] = useState(false);
  const [publishSuccess, setPublishSuccess] = useState(false);
  const [emailInput, setEmailInput] = useState("");
  const [emailSent, setEmailSent] = useState(false);

  const tickerRef = useRef<HTMLDivElement>(null);

  // Filter news
  const filteredNews = news.filter(item => {
    const catMatch = activeCategory === "All" || item.category === activeCategory;
    const searchMatch = !searchQuery ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.titleEn.toLowerCase().includes(searchQuery.toLowerCase());
    return catMatch && searchMatch;
  });

  const heroItem = filteredNews[0];
  const gridItems = filteredNews.slice(1);

  // Cloudinary upload
  const openUploadWidget = useCallback(() => {
    if (typeof window === "undefined") return;
    const w = window as any;
    if (!w.cloudinary) {
      alert("Cloudinary widget not loaded. Using placeholder image.");
      setForm(f => ({ ...f, image: `https://images.unsplash.com/photo-${Math.floor(Math.random() * 9000000) + 1000000}?w=800&q=80` }));
      return;
    }
    const widget = w.cloudinary.createUploadWidget(
      { cloudName: CLOUDINARY_CLOUD, uploadPreset: UPLOAD_PRESET, sources: ["local", "url", "camera"], multiple: false },
      (error: any, result: any) => {
        if (!error && result?.event === "success") {
          setForm(f => ({ ...f, image: result.info.secure_url }));
        }
      }
    );
    widget.open();
  }, []);

  const handlePublish = () => {
    if (!form.title || !form.content) return;
    setPublishing(true);
    setTimeout(() => {
      const newItem: NewsItem = {
        id: Date.now(),
        title: form.title,
        titleEn: form.titleEn || form.title,
        category: form.category,
        content: form.content,
        image: form.image || `https://images.unsplash.com/photo-1585829365295-ab7cd400c167?w=1200&q=80`,
        author: "News Nepal Desk",
        time: "अहिले",
        views: "0",
        breaking: false,
        createdAt: Date.now(),
      };
      setNews(prev => [newItem, ...prev]);
      setForm({ title: "", titleEn: "", category: "Politics", content: "", image: "" });
      setPublishing(false);
      setPublishSuccess(true);
      setTimeout(() => setPublishSuccess(false), 3000);
    }, 800);
  };

  const handleNewsletter = () => {
    if (!emailInput) return;
    setEmailSent(true);
    setTimeout(() => setEmailSent(false), 3000);
    setEmailInput("");
  };

  return (
    <div style={{ fontFamily: "'Georgia', 'Times New Roman', serif", background: "#F8F9FA", minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700;800;900&family=Source+Sans+3:wght@300;400;500;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        :root {
          --deep-blue: #002B5B;
          --crimson: #CC0000;
          --offwhite: #F8F9FA;
          --gold: #C9A84C;
          --dark: #1a1a2e;
          --muted: #6B7280;
        }
        body { font-family: 'Source Sans 3', sans-serif; }
        .serif { font-family: 'Playfair Display', Georgia, serif; }
        .sans { font-family: 'Source Sans 3', sans-serif; }

        /* Ticker */
        @keyframes ticker {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
        .ticker-text { animation: ticker 28s linear infinite; white-space: nowrap; }

        /* Hover effects */
        .news-card:hover .news-image { transform: scale(1.05); }
        .news-image { transition: transform 0.4s ease; }
        .news-card:hover .headline-hover { color: var(--crimson) !important; }
        .headline-hover { transition: color 0.2s ease; }

        /* Hero overlay */
        .hero-overlay {
          background: linear-gradient(to top, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.5) 50%, rgba(0,0,0,0.1) 100%);
        }

        /* Category pill active */
        .cat-pill.active { background: var(--crimson); color: white; }
        .cat-pill { transition: all 0.2s; }
        .cat-pill:hover { background: var(--crimson); color: white; }

        /* Creator form */
        .creator-input {
          width: 100%; padding: 8px 12px; border: 1px solid #ddd;
          border-radius: 4px; font-size: 14px; font-family: 'Source Sans 3', sans-serif;
          background: white; color: #1a1a2e; outline: none;
          transition: border-color 0.2s;
        }
        .creator-input:focus { border-color: var(--deep-blue); }

        /* Pulse animation */
        @keyframes pulse { 0%,100%{ opacity:1; } 50%{ opacity:0.5; } }
        .pulse { animation: pulse 1.5s infinite; }

        /* Fade in */
        @keyframes fadeIn { from{opacity:0;transform:translateY(12px);} to{opacity:1;transform:translateY(0);} }
        .fade-in { animation: fadeIn 0.4s ease; }

        /* Scrollbar */
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #f0f0f0; }
        ::-webkit-scrollbar-thumb { background: var(--deep-blue); border-radius: 3px; }

        @media(max-width:768px){
          .main-grid { flex-direction: column !important; }
          .sidebar { order: 2; }
          .content-area { order: 1; }
        }
      `}</style>

      {/* ── Cloudinary Script ── */}
      <script src="https://widget.cloudinary.com/v2.0/global/all.js" async />

      {/* ════════════════════ HEADER ════════════════════ */}
      <header>
        {/* Breaking News Ticker */}
        <div style={{ background: var_crimson, padding: "7px 0", overflow: "hidden", position: "relative" }}>
          <div style={{ display: "flex", alignItems: "center" }}>
            <div style={{
              background: "#fff", color: var_crimson, padding: "2px 14px",
              fontFamily: "'Source Sans 3',sans-serif", fontWeight: 700, fontSize: 12,
              letterSpacing: 1, textTransform: "uppercase", flexShrink: 0, zIndex: 2,
              display: "flex", alignItems: "center", gap: 6
            }}>
              <ZapIcon />
              <span>ब्रेकिङ</span>
            </div>
            <div style={{ overflow: "hidden", flex: 1 }}>
              <div className="ticker-text" style={{ color: "white", fontSize: 13, fontFamily: "'Source Sans 3',sans-serif", paddingLeft: 16 }}>
                {BREAKING_TICKER.join("  •  ")}  •  {news.filter(n => n.breaking || n.createdAt > Date.now() - 10800000).map(n => n.title).join("  •  ")}
              </div>
            </div>
          </div>
        </div>

        {/* Top Bar - Date & Social */}
        <div style={{ background: var_deepblue, padding: "6px 0" }}>
          <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ color: "rgba(255,255,255,0.7)", fontSize: 12, fontFamily: "sans-serif" }}>
              {new Date().toLocaleDateString("ne-NP", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
            </span>
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
              {[FacebookIcon, TwitterIcon, YoutubeIcon].map((Icon, i) => (
                <button key={i} style={{ background: "rgba(255,255,255,0.15)", border: "none", borderRadius: 4, padding: "4px 8px", color: "white", cursor: "pointer" }}>
                  <Icon />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Main Header */}
        <div style={{ background: "white", borderBottom: `3px solid ${var_crimson}`, padding: "16px 0" }}>
          <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 20px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
            {/* Logo */}
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{
                width: 48, height: 48, background: var_deepblue, borderRadius: 4,
                display: "flex", alignItems: "center", justifyContent: "center",
                border: `2px solid ${var_crimson}`, flexShrink: 0
              }}>
                <span style={{ color: "white", fontFamily: "'Playfair Display',serif", fontWeight: 900, fontSize: 22, lineHeight: 1 }}>N</span>
              </div>
              <div>
                <h1 className="serif" style={{ fontSize: 32, fontWeight: 900, color: var_deepblue, lineHeight: 1, letterSpacing: -1 }}>
                  News <span style={{ color: var_crimson }}>Nepal</span>
                </h1>
                <p style={{ fontSize: 11, color: "#888", fontFamily: "sans-serif", letterSpacing: 2, textTransform: "uppercase" }}>
                  सत्य • निष्पक्ष • तत्काल
                </p>
              </div>
            </div>

            {/* Search */}
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              {isSearchOpen && (
                <input
                  className="creator-input fade-in"
                  autoFocus
                  placeholder="खबर खोज्नुहोस्..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  style={{ width: 220 }}
                />
              )}
              <button
                onClick={() => { setIsSearchOpen(v => !v); if (isSearchOpen) setSearchQuery(""); }}
                style={{ background: isSearchOpen ? var_crimson : var_deepblue, border: "none", borderRadius: 4, padding: "8px 12px", color: "white", cursor: "pointer" }}
              >
                {isSearchOpen ? <XIcon /> : <SearchIcon />}
              </button>
              <button
                onClick={() => setShowCreator(v => !v)}
                style={{
                  background: var_crimson, border: "none", borderRadius: 4, padding: "8px 16px",
                  color: "white", cursor: "pointer", display: "flex", alignItems: "center", gap: 6,
                  fontFamily: "sans-serif", fontSize: 13, fontWeight: 600
                }}
              >
                <PlusIcon /> <span style={{ whiteSpace: "nowrap" }}>नयाँ खबर</span>
              </button>
            </div>
          </div>
        </div>

        {/* Category Nav */}
        <nav style={{ background: var_deepblue, padding: "0" }}>
          <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 20px", display: "flex", overflowX: "auto", gap: 2 }}>
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`cat-pill ${activeCategory === cat ? "active" : ""}`}
                style={{
                  padding: "10px 18px", border: "none", background: "transparent",
                  color: "rgba(255,255,255,0.85)", cursor: "pointer", fontSize: 13,
                  fontFamily: "'Source Sans 3',sans-serif", fontWeight: 600,
                  whiteSpace: "nowrap", borderBottom: activeCategory === cat ? `2px solid ${var_crimson}` : "2px solid transparent"
                }}
              >
                {CATEGORY_NP[cat] || cat}
              </button>
            ))}
          </div>
        </nav>
      </header>

      {/* ════════════════════ MAIN ════════════════════ */}
      <main style={{ maxWidth: 1280, margin: "0 auto", padding: "24px 20px" }}>
        {searchQuery && (
          <div style={{ marginBottom: 16, fontFamily: "sans-serif", fontSize: 14, color: var_muted }}>
            "<strong>{searchQuery}</strong>" को लागि {filteredNews.length} नतिजा फेला पर्‍यो
          </div>
        )}

        <div className="main-grid" style={{ display: "flex", gap: 28, alignItems: "flex-start" }}>

          {/* ── CONTENT AREA (8 cols) ── */}
          <div className="content-area" style={{ flex: "1 1 0", minWidth: 0 }}>

            {/* HERO */}
            {heroItem && (
              <div className="news-card fade-in" style={{
                position: "relative", borderRadius: 8, overflow: "hidden",
                height: 480, marginBottom: 28, cursor: "pointer",
                boxShadow: "0 8px 40px rgba(0,43,91,0.18)"
              }}>
                <img
                  className="news-image"
                  src={heroItem.image}
                  alt={heroItem.titleEn}
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                  onError={e => { (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1585829365295-ab7cd400c167?w=1200&q=80"; }}
                />
                <div className="hero-overlay" style={{ position: "absolute", inset: 0 }} />

                {/* Category badge */}
                <div style={{ position: "absolute", top: 16, left: 16 }}>
                  <span style={{
                    background: var_crimson, color: "white", padding: "4px 12px",
                    fontSize: 11, fontFamily: "sans-serif", fontWeight: 700,
                    letterSpacing: 1.5, textTransform: "uppercase", borderRadius: 2
                  }}>{CATEGORY_NP[heroItem.category] || heroItem.category}</span>
                  {(heroItem.breaking || heroItem.createdAt > Date.now() - 3600000) && (
                    <span style={{
                      background: "#FF4500", color: "white", padding: "4px 10px",
                      fontSize: 11, fontFamily: "sans-serif", fontWeight: 700,
                      letterSpacing: 1, textTransform: "uppercase", borderRadius: 2, marginLeft: 6
                    }} className="pulse">● लाइभ</span>
                  )}
                </div>

                {/* Content */}
                <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "28px 28px 24px" }}>
                  <h2 className="serif headline-hover" style={{
                    color: "white", fontSize: "clamp(22px, 3.2vw, 34px)",
                    fontWeight: 800, lineHeight: 1.25, marginBottom: 12,
                    textShadow: "0 2px 8px rgba(0,0,0,0.4)"
                  }}>{heroItem.title}</h2>
                  <p style={{ color: "rgba(255,255,255,0.82)", fontSize: 14, fontFamily: "sans-serif", marginBottom: 14, lineHeight: 1.6, maxWidth: 680 }}>
                    {heroItem.content.slice(0, 160)}...
                  </p>
                  <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                    <span style={{ color: "rgba(255,255,255,0.7)", fontSize: 12, fontFamily: "sans-serif", display: "flex", alignItems: "center", gap: 4 }}>
                      <ClockIcon /> {heroItem.time}
                    </span>
                    <span style={{ color: "rgba(255,255,255,0.7)", fontSize: 12, fontFamily: "sans-serif" }}>
                      👁 {heroItem.views} पाठक
                    </span>
                    <span style={{ color: var_gold, fontSize: 12, fontFamily: "sans-serif", fontWeight: 600 }}>
                      — {heroItem.author}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Section heading */}
            {gridItems.length > 0 && (
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
                <div style={{ width: 4, height: 24, background: var_crimson, borderRadius: 2 }} />
                <h3 className="serif" style={{ fontSize: 18, fontWeight: 700, color: var_deepblue }}>
                  {activeCategory === "All" ? "ताजा खबर" : CATEGORY_NP[activeCategory]}
                </h3>
              </div>
            )}

            {/* Grid */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 20 }}>
              {gridItems.map(item => (
                <article key={item.id} className="news-card fade-in" style={{
                  background: "white", borderRadius: 6, overflow: "hidden",
                  boxShadow: "0 2px 12px rgba(0,43,91,0.08)", cursor: "pointer",
                  border: "1px solid #eee", transition: "box-shadow 0.3s, transform 0.3s"
                }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 32px rgba(0,43,91,0.16)";
                    (e.currentTarget as HTMLElement).style.transform = "translateY(-3px)";
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLElement).style.boxShadow = "0 2px 12px rgba(0,43,91,0.08)";
                    (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                  }}
                >
                  <div style={{ overflow: "hidden", height: 180 }}>
                    <img
                      className="news-image"
                      src={item.image}
                      alt={item.titleEn}
                      style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                      onError={e => { (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1585829365295-ab7cd400c167?w=800&q=80"; }}
                    />
                  </div>
                  <div style={{ padding: "14px 16px 16px" }}>
                    <div style={{ marginBottom: 8 }}>
                      <span style={{
                        background: "#EEF2FF", color: var_deepblue, padding: "2px 8px",
                        fontSize: 11, fontFamily: "sans-serif", fontWeight: 700,
                        letterSpacing: 1, borderRadius: 2, textTransform: "uppercase"
                      }}>{CATEGORY_NP[item.category] || item.category}</span>
                    </div>
                    <h3 className="serif headline-hover" style={{
                      fontSize: 16, fontWeight: 700, color: "#1a1a2e",
                      lineHeight: 1.35, marginBottom: 10
                    }}>{item.title}</h3>
                    <p style={{ color: var_muted, fontSize: 13, fontFamily: "sans-serif", lineHeight: 1.55, marginBottom: 12 }}>
                      {item.content.slice(0, 100)}...
                    </p>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid #f0f0f0", paddingTop: 10 }}>
                      <span style={{ color: var_muted, fontSize: 12, fontFamily: "sans-serif", display: "flex", alignItems: "center", gap: 4 }}>
                        <ClockIcon /> {item.time}
                      </span>
                      <span style={{ color: var_muted, fontSize: 12, fontFamily: "sans-serif" }}>👁 {item.views}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {filteredNews.length === 0 && (
              <div style={{ textAlign: "center", padding: "60px 0", color: var_muted }}>
                <div style={{ fontSize: 48, marginBottom: 12 }}>🔍</div>
                <p style={{ fontFamily: "sans-serif", fontSize: 16 }}>कुनै खबर फेला परेन</p>
              </div>
            )}
          </div>

          {/* ── SIDEBAR (4 cols) ── */}
          <div className="sidebar" style={{ width: 340, flexShrink: 0 }}>

            {/* ─ Creator Studio ─ */}
            <div style={{
              background: "white", borderRadius: 8, overflow: "hidden",
              boxShadow: "0 2px 16px rgba(0,43,91,0.1)", marginBottom: 24,
              border: `2px solid ${var_deepblue}`
            }}>
              <div style={{
                background: var_deepblue, padding: "14px 18px",
                display: "flex", alignItems: "center", justifyContent: "space-between"
              }}>
                <h3 style={{ color: "white", fontSize: 15, fontFamily: "sans-serif", fontWeight: 700, display: "flex", alignItems: "center", gap: 8 }}>
                  <CameraIcon /> क्रिएटर स्टुडियो
                </h3>
                <button
                  onClick={() => setShowCreator(v => !v)}
                  style={{ background: "rgba(255,255,255,0.2)", border: "none", borderRadius: 4, padding: "4px 8px", color: "white", cursor: "pointer" }}
                >
                  {showCreator ? <XIcon /> : <PlusIcon />}
                </button>
              </div>

              {showCreator && (
                <div className="fade-in" style={{ padding: "16px" }}>
                  {publishSuccess && (
                    <div style={{ background: "#D1FAE5", color: "#065F46", padding: "10px 14px", borderRadius: 6, marginBottom: 12, fontSize: 13, fontFamily: "sans-serif" }}>
                      ✅ खबर सफलतापूर्वक प्रकाशित भयो!
                    </div>
                  )}

                  <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                    <div>
                      <label style={{ fontSize: 12, fontFamily: "sans-serif", color: var_muted, fontWeight: 600, display: "block", marginBottom: 4 }}>शीर्षक (नेपाली) *</label>
                      <textarea
                        className="creator-input"
                        rows={2}
                        placeholder="खबरको शीर्षक लेख्नुहोस्..."
                        value={form.title}
                        onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
                        style={{ resize: "vertical" }}
                      />
                    </div>
                    <div>
                      <label style={{ fontSize: 12, fontFamily: "sans-serif", color: var_muted, fontWeight: 600, display: "block", marginBottom: 4 }}>Title (English)</label>
                      <input className="creator-input" placeholder="English title..." value={form.titleEn} onChange={e => setForm(f => ({ ...f, titleEn: e.target.value }))} />
                    </div>
                    <div>
                      <label style={{ fontSize: 12, fontFamily: "sans-serif", color: var_muted, fontWeight: 600, display: "block", marginBottom: 4 }}>विभाग</label>
                      <select className="creator-input" value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}>
                        {CATEGORIES.filter(c => c !== "All").map(c => (
                          <option key={c} value={c}>{CATEGORY_NP[c] || c}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label style={{ fontSize: 12, fontFamily: "sans-serif", color: var_muted, fontWeight: 600, display: "block", marginBottom: 4 }}>सामग्री *</label>
                      <textarea
                        className="creator-input"
                        rows={4}
                        placeholder="खबरको विवरण लेख्नुहोस्..."
                        value={form.content}
                        onChange={e => setForm(f => ({ ...f, content: e.target.value }))}
                        style={{ resize: "vertical" }}
                      />
                    </div>

                    {/* Image Upload */}
                    <div>
                      <label style={{ fontSize: 12, fontFamily: "sans-serif", color: var_muted, fontWeight: 600, display: "block", marginBottom: 4 }}>तस्वीर</label>
                      {form.image ? (
                        <div style={{ position: "relative" }}>
                          <img src={form.image} alt="preview" style={{ width: "100%", height: 120, objectFit: "cover", borderRadius: 4 }} />
                          <button
                            onClick={() => setForm(f => ({ ...f, image: "" }))}
                            style={{ position: "absolute", top: 6, right: 6, background: "rgba(0,0,0,0.6)", border: "none", borderRadius: "50%", width: 24, height: 24, cursor: "pointer", color: "white", display: "flex", alignItems: "center", justifyContent: "center" }}
                          ><XIcon /></button>
                        </div>
                      ) : (
                        <button
                          onClick={openUploadWidget}
                          style={{
                            width: "100%", padding: "24px", border: `2px dashed #ccc`,
                            borderRadius: 6, background: "#fafafa", cursor: "pointer",
                            display: "flex", flexDirection: "column", alignItems: "center", gap: 6, color: var_muted
                          }}
                        >
                          <CameraIcon />
                          <span style={{ fontSize: 12, fontFamily: "sans-serif" }}>तस्वीर अपलोड गर्नुहोस्</span>
                        </button>
                      )}
                    </div>

                    <button
                      onClick={handlePublish}
                      disabled={!form.title || !form.content || publishing}
                      style={{
                        width: "100%", padding: "11px", background: (!form.title || !form.content) ? "#ccc" : var_crimson,
                        border: "none", borderRadius: 6, color: "white", cursor: (!form.title || !form.content) ? "not-allowed" : "pointer",
                        fontSize: 14, fontFamily: "sans-serif", fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", gap: 8
                      }}
                    >
                      {publishing ? <span className="pulse">प्रकाशित हुँदैछ...</span> : "🚀 प्रकाशित गर्नुहोस्"}
                    </button>
                  </div>
                </div>
              )}

              {!showCreator && (
                <div style={{ padding: "12px 16px" }}>
                  <p style={{ fontSize: 13, color: var_muted, fontFamily: "sans-serif" }}>नयाँ खबर थप्न माथिको बटन थिच्नुहोस्</p>
                </div>
              )}
            </div>

            {/* ─ Trending ─ */}
            <div style={{ background: "white", borderRadius: 8, overflow: "hidden", boxShadow: "0 2px 16px rgba(0,43,91,0.08)", marginBottom: 24 }}>
              <div style={{ background: var_deepblue, padding: "12px 18px", display: "flex", alignItems: "center", gap: 8 }}>
                <TrendingIcon />
                <h3 style={{ color: "white", fontSize: 14, fontFamily: "sans-serif", fontWeight: 700 }}>ट्रेन्डिङ खबर</h3>
              </div>
              <div style={{ padding: "8px 0" }}>
                {[...news].sort((a, b) => parseFloat(b.views) - parseFloat(a.views)).slice(0, 6).map((item, i) => (
                  <div key={item.id} style={{
                    display: "flex", gap: 12, padding: "12px 16px", borderBottom: "1px solid #f5f5f5",
                    cursor: "pointer", transition: "background 0.2s"
                  }}
                    onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = "#fafafa"}
                    onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = "white"}
                  >
                    <span style={{
                      fontSize: 22, fontWeight: 900, color: i < 3 ? var_crimson : "#ddd",
                      fontFamily: "'Playfair Display',serif", lineHeight: 1, flexShrink: 0, width: 28
                    }}>{i + 1}</span>
                    <div style={{ flex: 1 }}>
                      <p className="headline-hover" style={{ fontSize: 13, fontWeight: 600, color: "#1a1a2e", lineHeight: 1.35, fontFamily: "sans-serif", marginBottom: 4 }}>
                        {item.title.slice(0, 70)}{item.title.length > 70 ? "..." : ""}
                      </p>
                      <span style={{ fontSize: 11, color: var_muted, fontFamily: "sans-serif", display: "flex", alignItems: "center", gap: 4 }}>
                        <ClockIcon /> {item.time}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* ─ Category breakdown ─ */}
            <div style={{ background: "white", borderRadius: 8, overflow: "hidden", boxShadow: "0 2px 16px rgba(0,43,91,0.08)" }}>
              <div style={{ background: var_deepblue, padding: "12px 18px" }}>
                <h3 style={{ color: "white", fontSize: 14, fontFamily: "sans-serif", fontWeight: 700 }}>श्रेणीहरू</h3>
              </div>
              <div style={{ padding: "12px 16px", display: "flex", flexWrap: "wrap", gap: 8 }}>
                {CATEGORIES.filter(c => c !== "All").map(cat => {
                  const count = news.filter(n => n.category === cat).length;
                  return (
                    <button
                      key={cat}
                      onClick={() => setActiveCategory(cat)}
                      style={{
                        padding: "6px 14px", border: "1px solid #ddd", borderRadius: 20,
                        background: activeCategory === cat ? var_deepblue : "white",
                        color: activeCategory === cat ? "white" : "#555",
                        cursor: "pointer", fontSize: 12, fontFamily: "sans-serif",
                        display: "flex", alignItems: "center", gap: 6, transition: "all 0.2s"
                      }}
                    >
                      {CATEGORY_NP[cat]} <span style={{ background: activeCategory === cat ? "rgba(255,255,255,0.25)" : "#eee", padding: "1px 6px", borderRadius: 10, fontSize: 11 }}>{count}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* ════════════════════ FOOTER ════════════════════ */}
      <footer style={{ background: var_deepblue, marginTop: 40 }}>
        {/* Newsletter */}
        <div style={{ borderBottom: "1px solid rgba(255,255,255,0.1)", padding: "36px 20px" }}>
          <div style={{ maxWidth: 600, margin: "0 auto", textAlign: "center" }}>
            <h3 className="serif" style={{ color: "white", fontSize: 24, marginBottom: 8 }}>न्यूजलेटरमा सदस्य बन्नुहोस्</h3>
            <p style={{ color: "rgba(255,255,255,0.65)", fontSize: 14, fontFamily: "sans-serif", marginBottom: 20 }}>
              हरेक दिनको महत्वपूर्ण खबर सोझै आफ्नो इमेलमा पाउनुहोस्
            </p>
            {emailSent ? (
              <div style={{ background: "rgba(255,255,255,0.1)", color: "#86EFAC", padding: "12px 24px", borderRadius: 6, fontFamily: "sans-serif", fontSize: 14 }}>
                ✅ धन्यवाद! तपाईंको इमेल दर्ता भयो।
              </div>
            ) : (
              <div style={{ display: "flex", gap: 8, maxWidth: 420, margin: "0 auto" }}>
                <input
                  style={{
                    flex: 1, padding: "11px 16px", border: "1px solid rgba(255,255,255,0.2)",
                    borderRadius: 6, background: "rgba(255,255,255,0.08)", color: "white",
                    fontSize: 14, fontFamily: "sans-serif", outline: "none"
                  }}
                  placeholder="तपाईंको इमेल"
                  value={emailInput}
                  onChange={e => setEmailInput(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && handleNewsletter()}
                />
                <button
                  onClick={handleNewsletter}
                  style={{
                    padding: "11px 20px", background: var_crimson, border: "none",
                    borderRadius: 6, color: "white", cursor: "pointer",
                    fontSize: 14, fontFamily: "sans-serif", fontWeight: 700,
                    display: "flex", alignItems: "center", gap: 6
                  }}
                >
                  <MailIcon /> सदस्य बन्नुहोस्
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Footer grid */}
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "40px 20px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 32, marginBottom: 32 }}>
            {/* Brand */}
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
                <div style={{ width: 40, height: 40, background: var_crimson, borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ color: "white", fontFamily: "'Playfair Display',serif", fontWeight: 900, fontSize: 20 }}>N</span>
                </div>
                <span className="serif" style={{ color: "white", fontSize: 22, fontWeight: 800 }}>News Nepal</span>
              </div>
              <p style={{ color: "rgba(255,255,255,0.55)", fontSize: 13, fontFamily: "sans-serif", lineHeight: 1.65, marginBottom: 16 }}>
                नेपालको विश्वसनीय र निष्पक्ष डिजिटल समाचार माध्यम। सत्य, तथ्य र निष्पक्षतामा आधारित पत्रकारिता।
              </p>
              <div style={{ display: "flex", gap: 8 }}>
                {[FacebookIcon, TwitterIcon, YoutubeIcon, GlobeIcon].map((Icon, i) => (
                  <button key={i} style={{ background: "rgba(255,255,255,0.1)", border: "none", borderRadius: 4, padding: "7px 9px", color: "white", cursor: "pointer", transition: "background 0.2s" }}
                    onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = var_crimson}
                    onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.1)"}
                  >
                    <Icon />
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 style={{ color: "white", fontSize: 14, fontFamily: "sans-serif", fontWeight: 700, marginBottom: 14, textTransform: "uppercase", letterSpacing: 1 }}>
                <span style={{ borderBottom: `2px solid ${var_crimson}`, paddingBottom: 4 }}>विभागहरू</span>
              </h4>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 8 }}>
                {CATEGORIES.filter(c => c !== "All").map(cat => (
                  <li key={cat}>
                    <button onClick={() => setActiveCategory(cat)} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.6)", cursor: "pointer", fontSize: 13, fontFamily: "sans-serif", padding: 0, textAlign: "left" }}
                      onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = "white"}
                      onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.6)"}
                    >
                      {CATEGORY_NP[cat]}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Pages */}
            <div>
              <h4 style={{ color: "white", fontSize: 14, fontFamily: "sans-serif", fontWeight: 700, marginBottom: 14, textTransform: "uppercase", letterSpacing: 1 }}>
                <span style={{ borderBottom: `2px solid ${var_crimson}`, paddingBottom: 4 }}>पृष्ठहरू</span>
              </h4>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 8 }}>
                {["हाम्रो बारेमा", "सम्पर्क", "गोपनीयता नीति", "सर्तहरू", "विज्ञापन", "पत्रकारहरू"].map(p => (
                  <li key={p}>
                    <a href="#" style={{ color: "rgba(255,255,255,0.6)", fontSize: 13, fontFamily: "sans-serif", textDecoration: "none" }}
                      onMouseEnter={e => (e.target as HTMLElement).style.color = "white"}
                      onMouseLeave={e => (e.target as HTMLElement).style.color = "rgba(255,255,255,0.6)"}
                    >{p}</a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 style={{ color: "white", fontSize: 14, fontFamily: "sans-serif", fontWeight: 700, marginBottom: 14, textTransform: "uppercase", letterSpacing: 1 }}>
                <span style={{ borderBottom: `2px solid ${var_crimson}`, paddingBottom: 4 }}>सम्पर्क</span>
              </h4>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {[
                  { label: "📍", text: "काठमाडौं, नेपाल" },
                  { label: "📞", text: "+977-1-4XXXXXX" },
                  { label: "✉️", text: "info@newsnepal.com" },
                ].map(({ label, text }) => (
                  <div key={text} style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
                    <span style={{ fontSize: 14 }}>{label}</span>
                    <span style={{ color: "rgba(255,255,255,0.6)", fontSize: 13, fontFamily: "sans-serif" }}>{text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: 20, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
            <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 12, fontFamily: "sans-serif" }}>
              © {new Date().getFullYear()} News Nepal. सर्वाधिकार सुरक्षित।
            </p>
            <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 12, fontFamily: "sans-serif" }}>
              Powered by Next.js • Built with ❤️ in Nepal
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

// CSS variable helpers for inline styles
const var_crimson = "#CC0000";
const var_deepblue = "#002B5B";
const var_muted = "#6B7280";
const var_gold = "#C9A84C";
