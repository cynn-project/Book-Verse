import { useState, useEffect, useRef, useMemo } from "react";
import {
  BookMarked, BookOpen, Heart, Star, StarOff,
  Search, Sun, Moon, ArrowLeft, Home,
  Flame, TrendingUp, Clock, ChevronDown,
  SlidersHorizontal, Layers, FileText, CalendarDays,
  Twitter, Instagram, Github, Inbox, RotateCcw,
} from "lucide-react";

// ── Data ───────────────────────────────────────────────────────
const BOOKS = [
  { id: 1,  title: "Dune",                              author: "Frank Herbert",        year: 1965, genre: "Sci-Fi",      rating: 4.8, cover: "https://images-na.ssl-images-amazon.com/images/I/A1u+2fY5yTL._AC_UL600_SR600,400_.jpg", synopsis: "Set on the desert planet Arrakis, Dune is the story of the boy Paul Atreides—who would become known as Muad'Dib—and of a great family's ambition to bring to fruition humankind's most ancient and unattainable dream.", pages: 896, popular: true },
  { id: 2,  title: "1984",                              author: "George Orwell",         year: 1949, genre: "Dystopia",   rating: 4.7, cover: "https://images-na.ssl-images-amazon.com/images/I/71rpa1-kyvL._AC_UL600_SR600,400_.jpg", synopsis: "Winston Smith teeters on the brink of madness and extinction as the nation prepares itself for war, and where the powers that be dictate reality itself.", pages: 328, popular: true },
  { id: 3,  title: "The Hobbit",                        author: "J.R.R. Tolkien",       year: 1937, genre: "Fantasy",    rating: 4.9, cover: "https://images-na.ssl-images-amazon.com/images/I/710+HcoP38L._AC_UL600_SR600,400_.jpg", synopsis: "Bilbo Baggins enjoys a comfortable life until the wizard Gandalf and thirteen dwarves arrive on his doorstep and sweep him into an epic quest.", pages: 310, popular: true },
  { id: 4,  title: "To Kill a Mockingbird",             author: "Harper Lee",            year: 1960, genre: "Classic",    rating: 4.8, cover: "https://images-na.ssl-images-amazon.com/images/I/71FxgtFKcQL._AC_UL600_SR600,400_.jpg", synopsis: "The story of racial injustice and the loss of innocence as seen through the eyes of Scout Finch in the 1930s American South.", pages: 336, popular: true },
  { id: 5,  title: "The Great Gatsby",                  author: "F. Scott Fitzgerald",  year: 1925, genre: "Classic",    rating: 4.3, cover: "https://images-na.ssl-images-amazon.com/images/I/71FTb9X6wsL._AC_UL600_SR600,400_.jpg", synopsis: "Set in the Jazz Age on Long Island, the novel depicts Nick Carraway's interactions with the mysterious millionaire Jay Gatsby.", pages: 180, popular: false },
  { id: 6,  title: "Neuromancer",                       author: "William Gibson",        year: 1984, genre: "Sci-Fi",     rating: 4.4, cover: "https://images-na.ssl-images-amazon.com/images/I/51bVBrJGJjL._AC_UL600_SR600,400_.jpg", synopsis: "A washed-up hacker is hired for the ultimate hack in a future world of artificial intelligence and cyberspace.", pages: 271, popular: false },
  { id: 7,  title: "Harry Potter and the Sorcerer's Stone", author: "J.K. Rowling",    year: 1997, genre: "Fantasy",    rating: 4.9, cover: "https://images-na.ssl-images-amazon.com/images/I/91wKDODkgAL._AC_UL600_SR600,400_.jpg", synopsis: "Harry Potter has no idea how famous he is—until he discovers he's really a wizard and is admitted to Hogwarts School.", pages: 309, popular: true },
  { id: 8,  title: "Sapiens",                           author: "Yuval Noah Harari",    year: 2011, genre: "Non-Fiction", rating: 4.6, cover: "https://images-na.ssl-images-amazon.com/images/I/713jIoMO3UL._AC_UL600_SR600,400_.jpg", synopsis: "A brief history of humankind—how Homo sapiens came to dominate the Earth, from the Stone Age to the modern era.", pages: 443, popular: true },
  { id: 9,  title: "The Alchemist",                     author: "Paulo Coelho",         year: 1988, genre: "Fiction",    rating: 4.5, cover: "https://images-na.ssl-images-amazon.com/images/I/71aFt4+OTOL._AC_UL600_SR600,400_.jpg", synopsis: "The magical story of Santiago, an Andalusian shepherd boy who yearns to travel in search of a worldly treasure.", pages: 208, popular: true },
  { id: 10, title: "Atomic Habits",                     author: "James Clear",          year: 2018, genre: "Non-Fiction", rating: 4.8, cover: "https://images-na.ssl-images-amazon.com/images/I/81wgcld4wxL._AC_UL600_SR600,400_.jpg", synopsis: "A proven framework for improving every day. Practical strategies to form good habits, break bad ones, and master the tiny behaviors that lead to big results.", pages: 320, popular: true },
  { id: 11, title: "The Name of the Wind",              author: "Patrick Rothfuss",     year: 2007, genre: "Fantasy",    rating: 4.7, cover: "https://images-na.ssl-images-amazon.com/images/I/91nz1GGspBL._AC_UL600_SR600,400_.jpg", synopsis: "The tale of Kvothe—from his childhood in a troupe of traveling players to his daringly brazen gamble to enter a legendary school of magic.", pages: 662, popular: false },
  { id: 12, title: "Crime and Punishment",              author: "Fyodor Dostoevsky",    year: 1866, genre: "Classic",    rating: 4.6, cover: "https://images-na.ssl-images-amazon.com/images/I/71LHBdlmM5L._AC_UL600_SR600,400_.jpg", synopsis: "Raskolnikov, a desperate former student in St. Petersburg, commits a murder and wrestles with its crushing moral consequences.", pages: 551, popular: false },
  { id: 13, title: "The Martian",                       author: "Andy Weir",            year: 2011, genre: "Sci-Fi",     rating: 4.7, cover: "https://images-na.ssl-images-amazon.com/images/I/91sSQBGBf5L._AC_UL600_SR600,400_.jpg", synopsis: "Astronaut Mark Watney is stranded alone on Mars with no way to signal Earth and must rely on his ingenuity to survive.", pages: 369, popular: true },
  { id: 14, title: "Educated",                          author: "Tara Westover",        year: 2018, genre: "Non-Fiction", rating: 4.7, cover: "https://images-na.ssl-images-amazon.com/images/I/81NwOj14S6L._AC_UL600_SR600,400_.jpg", synopsis: "A memoir about a girl kept out of school by her survivalist family who goes on to earn a PhD from Cambridge University.", pages: 334, popular: false },
  { id: 15, title: "Foundation",                        author: "Isaac Asimov",         year: 1951, genre: "Sci-Fi",     rating: 4.6, cover: "https://images-na.ssl-images-amazon.com/images/I/61RNqKEQRHL._AC_UL600_SR600,400_.jpg", synopsis: "As the Galactic Empire crumbles, mathematician Hari Seldon uses psychohistory to preserve civilization across the dark ages ahead.", pages: 255, popular: false },
  { id: 16, title: "The Shadow of the Wind",            author: "Carlos Ruiz Zafón",    year: 2001, genre: "Mystery",    rating: 4.7, cover: "https://images-na.ssl-images-amazon.com/images/I/81B3MuCJkNL._AC_UL600_SR600,400_.jpg", synopsis: "Young Daniel discovers a forgotten novel in Barcelona's Cemetery of Forgotten Books and becomes obsessed with unraveling its author's fate.", pages: 487, popular: false },
];

