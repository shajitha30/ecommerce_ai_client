import React, { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import "./LandingPage.css";

/* ─── Data ────────────────────────────────────────────────── */
const CATEGORIES = [
  { id: 1, name: "Watches", icon: "⌚", count: "142 items" },
  { id: 2, name: "Jewellery", icon: "💎", count: "98 items" },
  { id: 3, name: "Handbags", icon: "👜", count: "76 items" },
  { id: 4, name: "Footwear", icon: "👠", count: "210 items" },
  { id: 5, name: "Fragrances", icon: "🌸", count: "65 items" },
  { id: 6, name: "Eyewear", icon: "🕶️", count: "88 items" },
];

const PRODUCTS = [
  { id: 1, name: "Obsidian Timepiece", brand: "Auros", price: 12400, originalPrice: 15000, discount: 17, rating: 4.9, reviews: 128, badge: "Bestseller", img: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400&q=80" },
  { id: 2, name: "Velvet Evening Clutch", brand: "Maison Élève", price: 3200, originalPrice: 4500, discount: 29, rating: 4.8, reviews: 84, badge: "New Arrival", img: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&q=80" },
  { id: 3, name: "Milano Oxford Leather", brand: "Carducci", price: 8900, originalPrice: 8900, discount: 0, rating: 4.7, reviews: 62, badge: "Exclusive", img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80" },
  { id: 4, name: "Solitaire Drop Earrings", brand: "Caelum", price: 5600, originalPrice: 7000, discount: 20, rating: 5.0, reviews: 43, badge: "Limited", img: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&q=80" },
];

const TESTIMONIALS = [
  { name: "Ananya R.", location: "Mumbai", rating: 5, text: "The packaging alone made me feel like I was unboxing a dream. Product quality is absolutely unmatched.", avatar: "AR" },
  { name: "Meher S.", location: "Delhi", rating: 5, text: "Luxe has completely changed how I shop. The curation, the service, the authenticity — truly premium experience.", avatar: "MS" },
  { name: "Rohan K.", location: "Bangalore", rating: 5, text: "Bought a watch as a gift. The recipient couldn't believe it was from an online store. Absolutely stunning.", avatar: "RK" },
  { name: "Priya L.", location: "Chennai", rating: 5, text: "Five-star experience from start to finish. Customer support is incredible and delivery was ahead of schedule.", avatar: "PL" },
];

/* ─── Helpers ─────────────────────────────────────────────── */
const useInView = (threshold = 0.15) => {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
};

const Stars = ({ rating }) => (
  <span className="stars">
    {[1,2,3,4,5].map(i => (
      <span key={i} style={{ color: i <= Math.round(rating) ? "#c4a064" : "rgba(255,255,255,0.15)" }}>★</span>
    ))}
  </span>
);

/* ─── Navbar ──────────────────────────────────────────────── */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartCount] = useState(2);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <motion.nav
      className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="nav-inner">
        <a href="#" className="nav-logo">
          <span className="logo-mark">◆</span>
          <span className="logo-text">LUXE</span>
        </a>

        <ul className={`nav-links ${menuOpen ? "nav-links--open" : ""}`}>
          {["New In", "Collections", "Brands", "Sale"].map(l => (
            <li key={l}><a href="#!" className="nav-link">{l}</a></li>
          ))}
        </ul>

        <div className="nav-actions">
          <button className="nav-icon-btn" aria-label="Search">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
          </button>
          <button className="nav-icon-btn" aria-label="Wishlist">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>
            </svg>
          </button>
          <button className="nav-icon-btn nav-cart-btn" aria-label="Cart">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 01-8 0"/>
            </svg>
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </button>
          <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
            <span /><span /><span />
          </button>
        </div>
      </div>
    </motion.nav>
  );
}

/* ─── Hero ────────────────────────────────────────────────── */
function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 180]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);

  return (
    <section className="hero">
      <motion.div className="hero-bg" style={{ y }} />
      <div className="hero-overlay" />

      <motion.div className="hero-content" style={{ opacity }}>
        <motion.div
          className="hero-badge"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          ✦ New Summer Collection 2025
        </motion.div>

        <motion.h1
          className="hero-title"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          Luxury,<br />
          <span className="hero-title-accent">Redefined</span>
        </motion.h1>

        <motion.p
          className="hero-sub"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.7 }}
        >
          Discover handpicked masterpieces from the world's most coveted brands.
          Exclusivity delivered to your door.
        </motion.p>

        <motion.div
          className="hero-cta"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85, duration: 0.6 }}
        >
          <motion.a
            href="#featured"
            className="cta-primary"
            whileHover={{ scale: 1.04, boxShadow: "0 12px 40px rgba(196,160,100,0.5)" }}
            whileTap={{ scale: 0.97 }}
          >
            Shop the Edit
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
            </svg>
          </motion.a>
          <motion.a
            href="#categories"
            className="cta-secondary"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            Explore Categories
          </motion.a>
        </motion.div>

        {/* Floating stat cards */}
        <motion.div
          className="hero-floats"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.7 }}
        >
          {[
            { label: "Brands", value: "200+" },
            { label: "Products", value: "12K+" },
            { label: "Happy Clients", value: "50K+" },
          ].map((s, i) => (
            <motion.div
              key={s.label}
              className="float-card"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3 + i, repeat: Infinity, ease: "easeInOut", delay: i * 0.5 }}
            >
              <span className="float-num">{s.value}</span>
              <span className="float-lbl">{s.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      <div className="hero-scroll-hint">
        <motion.div
          className="scroll-dot"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
        <span>Scroll</span>
      </div>
    </section>
  );
}

