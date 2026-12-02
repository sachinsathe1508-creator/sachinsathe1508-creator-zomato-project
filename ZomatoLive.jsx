import { useState, useEffect, useRef, useCallback } from "react";

// ─── ICONS (inline SVG to avoid import issues) ───────────────────────────────
const Icon = ({ d, size = 16, color = "currentColor", fill = "none", strokeWidth = 2, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" {...props}>
    {Array.isArray(d) ? d.map((path, i) => <path key={i} d={path} />) : <path d={d} />}
  </svg>
);

const Icons = {
  mapPin: "M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z M12 10a2 2 0 100-4 2 2 0 000 4",
  search: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0",
  chevDown: "M6 9l6 6 6-6",
  chevRight: "M9 18l6-6-6-6",
  star: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",
  clock: "M12 2a10 10 0 100 20 10 10 0 000-20M12 6v6l4 2",
  bag: "M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4zM3 6h18M16 10a4 4 0 01-8 0",
  plus: "M12 5v14M5 12h14",
  minus: "M5 12h14",
  tag: "M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82zM7 7h.01",
  x: "M18 6L6 18M6 6l12 12",
  check: "M22 11.08V12a10 10 0 11-5.93-9.14M22 4L12 14.01l-3-3",
  phone: "M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z",
  navigation: "M3 11l19-9-9 19-2-8-8-2z",
  shield: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
  zap: "M13 2L3 14h9l-1 8 10-12h-9l1-8z",
  heart: "M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z",
  gift: "M20 12v10H4V12M22 7H2v5h20V7zM12 22V7M12 7H7.5a2.5 2.5 0 010-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 000-5C13 2 12 7 12 7z",
  arrowLeft: "M19 12H5M12 19l-7-7 7-7",
  bell: "M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0",
  user: "M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8",
  flame: "M8.5 14.5A2.5 2.5 0 0011 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 11-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 002.5 2.5z",
  creditCard: "M1 4h22v16H1zM1 10h22",
  trendingUp: "M23 6l-9.5 9.5-5-5L1 18",
};

// ─── DATA ─────────────────────────────────────────────────────────────────────
const RESTAURANTS = [
  {
    id: 1, name: "The Spice Route", cuisine: "North Indian, Mughlai, Desserts",
    rating: 4.5, time: "28 mins", distance: "2.1 km", priceForTwo: 400,
    tag: "Promoted", offer: "40% OFF up to ₹80",
    emoji: "🍛",
    color: "#FFF3E0",
    items: [
      { id: 101, name: "Chicken Biryani", desc: "Aromatic basmati rice, tender chicken, saffron", price: 280, veg: false, best: true, emoji: "🍗" },
      { id: 102, name: "Butter Naan", desc: "Fluffy tandoor bread, house-churned butter", price: 45, veg: true, best: false, emoji: "🫓" },
      { id: 103, name: "Dal Makhani", desc: "Slow-cooked black lentils, tomato cream gravy", price: 180, veg: true, best: true, emoji: "🥘" },
      { id: 104, name: "Paneer Tikka", desc: "Grilled cottage cheese, spiced marinade", price: 220, veg: true, best: false, emoji: "🧆" },
      { id: 105, name: "Gulab Jamun", desc: "Soft milk dumplings in rose-flavored syrup (2 pcs)", price: 80, veg: true, best: false, emoji: "🍮" },
    ]
  },
  {
    id: 2, name: "Burger House", cuisine: "Burgers, American, Fries",
    rating: 4.2, time: "22 mins", distance: "1.4 km", priceForTwo: 300,
    tag: "Offer", offer: "Free Delivery",
    emoji: "🍔",
    color: "#FFF8E1",
    items: [
      { id: 201, name: "Classic Smash Burger", desc: "Double smash patty, cheddar, pickles, secret sauce", price: 199, veg: false, best: true, emoji: "🍔" },
      { id: 202, name: "Crispy Chicken Burger", desc: "Fried thigh fillet, coleslaw, jalapeño mayo", price: 179, veg: false, best: false, emoji: "🍗" },
      { id: 203, name: "Loaded Fries", desc: "Crinkle-cut fries, cheese sauce, scallions", price: 129, veg: true, best: true, emoji: "🍟" },
      { id: 204, name: "Veggie Patty Burger", desc: "Black bean patty, avocado, tomato, fresh greens", price: 159, veg: true, best: false, emoji: "🥗" },
      { id: 205, name: "Chocolate Shake", desc: "Thick blended shake, Belgian chocolate, whipped cream", price: 110, veg: true, best: false, emoji: "🥤" },
    ]
  },
  {
    id: 3, name: "Pizza Paradise", cuisine: "Pizza, Italian, Pasta",
    rating: 4.3, time: "35 mins", distance: "3.2 km", priceForTwo: 450,
    tag: null, offer: "Buy 1 Get 1",
    emoji: "🍕",
    color: "#FCE4EC",
    items: [
      { id: 301, name: "Margherita Pizza", desc: "San Marzano tomato, fresh mozzarella, fresh basil", price: 249, veg: true, best: true, emoji: "🍕" },
      { id: 302, name: "BBQ Chicken Pizza", desc: "Smoky BBQ base, chicken tikka, red onion, peppers", price: 319, veg: false, best: true, emoji: "🍖" },
      { id: 303, name: "Garlic Bread", desc: "Sourdough, roasted garlic butter, mixed herbs", price: 89, veg: true, best: false, emoji: "🫓" },
      { id: 304, name: "Pasta Arrabbiata", desc: "Penne, spicy tomato sauce, capers, parmesan", price: 199, veg: true, best: false, emoji: "🍝" },
      { id: 305, name: "Tiramisu", desc: "Espresso-soaked ladyfingers, mascarpone cream", price: 149, veg: true, best: false, emoji: "🍰" },
    ]
  }
];

const COUPONS = [
  { code: "ZOMWELCOME", title: "Flat ₹100 off", desc: "On orders above ₹200", discount: 100, min: 200, color: "#E53E3E" },
  { code: "FREEDEL", title: "Free Delivery", desc: "Waive off ₹30 delivery fee, no minimum", discount: 30, min: 0, color: "#38A169" },
];

const CATEGORIES = [
  { label: "Biryani", emoji: "🍛", bg: "#FFF3E0" }, { label: "Burgers", emoji: "🍔", bg: "#FFF8E1" },
  { label: "Pizza", emoji: "🍕", bg: "#FCE4EC" }, { label: "Thali", emoji: "🥘", bg: "#E8F5E9" },
  { label: "Healthy", emoji: "🥗", bg: "#E3F2FD" }, { label: "Desserts", emoji: "🍰", bg: "#F3E5F5" },
  { label: "Chinese", emoji: "🍜", bg: "#E0F2F1" }, { label: "Coffee", emoji: "☕", bg: "#FFF9C4" },
];

const PAYMENT_METHODS = [
  { id: "gpay", label: "Google Pay", sub: "UPI", emoji: "🟢", group: "upi" },
  { id: "phonepe", label: "PhonePe", sub: "UPI", emoji: "💜", group: "upi" },
  { id: "card", label: "Credit / Debit Card", sub: "Visa, Mastercard, RuPay", emoji: "💳", group: "card" },
  { id: "netbanking", label: "Net Banking", sub: "All major banks supported", emoji: "🏦", group: "card" },
  { id: "cod", label: "Cash on Delivery", sub: "Pay via cash or QR on arrival", emoji: "💵", group: "cash" },
];

const BANNERS = [
  { bg: "linear-gradient(135deg,#e53e3e,#c53030)", title: "50% OFF", sub: "Up to ₹100 on your first 3 orders", emoji: "🎉" },
  { bg: "linear-gradient(135deg,#dd6b20,#c05621)", title: "Free Delivery", sub: "On orders above ₹199 all week long", emoji: "🛵" },
  { bg: "linear-gradient(135deg,#6b46c1,#553c9a)", title: "BOGO Deal", sub: "Buy 1 get 1 free at Pizza Paradise", emoji: "🍕" },
];

// ─── HELPERS ──────────────────────────────────────────────────────────────────
function cn(...c) { return c.filter(Boolean).join(" "); }

// ─── GLOBAL STYLES ────────────────────────────────────────────────────────────
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'Inter', -apple-system, sans-serif; }
    .app-scroll { overflow-y: auto; overflow-x: hidden; -webkit-overflow-scrolling: touch; }
    .app-scroll::-webkit-scrollbar { display: none; }
    .no-select { user-select: none; -webkit-user-select: none; }
    @keyframes fall {
      from { transform: translateY(-20px) rotate(0deg); opacity: 1; }
      to { transform: translateY(900px) rotate(720deg); opacity: 0; }
    }
    @keyframes slideUp {
      from { transform: translateY(20px); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
    }
    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    @keyframes pulse-ring {
      0% { transform: scale(0.8); opacity: 1; }
      100% { transform: scale(2.2); opacity: 0; }
    }
    @keyframes spin { to { transform: rotate(360deg); } }
    @keyframes bounce-soft {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-6px); }
    }
    .animate-spin { animation: spin 0.9s linear infinite; }
    .animate-bounce-soft { animation: bounce-soft 1.5s ease-in-out infinite; }
    .slide-up { animation: slideUp 0.3s ease; }
    .fade-in { animation: fadeIn 0.4s ease; }
    button { cursor: pointer; border: none; background: none; font-family: inherit; }
    input { font-family: inherit; }
    .rider-dot { transition: left 0.6s ease, top 0.6s ease; }
  `}</style>
);

// ─── SCREEN 1: LOGIN ──────────────────────────────────────────────────────────
function LoginScreen({ onNext }) {
  const [phone, setPhone] = useState("");
  const [otpMode, setOtpMode] = useState(false);
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const refs = [useRef(), useRef(), useRef(), useRef()];

  const handleContinue = () => {
    if (phone.length < 10) { setError("Please enter a valid 10-digit number"); return; }
    setError(""); setLoading(true);
    setTimeout(() => { setLoading(false); setOtpMode(true); }, 1100);
  };

  const handleOtp = (val, i) => {
    const d = val.replace(/\D/, "").slice(-1);
    const n = [...otp]; n[i] = d; setOtp(n);
    if (d && i < 3) refs[i + 1].current?.focus();
  };

  const handleKey = (e, i) => {
    if (e.key === "Backspace" && !otp[i] && i > 0) refs[i - 1].current?.focus();
  };

  const handleVerify = () => {
    if (otp.join("").length < 4) { setError("Enter the 4-digit OTP sent to your number"); return; }
    setLoading(true); setTimeout(() => { setLoading(false); onNext(); }, 1300);
  };

  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", background: "#0a0a0a", position: "relative", overflow: "hidden" }}>
      {/* BG */}
      <div style={{ position: "absolute", inset: 0 }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 60% 20%, rgba(229,62,62,0.18) 0%, transparent 60%)" }} />
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "40%", background: "linear-gradient(to top, #0a0a0a, transparent)" }} />
        {["🍕","🍔","🍜","🥘","🍰","🍗","🍟","☕"].map((e, i) => (
          <div key={i} style={{
            position: "absolute", fontSize: 28, opacity: 0.07,
            left: `${(i % 4) * 28 + 4}%`, top: `${Math.floor(i / 4) * 35 + 10}%`,
            transform: `rotate(${i * 15}deg)`
          }}>{e}</div>
        ))}
      </div>

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", padding: "56px 24px 32px" }}>
        {/* Brand */}
        <div style={{ marginBottom: 32 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#e53e3e", padding: "8px 16px", borderRadius: 14, boxShadow: "0 8px 24px rgba(229,62,62,0.4)" }}>
            <span style={{ fontSize: 18 }}>🍽️</span>
            <span style={{ color: "white", fontWeight: 900, fontSize: 20, letterSpacing: "-0.5px" }}>foodly</span>
          </div>
          <div style={{ marginTop: 20 }}>
            <p style={{ fontSize: 26, fontWeight: 800, color: "white", lineHeight: 1.25 }}>
              {otpMode ? "Verify your\nmobile number" : "Great food,\ndelivered fast."}
            </p>
            <p style={{ marginTop: 6, fontSize: 13, color: "#9ca3af" }}>
              {otpMode ? `OTP sent to +91 ${phone}` : "Log in or create an account"}
            </p>
          </div>
        </div>

        {!otpMode ? (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{
              display: "flex", alignItems: "center",
              background: "#1a1a1a", borderRadius: 16, overflow: "hidden",
              border: `2px solid ${error ? "#e53e3e" : "transparent"}`,
              transition: "border-color 0.2s"
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 4, padding: "14px 14px", borderRight: "1px solid #2d2d2d" }}>
                <span style={{ fontSize: 18 }}>🇮🇳</span>
                <span style={{ color: "white", fontSize: 13, fontWeight: 600 }}>+91</span>
                <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth={2}><path d="M6 9l6 6 6-6" /></svg>
              </div>
              <input
                type="tel" maxLength={10} value={phone}
                onChange={e => { setPhone(e.target.value.replace(/\D/, "")); setError(""); }}
                placeholder="Phone number"
                style={{ flex: 1, background: "transparent", padding: "14px 14px", color: "white", fontSize: 15, outline: "none", border: "none" }}
              />
            </div>
            {error && <p style={{ color: "#fc8181", fontSize: 12, paddingLeft: 4 }}>{error}</p>}

            <button onClick={handleContinue} disabled={loading} style={{
              padding: "15px", background: "#e53e3e", color: "white", borderRadius: 16, fontWeight: 700, fontSize: 15,
              boxShadow: "0 8px 24px rgba(229,62,62,0.35)", transition: "all 0.2s", opacity: loading ? 0.7 : 1,
              display: "flex", alignItems: "center", justifyContent: "center", gap: 8
            }}>
              {loading ? <><div style={{ width: 16, height: 16, border: "2px solid rgba(255,255,255,0.3)", borderTopColor: "white", borderRadius: "50%", animation: "spin 0.9s linear infinite" }} /> Sending OTP...</> : "Continue →"}
            </button>

            <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "4px 0" }}>
              <div style={{ flex: 1, height: 1, background: "#2d2d2d" }} />
              <span style={{ color: "#6b7280", fontSize: 12 }}>or sign in with</span>
              <div style={{ flex: 1, height: 1, background: "#2d2d2d" }} />
            </div>

            <div style={{ display: "flex", gap: 10 }}>
              {[{ l: "Google", e: "🔵" }, { l: "Apple", e: "⚫" }].map(s => (
                <button key={s.l} style={{
                  flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                  padding: "13px", background: "#1a1a1a", border: "1px solid #2d2d2d", borderRadius: 14,
                  color: "white", fontSize: 13, fontWeight: 600, transition: "background 0.2s"
                }}>{s.e} {s.l}</button>
              ))}
            </div>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ display: "flex", gap: 10, justifyContent: "center" }}>
              {otp.map((d, i) => (
                <input key={i} ref={refs[i]} type="tel" maxLength={1} value={d}
                  onChange={e => handleOtp(e.target.value, i)}
                  onKeyDown={e => handleKey(e, i)}
                  style={{
                    width: 58, height: 58, textAlign: "center", fontSize: 22, fontWeight: 800,
                    background: d ? "rgba(229,62,62,0.15)" : "#1a1a1a",
                    border: `2px solid ${d ? "#e53e3e" : "#2d2d2d"}`,
                    borderRadius: 14, color: "white", outline: "none", transition: "all 0.2s"
                  }} />
              ))}
            </div>
            {error && <p style={{ color: "#fc8181", fontSize: 12, textAlign: "center" }}>{error}</p>}
            <p style={{ textAlign: "center", color: "#6b7280", fontSize: 12 }}>Resend OTP in <span style={{ color: "#fc8181", fontWeight: 700 }}>0:29</span></p>

            <button onClick={handleVerify} disabled={loading} style={{
              padding: "15px", background: "#e53e3e", color: "white", borderRadius: 16, fontWeight: 700, fontSize: 15,
              boxShadow: "0 8px 24px rgba(229,62,62,0.35)", opacity: loading ? 0.7 : 1,
              display: "flex", alignItems: "center", justifyContent: "center", gap: 8
            }}>
              {loading ? <><div style={{ width: 16, height: 16, border: "2px solid rgba(255,255,255,0.3)", borderTopColor: "white", borderRadius: "50%", animation: "spin 0.9s linear infinite" }} /> Verifying...</> : "Verify & Continue ✓"}
            </button>
            <button onClick={() => { setOtpMode(false); setOtp(["","","",""]); setError(""); }}
              style={{ color: "#9ca3af", fontSize: 13, padding: "8px", textAlign: "center" }}>← Change number</button>
          </div>
        )}

        <p style={{ marginTop: "auto", textAlign: "center", color: "#4b5563", fontSize: 11, lineHeight: 1.6 }}>
          By continuing, you agree to our <span style={{ color: "#6b7280", textDecoration: "underline" }}>Terms</span> & <span style={{ color: "#6b7280", textDecoration: "underline" }}>Privacy Policy</span>
        </p>
      </div>
    </div>
  );
}

// ─── SCREEN 2: LOCATION ───────────────────────────────────────────────────────
function LocationScreen({ onNext }) {
  const [fetching, setFetching] = useState(false);
  const [tick, setTick] = useState(0);
  useEffect(() => { const t = setInterval(() => setTick(p => p + 1), 900); return () => clearInterval(t); }, []);

  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", background: "white" }}>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "40px 24px 24px" }}>
        {/* Radar */}
        <div style={{ position: "relative", width: 200, height: 200, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 32 }}>
          {[1, 2, 3].map(i => (
            <div key={i} style={{
              position: "absolute", borderRadius: "50%",
              width: i * 68, height: i * 68,
              border: `2px solid rgba(229,62,62,${tick % 3 >= i ? 0.5 : 0.12})`,
              transition: "border-color 0.5s ease"
            }} />
          ))}
          <div style={{
            width: 76, height: 76, borderRadius: "50%", background: "linear-gradient(135deg,#e53e3e,#c53030)",
            display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 12px 32px rgba(229,62,62,0.4)"
          }}>
            <span style={{ fontSize: 32 }}>📍</span>
          </div>
        </div>

        <h1 style={{ fontSize: 22, fontWeight: 800, color: "#111", textAlign: "center", marginBottom: 10 }}>Enable Location Services</h1>
        <p style={{ fontSize: 14, color: "#6b7280", textAlign: "center", lineHeight: 1.6, maxWidth: 280 }}>
          Discover restaurants nearby and get lightning-fast delivery right to your doorstep.
        </p>

        <div style={{ width: "100%", marginTop: 28, display: "flex", flexDirection: "column", gap: 10 }}>
          {[
            { emoji: "⚡", text: "Real-time delivery tracking", color: "#fbbf24" },
            { emoji: "🏪", text: "Find restaurants near you", color: "#e53e3e" },
            { emoji: "🛡️", text: "Precise delivery estimates", color: "#38a169" },
          ].map((f, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, background: "#f9fafb", borderRadius: 14, padding: "12px 16px" }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: "white", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }}>{f.emoji}</div>
              <span style={{ fontSize: 13, fontWeight: 600, color: "#374151" }}>{f.text}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ padding: "16px 24px 32px" }}>
        {fetching ? (
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, padding: "20px 0" }}>
            <div style={{ width: 40, height: 40, border: "3px solid #fecaca", borderTopColor: "#e53e3e", borderRadius: "50%", animation: "spin 0.9s linear infinite" }} />
            <p style={{ color: "#6b7280", fontWeight: 600, fontSize: 14 }}>Fetching your location…</p>
          </div>
        ) : (
          <>
            <button onClick={() => { setFetching(true); setTimeout(onNext, 2200); }} style={{
              width: "100%", padding: "15px", background: "linear-gradient(135deg,#e53e3e,#c53030)",
              color: "white", borderRadius: 16, fontWeight: 700, fontSize: 15,
              boxShadow: "0 8px 24px rgba(229,62,62,0.3)", marginBottom: 10,
              display: "flex", alignItems: "center", justifyContent: "center", gap: 8
            }}>
              <span>📍</span> Allow Location Access
            </button>
            <button onClick={onNext} style={{ width: "100%", padding: "12px", color: "#9ca3af", fontSize: 13, fontWeight: 500 }}>Enter Location Manually</button>
          </>
        )}
      </div>
    </div>
  );
}

// ─── SCREEN 3: HOME ───────────────────────────────────────────────────────────
function HomeScreen({ onSelect }) {
  const [banner, setBanner] = useState(0);
  const [cat, setCat] = useState(null);
  useEffect(() => { const t = setInterval(() => setBanner(i => (i + 1) % BANNERS.length), 3200); return () => clearInterval(t); }, []);

  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", background: "#f7f7f8" }}>
      {/* Header */}
      <div style={{ background: "white", padding: "48px 16px 14px", boxShadow: "0 1px 8px rgba(0,0,0,0.06)", position: "sticky", top: 0, zIndex: 10 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
            <span style={{ fontSize: 14 }}>📍</span>
            <span style={{ fontWeight: 800, fontSize: 14, color: "#111" }}>Hinjawadi, Pune</span>
            <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth={2.5}><path d="M6 9l6 6 6-6" /></svg>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ fontSize: 18 }}>🔔</span>
            <div style={{ width: 32, height: 32, borderRadius: "50%", background: "#fef2f2", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontSize: 15 }}>👤</span>
            </div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10, background: "#f3f4f6", borderRadius: 14, padding: "11px 14px" }}>
          <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth={2.5}><circle cx={11} cy={11} r={8} /><path d="M21 21l-4.35-4.35" /></svg>
          <span style={{ color: "#9ca3af", fontSize: 13 }}>Restaurant, cuisine, or dish…</span>
        </div>
      </div>

      {/* Scrollable */}
      <div className="app-scroll" style={{ flex: 1 }}>
        {/* Banner */}
        <div style={{ padding: "14px 14px 0" }}>
          <div style={{
            borderRadius: 20, padding: "18px 20px", background: BANNERS[banner].bg,
            display: "flex", alignItems: "center", justifyContent: "space-between",
            transition: "background 0.5s"
          }}>
            <div>
              <p style={{ fontSize: 30, fontWeight: 900, color: "white", lineHeight: 1 }}>{BANNERS[banner].title}</p>
              <p style={{ fontSize: 11, color: "rgba(255,255,255,0.75)", marginTop: 4 }}>{BANNERS[banner].sub}</p>
            </div>
            <span style={{ fontSize: 44 }}>{BANNERS[banner].emoji}</span>
          </div>
          <div style={{ display: "flex", justifyContent: "center", gap: 5, marginTop: 8 }}>
            {BANNERS.map((_, i) => (
              <div key={i} style={{ height: 5, borderRadius: 3, background: i === banner ? "#e53e3e" : "#d1d5db", width: i === banner ? 20 : 6, transition: "all 0.3s" }} />
            ))}
          </div>
        </div>

        {/* Categories */}
        <div style={{ padding: "18px 14px 0" }}>
          <p style={{ fontWeight: 800, fontSize: 15, color: "#111", marginBottom: 12 }}>What's on your mind?</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10 }}>
            {CATEGORIES.map(c => (
              <button key={c.label} onClick={() => setCat(cat === c.label ? null : c.label)} style={{
                display: "flex", flexDirection: "column", alignItems: "center", gap: 5, padding: "10px 4px",
                background: cat === c.label ? "#fef2f2" : "white", borderRadius: 14,
                border: `2px solid ${cat === c.label ? "#e53e3e" : "transparent"}`,
                boxShadow: "0 2px 8px rgba(0,0,0,0.06)", transition: "all 0.2s", transform: cat === c.label ? "scale(0.96)" : "scale(1)"
              }}>
                <span style={{ fontSize: 24 }}>{c.emoji}</span>
                <span style={{ fontSize: 10, fontWeight: 600, color: "#374151" }}>{c.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Restaurants */}
        <div style={{ padding: "18px 14px 20px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
            <p style={{ fontWeight: 800, fontSize: 15, color: "#111" }}>Top restaurants nearby</p>
            <div style={{ display: "flex", alignItems: "center", gap: 5, background: "white", borderRadius: 10, padding: "6px 10px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
              <span style={{ fontSize: 11 }}>📊</span>
              <span style={{ fontSize: 11, fontWeight: 600, color: "#6b7280" }}>Filter</span>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {RESTAURANTS.map(r => (
              <button key={r.id} onClick={() => onSelect(r)} style={{
                background: "white", borderRadius: 20, overflow: "hidden", textAlign: "left",
                boxShadow: "0 3px 12px rgba(0,0,0,0.08)", border: "1px solid #f3f4f6",
                transition: "transform 0.15s, box-shadow 0.15s"
              }}>
                <div style={{ position: "relative", height: 150, background: r.color, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ fontSize: 64 }}>{r.emoji}</span>
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.35) 0%, transparent 50%)" }} />
                  {r.tag && (
                    <div style={{ position: "absolute", top: 10, left: 10, background: r.tag === "Promoted" ? "#ed8936" : "#e53e3e", color: "white", fontSize: 10, fontWeight: 700, padding: "3px 8px", borderRadius: 8 }}>{r.tag}</div>
                  )}
                  <div style={{ position: "absolute", bottom: 10, left: 10, background: "linear-gradient(135deg,#e53e3e,#c53030)", color: "white", fontSize: 10, fontWeight: 700, padding: "4px 10px", borderRadius: 10 }}>{r.offer}</div>
                  <div style={{ position: "absolute", top: 10, right: 10, width: 30, height: 30, background: "rgba(255,255,255,0.9)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13 }}>❤️</div>
                </div>
                <div style={{ padding: "12px 14px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <p style={{ fontWeight: 800, fontSize: 15, color: "#111" }}>{r.name}</p>
                    <div style={{ display: "flex", alignItems: "center", gap: 3, background: "#276749", padding: "3px 7px", borderRadius: 8 }}>
                      <span style={{ color: "white", fontSize: 10 }}>★</span>
                      <span style={{ color: "white", fontSize: 11, fontWeight: 700 }}>{r.rating}</span>
                    </div>
                  </div>
                  <p style={{ fontSize: 11, color: "#9ca3af", marginTop: 2, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{r.cuisine}</p>
                  <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 8 }}>
                    <span style={{ fontSize: 11, color: "#6b7280" }}>⏱ {r.time}</span>
                    <span style={{ fontSize: 11, color: "#6b7280" }}>📍 {r.distance}</span>
                    <span style={{ fontSize: 11, color: "#6b7280" }}>₹{r.priceForTwo} for 2</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── SCREEN 4: MENU ───────────────────────────────────────────────────────────
function MenuScreen({ restaurant, cart, setCart, onViewCart, onBack }) {
  const upd = (id, d) => {
    setCart(prev => {
      const ex = prev.find(c => c.id === id);
      if (!ex && d > 0) { const item = restaurant.items.find(i => i.id === id); return [...prev, { ...item, qty: 1, rid: restaurant.id }]; }
      if (ex) { const q = ex.qty + d; if (q <= 0) return prev.filter(c => c.id !== id); return prev.map(c => c.id === id ? { ...c, qty: q } : c); }
      return prev;
    });
  };
  const total = cart.filter(c => c.rid === restaurant.id).reduce((s, c) => s + c.qty * c.price, 0);
  const count = cart.filter(c => c.rid === restaurant.id).reduce((s, c) => s + c.qty, 0);

  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", background: "#f7f7f8", position: "relative" }}>
      {/* Hero */}
      <div style={{ position: "relative", height: 200, background: restaurant.color, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
        <span style={{ fontSize: 80 }}>{restaurant.emoji}</span>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.6), transparent)" }} />
        <button onClick={onBack} style={{ position: "absolute", top: 48, left: 14, width: 38, height: 38, background: "rgba(255,255,255,0.9)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 2px 8px rgba(0,0,0,0.15)" }}>
          <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth={2.5}><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
        </button>
        <div style={{ position: "absolute", bottom: 14, left: 14, right: 14, display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div>
            <p style={{ color: "white", fontWeight: 800, fontSize: 20 }}>{restaurant.name}</p>
            <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 11, marginTop: 2 }}>{restaurant.cuisine}</p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 4 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 3, background: "#276749", padding: "4px 8px", borderRadius: 8 }}>
              <span style={{ color: "white", fontSize: 10 }}>★</span>
              <span style={{ color: "white", fontSize: 11, fontWeight: 700 }}>{restaurant.rating}</span>
            </div>
            <span style={{ color: "rgba(255,255,255,0.7)", fontSize: 11 }}>{restaurant.time}</span>
          </div>
        </div>
      </div>

      {/* Items */}
      <div className="app-scroll" style={{ flex: 1 }}>
        <div style={{ background: "white", padding: "10px 14px", borderBottom: "1px solid #f3f4f6" }}>
          <p style={{ fontSize: 11, color: "#9ca3af" }}>Menu · {restaurant.items.length} items</p>
        </div>
        <div style={{ padding: "12px 14px", display: "flex", flexDirection: "column", gap: 10, paddingBottom: 100 }}>
          {restaurant.items.map(item => {
            const qty = cart.find(c => c.id === item.id)?.qty || 0;
            return (
              <div key={item.id} style={{ background: "white", borderRadius: 18, padding: "14px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", border: "1px solid #f3f4f6" }}>
                <div style={{ display: "flex", gap: 12 }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
                      <div style={{ width: 12, height: 12, borderRadius: 3, border: `2px solid ${item.veg ? "#276749" : "#e53e3e"}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <div style={{ width: 5, height: 5, borderRadius: "50%", background: item.veg ? "#276749" : "#e53e3e" }} />
                      </div>
                      {item.best && <span style={{ fontSize: 10, fontWeight: 700, color: "#b45309", background: "#fef3c7", padding: "1px 6px", borderRadius: 6 }}>🔥 Bestseller</span>}
                    </div>
                    <p style={{ fontWeight: 700, fontSize: 14, color: "#111" }}>{item.name}</p>
                    <p style={{ fontSize: 11, color: "#9ca3af", marginTop: 3, lineHeight: 1.5 }}>{item.desc}</p>
                    <p style={{ fontWeight: 800, fontSize: 15, color: "#111", marginTop: 8 }}>₹{item.price}</p>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end", gap: 8, flexShrink: 0 }}>
                    <div style={{ width: 76, height: 64, borderRadius: 12, background: item.veg ? "#f0fff4" : "#fff5f5", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36, border: `1px solid ${item.veg ? "#c6f6d5" : "#fed7d7"}` }}>
                      {item.emoji}
                    </div>
                    {qty === 0 ? (
                      <button onClick={() => upd(item.id, 1)} style={{
                        width: 76, padding: "6px 0", border: "2px solid #e53e3e", color: "#e53e3e",
                        borderRadius: 10, fontWeight: 800, fontSize: 13, background: "white", transition: "all 0.15s"
                      }}>ADD</button>
                    ) : (
                      <div style={{ width: 76, background: "#e53e3e", borderRadius: 10, display: "flex", alignItems: "center", overflow: "hidden" }}>
                        <button onClick={() => upd(item.id, -1)} style={{ flex: 1, padding: "6px 0", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 800 }}>−</button>
                        <span style={{ color: "white", fontWeight: 800, fontSize: 13, minWidth: 16, textAlign: "center" }}>{qty}</span>
                        <button onClick={() => upd(item.id, 1)} style={{ flex: 1, padding: "6px 0", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 800 }}>+</button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Cart Bar */}
      {count > 0 && (
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "12px 14px 20px", background: "linear-gradient(to top, white 70%, transparent)" }} className="slide-up">
          <button onClick={onViewCart} style={{
            width: "100%", background: "linear-gradient(135deg,#e53e3e,#c53030)", color: "white", padding: "15px 18px",
            borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "space-between",
            boxShadow: "0 8px 24px rgba(229,62,62,0.4)", transition: "all 0.2s"
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ background: "rgba(0,0,0,0.2)", borderRadius: 10, width: 28, height: 28, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>🛒</div>
              <span style={{ fontWeight: 700, fontSize: 14 }}>{count} {count === 1 ? "item" : "items"} added</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ fontWeight: 800, fontSize: 15 }}>₹{total}</span>
              <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2.5}><path d="M9 18l6-6-6-6" /></svg>
            </div>
          </button>
        </div>
      )}
    </div>
  );
}