const GENRES = ["All", "Sci-Fi", "Fantasy", "Classic", "Dystopia", "Fiction", "Non-Fiction", "Mystery"];

const GENRE_COLORS = {
  "Sci-Fi":      "#4f6ef7",
  "Fantasy":     "#8b5cf6",
  "Classic":     "#c9a227",
  "Dystopia":    "#ef4444",
  "Fiction":     "#10b981",
  "Non-Fiction": "#f97316",
  "Mystery":     "#6b7280",
};

const SORT_OPTS = [
  { value: "popular", label: "Populer", icon: <Flame    size={13} /> },
  { value: "rating",  label: "Rating",  icon: <Star     size={13} /> },
  { value: "newest",  label: "Terbaru", icon: <TrendingUp size={13} /> },
  { value: "oldest",  label: "Terlama", icon: <Clock    size={13} /> },
];

const RATING_OPTS = [
  { value: 0,   label: "Semua Rating", icon: <StarOff size={14} color="#64748b" /> },
  { value: 4,   label: "4+ ke atas",   icon: <Star size={14} fill="#f59e0b" color="#f59e0b" /> },
  { value: 4.5, label: "4.5+ ke atas", icon: <Star size={14} fill="#f59e0b" color="#f59e0b" strokeWidth={2.5} /> },
];