/* ─── Categories ──────────────────────────────────────────── */
function Categories() {
  const [ref, inView] = useInView();

  return (
    <section className="section categories-section" id="categories" ref={ref}>
      <div className="section-inner">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">Browse by</span>
          <h2 className="section-title">Categories</h2>
        </motion.div>

        <div className="categories-grid">
          {CATEGORIES.map((cat, i) => (
            <motion.div
              key={cat.id}
              className="cat-card"
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ delay: i * 0.08, duration: 0.55, ease: "easeOut" }}
              whileHover={{ y: -8, scale: 1.03 }}
            >
              <div className="cat-icon">{cat.icon}</div>
              <h3 className="cat-name">{cat.name}</h3>
              <p className="cat-count">{cat.count}</p>
              <div className="cat-arrow">→</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Featured Products ───────────────────────────────────── */
function FeaturedProducts() {
  const [ref, inView] = useInView();
  const [wishlist, setWishlist] = useState([]);

  const toggleWishlist = (id) => {
    setWishlist(prev =>
      prev.includes(id) ? prev.filter(w => w !== id) : [...prev, id]
    );
  };

  return (
    <section className="section featured-section" id="featured" ref={ref}>
      <div className="section-inner">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">Handpicked for you</span>
          <h2 className="section-title">Featured Products</h2>
          <a href="#!" className="section-view-all">View all <span>→</span></a>
        </motion.div>

        <div className="products-grid">
          {PRODUCTS.map((p, i) => (
            <motion.div
              key={p.id}
              className="product-card"
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.6, ease: "easeOut" }}
              whileHover={{ y: -6 }}
            >
              <div className="product-img-wrap">
                <img src={p.img} alt={p.name} className="product-img" loading="lazy" />
                <div className="product-overlay">
                  <motion.button
                    className="quick-add-btn"
                    whileHover={{ scale: 1.06 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Quick Add
                  </motion.button>
                </div>
                {p.discount > 0 && (
                  <div className="discount-badge">-{p.discount}%</div>
                )}
                <div className="product-badge">{p.badge}</div>
                <motion.button
                  className={`wishlist-btn ${wishlist.includes(p.id) ? "wishlisted" : ""}`}
                  onClick={() => toggleWishlist(p.id)}
                  whileHover={{ scale: 1.15 }}
                  whileTap={{ scale: 0.9 }}
                  aria-label="Wishlist"
                >
                  {wishlist.includes(p.id) ? "♥" : "♡"}
                </motion.button>
              </div>

              <div className="product-info">
                <p className="product-brand">{p.brand}</p>
                <h3 className="product-name">{p.name}</h3>
                <div className="product-meta">
                  <Stars rating={p.rating} />
                  <span className="product-reviews">({p.reviews})</span>
                </div>
                <div className="product-pricing">
                  <span className="product-price">₹{p.price.toLocaleString()}</span>
                  {p.originalPrice !== p.price && (
                    <span className="product-original">₹{p.originalPrice.toLocaleString()}</span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── AI Recommendation Box ───────────────────────────────── */
function AIBox() {
  const [ref, inView] = useInView();
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);

  const dummySuggestions = {
    default: ["Midnight Oud Perfume – ₹4,200", "Obsidian Cufflinks Set – ₹2,800", "Cashmere Scarf – ₹6,100"],
    watch: ["Royal Oak Inspired Timepiece – ₹18,000", "Minimalist Dress Watch – ₹12,400", "Chronograph Sport – ₹9,500"],
    bag: ["Structured Tote in Saffiano – ₹14,200", "Velvet Evening Clutch – ₹3,200", "Convertible Shoulder Bag – ₹8,900"],
    gift: ["Premium Gift Hamper – ₹5,500", "Luxury Candle Set – ₹2,200", "Solitaire Earrings – ₹5,600"],
  };

  const getSuggestions = () => {
    if (!query.trim()) return;
    setLoading(true);
    setSuggestions([]);
    const lower = query.toLowerCase();
    const key = lower.includes("watch") ? "watch"
      : lower.includes("bag") ? "bag"
      : lower.includes("gift") ? "gift" : "default";
    setTimeout(() => {
      setSuggestions(dummySuggestions[key]);
      setLoading(false);
    }, 1200);
  };

  return (
    <section className="section ai-section" ref={ref}>
      <div className="section-inner">
        <motion.div
          className="ai-box"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="ai-badge">✦ Powered by AI</div>
          <h2 className="ai-title">Find Your Perfect Match</h2>
          <p className="ai-sub">Describe what you're looking for and our AI stylist will curate picks just for you.</p>

          <div className="ai-input-row">
            <input
              type="text"
              className="ai-input"
              placeholder='e.g. "a luxury watch for gifting" or "elegant bags for evening"'
              value={query}
              onChange={e => setQuery(e.target.value)}
              onKeyDown={e => e.key === "Enter" && getSuggestions()}
            />
            <motion.button
              className="ai-btn"
              onClick={getSuggestions}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
            >
              {loading ? <span className="ai-loader" /> : "Suggest →"}
            </motion.button>
          </div>

          <AnimatePresence>
            {suggestions.length > 0 && (
              <motion.div
                className="ai-results"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
              >
                <p className="ai-results-label">✦ AI Recommendations for you</p>
                {suggestions.map((s, i) => (
                  <motion.div
                    key={i}
                    className="ai-suggestion"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.12 }}
                    whileHover={{ x: 6 }}
                  >
                    <span className="ai-dot">◆</span> {s}
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Testimonials ────────────────────────────────────────── */
function Testimonials() {
  const [ref, inView] = useInView();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setCurrent(c => (c + 1) % TESTIMONIALS.length), 4000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="section testimonials-section" ref={ref}>
      <div className="section-inner">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">What our clients say</span>
          <h2 className="section-title">Testimonials</h2>
        </motion.div>

        <div className="testimonial-slider">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              className="testimonial-card"
              initial={{ opacity: 0, x: 60, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -60, scale: 0.96 }}
              transition={{ duration: 0.45, ease: "easeInOut" }}
            >
              <div className="test-quote">❝</div>
              <p className="test-text">{TESTIMONIALS[current].text}</p>
              <Stars rating={TESTIMONIALS[current].rating} />
              <div className="test-author">
                <div className="test-avatar">{TESTIMONIALS[current].avatar}</div>
                <div>
                  <p className="test-name">{TESTIMONIALS[current].name}</p>
                  <p className="test-location">{TESTIMONIALS[current].location}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="test-dots">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                className={`test-dot ${i === current ? "test-dot--active" : ""}`}
                onClick={() => setCurrent(i)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Footer ──────────────────────────────────────────────── */
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <span className="footer-logo">◆ LUXE</span>
          <p className="footer-tagline">Curated luxury, delivered.</p>
        </div>

        <div className="footer-links">
          {[
            { title: "Shop", items: ["New In", "Collections", "Sale", "Brands"] },
            { title: "Help", items: ["FAQ", "Shipping", "Returns", "Contact"] },
            { title: "Company", items: ["About", "Careers", "Press", "Sustainability"] },
          ].map(col => (
            <div className="footer-col" key={col.title}>
              <h4 className="footer-col-title">{col.title}</h4>
              <ul>
                {col.items.map(item => (
                  <li key={item}><a href="#!" className="footer-link">{item}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2025 Luxe. All rights reserved.</p>
        <div className="footer-socials">
          {["Instagram", "Pinterest", "Twitter"].map(s => (
            <a key={s} href="#!" className="footer-social">{s}</a>
          ))}
        </div>
      </div>
    </footer>
  );
}

/* ─── Main Export ─────────────────────────────────────────── */
export default function LandingPage() {
  return (
    <div className="landing-root">
      <Navbar />
      <Hero />
      <Categories />
      <FeaturedProducts />
      <AIBox />
      <Testimonials />
      <Footer />
    </div>
  );
}