// ─── SCREEN 5: CART ───────────────────────────────────────────────────────────
function CartScreen({ cart, onProceed, onBack }) {
  const [couponOpen, setCouponOpen] = useState(false);
  const [applied, setApplied] = useState(null);
  const [toast, setToast] = useState("");

  const itemTotal = cart.reduce((s, c) => s + c.qty * c.price, 0);
  const delivery = 30, tax = 15;
  const disc = applied?.discount || 0;
  const grand = Math.max(0, itemTotal + delivery + tax - disc);

  const apply = (c) => {
    if (itemTotal < c.min) { showToast(`Min. order ₹${c.min} required`); }
    else { setApplied(c); showToast(`🎉 Saved ₹${c.discount}! Coupon applied`); }
    setCouponOpen(false);
  };
  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(""), 3000); };

  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", background: "#f7f7f8", position: "relative" }}>
      {/* Header */}
      <div style={{ background: "white", padding: "48px 14px 14px", boxShadow: "0 1px 8px rgba(0,0,0,0.06)", flexShrink: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <button onClick={onBack} style={{ width: 36, height: 36, background: "#f3f4f6", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth={2.5}><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
          </button>
          <p style={{ fontWeight: 800, fontSize: 18, color: "#111" }}>Your Cart</p>
          <span style={{ marginLeft: "auto", fontSize: 12, color: "#9ca3af" }}>{cart.length} items</span>
        </div>
      </div>

      <div className="app-scroll" style={{ flex: 1, padding: "14px", paddingBottom: 100 }}>
        {/* Items */}
        <div style={{ background: "white", borderRadius: 20, padding: "4px 14px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", marginBottom: 12 }}>
          {cart.map(item => (
            <div key={item.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 0", borderBottom: "1px solid #f9fafb" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 12, height: 12, borderRadius: 3, border: `2px solid ${item.veg ? "#276749" : "#e53e3e"}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <div style={{ width: 5, height: 5, borderRadius: "50%", background: item.veg ? "#276749" : "#e53e3e" }} />
                </div>
                <div>
                  <p style={{ fontWeight: 600, fontSize: 13, color: "#111" }}>{item.name}</p>
                  <p style={{ fontSize: 11, color: "#9ca3af" }}>₹{item.price} each</p>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ display: "flex", alignItems: "center", background: "#fef2f2", border: "1px solid #fecaca", borderRadius: 10, overflow: "hidden" }}>
                  <button style={{ padding: "5px 9px", color: "#e53e3e", fontWeight: 800, fontSize: 14 }}>−</button>
                  <span style={{ fontWeight: 800, fontSize: 13, color: "#c53030", padding: "0 4px" }}>{item.qty}</span>
                  <button style={{ padding: "5px 9px", color: "#e53e3e", fontWeight: 800, fontSize: 14 }}>+</button>
                </div>
                <span style={{ fontWeight: 800, fontSize: 13, color: "#111", minWidth: 50, textAlign: "right" }}>₹{item.qty * item.price}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Coupon */}
        <button onClick={() => setCouponOpen(true)} style={{
          width: "100%", background: "white", borderRadius: 18, padding: "14px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", marginBottom: 12,
          display: "flex", alignItems: "center", gap: 12, border: "1.5px dashed #e5e7eb", transition: "background 0.2s"
        }}>
          {applied ? (
            <>
              <div style={{ width: 34, height: 34, borderRadius: 10, background: "#f0fff4", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>✅</div>
              <div style={{ flex: 1, textAlign: "left" }}>
                <p style={{ fontWeight: 800, fontSize: 13, color: "#276749" }}>{applied.code}</p>
                <p style={{ fontSize: 11, color: "#38a169" }}>₹{applied.discount} saved!</p>
              </div>
              <span style={{ fontSize: 11, color: "#9ca3af" }}>Change</span>
            </>
          ) : (
            <>
              <div style={{ width: 34, height: 34, borderRadius: 10, background: "#fef2f2", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>🏷️</div>
              <div style={{ flex: 1, textAlign: "left" }}>
                <p style={{ fontWeight: 700, fontSize: 13, color: "#111" }}>Apply Coupon / Promo Code</p>
                <p style={{ fontSize: 11, color: "#9ca3af" }}>Save more with exclusive offers</p>
              </div>
              <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth={2.5}><path d="M9 18l6-6-6-6" /></svg>
            </>
          )}
        </button>

        {/* Bill */}
        <div style={{ background: "white", borderRadius: 20, padding: "16px 14px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", marginBottom: 12 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
            <div style={{ width: 3, height: 16, background: "#e53e3e", borderRadius: 2 }} />
            <p style={{ fontWeight: 800, fontSize: 14, color: "#111" }}>Bill Details</p>
          </div>
          {[
            { l: "Item Total", v: `₹${itemTotal}`, color: "#374151" },
            { l: "Delivery Fee", v: `₹${delivery}`, color: "#374151" },
            { l: "GST & Charges", v: `₹${tax}`, color: "#374151" },
            ...(applied ? [{ l: `Coupon (${applied.code})`, v: `-₹${disc}`, color: "#276749", bold: true }] : []),
          ].map((r, i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid #f9fafb" }}>
              <span style={{ fontSize: 13, color: "#6b7280" }}>{r.l}</span>
              <span style={{ fontSize: 13, color: r.color, fontWeight: r.bold ? 700 : 500 }}>{r.v}</span>
            </div>
          ))}
          <div style={{ display: "flex", justifyContent: "space-between", paddingTop: 12, marginTop: 2 }}>
            <span style={{ fontWeight: 800, fontSize: 15, color: "#111" }}>Grand Total</span>
            <span style={{ fontWeight: 900, fontSize: 18, color: "#111" }}>₹{grand}</span>
          </div>
        </div>

        {disc > 0 && (
          <div style={{ background: "#f0fff4", border: "1px solid #c6f6d5", borderRadius: 14, padding: "12px 14px", display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 18 }}>🎁</span>
            <p style={{ fontSize: 13, fontWeight: 700, color: "#276749" }}>You're saving ₹{disc} on this order! 🎉</p>
          </div>
        )}
      </div>

      {/* Proceed */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "12px 14px 24px", background: "white", borderTop: "1px solid #f3f4f6" }}>
        <button onClick={onProceed} style={{
          width: "100%", padding: "15px", background: "linear-gradient(135deg,#e53e3e,#c53030)",
          color: "white", borderRadius: 16, fontWeight: 800, fontSize: 15,
          boxShadow: "0 8px 24px rgba(229,62,62,0.3)"
        }}>Proceed to Payment · ₹{grand}</button>
      </div>

      {/* Toast */}
      {toast && (
        <div style={{
          position: "absolute", top: 70, left: 14, right: 14, background: "#1a1a1a", color: "white",
          padding: "12px 16px", borderRadius: 14, fontSize: 13, fontWeight: 600, textAlign: "center",
          boxShadow: "0 8px 24px rgba(0,0,0,0.3)", zIndex: 50
        }} className="slide-up">{toast}</div>
      )}

      {/* Coupon drawer */}
      {couponOpen && (
        <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 40, display: "flex", alignItems: "flex-end" }} onClick={() => setCouponOpen(false)}>
          <div style={{ background: "white", width: "100%", borderRadius: "24px 24px 0 0", padding: "20px 16px 32px" }} className="slide-up" onClick={e => e.stopPropagation()}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
              <p style={{ fontWeight: 800, fontSize: 16, color: "#111" }}>Available Coupons</p>
              <button onClick={() => setCouponOpen(false)} style={{ width: 30, height: 30, background: "#f3f4f6", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>✕</button>
            </div>
            {COUPONS.map(c => (
              <div key={c.code} style={{ border: "1.5px dashed #e5e7eb", borderRadius: 16, padding: "14px", marginBottom: 12 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 10 }}>
                  <div>
                    <p style={{ fontWeight: 900, fontSize: 16, color: c.color, letterSpacing: 1 }}>{c.code}</p>
                    <p style={{ fontWeight: 700, fontSize: 13, color: "#374151", marginTop: 2 }}>{c.title}</p>
                    <p style={{ fontSize: 11, color: "#9ca3af", marginTop: 1 }}>{c.desc}</p>
                  </div>
                  <button onClick={() => apply(c)} style={{
                    padding: "8px 16px", border: `2px solid #e53e3e`, color: "#e53e3e",
                    borderRadius: 10, fontWeight: 800, fontSize: 12, background: "white", flexShrink: 0
                  }}>APPLY</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── SCREEN 6: PAYMENT ────────────────────────────────────────────────────────
function PaymentScreen({ cart, onPaid, onBack }) {
  const [sel, setSel] = useState("gpay");
  const [proc, setProc] = useState(false);
  const itemTotal = cart.reduce((s, c) => s + c.qty * c.price, 0);
  const grand = itemTotal + 30 + 15;

  const pay = () => { setProc(true); setTimeout(() => { setProc(false); onPaid(); }, 2600); };

  const groups = [
    { key: "upi", label: "UPI & Wallets" },
    { key: "card", label: "Cards & Net Banking" },
    { key: "cash", label: "Pay on Delivery" },
  ];

  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", background: "#f7f7f8", position: "relative" }}>
      <div style={{ background: "white", padding: "48px 14px 14px", boxShadow: "0 1px 8px rgba(0,0,0,0.06)", flexShrink: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <button onClick={onBack} style={{ width: 36, height: 36, background: "#f3f4f6", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth={2.5}><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
          </button>
          <div>
            <p style={{ fontWeight: 800, fontSize: 17, color: "#111" }}>Select Payment</p>
            <p style={{ fontSize: 11, color: "#9ca3af" }}>Amount: <b style={{ color: "#374151" }}>₹{grand}</b></p>
          </div>
        </div>
      </div>

      <div className="app-scroll" style={{ flex: 1, padding: "14px", paddingBottom: 100 }}>
        <div style={{ background: "linear-gradient(135deg,#e53e3e,#c53030)", borderRadius: 20, padding: "18px 20px", marginBottom: 16, color: "white" }}>
          <p style={{ fontSize: 11, color: "rgba(255,255,255,0.7)", marginBottom: 4 }}>Total payable</p>
          <p style={{ fontSize: 34, fontWeight: 900 }}>₹{grand}</p>
          <p style={{ fontSize: 11, color: "rgba(255,255,255,0.6)", marginTop: 2 }}>Including all taxes & delivery</p>
        </div>

        {groups.map(g => (
          <div key={g.key} style={{ marginBottom: 14 }}>
            <p style={{ fontSize: 10, fontWeight: 700, color: "#9ca3af", textTransform: "uppercase", letterSpacing: 1, marginBottom: 8, paddingLeft: 4 }}>{g.label}</p>
            <div style={{ background: "white", borderRadius: 18, overflow: "hidden", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
              {PAYMENT_METHODS.filter(m => m.group === g.key).map((m, i, arr) => (
                <button key={m.id} onClick={() => setSel(m.id)} style={{
                  width: "100%", display: "flex", alignItems: "center", gap: 12, padding: "14px 16px",
                  background: sel === m.id ? "#fef2f2" : "transparent",
                  borderBottom: i < arr.length - 1 ? "1px solid #f9fafb" : "none",
                  transition: "background 0.15s"
                }}>
                  <span style={{ fontSize: 22, width: 30, textAlign: "center" }}>{m.emoji}</span>
                  <div style={{ flex: 1, textAlign: "left" }}>
                    <p style={{ fontWeight: 600, fontSize: 13, color: sel === m.id ? "#c53030" : "#111" }}>{m.label}</p>
                    <p style={{ fontSize: 11, color: "#9ca3af" }}>{m.sub}</p>
                  </div>
                  <div style={{
                    width: 20, height: 20, borderRadius: "50%",
                    border: `2px solid ${sel === m.id ? "#e53e3e" : "#d1d5db"}`,
                    background: sel === m.id ? "#e53e3e" : "transparent",
                    display: "flex", alignItems: "center", justifyContent: "center"
                  }}>
                    {sel === m.id && <div style={{ width: 8, height: 8, borderRadius: "50%", background: "white" }} />}
                  </div>
                </button>
              ))}
            </div>
          </div>
        ))}
        <div style={{ display: "flex", alignItems: "center", gap: 6, justifyContent: "center", marginTop: 8 }}>
          <span style={{ fontSize: 13 }}>🔒</span>
          <p style={{ fontSize: 11, color: "#9ca3af" }}>Secured by 256-bit SSL encryption</p>
        </div>
      </div>

      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "12px 14px 24px", background: "white", borderTop: "1px solid #f3f4f6" }}>
        <button onClick={pay} style={{
          width: "100%", padding: "15px", background: "linear-gradient(135deg,#e53e3e,#c53030)",
          color: "white", borderRadius: 16, fontWeight: 800, fontSize: 15,
          boxShadow: "0 8px 24px rgba(229,62,62,0.3)",
          display: "flex", alignItems: "center", justifyContent: "center", gap: 8
        }}>
          <span>⚡</span> Pay ₹{grand} &amp; Place Order
        </button>
      </div>

      {proc && (
        <div style={{ position: "absolute", inset: 0, background: "rgba(15,15,15,0.85)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 20, zIndex: 50 }} className="fade-in">
          <div style={{ position: "relative", width: 88, height: 88 }}>
            <div style={{ position: "absolute", inset: 0, borderRadius: "50%", border: "4px solid rgba(229,62,62,0.2)" }} />
            <div style={{ position: "absolute", inset: 0, borderRadius: "50%", border: "4px solid transparent", borderTopColor: "#e53e3e", animation: "spin 0.9s linear infinite" }} />
            <div style={{ position: "absolute", inset: 8, borderRadius: "50%", background: "#e53e3e", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28 }}>🔒</div>
          </div>
          <div style={{ textAlign: "center" }}>
            <p style={{ color: "white", fontWeight: 800, fontSize: 18 }}>Processing Payment</p>
            <p style={{ color: "#9ca3af", fontSize: 13, marginTop: 6 }}>Securing your transaction…</p>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── SCREEN 7: TRACKING ───────────────────────────────────────────────────────
function TrackingScreen({ onNew }) {
  const [mins, setMins] = useState(22);
  const [riderPct, setRiderPct] = useState(0);
  const [statusIdx, setStatusIdx] = useState(0);
  const [confetti, setConfetti] = useState([]);
  const [showConf, setShowConf] = useState(true);

  const statuses = [
    { icon: "🍳", text: "Restaurant is preparing your order" },
    { icon: "📦", text: "Rider has picked up your food" },
    { icon: "🛵", text: "Rider is on the way to you" },
    { icon: "📍", text: "Rider is near your location!" },
  ];

  useEffect(() => {
    const pieces = Array.from({ length: 28 }, (_, i) => ({
      id: i, x: Math.random() * 100,
      delay: Math.random() * 1.5, dur: 2 + Math.random(),
      color: ["#e53e3e","#f6ad55","#68d391","#63b3ed","#b794f4","#fbd38d"][i % 6],
      size: 6 + Math.random() * 7, round: Math.random() > 0.5,
    }));
    setConfetti(pieces);
    const t = setTimeout(() => setShowConf(false), 3800);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const r = setInterval(() => setRiderPct(p => Math.min(100, p + 1.8)), 500);
    const s = setInterval(() => setStatusIdx(i => Math.min(statuses.length - 1, i + 1)), 5500);
    return () => { clearInterval(r); clearInterval(s); };
  }, []);

  // Path checkpoints (% of 300×180 canvas)
  const path = [
    { x: 10, y: 75 }, { x: 22, y: 60 }, { x: 38, y: 50 },
    { x: 54, y: 40 }, { x: 70, y: 30 }, { x: 86, y: 20 }
  ];

  const t = Math.min(riderPct / 100, 0.999);
  const seg = Math.floor(t * (path.length - 1));
  const segT = t * (path.length - 1) - seg;
  const rp = { x: path[seg].x + (path[seg + 1].x - path[seg].x) * segT, y: path[seg].y + (path[seg + 1].y - path[seg].y) * segT };

  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", background: "#f7f7f8", position: "relative", overflow: "hidden" }}>
      {/* Confetti */}
      {showConf && confetti.map(c => (
        <div key={c.id} style={{
          position: "absolute", left: `${c.x}%`, top: -20, width: c.size, height: c.size,
          background: c.color, borderRadius: c.round ? "50%" : 3, zIndex: 60, pointerEvents: "none",
          animation: `fall ${c.dur}s ${c.delay}s ease-in forwards`,
        }} />
      ))}

      {/* Header */}
      <div style={{ background: "white", padding: "48px 14px 20px", textAlign: "center", boxShadow: "0 1px 8px rgba(0,0,0,0.06)", flexShrink: 0 }}>
        <div style={{ width: 64, height: 64, borderRadius: "50%", background: "#f0fff4", border: "2px solid #c6f6d5", margin: "0 auto 10px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32 }}>✅</div>
        <h1 style={{ fontSize: 24, fontWeight: 900, color: "#111" }}>Order Confirmed!</h1>
        <p style={{ fontSize: 13, color: "#6b7280", marginTop: 4 }}>Your food is being prepared with love 🍽️</p>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#fff7ed", border: "1px solid #fed7aa", borderRadius: 14, padding: "10px 18px", marginTop: 12 }}>
          <span style={{ fontSize: 16 }}>⏱</span>
          <span style={{ fontWeight: 700, color: "#c2410c", fontSize: 14 }}>Arriving in {mins} mins</span>
        </div>
      </div>

      <div className="app-scroll" style={{ flex: 1 }}>
        {/* Map */}
        <div style={{ margin: "14px", background: "white", borderRadius: 20, overflow: "hidden", boxShadow: "0 3px 12px rgba(0,0,0,0.08)" }}>
          <div style={{ position: "relative", height: 180, background: "linear-gradient(135deg,#ecfdf5,#eff6ff,#f0fdf4)", overflow: "hidden" }}>
            {/* Grid */}
            {[25, 50, 75].map(v => (
              <div key={v}>
                <div style={{ position: "absolute", left: 0, right: 0, top: `${v}%`, borderTop: "1px solid rgba(16,185,129,0.12)" }} />
                <div style={{ position: "absolute", top: 0, bottom: 0, left: `${v}%`, borderLeft: "1px solid rgba(16,185,129,0.12)" }} />
              </div>
            ))}

            {/* SVG Path */}
            <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} preserveAspectRatio="none">
              <defs>
                <linearGradient id="pg" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#e53e3e" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#10b981" stopOpacity="0.6" />
                </linearGradient>
              </defs>
              <polyline
                points={path.map(p => `${p.x}%,${p.y}%`).join(" ")}
                fill="none" stroke="url(#pg)" strokeWidth="3" strokeDasharray="7,5" vectorEffect="non-scaling-stroke"
              />
              <polyline
                points={path.slice(0, seg + 2).map(p => `${p.x}%,${p.y}%`).join(" ")}
                fill="none" stroke="#10b981" strokeWidth="3" vectorEffect="non-scaling-stroke" opacity="0.8"
              />
            </svg>

            {/* Restaurant pin */}
            <div style={{ position: "absolute", left: `${path[0].x}%`, top: `${path[0].y}%`, transform: "translate(-50%,-50%)" }}>
              <div style={{ width: 38, height: 38, borderRadius: "50%", background: "#e53e3e", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, border: "2.5px solid white", boxShadow: "0 3px 10px rgba(229,62,62,0.4)" }}>🏪</div>
              <div style={{ marginTop: 3, background: "rgba(255,255,255,0.92)", padding: "2px 7px", borderRadius: 8, fontSize: 9, fontWeight: 700, color: "#374151", textAlign: "center", backdropFilter: "blur(4px)" }}>Restaurant</div>
            </div>

            {/* Home pin */}
            <div style={{ position: "absolute", left: `${path[path.length - 1].x}%`, top: `${path[path.length - 1].y}%`, transform: "translate(-50%,-50%)" }}>
              <div style={{ width: 38, height: 38, borderRadius: "50%", background: "#10b981", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, border: "2.5px solid white", boxShadow: "0 3px 10px rgba(16,185,129,0.4)" }}>🏠</div>
              <div style={{ marginTop: 3, background: "rgba(255,255,255,0.92)", padding: "2px 7px", borderRadius: 8, fontSize: 9, fontWeight: 700, color: "#374151", textAlign: "center" }}>Your home</div>
            </div>

            {/* Rider */}
            <div className="rider-dot" style={{ position: "absolute", left: `${rp.x}%`, top: `${rp.y}%`, transform: "translate(-50%,-50%)", zIndex: 10 }}>
              <div style={{ width: 38, height: 38, borderRadius: "50%", background: "#f59e0b", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, border: "2.5px solid white", boxShadow: "0 4px 14px rgba(245,158,11,0.5)", animation: "bounce-soft 1.5s ease-in-out infinite" }}>🛵</div>
            </div>

            {/* Progress */}
            <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 4, background: "#e5e7eb" }}>
              <div style={{ height: "100%", background: "linear-gradient(90deg,#e53e3e,#10b981)", width: `${riderPct}%`, transition: "width 0.5s ease" }} />
            </div>
          </div>
          <div style={{ padding: "8px 14px", background: "#f0fdf4" }}>
            <p style={{ fontSize: 11, color: "#6b7280", textAlign: "center", fontWeight: 500 }}>🔴 Live tracking · Updates every 30s</p>
          </div>
        </div>

        {/* Rider card */}
        <div style={{ margin: "0 14px 12px", background: "white", borderRadius: 20, padding: "14px 16px", boxShadow: "0 3px 12px rgba(0,0,0,0.08)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 52, height: 52, borderRadius: 14, background: "#fef3c7", border: "1px solid #fde68a", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, flexShrink: 0 }}>🧑‍✈️</div>
            <div style={{ flex: 1 }}>
              <p style={{ fontWeight: 800, fontSize: 15, color: "#111" }}>Rahul Kumar</p>
              <p style={{ fontSize: 11, color: "#9ca3af" }}>⭐ 4.8 · 1,240 deliveries</p>
              <div style={{ marginTop: 6, display: "inline-flex", alignItems: "center", gap: 5, background: "#fffbeb", border: "1px solid #fde68a", borderRadius: 10, padding: "4px 10px" }}>
                <span style={{ fontSize: 13 }}>{statuses[statusIdx].icon}</span>
                <span style={{ fontSize: 11, fontWeight: 600, color: "#92400e" }}>{statuses[statusIdx].text}</span>
              </div>
            </div>
            <button style={{ width: 42, height: 42, background: "#10b981", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, boxShadow: "0 4px 14px rgba(16,185,129,0.35)", flexShrink: 0 }}>📞</button>
          </div>
        </div>

        {/* Order ID */}
        <div style={{ margin: "0 14px 20px", background: "white", borderRadius: 20, padding: "14px 16px", boxShadow: "0 3px 12px rgba(0,0,0,0.08)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <p style={{ fontSize: 11, color: "#9ca3af" }}>Order ID</p>
            <p style={{ fontWeight: 800, fontSize: 14, color: "#111", marginTop: 2 }}>#ZOM{Math.floor(Math.random() * 900000 + 100000)}</p>
          </div>
          <button onClick={onNew} style={{ padding: "10px 18px", background: "#fef2f2", border: "1.5px solid #fecaca", borderRadius: 14, color: "#e53e3e", fontWeight: 700, fontSize: 13 }}>
            New Order
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── ROOT APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [step, setStep] = useState(1);
  const [restaurant, setRestaurant] = useState(null);
  const [cart, setCart] = useState([]);

  const reset = () => { setCart([]); setRestaurant(null); setStep(1); };

  const goTo = (s) => {
    if (s === 4 && !restaurant) setRestaurant(RESTAURANTS[0]);
    setStep(s);
  };

  const STEPS = ["", "Login", "Location", "Home", "Menu", "Cart", "Payment", "Order"];

  return (
    <>
      <GlobalStyles />
      <div style={{
        minHeight: "100vh", background: "linear-gradient(135deg,#1a1a2e 0%,#16213e 50%,#0f3460 100%)",
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
        padding: "20px 16px", fontFamily: "'Inter', -apple-system, sans-serif"
      }}>
        {/* Phone shell */}
        <div style={{
          position: "relative", width: 375, height: 812,
          background: "white", borderRadius: 48,
          boxShadow: "0 0 0 10px #111, 0 0 0 12px #333, 0 40px 100px rgba(0,0,0,0.7)",
          overflow: "hidden", flexShrink: 0
        }}>
          {/* Notch */}
          <div style={{ position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)", width: 130, height: 28, background: "#111", borderRadius: "0 0 22px 22px", zIndex: 100 }} />

          {/* Screen content */}
          <div style={{ position: "absolute", inset: 0, paddingTop: 28, overflow: "hidden" }}>
            {step === 1 && <LoginScreen onNext={() => setStep(2)} />}
            {step === 2 && <LocationScreen onNext={() => setStep(3)} />}
            {step === 3 && <HomeScreen onSelect={r => { setRestaurant(r); setStep(4); }} />}
            {step === 4 && restaurant && <MenuScreen restaurant={restaurant} cart={cart} setCart={setCart} onViewCart={() => setStep(5)} onBack={() => setStep(3)} />}
            {step === 5 && <CartScreen cart={cart} onProceed={() => setStep(6)} onBack={() => setStep(4)} />}
            {step === 6 && <PaymentScreen cart={cart} onPaid={() => setStep(7)} onBack={() => setStep(5)} />}
            {step === 7 && <TrackingScreen onNew={reset} />}
          </div>

          {/* Step dot nav */}
          <div style={{ position: "absolute", bottom: 10, left: "50%", transform: "translateX(-50%)", display: "flex", gap: 5, zIndex: 90 }}>
            {[1,2,3,4,5,6,7].map(s => (
              <button key={s} onClick={() => goTo(s)} style={{
                height: 6, borderRadius: 3, transition: "all 0.25s",
                width: step === s ? 22 : 6,
                background: step === s ? "#e53e3e" : "rgba(150,150,150,0.5)",
                border: "none", cursor: "pointer"
              }} />
            ))}
          </div>
        </div>

        {/* Step indicator outside phone */}
        <div style={{ marginTop: 24, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
          <div style={{
            display: "flex", alignItems: "center", gap: 6, background: "rgba(255,255,255,0.08)",
            backdropFilter: "blur(12px)", borderRadius: 16, padding: "8px 16px", border: "1px solid rgba(255,255,255,0.1)"
          }}>
            {[1,2,3,4,5,6,7].map(s => (
              <button key={s} onClick={() => goTo(s)} style={{
                padding: "4px 10px", borderRadius: 10, fontSize: 11, fontWeight: 700, transition: "all 0.2s",
                background: step === s ? "#e53e3e" : "transparent",
                color: step === s ? "white" : "rgba(255,255,255,0.4)",
                border: step === s ? "none" : "1px solid transparent"
              }}>{s}</button>
            ))}
          </div>
          <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 12 }}>Screen {step}: <span style={{ color: "rgba(255,255,255,0.8)", fontWeight: 600 }}>{STEPS[step]}</span></p>
        </div>
      </div>
    </>
  );
}