// ── Rating Dropdown ────────────────────────────────────────────
function RatingDropdown({ value, onChange, darkMode }) {
  const [open, setOpen] = useState(false);
  const ref  = useRef(null);
  const sel  = RATING_OPTS.find(o => o.value === value) || RATING_OPTS[0];

  const border  = darkMode ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.1)";
  const bg      = darkMode ? "#0d1424" : "#ffffff";
  const txtCol  = darkMode ? "#f1f5f9" : "#0f172a";

  useEffect(() => {
    const h = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);

  return (
    <div ref={ref} style={{ position: "relative", userSelect: "none" }}>
      {/* Trigger button */}
      <button
        onClick={() => setOpen(p => !p)}
        style={{
          padding: "7px 12px", borderRadius: 8, cursor: "pointer",
          border: open ? "1px solid rgba(79,110,247,0.4)" : `1px solid ${border}`,
          background: open ? "rgba(79,110,247,0.12)" : bg,
          color: open ? "#4f6ef7" : "#64748b",
          fontSize: 12, fontWeight: 600, fontFamily: "'Outfit', sans-serif",
          display: "flex", alignItems: "center", gap: 6,
          transition: "all 0.2s", whiteSpace: "nowrap",
        }}
      >
        {sel.icon}
        {sel.label}
        <ChevronDown
          size={13}
          style={{ transition: "transform 0.2s", transform: open ? "rotate(180deg)" : "rotate(0deg)" }}
        />
      </button>

      {/* Panel */}
      {open && (
        <div style={{
          position: "absolute", top: "calc(100% + 6px)", right: 0,
          background: bg, border: `1px solid ${border}`,
          borderRadius: 10, overflow: "hidden",
          boxShadow: "0 12px 32px rgba(0,0,0,0.35)",
          zIndex: 200, minWidth: 160,
        }}>
          {RATING_OPTS.map(opt => {
            const active = opt.value === value;
            return (
              <div
                key={opt.value}
                onClick={() => { onChange(opt.value); setOpen(false); }}
                style={{
                  padding: "10px 14px",
                  display: "flex", alignItems: "center", gap: 8,
                  cursor: "pointer", fontSize: 13,
                  fontWeight: active ? 700 : 500,
                  color: active ? "#4f6ef7" : txtCol,
                  background: active ? "rgba(79,110,247,0.1)" : "transparent",
                  borderBottom: `1px solid ${border}`,
                  transition: "background 0.15s",
                  fontFamily: "'Outfit', sans-serif",
                }}
                onMouseEnter={e => { if (!active) e.currentTarget.style.background = darkMode ? "rgba(255,255,255,0.04)" : "#f8fafc"; }}
                onMouseLeave={e => { if (!active) e.currentTarget.style.background = "transparent"; }}
              >
                {opt.icon}
                {opt.label}
                {active && (
                  <span style={{ marginLeft: "auto", width: 6, height: 6, borderRadius: "50%", background: "#4f6ef7" }} />
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ── Sort Dropdown ──────────────────────────────────────────────
function SortDropdown({ value, onChange, darkMode }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const sel = SORT_OPTS.find(o => o.value === value) || SORT_OPTS[0];

  const border = darkMode ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.1)";
  const bg     = darkMode ? "#0d1424" : "#ffffff";
  const txtCol = darkMode ? "#f1f5f9" : "#0f172a";

  useEffect(() => {
    const h = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);

  return (
    <div ref={ref} style={{ position: "relative", userSelect: "none" }}>
      <button
        onClick={() => setOpen(p => !p)}
        style={{
          padding: "7px 12px", borderRadius: 8, cursor: "pointer",
          border: open ? "1px solid rgba(79,110,247,0.4)" : `1px solid ${border}`,
          background: open ? "rgba(79,110,247,0.12)" : bg,
          color: open ? "#4f6ef7" : "#64748b",
          fontSize: 12, fontWeight: 600, fontFamily: "'Outfit', sans-serif",
          display: "flex", alignItems: "center", gap: 6,
          transition: "all 0.2s", whiteSpace: "nowrap",
        }}
      >
        {sel.icon}
        {sel.label}
        <ChevronDown size={13} style={{ transition: "transform 0.2s", transform: open ? "rotate(180deg)" : "rotate(0deg)" }} />
      </button>

      {open && (
        <div style={{
          position: "absolute", top: "calc(100% + 6px)", right: 0,
          background: bg, border: `1px solid ${border}`,
          borderRadius: 10, overflow: "hidden",
          boxShadow: "0 12px 32px rgba(0,0,0,0.35)",
          zIndex: 200, minWidth: 150,
        }}>
          {SORT_OPTS.map(opt => {
            const active = opt.value === value;
            return (
              <div
                key={opt.value}
                onClick={() => { onChange(opt.value); setOpen(false); }}
                style={{
                  padding: "10px 14px",
                  display: "flex", alignItems: "center", gap: 8,
                  cursor: "pointer", fontSize: 13,
                  fontWeight: active ? 700 : 500,
                  color: active ? "#4f6ef7" : txtCol,
                  background: active ? "rgba(79,110,247,0.1)" : "transparent",
                  borderBottom: `1px solid ${border}`,
                  transition: "background 0.15s",
                  fontFamily: "'Outfit', sans-serif",
                }}
                onMouseEnter={e => { if (!active) e.currentTarget.style.background = darkMode ? "rgba(255,255,255,0.04)" : "#f8fafc"; }}
                onMouseLeave={e => { if (!active) e.currentTarget.style.background = "transparent"; }}
              >
                {opt.icon}
                {opt.label}
                {active && <span style={{ marginLeft: "auto", width: 6, height: 6, borderRadius: "50%", background: "#4f6ef7" }} />}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ── Star Rating ────────────────────────────────────────────────
function StarRating({ rating, interactive = false, onRate }) {
  const [hover, setHover] = useState(0);
  return (
    <div style={{ display: "flex", gap: 2, alignItems: "center" }}>
      {[1, 2, 3, 4, 5].map((star) => {
        const filled = (hover || rating) >= star;
        return (
          <span
            key={star}
            onMouseEnter={() => interactive && setHover(star)}
            onMouseLeave={() => interactive && setHover(0)}
            onClick={() => interactive && onRate && onRate(star)}
            style={{
              cursor: interactive ? "pointer" : "default",
              display: "inline-flex",
              transition: "transform 0.15s",
              transform: hover === star && interactive ? "scale(1.3)" : "scale(1)",
            }}
          >
            <Star
              size={interactive ? 22 : 15}
              fill={filled ? "#f59e0b" : "none"}
              color={filled ? "#f59e0b" : "#374151"}
              strokeWidth={1.5}
              style={{ filter: filled ? "drop-shadow(0 0 4px #f59e0b88)" : "none" }}
            />
          </span>
        );
      })}
      <span style={{ marginLeft: 5, fontSize: 13, color: "#9ca3af" }}>{rating.toFixed(1)}</span>
    </div>
  );
}

// ── Book Card ──────────────────────────────────────────────────
function BookCard({ book, onClick, isFavorite, onToggleFavorite }) {
  const [hovered, setHovered] = useState(false);
  const gc = GENRE_COLORS[book.genre] || "#6b7280";

  return (
    <div
      onClick={() => onClick(book)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? "linear-gradient(135deg,#1e293b,#0f172a)" : "linear-gradient(135deg,#1a2235,#0d1424)",
        border: hovered ? `1px solid ${gc}55` : "1px solid #1e293b",
        borderRadius: 16, overflow: "hidden", cursor: "pointer",
        transition: "all 0.3s cubic-bezier(0.4,0,0.2,1)",
        transform: hovered ? "translateY(-8px) scale(1.01)" : "translateY(0) scale(1)",
        boxShadow: hovered ? `0 24px 48px rgba(0,0,0,0.5),0 0 0 1px ${gc}33` : "0 4px 16px rgba(0,0,0,0.3)",
      }}
    >
      {/* Cover */}
      <div style={{ position: "relative", height: 240, overflow: "hidden" }}>
        <img
          src={book.cover} alt={book.title}
          onError={e => { e.target.src = `https://placehold.co/200x300/1e293b/4f6ef7?text=${encodeURIComponent(book.title)}`; }}
          style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.5s cubic-bezier(0.4,0,0.2,1)", transform: hovered ? "scale(1.1)" : "scale(1)" }}
        />
        <div style={{ position: "absolute", inset: 0, background: hovered ? "linear-gradient(to top,rgba(0,0,0,0.9) 0%,transparent 60%)" : "linear-gradient(to top,rgba(0,0,0,0.7) 0%,transparent 50%)", transition: "all 0.3s" }} />

        {/* Genre badge */}
        <span style={{ position: "absolute", top: 10, left: 10, background: gc + "22", border: `1px solid ${gc}66`, color: gc, padding: "3px 10px", borderRadius: 999, fontSize: 11, fontFamily: "'Outfit',sans-serif", fontWeight: 600, backdropFilter: "blur(8px)" }}>
          {book.genre}
        </span>

        {/* Favourite button */}
        <button
          onClick={e => { e.stopPropagation(); onToggleFavorite(book.id); }}
          style={{
            position: "absolute", top: 8, right: 8,
            background: isFavorite ? "rgba(239,68,68,0.25)" : "rgba(255,255,255,0.1)",
            border: isFavorite ? "1px solid rgba(239,68,68,0.5)" : "1px solid rgba(255,255,255,0.15)",
            borderRadius: "50%", width: 34, height: 34,
            cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
            transition: "all 0.2s", backdropFilter: "blur(8px)",
            transform: isFavorite ? "scale(1.1)" : "scale(1)",
          }}
        >
          <Heart size={16} fill={isFavorite ? "#ef4444" : "none"} color={isFavorite ? "#ef4444" : "rgba(255,255,255,0.7)"} strokeWidth={2} />
        </button>
      </div>

      {/* Info */}
      <div style={{ padding: "14px 16px 16px" }}>
        <h3 style={{ margin: "0 0 4px", fontSize: 15, fontFamily: "'Outfit',sans-serif", fontWeight: 700, color: "#f1f5f9", lineHeight: 1.3, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
          {book.title}
        </h3>
        <p style={{ margin: "0 0 10px", fontSize: 12, color: "#64748b", fontFamily: "'Outfit',sans-serif" }}>
          {book.author} · {book.year}
        </p>
        <StarRating rating={book.rating} />
      </div>
    </div>
  );
}

// ── Book Detail ────────────────────────────────────────────────
function BookDetail({ book, onBack, isFavorite, onToggleFavorite, userRatings, onRate }) {
  const [visible,  setVisible]  = useState(false);
  const [favAnim,  setFavAnim]  = useState(false);
  const userRating = userRatings[book.id] || book.rating;
  const gc = GENRE_COLORS[book.genre] || "#6b7280";

  useEffect(() => { setTimeout(() => setVisible(true), 20); window.scrollTo(0, 0); }, []);

  const handleFav = () => {
    setFavAnim(true);
    setTimeout(() => setFavAnim(false), 400);
    onToggleFavorite(book.id);
  };

  return (
    <div style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(20px)", transition: "all 0.4s cubic-bezier(0.4,0,0.2,1)", minHeight: "100vh" }}>
      {/* Hero */}
      <div style={{ position: "relative", height: 320, overflow: "hidden", borderRadius: "0 0 32px 32px" }}>
        <img src={book.cover} alt="" onError={e => { e.target.src = "https://placehold.co/800x300/1e293b/4f6ef7"; }} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "blur(24px) brightness(0.3)", transform: "scale(1.1)" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom,rgba(7,11,20,0.4),rgba(7,11,20,0.95))" }} />

        {/* Back */}
        <button onClick={onBack} style={{ position: "absolute", top: 20, left: 20, background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 12, color: "#e2e8f0", padding: "8px 16px", cursor: "pointer", fontFamily: "'Outfit',sans-serif", fontSize: 14, fontWeight: 500, display: "flex", alignItems: "center", gap: 6, backdropFilter: "blur(8px)" }}>
          <ArrowLeft size={16} /> Kembali
        </button>

        {/* Floating cover */}
        <div style={{ position: "absolute", bottom: -60, left: "50%", transform: "translateX(-50%)" }}>
          <div style={{ width: 120, height: 180, borderRadius: 12, overflow: "hidden", boxShadow: "0 24px 64px rgba(0,0,0,0.7)", border: "2px solid rgba(255,255,255,0.1)" }}>
            <img src={book.cover} alt={book.title} onError={e => { e.target.src = `https://placehold.co/120x180/1e293b/4f6ef7`; }} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: "80px 24px 40px", maxWidth: 680, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 12 }}>
          <span style={{ background: gc + "22", border: `1px solid ${gc}55`, color: gc, padding: "4px 14px", borderRadius: 999, fontSize: 12, fontFamily: "'Outfit',sans-serif", fontWeight: 600 }}>{book.genre}</span>
        </div>

        <h1 style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 800, fontSize: "clamp(24px,5vw,36px)", color: "#f1f5f9", margin: "0 0 8px", textAlign: "center", lineHeight: 1.2 }}>{book.title}</h1>
        <p style={{ textAlign: "center", color: "#64748b", fontFamily: "'Outfit',sans-serif", fontSize: 15, marginBottom: 20 }}>
          oleh <span style={{ color: "#94a3b8", fontWeight: 600 }}>{book.author}</span> · {book.year} · {book.pages} halaman
        </p>

        {/* Stats row */}
        <div style={{ display: "flex", justifyContent: "center", gap: 32, marginBottom: 28, padding: "20px 24px", background: "rgba(255,255,255,0.03)", borderRadius: 16, border: "1px solid rgba(255,255,255,0.06)" }}>
          {[
            { icon: <Star size={16} fill="#f59e0b" color="#f59e0b" />, value: book.rating, label: "Rating Global", color: "#f59e0b" },
            { icon: <FileText size={16} color="#4f6ef7" />,            value: book.pages,  label: "Halaman",       color: "#4f6ef7" },
            { icon: <CalendarDays size={16} color="#10b981" />,        value: book.year,   label: "Tahun Terbit",  color: "#10b981" },
          ].map((s, i) => (
            <div key={i} style={{ textAlign: "center" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 5, marginBottom: 4 }}>
                {s.icon}
                <span style={{ fontSize: 22, fontWeight: 800, color: s.color, fontFamily: "'Outfit',sans-serif" }}>{s.value}</span>
              </div>
              <div style={{ fontSize: 11, color: "#475569" }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Synopsis */}
        <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 16, padding: "20px 24px", marginBottom: 24 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
            <BookOpen size={14} color="#64748b" />
            <h3 style={{ fontFamily: "'Outfit',sans-serif", color: "#64748b", fontSize: 12, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", margin: 0 }}>Sinopsis</h3>
          </div>
          <p style={{ color: "#94a3b8", fontFamily: "'Outfit',sans-serif", lineHeight: 1.8, fontSize: 15, margin: 0 }}>{book.synopsis}</p>
        </div>

        {/* User rating */}
        <div style={{ background: "rgba(245,158,11,0.05)", border: "1px solid rgba(245,158,11,0.15)", borderRadius: 16, padding: "20px 24px", marginBottom: 24, textAlign: "center" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6, marginBottom: 12 }}>
            <Star size={14} color="#f59e0b" />
            <p style={{ fontFamily: "'Outfit',sans-serif", color: "#94a3b8", fontSize: 13, margin: 0 }}>Beri Rating Bukumu</p>
          </div>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <StarRating rating={userRating} interactive onRate={(r) => onRate(book.id, r)} />
          </div>
        </div>

        {/* Favourite button */}
        <button onClick={handleFav} style={{ width: "100%", padding: "16px", borderRadius: 14, border: isFavorite ? "1px solid rgba(239,68,68,0.4)" : "1px solid rgba(255,255,255,0.1)", background: isFavorite ? "linear-gradient(135deg,rgba(239,68,68,0.2),rgba(239,68,68,0.1))" : "rgba(255,255,255,0.04)", color: isFavorite ? "#f87171" : "#94a3b8", fontSize: 15, fontWeight: 600, fontFamily: "'Outfit',sans-serif", cursor: "pointer", transition: "all 0.3s", transform: favAnim ? "scale(0.97)" : "scale(1)", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
          <span style={{ display: "inline-flex", transition: "transform 0.3s", transform: favAnim ? "scale(1.4)" : "scale(1)" }}>
            <Heart size={20} fill={isFavorite ? "#ef4444" : "none"} color={isFavorite ? "#ef4444" : "#94a3b8"} strokeWidth={2} />
          </span>
          {isFavorite ? "Hapus dari Favorit" : "Tambah ke Favorit"}
        </button>
      </div>
    </div>
  );
}

// ── Main App ───────────────────────────────────────────────────
export default function BookVerse() {
  const [darkMode,        setDarkMode]        = useState(true);
  const [search,          setSearch]          = useState("");
  const [activeGenre,     setActiveGenre]     = useState("All");
  const [minRating,       setMinRating]       = useState(0);
  const [sortBy,          setSortBy]          = useState("popular");
  const [selectedBook,    setSelectedBook]    = useState(null);
  const [favorites,       setFavorites]       = useState({});
  const [userRatings,     setUserRatings]     = useState({});
  const [suggestions,     setSuggestions]     = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [page,            setPage]            = useState(1);
  const [view,            setView]            = useState("home");
  const searchRef   = useRef(null);
  const ITEMS_PER_PAGE = 8;

  // Theme tokens
  const bg     = darkMode ? "#070b14"  : "#f1f5f9";
  const text   = darkMode ? "#f1f5f9"  : "#0f172a";
  const sub    = "#64748b";
  const border = darkMode ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.1)";
  const cardBg = darkMode ? "rgba(255,255,255,0.04)" : "#ffffff";

  // Search suggestions
  useEffect(() => {
    if (search.length > 1) {
      const s = search.toLowerCase();
      setSuggestions(BOOKS.filter(b =>
        b.title.toLowerCase().includes(s) ||
        b.author.toLowerCase().includes(s) ||
        b.genre.toLowerCase().includes(s)
      ).slice(0, 5));
      setShowSuggestions(true);
    } else {
      setShowSuggestions(false);
    }
  }, [search]);

  // Filter + sort
  const filteredBooks = useMemo(() => {
    let list = BOOKS.filter(b => {
      const s = search.toLowerCase();
      const ok = (!search || b.title.toLowerCase().includes(s) || b.author.toLowerCase().includes(s) || b.genre.toLowerCase().includes(s))
        && (activeGenre === "All" || b.genre === activeGenre)
        && b.rating >= minRating;
      return view === "favorites" ? favorites[b.id] && ok : ok;
    });
    if      (sortBy === "popular") list.sort((a, b) => b.popular - a.popular || b.rating - a.rating);
    else if (sortBy === "rating")  list.sort((a, b) => b.rating  - a.rating);
    else if (sortBy === "newest")  list.sort((a, b) => b.year    - a.year);
    else if (sortBy === "oldest")  list.sort((a, b) => a.year    - b.year);
    return list;
  }, [search, activeGenre, minRating, sortBy, favorites, view]);

  const paged    = filteredBooks.slice(0, page * ITEMS_PER_PAGE);
  const hasMore  = paged.length < filteredBooks.length;
  const favCount = Object.values(favorites).filter(Boolean).length;

  const toggleFav = (id) => setFavorites(p => ({ ...p, [id]: !p[id] }));
  const handleRate = (id, r) => setUserRatings(p => ({ ...p, [id]: r }));

  // ── Detail view ──
  if (selectedBook) return (
    <div style={{ minHeight: "100vh", background: bg, color: text }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #0a0f1c; }
        ::-webkit-scrollbar-thumb { background: #1e293b; border-radius: 3px; }
      `}</style>
      <BookDetail
        book={selectedBook}
        onBack={() => setSelectedBook(null)}
        isFavorite={!!favorites[selectedBook.id]}
        onToggleFavorite={toggleFav}
        userRatings={userRatings}
        onRate={handleRate}
      />
    </div>
  );

  // ── Main view ──
  return (
    <div style={{ minHeight: "100vh", background: bg, color: text, fontFamily: "'Outfit',sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap');
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: ${darkMode ? "#0a0f1c" : "#e2e8f0"}; }
        ::-webkit-scrollbar-thumb { background: ${darkMode ? "#1e293b" : "#94a3b8"}; border-radius: 3px; }
        input::placeholder { color: #475569; }
        button { transition: all 0.2s; font-family: 'Outfit', sans-serif; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
        .book-card  { animation: fadeUp 0.4s ease both; }
        .nav-btn:hover   { background: rgba(79,110,247,0.1) !important; color: #4f6ef7 !important; }
        .genre-btn:hover { transform: translateY(-2px); }
        .sug-item:hover  { background: ${darkMode ? "rgba(79,110,247,0.1)" : "#f1f5f9"} !important; }
        .load-btn:hover  { background: rgba(79,110,247,0.2) !important; transform: translateY(-1px); }
      `}</style>

      {/* ── Header ── */}
      <header style={{ position: "sticky", top: 0, zIndex: 100, background: darkMode ? "rgba(7,11,20,0.92)" : "rgba(241,245,249,0.92)", backdropFilter: "blur(20px)", borderBottom: `1px solid ${border}`, padding: "0 24px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>

          {/* Logo */}
          <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }} onClick={() => setView("home")}>
            <div style={{ width: 36, height: 36, background: "linear-gradient(135deg,#4f6ef7,#8b5cf6)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 20px rgba(79,110,247,0.35)" }}>
              <BookMarked size={18} color="white" strokeWidth={2} />
            </div>
            <div>
              <span style={{ fontWeight: 800, fontSize: 18, letterSpacing: "-0.03em", color: text }}>BookVerse</span>
              <span style={{ display: "block", fontSize: 10, color: "#4f6ef7", letterSpacing: "0.12em", fontWeight: 600 }}>PERPUSTAKAAN DIGITAL</span>
            </div>
          </div>

          {/* Nav */}
          <nav style={{ display: "flex", gap: 4, alignItems: "center" }}>
            {[
              { label: "Beranda",                                        val: "home",      icon: <Home size={14} /> },
              { label: `Favorit${favCount > 0 ? ` (${favCount})` : ""}`, val: "favorites", icon: <Heart size={14} fill={view === "favorites" ? "#ef4444" : "none"} color={view === "favorites" ? "#ef4444" : "currentColor"} /> },
            ].map(item => (
              <button key={item.val} className="nav-btn" onClick={() => { setView(item.val); setPage(1); }}
                style={{ padding: "7px 14px", borderRadius: 8, border: "none", background: view === item.val ? "rgba(79,110,247,0.15)" : "transparent", color: view === item.val ? "#4f6ef7" : sub, fontWeight: 600, fontSize: 14, cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}>
                {item.icon}{item.label}
              </button>
            ))}

            {/* Dark / Light toggle */}
            <button onClick={() => setDarkMode(p => !p)}
              style={{ width: 38, height: 38, borderRadius: 10, border: `1px solid ${border}`, background: cardBg, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: darkMode ? "#f59e0b" : "#475569" }}>
              {darkMode ? <Sun size={17} /> : <Moon size={17} />}
            </button>
          </nav>
        </div>
      </header>

      {/* ── Hero / Search ── */}
      {view === "home" && (
        <div style={{ background: darkMode ? "linear-gradient(135deg,#0d1424 0%,#070b14 60%,#0d1424 100%)" : "linear-gradient(135deg,#e0e7ff 0%,#f1f5f9 60%)", borderBottom: `1px solid ${border}`, padding: "64px 24px 48px", textAlign: "center", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", top: -60, left: "20%", width: 300, height: 300, background: "radial-gradient(circle,rgba(79,110,247,0.12) 0%,transparent 70%)", borderRadius: "50%", pointerEvents: "none" }} />
          <div style={{ position: "absolute", bottom: -40, right: "15%", width: 250, height: 250, background: "radial-gradient(circle,rgba(139,92,246,0.1) 0%,transparent 70%)", borderRadius: "50%", pointerEvents: "none" }} />

          <div style={{ position: "relative", maxWidth: 680, margin: "0 auto" }}>
            {/* Badge */}
            <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(79,110,247,0.1)", border: "1px solid rgba(79,110,247,0.25)", borderRadius: 999, padding: "4px 14px", fontSize: 12, color: "#4f6ef7", fontWeight: 600, letterSpacing: "0.08em", marginBottom: 20 }}>
              <Layers size={12} /> {BOOKS.length} Koleksi Buku
            </div>

            <h1 style={{ fontSize: "clamp(32px,6vw,56px)", fontWeight: 800, lineHeight: 1.1, margin: "0 0 16px", background: darkMode ? "linear-gradient(135deg,#f1f5f9 30%,#4f6ef7)" : "linear-gradient(135deg,#0f172a 30%,#4f6ef7)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", letterSpacing: "-0.03em" }}>
              Jelajahi Dunia<br />Melalui Buku
            </h1>
            <p style={{ color: sub, fontSize: 17, marginBottom: 32, lineHeight: 1.6 }}>
              Temukan, simpan, dan nikmati koleksi buku terbaik dari berbagai genre pilihan.
            </p>

            {/* Search box */}
            <div style={{ position: "relative", maxWidth: 520, margin: "0 auto" }}>
              <div style={{ position: "relative" }}>
                <Search size={18} color="#475569" style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} />
                <input
                  ref={searchRef}
                  value={search}
                  onChange={e => { setSearch(e.target.value); setPage(1); }}
                  onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
                  onFocus={() => search.length > 1 && setShowSuggestions(true)}
                  placeholder="Cari judul, pengarang, atau genre..."
                  style={{ width: "100%", padding: "15px 16px 15px 48px", borderRadius: 14, border: `1px solid ${border}`, background: darkMode ? "rgba(255,255,255,0.06)" : "#fff", color: text, fontSize: 15, fontFamily: "'Outfit',sans-serif", outline: "none", boxShadow: "0 4px 24px rgba(0,0,0,0.2)" }}
                />
              </div>

              {/* Suggestions */}
              {showSuggestions && suggestions.length > 0 && (
                <div style={{ position: "absolute", top: "calc(100% + 8px)", left: 0, right: 0, background: darkMode ? "#0d1424" : "#fff", border: `1px solid ${border}`, borderRadius: 12, overflow: "hidden", boxShadow: "0 16px 40px rgba(0,0,0,0.4)", zIndex: 50 }}>
                  {suggestions.map(s => (
                    <div key={s.id} className="sug-item" onMouseDown={() => { setSearch(s.title); setShowSuggestions(false); }}
                      style={{ padding: "12px 16px", display: "flex", alignItems: "center", gap: 12, cursor: "pointer", borderBottom: `1px solid ${border}`, background: "transparent" }}>
                      <img src={s.cover} alt="" onError={e => e.target.src = "https://placehold.co/32x48/1e293b/4f6ef7"} style={{ width: 32, height: 48, objectFit: "cover", borderRadius: 4 }} />
                      <div style={{ flex: 1, textAlign: "left" }}>
                        <div style={{ fontWeight: 600, fontSize: 14, color: text }}>{s.title}</div>
                        <div style={{ fontSize: 12, color: sub }}>{s.author} · {s.genre}</div>
                      </div>
                      <Search size={13} color={sub} />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ── Main ── */}
      <main style={{ maxWidth: 1280, margin: "0 auto", padding: "32px 24px 64px" }}>

        {/* Filter bar */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginBottom: 32, alignItems: "center", justifyContent: "space-between" }}>

          {/* Genre pills */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {GENRES.map(g => {
              const active = activeGenre === g;
              const color  = GENRE_COLORS[g] || "#4f6ef7";
              return (
                <button key={g} className="genre-btn" onClick={() => { setActiveGenre(g); setPage(1); }}
                  style={{ padding: "7px 16px", borderRadius: 999, border: active ? `1px solid ${color}66` : `1px solid ${border}`, background: active ? color + "22" : cardBg, color: active ? color : sub, fontWeight: active ? 700 : 500, fontSize: 13, cursor: "pointer", boxShadow: active ? `0 0 12px ${color}22` : "none", transition: "all 0.25s cubic-bezier(0.4,0,0.2,1)" }}>
                  {g}
                </button>
              );
            })}
          </div>

          {/* Dropdowns */}
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <SlidersHorizontal size={14} color={sub} />
            <SortDropdown   value={sortBy}    onChange={setSortBy}                              darkMode={darkMode} />
            <RatingDropdown value={minRating} onChange={(v) => { setMinRating(v); setPage(1); }} darkMode={darkMode} />
          </div>
        </div>

        {/* Section heading */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
          {view === "favorites"
            ? <Heart size={20} fill="#ef4444" color="#ef4444" />
            : <BookOpen size={20} color="#4f6ef7" />}
          <h2 style={{ fontWeight: 800, fontSize: 22, margin: 0, color: text, letterSpacing: "-0.02em" }}>
            {view === "favorites" ? "Favorit Saya" : activeGenre === "All" ? "Semua Buku" : activeGenre}
          </h2>
          <span style={{ background: "rgba(79,110,247,0.12)", border: "1px solid rgba(79,110,247,0.25)", color: "#4f6ef7", padding: "2px 10px", borderRadius: 999, fontSize: 12, fontWeight: 700 }}>
            {filteredBooks.length}
          </span>
        </div>

        {/* Empty state */}
        {filteredBooks.length === 0 ? (
          <div style={{ textAlign: "center", padding: "80px 20px", color: sub }}>
            <Inbox size={48} color={darkMode ? "#1e293b" : "#cbd5e1"} style={{ marginBottom: 16 }} />
            <div style={{ fontSize: 18, fontWeight: 600, color: text, marginBottom: 8 }}>
              {view === "favorites" ? "Belum ada favorit" : "Tidak ada buku ditemukan"}
            </div>
            <p style={{ fontSize: 14 }}>
              {view === "favorites" ? "Tandai buku sebagai favorit untuk melihatnya di sini." : "Coba ubah filter atau kata kunci pencarian."}
            </p>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(200px,1fr))", gap: 20 }}>
            {paged.map((book, i) => (
              <div key={book.id} className="book-card" style={{ animationDelay: `${(i % ITEMS_PER_PAGE) * 50}ms` }}>
                <BookCard book={book} onClick={setSelectedBook} isFavorite={!!favorites[book.id]} onToggleFavorite={toggleFav} />
              </div>
            ))}
          </div>
        )}

        {/* Load more */}
        {hasMore && (
          <div style={{ textAlign: "center", marginTop: 40 }}>
            <button className="load-btn" onClick={() => setPage(p => p + 1)}
              style={{ padding: "12px 32px", borderRadius: 12, border: "1px solid rgba(79,110,247,0.3)", background: "rgba(79,110,247,0.1)", color: "#4f6ef7", fontWeight: 700, fontSize: 14, cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 8, boxShadow: "0 0 20px rgba(79,110,247,0.1)", transition: "all 0.2s" }}>
              <RotateCcw size={15} />
              Muat Lebih Banyak ({filteredBooks.length - paged.length} tersisa)
            </button>
          </div>
        )}
      </main>

      {/* ── Footer ── */}
      <footer style={{ borderTop: `1px solid ${border}`, padding: "32px 24px", textAlign: "center", background: darkMode ? "rgba(7,11,20,0.8)" : "rgba(241,245,249,0.8)" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginBottom: 12 }}>
            <BookMarked size={18} color="#4f6ef7" />
            <span style={{ fontWeight: 800, fontSize: 16, color: text }}>BookVerse</span>
          </div>
          <p style={{ color: sub, fontSize: 13, margin: "0 0 12px" }}>Perpustakaan digital untuk para pecinta buku</p>
          <div style={{ display: "flex", justifyContent: "center", gap: 20, marginBottom: 12 }}>
            {[
              { icon: <Twitter   size={15} />, label: "Twitter"   },
              { icon: <Instagram size={15} />, label: "Instagram" },
              { icon: <Github    size={15} />, label: "GitHub"    },
            ].map(s => (
              <span key={s.label} style={{ color: "#4f6ef7", fontSize: 13, cursor: "pointer", fontWeight: 500, display: "flex", alignItems: "center", gap: 5 }}>
                {s.icon}{s.label}
              </span>
            ))}
          </div>
          <p style={{ color: sub, fontSize: 12, margin: 0, display: "flex", alignItems: "center", justifyContent: "center", gap: 4 }}>
            © 2026 BookVerse. Semua Hak Dilindungi.
          </p>
        </div>
      </footer>
    </div>
  );
}