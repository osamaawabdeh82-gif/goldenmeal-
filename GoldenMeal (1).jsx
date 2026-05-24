import { useState, useEffect, useRef } from "react";

const G = {
  gold: "#C9A84C", goldLight: "#E8C870", goldDark: "#9B7835",
  goldGlow: "rgba(201,168,76,0.18)", goldBorder: "rgba(201,168,76,0.3)",
  black: "#080808", surface: "#111111", surface2: "#181818", surface3: "#222",
  border: "rgba(255,255,255,0.08)", borderMid: "rgba(255,255,255,0.14)",
  text: "#FFFFFF", sub: "rgba(255,255,255,0.62)", muted: "rgba(255,255,255,0.35)",
  green: "#22C55E", orange: "#F97316", red: "#EF4444", blue: "#3B82F6",
  cream: "#FBF8F2", creamDark: "#F0EBE0",
  gmRed: "#C0392B", gmRedLight: "#E74C3C",
};

const font = `'Segoe UI', 'Helvetica Neue', Arial, sans-serif`;

// ── REAL GOLDEN MEAL MENU DATA ──────────────────────────────────────────
const CATS = [
  { id: 1, ar: "شاورما", en: "Shawarma", emoji: "🌯" },
  { id: 2, ar: "ساندويش", en: "Sandwiches", emoji: "🍔" },
  { id: 3, ar: "دجاج مقلي", en: "Fried Chicken", emoji: "🍗" },
  { id: 4, ar: "مشاوي", en: "Grill Chicken", emoji: "🔥" },
];

const MENU = [
  // ── شاورما ──
  { id:1,  cat:1, ar:"ساندويش سوبر — وجبة سادة",   en:"Super Shawarma Sandwich",       price:1.40, time:4,  emoji:"🌯", desc:"مقبلات · ملومة", tag:"سادة",    rating:4.7, votes:612, popular:true },
  { id:2,  cat:1, ar:"ساندويش سوبر — وجبة فردية",  en:"Super Shawarma Meal",            price:2.00, time:6,  emoji:"🌯", desc:"بطاطا · مقبلات · ملومة · صوص مكسيكي", tag:"فردية", rating:4.8, votes:843, popular:true },
  { id:3,  cat:1, ar:"ساندويش سوبر عادي + سوبر",   en:"Super + Regular Shawarma Meal",  price:2.65, time:7,  emoji:"🌯", desc:"بطاطا · مقبلات · ملومة · صوص مكسيكي", tag:"وجبة سوبر", rating:4.6, votes:388 },
  { id:4,  cat:1, ar:"ساندويش سوبر عدد 2 — ديل",   en:"2 Super Shawarma — Deal",        price:3.25, time:8,  emoji:"🌯", desc:"بطاطا · مقبلات · ملومة · صوص مكسيكي", tag:"وجبة ديل", rating:4.7, votes:291 },
  { id:5,  cat:1, ar:"ساندويش سوبر عدد 3 — تريل",  en:"3 Super Shawarma — Triple",      price:4.30, time:10, emoji:"🌯", desc:"بطاطا · 2 ملومة · مقبلات · صوص مكسيكي", tag:"وجبة تريل", rating:4.8, votes:224 },
  { id:6,  cat:1, ar:"ساندويش سوبر عدد 4 — توفير", en:"4 Super Shawarma — Saver",       price:6.25, time:12, emoji:"🌯", desc:"بطاطا · 2 ملومة · مقبلات · صوص مكسيكي", tag:"وجبة التوفير", rating:4.9, votes:178, popular:true },
  { id:7,  cat:1, ar:"ساندويش سوبر عدد 8 — وليمة", en:"8 Super Shawarma — Feast",       price:12.50,time:18, emoji:"🌯", desc:"4 بطاطا · 2 ملومة · مقبلات · 2 صوص مكسيكي", tag:"وجبة الوليمة", rating:4.9, votes:132 },
  { id:8,  cat:1, ar:"ساندويش سوبر عدد 10 — عزيمة",en:"10 Super Shawarma — Grand",      price:15.75,time:22, emoji:"🌯", desc:"6 بطاطا · 3 ملومة · مقبلات · 3 صوص مكسيكي", tag:"وجبة العزيمة", rating:5.0, votes:89 },

  // ── ساندويش ──
  { id:9,  cat:2, ar:"كلاسيك فيليه — ساندويش",     en:"Classic Fillet Sandwich",        price:1.75, time:6,  emoji:"🍔", desc:"ساندويش كلاسيك فيليه مقرمش", tag:"عادي | حار", rating:4.6, votes:445 },
  { id:10, cat:2, ar:"كلاسيك فيليه — وجبة",        en:"Classic Fillet Meal",             price:2.50, time:8,  emoji:"🍔", desc:"مع بطاطا مقلية ومشروب غازي", popular:true, rating:4.7, votes:512 },
  { id:11, cat:2, ar:"رانش فيليه — ساندويش",       en:"Ranch Fillet Sandwich",           price:1.75, time:6,  emoji:"🍔", desc:"فيليه مع صوص رانش مميز", rating:4.6, votes:334 },
  { id:12, cat:2, ar:"رانش فيليه — وجبة",          en:"Ranch Fillet Meal",               price:2.50, time:8,  emoji:"🍔", desc:"مع بطاطا مقلية ومشروب غازي", rating:4.7, votes:289 },
  { id:13, cat:2, ar:"باربيكيو فيليه — ساندويش",   en:"BBQ Fillet Sandwich",             price:1.75, time:6,  emoji:"🍔", desc:"فيليه مع صوص باربيكيو لذيذ", rating:4.5, votes:267 },
  { id:14, cat:2, ar:"باربيكيو فيليه — وجبة",      en:"BBQ Fillet Meal",                 price:2.50, time:8,  emoji:"🍔", desc:"مع بطاطا مقلية ومشروب غازي", rating:4.6, votes:198 },
  { id:15, cat:2, ar:"كرسبي كلاسيك — ساندويش",     en:"Crispy Classic Sandwich",         price:1.30, time:5,  emoji:"🍗", desc:"دجاج كرسبي مقرمش كلاسيك | عادي أو حار", tag:"عادي | حار", rating:4.5, votes:398, popular:true },
  { id:16, cat:2, ar:"كرسبي كلاسيك — وجبة",        en:"Crispy Classic Meal",             price:2.00, time:7,  emoji:"🍗", desc:"مع بطاطا مقلية ومشروب غازي", rating:4.6, votes:467 },
  { id:17, cat:2, ar:"كرسبي رانش — ساندويش",       en:"Crispy Ranch Sandwich",           price:1.30, time:5,  emoji:"🍗", desc:"كرسبي مع صوص رانش", rating:4.5, votes:278 },
  { id:18, cat:2, ar:"كرسبي رانش — وجبة",          en:"Crispy Ranch Meal",               price:2.00, time:7,  emoji:"🍗", desc:"مع بطاطا مقلية ومشروب غازي", rating:4.5, votes:212 },
  { id:19, cat:2, ar:"كرسبي باربيكيو — ساندويش",   en:"Crispy BBQ Sandwich",             price:1.30, time:5,  emoji:"🍗", desc:"كرسبي مع صوص باربيكيو", rating:4.4, votes:231 },
  { id:20, cat:2, ar:"كرسبي باربيكيو — وجبة",      en:"Crispy BBQ Meal",                 price:2.00, time:7,  emoji:"🍗", desc:"مع بطاطا مقلية ومشروب غازي", rating:4.5, votes:187 },
  { id:21, cat:2, ar:"بيج جولدن — ساندويش",        en:"Big Golden Sandwich",             price:1.95, time:7,  emoji:"🍔", desc:"برجر كبير بتتبيلة الوجبة الذهبية المميزة", popular:true, rating:4.8, votes:523 },
  { id:22, cat:2, ar:"بيج جولدن — وجبة",           en:"Big Golden Meal",                 price:2.80, time:9,  emoji:"🍔", desc:"مع بطاطا مقلية ومشروب غازي", popular:true, rating:4.9, votes:612 },
  { id:23, cat:2, ar:"سوبر تيستي — ساندويش",       en:"Super Testy Sandwich",            price:1.80, time:6,  emoji:"🍔", desc:"ساندويش بطعم سوبر مميز", rating:4.6, votes:344 },
  { id:24, cat:2, ar:"سوبر تيستي — وجبة",          en:"Super Testy Meal",                price:2.65, time:8,  emoji:"🍔", desc:"مع بطاطا مقلية ومشروب غازي", rating:4.7, votes:289 },
  { id:25, cat:2, ar:"راب الوجبة الذهبية — ساندويش",en:"Golden Meal Wrap Sandwich",      price:1.40, time:5,  emoji:"🌯", desc:"راب دجاج ذهبي طري ومقرمش", rating:4.5, votes:211 },
  { id:26, cat:2, ar:"راب الوجبة الذهبية — وجبة",  en:"Golden Meal Wrap Meal",           price:2.25, time:7,  emoji:"🌯", desc:"مع بطاطا مقلية ومشروب غازي", rating:4.6, votes:178 },

  // ── دجاج مقلي ──
  { id:27, cat:3, ar:"كومبو 1 — 3 قطع دجاج",       en:"Combo 1 — 3 Pcs Chicken",        price:2.65, time:10, emoji:"🍗", desc:"3 قطع (قطعتين+جناح) · بطاطا · ملومة · كولسلو · خبز · كولا", tag:"كومبو 1", rating:4.6, votes:512, popular:true },
  { id:28, cat:3, ar:"كومبو 2 — 4 قطع دجاج",       en:"Combo 2 — 4 Pcs Chicken",        price:3.35, time:12, emoji:"🍗", desc:"4 قطع · بطاطا · ملومة · كولسلو · خبز · كولا", tag:"كومبو 2", rating:4.7, votes:434 },
  { id:29, cat:3, ar:"كرسبي 2 — 5 قطع",            en:"Crispy 2 — 5 Pcs",               price:2.95, time:10, emoji:"🍗", desc:"5 قطع كرسبي · بطاطا · ملومة · كولسلو · خبز · كولا", tag:"كرسبي 2", rating:4.6, votes:378 },
  { id:30, cat:3, ar:"الوجبة الخفيفة — بروستد",     en:"Light Meal — Broasted",          price:2.85, time:10, emoji:"🍗", desc:"3 قطع بروستد · صحن أرز بسمتي · صوص · كولا", tag:"وجبة خفيفة", rating:4.7, votes:289 },
  { id:31, cat:3, ar:"كرسبي 1 — 3 قطع",            en:"Crispy 1 — 3 Pcs",               price:2.65, time:9,  emoji:"🍗", desc:"3 قطع كرسبي · صحن أرز بسمتي · صوص · كولا", tag:"كرسبي 1", rating:4.5, votes:267 },
  { id:32, cat:3, ar:"كومبو 6 — بروستد 4 قطع",     en:"Combo 6 — Broasted 4 Pcs",       price:3.55, time:12, emoji:"🍗", desc:"4 قطع بروستد · صحن أرز بسمتي · صوص · كولا", tag:"كومبو 6", rating:4.7, votes:312 },
  { id:33, cat:3, ar:"كرسبي 3 — 10 قطع",           en:"Crispy 3 — 10 Pcs",              price:5.45, time:15, emoji:"🍗", desc:"10 قطع كرسبي · بطاطا · 2 ملومة · 2 خبز · 2 كولا", tag:"كرسبي 3", rating:4.8, votes:198 },
  { id:34, cat:3, ar:"كومبو 3 — 8 قطع دجاج",       en:"Combo 3 — 8 Pcs Chicken",        price:6.75, time:18, emoji:"🍗", desc:"8 قطع · 2 بطاطا · 2 ملومة · 2 خبز · 3 كولا", tag:"كومبو 3", rating:4.8, votes:231, popular:true },
  { id:35, cat:3, ar:"كرسبي 4 — 10 قطع + أرز",     en:"Crispy 4 — 10 Pcs + Rice",      price:6.75, time:16, emoji:"🍗", desc:"10 قطع كرسبي · 2 صحن أرز بسمتي · 2 صوص · 2 كولا", tag:"كرسبي 4", rating:4.8, votes:176 },
  { id:36, cat:3, ar:"كومبو 4 — 12 قطعة دجاج",     en:"Combo 4 — 12 Pcs Chicken",       price:9.95, time:20, emoji:"🍗", desc:"12 قطعة · 3 بطاطا · 4 ملومة · 4 كولسلو · 4 خبز · 3 كولا", tag:"كومبو 4", rating:4.9, votes:154 },
  { id:37, cat:3, ar:"كومبو 7 — كرسبي 8 قطع",      en:"Combo 7 — Crispy 8 Pcs",         price:7.95, time:18, emoji:"🍗", desc:"8 قطع كرسبي · 3 أرز بسمتي · 3 صوص · 2 كولا", tag:"كومبو 7", rating:4.8, votes:143 },
  { id:38, cat:3, ar:"كومبو 5 — 16 قطعة دجاج",     en:"Combo 5 — 16 Pcs Chicken",       price:12.65,time:25, emoji:"🍗", desc:"16 قطعة · 3 بطاطا · 5 ملومة · 6 كولسلو · 3 خبز · 3 كولا", tag:"كومبو 5", rating:4.9, votes:112 },
  { id:39, cat:3, ar:"كومبو 8 — 16 قطعة + أرز",    en:"Combo 8 — 16 Pcs + Rice",       price:13.55,time:25, emoji:"🍗", desc:"16 قطعة · 4 أرز بسمتي · 4 صوص · 4 كولا", tag:"كومبو 8", rating:4.9, votes:98 },
  { id:40, cat:3, ar:"كومبو 9 — 21 قطعة دجاج",     en:"Combo 9 — 21 Pcs Chicken",       price:17.15,time:28, emoji:"🍗", desc:"21 قطعة · 4 بطاطا · 4 ملومة · 6 كولسلو · 6 خبز · 6 كولا", tag:"كومبو 9", rating:5.0, votes:67 },

  // ── مشاوي ──
  { id:41, cat:4, ar:"مشاوي 1 — نصف دجاجة",        en:"Grill 1 — Half Chicken",         price:3.55, time:15, emoji:"🔥", desc:"قطعتين دجاج (نصف دجاجة) · أرز بسمتي · صوص · كولا", tag:"مشاوي 1", rating:4.7, votes:334, popular:true },
  { id:42, cat:4, ar:"مشاوي 2 — نصف دجاجة تكا",    en:"Grill 2 — Half Tika Chicken",    price:3.55, time:15, emoji:"🔥", desc:"6 قطع دجاج (نصف دجاجة) · أرز بسمتي · صوص · كولا", tag:"مشاوي 2", rating:4.7, votes:298 },
  { id:43, cat:4, ar:"مشاوي 3 — نصف دجاجة",        en:"Grill 3 — Half Chicken",         price:3.25, time:14, emoji:"🔥", desc:"قطعتين دجاج · بطاطا · ملومة · كولا · خبز تورتيلا", tag:"مشاوي 3", rating:4.6, votes:245 },
  { id:44, cat:4, ar:"مشاوي 4 — نصف دجاجة تكا",    en:"Grill 4 — Half Tika",            price:3.45, time:14, emoji:"🔥", desc:"6 قطع دجاج · بطاطا · ملومة · كولا · خبز تورتيلا", tag:"مشاوي 4", rating:4.6, votes:212 },
  { id:45, cat:4, ar:"مشاوي 5 — دجاجة كاملة",      en:"Grill 5 — Full Chicken",         price:5.95, time:20, emoji:"🔥", desc:"4 قطع دجاج (دجاجة كاملة) · بطاطا · ملومة · 2 كولا · 2 خبز تورتيلا", tag:"مشاوي 5", rating:4.8, votes:187, popular:true },
  { id:46, cat:4, ar:"مشاوي 6 — دجاجة كاملة تكا",  en:"Grill 6 — Full Tika Chicken",    price:6.65, time:20, emoji:"🔥", desc:"12 قطعة دجاج · بطاطا · ملومة · 2 كولا · خبز تركي", tag:"مشاوي 6", rating:4.8, votes:156 },
  { id:47, cat:4, ar:"مشاوي 7 — دجاجتين",          en:"Grill 7 — 2 Chickens",           price:11.95,time:25, emoji:"🔥", desc:"8 قطع دجاج · 4 بطاطا · 4 ملومة · 4 كولا · 4 خبز تورتيلا", tag:"مشاوي 7", rating:4.9, votes:123 },
  { id:48, cat:4, ar:"مشاوي 8 — 4 دجاجات",         en:"Grill 8 — 4 Chickens",           price:12.45,time:30, emoji:"🔥", desc:"24 قطعة · 3 بطاطا · 4 ملومة · 4 كولا · 4 خبز تركي", tag:"مشاوي 8", rating:5.0, votes:89 },
  { id:49, cat:4, ar:"شيش — ربع كيلو",             en:"Shish — 250g",                   price:2.95, time:12, emoji:"🍢", desc:"شيش طاووق مشوي · بطاطا · ملومة · خبز تركي", tag:"شيش", rating:4.7, votes:289 },
  { id:50, cat:4, ar:"شيش — نصف كيلو",             en:"Shish — 500g",                   price:4.85, time:15, emoji:"🍢", desc:"شيش طاووق مشوي · بطاطا · ملومة · مكسيكي · خبز تركي", tag:"شيش", rating:4.8, votes:212 },
  { id:51, cat:4, ar:"شيش — كيلو كامل",            en:"Shish — 1kg",                    price:9.65, time:20, emoji:"🍢", desc:"كيلو شيش طاووق · 2 بطاطا · 2 ملومة · 2 مكسيكي · 2 خبز تركي", tag:"شيش", rating:4.9, votes:134 },
  { id:52, cat:4, ar:"مشكل 1 — تكا + نصف دجاجة + ربع شيش", en:"Mixed 1",              price:4.95, time:18, emoji:"🔥", desc:"تركي/تكا + نصف دجاجة + ربع كيلو شيش · 1 بطاطا · 1 خبز تركي · 1 مخل · 1 سيخ مخصص", tag:"مشكل", rating:4.9, votes:178, popular:true },
  { id:53, cat:4, ar:"مشكل 2 — تكا + نصف دجاجة + شيش", en:"Mixed 2",                  price:9.25, time:22, emoji:"🔥", desc:"نصف دجاجة تركي + نصف دجاج تكا + نصف كيلو شيش · 2 بطاطا · 2 خبز · 1 ملومة · 1 مخل · 1 مكسيكي", tag:"مشكل", rating:4.9, votes:143 },
  { id:54, cat:4, ar:"مشكل 3 — الكبير",            en:"Mixed 3 — Grand",                price:17.75,time:30, emoji:"🔥", desc:"دجاجة تركي + دجاجة تكا + كيلو شيش · 3 بطاطا · 4 خبز تركي · 4 كولا · 2 ملومة · 2 مكسيكي", tag:"مشكل", rating:5.0, votes:78 },
  { id:55, cat:4, ar:"تكا دجاجة — 4 قطع + أرز",   en:"Tika Chicken — 4 Pcs + Rice",    price:7.50, time:18, emoji:"🔥", desc:"4 قطع تكا (دجاجة) · سحر أرز بسمتي · 4 صوص", tag:"تكا", rating:4.8, votes:167 },
  { id:56, cat:4, ar:"تكا دجاجتين — 8 قطع + أرز", en:"Tika 2 Chickens — 8 Pcs + Rice", price:15.00,time:25, emoji:"🔥", desc:"8 قطع تكا (دجاجتين) · سحر أرز بسمتي · 8 صوص", tag:"تكا", rating:4.9, votes:112 },
  { id:57, cat:4, ar:"تركي دجاجة — 12 قطعة + أرز", en:"Turkish Chicken 12 Pcs + Rice",  price:7.50, time:18, emoji:"🔥", desc:"12 قطعة تركي (دجاجة) · سحر أرز بسمتي · 4 صوص", tag:"تركي", rating:4.8, votes:145 },
  { id:58, cat:4, ar:"بروستد دجاجة — 8 قطع + أرز", en:"Broasted Chicken 8 Pcs + Rice",  price:7.50, time:18, emoji:"🍗", desc:"8 قطع بروستد (دجاجة) · سحر أرز بسمتي · 4 صوص", tag:"بروستد", rating:4.8, votes:134 },
];

const EXTRAS = [
  { id:1, ar:"إضافة جبنة", en:"Extra Cheese", price:0.15 },
  { id:2, ar:"صوص إضافي", en:"Extra Sauce", price:0.20 },
  { id:3, ar:"ملومة إضافية", en:"Extra Coleslaw", price:0.30 },
  { id:4, ar:"مخللات", en:"Pickles", price:0.15 },
  { id:5, ar:"بطاطا إضافية", en:"Extra Fries", price:0.50 },
  { id:6, ar:"صوص مكسيكي", en:"Mexican Sauce", price:0.25 },
];

const genId = () => `GM-${Math.floor(1000 + Math.random() * 8999)}`;

const initOrders = () => [
  { id:"GM-4821", table:3, status:"preparing", items:[{nameAr:"كومبو 2 — 4 قطع دجاج",qty:2,price:3.35},{nameAr:"ساندويش سوبر — وجبة فردية",qty:1,price:2.00}], total:8.70, time:new Date(Date.now()-5*60000) },
  { id:"GM-3307", table:7, status:"new",       items:[{nameAr:"مشاوي 5 — دجاجة كاملة",qty:1,price:5.95},{nameAr:"شيش — نصف كيلو",qty:1,price:4.85}], total:10.80, time:new Date(Date.now()-2*60000) },
  { id:"GM-5519", table:12, status:"ready",    items:[{nameAr:"بيج جولدن — وجبة",qty:2,price:2.80},{nameAr:"كرسبي كلاسيك — وجبة",qty:1,price:2.00}], total:7.60, time:new Date(Date.now()-12*60000) },
  { id:"GM-2244", table:5, status:"new",       items:[{nameAr:"مشكل 1 — تكا + نصف دجاجة + ربع شيش",qty:1,price:4.95},{nameAr:"ساندويش سوبر عدد 4 — توفير",qty:1,price:6.25}], total:11.20, time:new Date(Date.now()-1*60000) },
  { id:"GM-9901", table:9, status:"completed", items:[{nameAr:"كومبو 3 — 8 قطع دجاج",qty:1,price:6.75}], total:6.75, time:new Date(Date.now()-25*60000) },
];

// ── SHARED COMPONENTS ──────────────────────────────────────────────────
function Badge({ children, color }) {
  const c = color || G.gold;
  return (
    <span style={{background:`${c}22`,color:c,border:`1px solid ${c}44`,
      borderRadius:20,padding:"2px 10px",fontSize:11,fontWeight:700,letterSpacing:0.3,whiteSpace:"nowrap"}}>
      {children}
    </span>
  );
}

function GoldBtn({ onClick, children, full, size="md", variant="solid", disabled }) {
  const [hov, setHov] = useState(false);
  const pad = size==="lg" ? "14px 32px" : size==="sm" ? "7px 16px" : "10px 24px";
  const fs = size==="lg" ? 16 : size==="sm" ? 13 : 14;
  return (
    <button onClick={onClick} disabled={disabled}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        background: variant==="solid" ? (hov ? G.goldLight : G.gold) : "transparent",
        color: variant==="solid" ? G.black : G.gold,
        border: variant==="outline" ? `1.5px solid ${G.gold}` : "none",
        borderRadius:10, padding:pad, fontSize:fs, fontWeight:700, fontFamily:font,
        cursor: disabled ? "not-allowed" : "pointer", width: full ? "100%" : "auto",
        opacity: disabled ? 0.5 : 1,
        transition:"all 0.18s", transform: hov&&!disabled ? "translateY(-1px)" : "none",
        boxShadow: hov&&variant==="solid"&&!disabled ? `0 6px 24px ${G.goldGlow}` : "none",
      }}>
      {children}
    </button>
  );
}

function StatusPill({ status }) {
  const map = {
    new:       { label:"جديد", color:"#60A5FA", bg:"#3B82F622" },
    preparing: { label:"يُحضَّر", color:"#FB923C", bg:"#F9731622" },
    ready:     { label:"جاهز ✓", color:"#4ADE80", bg:"#22C55E22" },
    completed: { label:"مكتمل", color:G.muted, bg:"rgba(255,255,255,0.05)" },
  };
  const s = map[status]||map.new;
  return <span style={{background:s.bg,color:s.color,border:`1px solid ${s.color}55`,borderRadius:20,padding:"3px 12px",fontSize:12,fontWeight:700}}>{s.label}</span>;
}

// ── DEMO NAV ────────────────────────────────────────────────────────────
function DemoNav({ view, setView }) {
  const tabs = [
    {id:"landing",label:"🏠 الرئيسية"},{id:"menu",label:"📋 القائمة"},
    {id:"kitchen",label:"👨‍🍳 المطبخ"},{id:"admin",label:"⚙️ الإدارة"},
    {id:"display",label:"📺 الشاشة"},
  ];
  return (
    <div style={{position:"fixed",bottom:20,left:"50%",transform:"translateX(-50%)",
      zIndex:9999,display:"flex",gap:3,background:"rgba(8,8,8,0.97)",
      backdropFilter:"blur(20px)",borderRadius:50,padding:"5px 7px",
      border:`1px solid ${G.goldBorder}`,boxShadow:`0 8px 48px rgba(0,0,0,0.7),0 0 0 1px ${G.gold}18`}}>
      {tabs.map(t => (
        <button key={t.id} onClick={() => setView(t.id)}
          style={{background:view===t.id ? G.gold : "transparent",color:view===t.id ? G.black : G.sub,
            borderRadius:40,padding:"7px 15px",fontSize:12,fontWeight:view===t.id?700:500,
            border:"none",cursor:"pointer",fontFamily:font,transition:"all 0.2s",whiteSpace:"nowrap"}}>
          {t.label}
        </button>
      ))}
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════
// LANDING PAGE
// ══════════════════════════════════════════════════════════════════════════
function Landing({ setView }) {
  const features = [
    {emoji:"📱",ar:"QR لكل طاولة",desc:"كل طاولة برمز QR خاص — القائمة تفتح فوراً"},
    {emoji:"🍽️",ar:"تتبع طلبك مباشرة",desc:"حالة طلبك في الوقت الفعلي — يُحضَّر → جاهز"},
    {emoji:"👨‍🍳",ar:"لوحة المطبخ",desc:"الطلبات تصل مباشرة بدون ورق ولا صراخ"},
    {emoji:"📊",ar:"تحليلات ذكية",desc:"أكثر الأصناف طلباً، ساعات الذروة، الإيرادات"},
    {emoji:"🔐",ar:"لوحة الإدارة",desc:"إدارة القائمة والأسعار والطاولات بسهولة"},
    {emoji:"🌐",ar:"عربي / إنجليزي",desc:"واجهة عربية أولاً مع دعم إنجليزي كامل"},
  ];
  return (
    <div style={{minHeight:"100vh",background:G.black,fontFamily:font,direction:"rtl",color:G.text,paddingBottom:120}}>
      {/* HERO */}
      <div style={{textAlign:"center",padding:"80px 24px 60px",position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",inset:0,background:`radial-gradient(ellipse 80% 55% at 50% 0%,${G.goldGlow},transparent 70%)`,pointerEvents:"none"}}/>
        <div style={{marginBottom:20}}>
          <div style={{display:"inline-flex",alignItems:"center",gap:10,background:`${G.gold}18`,
            border:`1px solid ${G.goldBorder}`,borderRadius:50,padding:"8px 20px"}}>
            <span style={{fontSize:18}}>⭐</span>
            <span style={{fontSize:12,letterSpacing:4,color:G.gold,textTransform:"uppercase",fontWeight:700}}>
              الوجبة الذهبية · Golden Meal
            </span>
            <span style={{fontSize:18}}>⭐</span>
          </div>
        </div>
        <h1 style={{fontSize:"clamp(38px,6vw,70px)",fontWeight:900,lineHeight:1.08,margin:"0 0 20px",letterSpacing:-2,
          background:`linear-gradient(145deg,${G.text} 0%,${G.gold} 55%,${G.goldLight} 100%)`,
          WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"}}>
          اطلب من طاولتك<br/>في ثوانٍ
        </h1>
        <p style={{color:G.sub,fontSize:18,maxWidth:520,margin:"0 auto 40px",lineHeight:1.75}}>
          منظومة الطلب الذكي داخل المطعم — امسح QR، تصفح القائمة الكاملة، أضف للسلة، وتتبع طلبك مباشرة
        </p>
        <div style={{display:"flex",gap:12,justifyContent:"center",flexWrap:"wrap"}}>
          <GoldBtn size="lg" onClick={() => setView("menu")}>جرّب القائمة الحية ←</GoldBtn>
          <GoldBtn size="lg" variant="outline" onClick={() => setView("kitchen")}>لوحة المطبخ</GoldBtn>
        </div>
      </div>

      {/* STATS */}
      <div style={{maxWidth:900,margin:"0 auto",padding:"0 24px 64px"}}>
        <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:14}}>
          {[
            {num:"< 30ث",desc:"وقت تقديم الطلب"},
            {num:"58",desc:"صنفاً في القائمة"},
            {num:"0",desc:"صفوف انتظار"},
            {num:"∞",desc:"طاولات مدعومة"},
          ].map((s,i) => (
            <div key={i} style={{background:G.surface,borderRadius:16,padding:"22px 16px",
              textAlign:"center",border:`1px solid ${G.border}`}}>
              <div style={{fontSize:30,fontWeight:900,color:G.gold,letterSpacing:-1}}>{s.num}</div>
              <div style={{fontSize:12,color:G.sub,marginTop:4}}>{s.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* HOW */}
      <div style={{maxWidth:900,margin:"0 auto",padding:"0 24px 64px",textAlign:"center"}}>
        <div style={{fontSize:11,letterSpacing:5,color:G.gold,marginBottom:10,textTransform:"uppercase"}}>آلية العمل</div>
        <h2 style={{fontSize:30,fontWeight:800,margin:"0 0 36px",letterSpacing:-1}}>ثلاث خطوات فقط</h2>
        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:18}}>
          {[
            {num:"١",title:"امسح رمز QR",desc:"كل طاولة برمز QR مخصص يفتح القائمة مباشرة",emoji:"📱"},
            {num:"٢",title:"اختر وأضف للسلة",desc:"تصفح كل الفئات، خصّص طلبك، وأكّد الطلب",emoji:"🛒"},
            {num:"٣",title:"تتبع واستلم",desc:"الطلب يصل للمطبخ تلقائياً — ستُخطَر عند الاستعداد",emoji:"✅"},
          ].map((s,i) => (
            <div key={i} style={{background:G.surface,borderRadius:20,padding:28,border:`1px solid ${G.border}`,position:"relative"}}>
              <div style={{position:"absolute",top:-16,right:20,width:32,height:32,background:G.gold,
                borderRadius:50,display:"flex",alignItems:"center",justifyContent:"center",fontSize:14,fontWeight:900,color:G.black}}>
                {s.num}
              </div>
              <div style={{fontSize:40,marginBottom:14}}>{s.emoji}</div>
              <div style={{fontSize:16,fontWeight:700,marginBottom:8}}>{s.title}</div>
              <div style={{fontSize:13,color:G.sub,lineHeight:1.65}}>{s.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* FEATURES */}
      <div style={{maxWidth:900,margin:"0 auto",padding:"0 24px 64px"}}>
        <div style={{textAlign:"center",marginBottom:36}}>
          <div style={{fontSize:11,letterSpacing:5,color:G.gold,marginBottom:10,textTransform:"uppercase"}}>المميزات</div>
          <h2 style={{fontSize:30,fontWeight:800,margin:0,letterSpacing:-1}}>كل ما يحتاجه مطعمك</h2>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:14}}>
          {features.map((f,i) => (
            <div key={i} style={{background:G.surface,borderRadius:16,padding:22,border:`1px solid ${G.border}`,cursor:"default",transition:"all 0.2s"}}
              onMouseEnter={e=>{e.currentTarget.style.borderColor=G.goldBorder;e.currentTarget.style.transform="translateY(-2px)";}}
              onMouseLeave={e=>{e.currentTarget.style.borderColor=G.border;e.currentTarget.style.transform="none";}}>
              <div style={{fontSize:32,marginBottom:12}}>{f.emoji}</div>
              <div style={{fontSize:15,fontWeight:700,marginBottom:6}}>{f.ar}</div>
              <div style={{fontSize:13,color:G.sub,lineHeight:1.6}}>{f.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div style={{maxWidth:580,margin:"0 auto",padding:"0 24px"}}>
        <div style={{background:`linear-gradient(135deg,${G.surface} 0%,${G.surface2} 100%)`,
          borderRadius:24,padding:48,textAlign:"center",border:`1px solid ${G.goldBorder}`,boxShadow:`0 0 80px ${G.goldGlow}`}}>
          <div style={{fontSize:30,fontWeight:800,marginBottom:12,letterSpacing:-1}}>ابدأ التجربة الآن</div>
          <p style={{color:G.sub,marginBottom:28,fontSize:15,lineHeight:1.7}}>القائمة الكاملة لـ Golden Meal · لوحة المطبخ · لوحة الإدارة</p>
          <div style={{display:"flex",gap:12,justifyContent:"center",flexWrap:"wrap"}}>
            <GoldBtn size="lg" onClick={() => setView("menu")}>افتح القائمة ←</GoldBtn>
            <GoldBtn size="md" variant="outline" onClick={() => setView("admin")}>لوحة الإدارة</GoldBtn>
          </div>
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════
// CUSTOMER MENU
// ══════════════════════════════════════════════════════════════════════════
function CustomerMenu({ orders, setOrders }) {
  const tableNo = 7;
  const [activeCat, setActiveCat] = useState(1);
  const [cart, setCart] = useState([]);
  const [phase, setPhase] = useState("menu");
  const [selected, setSelected] = useState(null);
  const [selExtras, setSelExtras] = useState([]);
  const [notes, setNotes] = useState("");
  const [orderId, setOrderId] = useState(null);
  const [searchQ, setSearchQ] = useState("");
  const [qty, setQty] = useState(1);

  const filtered = MENU.filter(m => m.cat===activeCat &&
    (searchQ==="" || m.ar.includes(searchQ) || m.en.toLowerCase().includes(searchQ.toLowerCase())));

  const cartTotal = cart.reduce((s,c) => s + c.lineTotal, 0);
  const cartCount = cart.reduce((s,c) => s + c.qty, 0);
  const maxTime = cart.reduce((m,c) => Math.max(m, c.item.time), 0);

  const addToCart = () => {
    const extrasTotal = selExtras.reduce((s,e) => s+e.price, 0);
    const unitPrice = selected.price + extrasTotal;
    setCart(c => [...c, {
      id:`${selected.id}_${Date.now()}`, item:selected,
      qty, extras:selExtras, note:notes, lineTotal:unitPrice*qty,
    }]);
    setPhase("menu"); setSelExtras([]); setNotes(""); setQty(1);
  };

  const updateQty = (id, delta) => setCart(c => c.map(x => {
    if (x.id!==id) return x;
    const nq = Math.max(1, x.qty+delta);
    return {...x, qty:nq, lineTotal:(x.lineTotal/x.qty)*nq};
  }));
  const removeItem = (id) => setCart(c => c.filter(x => x.id!==id));

  const placeOrder = () => {
    const oid = genId();
    setOrderId(oid);
    setOrders(prev => [{
      id:oid, table:tableNo, status:"new",
      items: cart.map(c => ({nameAr:c.item.ar, qty:c.qty, price:c.item.price})),
      total:cartTotal, time:new Date()
    }, ...prev]);
    setCart([]); setPhase("tracking");
  };

  const trackedOrder = orders.find(o => o.id===orderId);

  // ── TRACKING ──
  if (phase==="tracking" && trackedOrder) {
    const steps = ["new","preparing","ready"];
    const stepLabels = ["✅ استُلم الطلب","🍳 يُحضَّر الآن","🎉 جاهز للاستلام"];
    const idx = steps.indexOf(trackedOrder.status);
    return (
      <div style={{minHeight:"100vh",background:G.cream,fontFamily:font,direction:"rtl",paddingBottom:120}}>
        <div style={{background:G.black,padding:"18px 20px 22px",textAlign:"center",
          borderBottom:`2px solid ${G.gold}`}}>
          <div style={{fontSize:10,letterSpacing:4,color:G.gold,textTransform:"uppercase",marginBottom:2}}>الوجبة الذهبية</div>
          <div style={{fontSize:22,fontWeight:800,color:G.text}}>تتبع طلبك</div>
        </div>
        <div style={{maxWidth:440,margin:"0 auto",padding:20}}>
          {/* Order badge */}
          <div style={{background:G.black,borderRadius:20,padding:"28px 24px",textAlign:"center",marginBottom:16,
            border:`1.5px solid ${G.goldBorder}`,boxShadow:`0 0 48px ${G.goldGlow}`}}>
            <div style={{fontSize:12,color:G.sub,letterSpacing:2,marginBottom:4}}>رقم طلبك</div>
            <div style={{fontSize:44,fontWeight:900,color:G.gold,letterSpacing:-2}}>{orderId}</div>
            <div style={{fontSize:13,color:G.sub,marginTop:4}}>طاولة رقم {tableNo}</div>
          </div>
          {/* Progress */}
          <div style={{background:"#fff",borderRadius:20,padding:24,marginBottom:16,border:`1px solid ${G.creamDark}`}}>
            <div style={{fontSize:14,fontWeight:700,color:G.black,marginBottom:20,textAlign:"center"}}>حالة الطلب</div>
            {stepLabels.map((label,i) => (
              <div key={i} style={{display:"flex",alignItems:"center",gap:14,marginBottom:i<2?20:0}}>
                <div style={{width:36,height:36,borderRadius:50,flexShrink:0,
                  background: i<=idx ? G.gold : G.creamDark,
                  display:"flex",alignItems:"center",justifyContent:"center",
                  color:i<=idx ? G.black : "#aaa",fontWeight:700,fontSize:15,
                  boxShadow:i===idx?`0 0 20px ${G.goldGlow}`:"none",
                  transition:"all 0.4s"}}>
                  {i<idx ? "✓" : i+1}
                </div>
                <div>
                  <div style={{fontSize:14,fontWeight:i<=idx?700:400,color:i<=idx?G.black:"#bbb",transition:"all 0.4s"}}>{label}</div>
                  {i===idx && <div style={{fontSize:11,color:G.goldDark,marginTop:1}}>● الحالة الحالية</div>}
                </div>
              </div>
            ))}
          </div>
          {/* Ready banner */}
          {trackedOrder.status==="ready" && (
            <div style={{background:`linear-gradient(135deg,${G.gold},${G.goldDark})`,borderRadius:20,
              padding:24,textAlign:"center",boxShadow:`0 8px 40px ${G.goldGlow}`}}>
              <div style={{fontSize:44,marginBottom:8}}>🎉</div>
              <div style={{fontSize:22,fontWeight:900,color:G.black,marginBottom:4}}>طلبك جاهز!</div>
              <div style={{fontSize:14,color:"rgba(0,0,0,0.7)",marginBottom:12}}>توجه للكاشير لاستلام طلبك والدفع</div>
              <div style={{fontSize:36,fontWeight:900,color:G.black,letterSpacing:-1}}>{orderId}</div>
            </div>
          )}
          {trackedOrder.status!=="ready" && (
            <div style={{background:"#fff",borderRadius:14,padding:"14px 18px",display:"flex",gap:12,alignItems:"center",border:`1px solid ${G.creamDark}`}}>
              <div style={{fontSize:28}}>⏱️</div>
              <div>
                <div style={{fontSize:12,color:"#888"}}>الوقت التقديري للتحضير</div>
                <div style={{fontSize:20,fontWeight:800,color:G.black}}>{maxTime} دقيقة</div>
              </div>
            </div>
          )}
          <div style={{marginTop:20,textAlign:"center"}}>
            <GoldBtn variant="outline" onClick={() => {setPhase("menu");setOrderId(null);}}>طلب جديد</GoldBtn>
          </div>
        </div>
      </div>
    );
  }

  // ── CART ──
  if (phase==="cart") {
    return (
      <div style={{minHeight:"100vh",background:G.cream,fontFamily:font,direction:"rtl",paddingBottom:120}}>
        <div style={{background:G.black,padding:"16px 20px 20px",borderBottom:`2px solid ${G.gold}`}}>
          <button onClick={() => setPhase("menu")} style={{background:"none",border:"none",color:G.gold,cursor:"pointer",fontSize:14,fontFamily:font,marginBottom:6}}>← القائمة</button>
          <div style={{fontSize:22,fontWeight:800,color:G.text}}>سلة الطلب</div>
          <div style={{fontSize:13,color:G.sub}}>طاولة {tableNo}</div>
        </div>
        <div style={{maxWidth:480,margin:"0 auto",padding:18}}>
          {cart.length===0 ? (
            <div style={{textAlign:"center",padding:60}}>
              <div style={{fontSize:56,marginBottom:12}}>🛒</div>
              <div style={{fontSize:16,color:"#888",marginBottom:20}}>السلة فارغة</div>
              <GoldBtn onClick={() => setPhase("menu")}>تصفح القائمة</GoldBtn>
            </div>
          ) : (
            <>
              {cart.map(c => (
                <div key={c.id} style={{background:"#fff",borderRadius:16,padding:"16px 18px",marginBottom:12,border:`1px solid ${G.creamDark}`}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:8}}>
                    <div style={{flex:1,marginLeft:8}}>
                      <div style={{fontSize:14,fontWeight:700,color:G.black,lineHeight:1.4}}>{c.item.emoji} {c.item.ar}</div>
                      {c.extras.length>0 && <div style={{fontSize:12,color:"#888",marginTop:2}}>{c.extras.map(e=>e.ar).join(" · ")}</div>}
                      {c.note && <div style={{fontSize:12,color:"#999",marginTop:2,fontStyle:"italic"}}>"{c.note}"</div>}
                    </div>
                    <button onClick={() => removeItem(c.id)} style={{background:"#ff000015",color:G.red,border:"none",
                      borderRadius:8,padding:"4px 10px",cursor:"pointer",fontSize:12,fontFamily:font,whiteSpace:"nowrap"}}>حذف</button>
                  </div>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                    <div style={{display:"flex",alignItems:"center",gap:14}}>
                      <button onClick={() => updateQty(c.id,-1)} style={{width:30,height:30,borderRadius:50,background:G.creamDark,border:"none",cursor:"pointer",fontWeight:700,fontSize:18,display:"flex",alignItems:"center",justifyContent:"center"}}>−</button>
                      <span style={{fontWeight:700,fontSize:17,color:G.black,minWidth:20,textAlign:"center"}}>{c.qty}</span>
                      <button onClick={() => updateQty(c.id,1)} style={{width:30,height:30,borderRadius:50,background:G.gold,border:"none",cursor:"pointer",fontWeight:700,fontSize:18,color:G.black,display:"flex",alignItems:"center",justifyContent:"center"}}>+</button>
                    </div>
                    <div style={{fontWeight:800,color:G.goldDark,fontSize:17}}>{(c.lineTotal).toFixed(3)} د.أ</div>
                  </div>
                </div>
              ))}

              <div style={{background:"#fff",borderRadius:16,padding:"18px 20px",border:`1px solid ${G.creamDark}`,marginTop:8}}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:8,fontSize:14}}>
                  <span style={{color:"#777"}}>عدد الأصناف</span><span style={{fontWeight:700,color:G.black}}>{cartCount}</span>
                </div>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:8,fontSize:14}}>
                  <span style={{color:"#777"}}>وقت التحضير</span><span style={{fontWeight:700,color:G.black}}>{maxTime} دقيقة</span>
                </div>
                <div style={{height:1,background:G.creamDark,margin:"12px 0"}}/>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"baseline"}}>
                  <span style={{fontWeight:700,fontSize:17,color:G.black}}>الإجمالي</span>
                  <span style={{fontWeight:900,fontSize:24,color:G.goldDark}}>{cartTotal.toFixed(3)} د.أ</span>
                </div>
                <div style={{fontSize:11,color:"#bbb",textAlign:"center",marginTop:6}}>💳 الدفع عند الكاشير عند استلام الطلب</div>
              </div>
              <div style={{marginTop:16}}><GoldBtn full size="lg" onClick={placeOrder}>تأكيد الطلب →</GoldBtn></div>
            </>
          )}
        </div>
      </div>
    );
  }

  // ── DETAIL ──
  if (phase==="detail" && selected) {
    const extrasTotal = selExtras.reduce((s,e)=>s+e.price,0);
    const unitPrice = selected.price + extrasTotal;
    return (
      <div style={{minHeight:"100vh",background:G.cream,fontFamily:font,direction:"rtl",paddingBottom:120}}>
        <div style={{background:G.black,padding:"16px 20px 20px",borderBottom:`2px solid ${G.gold}`}}>
          <button onClick={() => {setPhase("menu");setSelExtras([]);setNotes("");setQty(1);}}
            style={{background:"none",border:"none",color:G.gold,cursor:"pointer",fontSize:14,fontFamily:font,marginBottom:6}}>← القائمة</button>
          <div style={{fontSize:20,fontWeight:800,color:G.text}}>تفاصيل الصنف</div>
        </div>
        <div style={{maxWidth:480,margin:"0 auto",padding:18}}>
          {/* Item card */}
          <div style={{background:"#fff",borderRadius:20,overflow:"hidden",marginBottom:14,border:`1px solid ${G.creamDark}`}}>
            <div style={{background:`linear-gradient(135deg,${G.black} 0%,${G.surface2} 100%)`,height:150,
              display:"flex",alignItems:"center",justifyContent:"center",fontSize:80,position:"relative"}}>
              {selected.emoji}
              {selected.tag && (
                <div style={{position:"absolute",top:12,right:12}}>
                  <Badge color={G.gold}>{selected.tag}</Badge>
                </div>
              )}
            </div>
            <div style={{padding:20}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:8}}>
                <div style={{fontSize:20,fontWeight:800,color:G.black,flex:1,lineHeight:1.3}}>{selected.ar}</div>
                {selected.popular && <Badge>🔥 الأكثر طلباً</Badge>}
              </div>
              <div style={{fontSize:13,color:"#777",lineHeight:1.65,marginBottom:14}}>{selected.desc}</div>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                <div style={{fontSize:30,fontWeight:900,color:G.goldDark}}>{selected.price.toFixed(3)}<span style={{fontSize:14,fontWeight:600}}> د.أ</span></div>
                <div style={{fontSize:13,color:"#999"}}>⏱ {selected.time}د · ⭐ {selected.rating} ({selected.votes})</div>
              </div>
            </div>
          </div>

          {/* Extras */}
          <div style={{background:"#fff",borderRadius:16,padding:18,marginBottom:14,border:`1px solid ${G.creamDark}`}}>
            <div style={{fontSize:15,fontWeight:700,color:G.black,marginBottom:14}}>إضافات (اختياري)</div>
            {EXTRAS.map(e => {
              const active = selExtras.find(x=>x.id===e.id);
              return (
                <div key={e.id} onClick={()=>setSelExtras(p=>active?p.filter(x=>x.id!==e.id):[...p,e])}
                  style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 14px",
                    borderRadius:10,marginBottom:8,cursor:"pointer",transition:"all 0.15s",
                    border:`1.5px solid ${active?G.gold:G.creamDark}`,background:active?`${G.gold}12`:"transparent"}}>
                  <span style={{fontSize:14,color:G.black,fontWeight:active?600:400}}>{e.ar}</span>
                  <div style={{display:"flex",gap:10,alignItems:"center"}}>
                    <span style={{fontSize:13,color:G.goldDark,fontWeight:600}}>+{e.price.toFixed(3)} د.أ</span>
                    {active && <span style={{color:G.gold,fontSize:18,lineHeight:1}}>✓</span>}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Notes */}
          <div style={{background:"#fff",borderRadius:16,padding:18,marginBottom:14,border:`1px solid ${G.creamDark}`}}>
            <div style={{fontSize:15,fontWeight:700,color:G.black,marginBottom:10}}>ملاحظة خاصة</div>
            <textarea value={notes} onChange={e=>setNotes(e.target.value)} placeholder="مثال: بدون بصل، صوص على الجانب..."
              style={{width:"100%",border:`1px solid ${G.creamDark}`,borderRadius:10,padding:"10px 12px",
                fontSize:14,fontFamily:font,resize:"none",height:72,direction:"rtl",
                color:G.black,background:G.cream,boxSizing:"border-box",outline:"none"}}/>
          </div>

          {/* Qty + Add */}
          <div style={{background:"#fff",borderRadius:16,padding:"14px 18px",marginBottom:14,border:`1px solid ${G.creamDark}`,
            display:"flex",justifyContent:"space-between",alignItems:"center"}}>
            <div style={{fontSize:14,fontWeight:600,color:G.black}}>الكمية</div>
            <div style={{display:"flex",alignItems:"center",gap:16}}>
              <button onClick={()=>setQty(q=>Math.max(1,q-1))} style={{width:32,height:32,borderRadius:50,background:G.creamDark,border:"none",cursor:"pointer",fontWeight:700,fontSize:20,display:"flex",alignItems:"center",justifyContent:"center"}}>−</button>
              <span style={{fontWeight:800,fontSize:20,color:G.black,minWidth:24,textAlign:"center"}}>{qty}</span>
              <button onClick={()=>setQty(q=>q+1)} style={{width:32,height:32,borderRadius:50,background:G.gold,border:"none",cursor:"pointer",fontWeight:700,fontSize:20,color:G.black,display:"flex",alignItems:"center",justifyContent:"center"}}>+</button>
            </div>
          </div>
          <GoldBtn full size="lg" onClick={addToCart}>
            إضافة للسلة — {(unitPrice*qty).toFixed(3)} د.أ
          </GoldBtn>
        </div>
      </div>
    );
  }

  // ── MENU MAIN ──
  return (
    <div style={{minHeight:"100vh",background:G.cream,fontFamily:font,direction:"rtl",paddingBottom:120}}>
      {/* Header */}
      <div style={{background:G.black,padding:"14px 16px 16px",position:"sticky",top:0,zIndex:100,borderBottom:`2px solid ${G.gold}`}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
          <div>
            <div style={{fontSize:9,letterSpacing:5,color:G.gold,textTransform:"uppercase",marginBottom:1}}>الوجبة الذهبية</div>
            <div style={{fontSize:20,fontWeight:800,color:G.text,letterSpacing:-0.5}}>قائمة الطعام</div>
          </div>
          <div style={{display:"flex",gap:8,alignItems:"center"}}>
            <div style={{fontSize:12,color:G.sub,background:G.surface2,padding:"4px 10px",borderRadius:20,border:`1px solid ${G.border}`}}>طاولة {tableNo}</div>
            {cartCount>0 && (
              <button onClick={()=>setPhase("cart")} style={{background:G.gold,border:"none",borderRadius:20,
                padding:"7px 14px",cursor:"pointer",fontWeight:700,fontSize:13,fontFamily:font,color:G.black,display:"flex",gap:6,alignItems:"center"}}>
                🛒 {cartCount} · {cartTotal.toFixed(2)} د.أ
              </button>
            )}
          </div>
        </div>
        <input value={searchQ} onChange={e=>setSearchQ(e.target.value)} placeholder="ابحث في القائمة..."
          style={{width:"100%",padding:"9px 14px",borderRadius:10,border:`1px solid ${G.borderMid}`,
            background:G.surface2,color:G.text,fontSize:14,fontFamily:font,direction:"rtl",
            boxSizing:"border-box",outline:"none"}}/>
      </div>

      {/* Categories */}
      <div style={{background:G.surface,borderBottom:`1px solid ${G.border}`,overflowX:"auto",whiteSpace:"nowrap"}}>
        <div style={{display:"inline-flex",gap:6,padding:"10px 14px"}}>
          {CATS.map(cat => (
            <button key={cat.id} onClick={()=>setActiveCat(cat.id)}
              style={{padding:"8px 18px",borderRadius:30,border:`1.5px solid ${activeCat===cat.id?G.gold:G.borderMid}`,
                background:activeCat===cat.id?G.gold:"transparent",
                color:activeCat===cat.id?G.black:G.sub,cursor:"pointer",fontFamily:font,
                fontWeight:activeCat===cat.id?700:400,fontSize:14,transition:"all 0.2s",whiteSpace:"nowrap"}}>
              {cat.emoji} {cat.ar}
            </button>
          ))}
        </div>
      </div>

      {/* Items */}
      <div style={{maxWidth:480,margin:"0 auto",padding:"14px 14px 0"}}>
        {searchQ!=="" && (
          <div style={{fontSize:12,color:"#888",textAlign:"center",marginBottom:10}}>نتائج: "{searchQ}"</div>
        )}
        {filtered.length===0 && (
          <div style={{textAlign:"center",padding:48,color:"#bbb"}}>لا توجد أصناف</div>
        )}
        {filtered.map(item => (
          <div key={item.id} onClick={()=>{setSelected(item);setPhase("detail");}}
            style={{background:"#fff",borderRadius:14,padding:"14px",marginBottom:10,
              border:`1px solid ${G.creamDark}`,cursor:"pointer",display:"flex",gap:14,alignItems:"center",
              transition:"all 0.15s",boxShadow:"0 1px 6px rgba(0,0,0,0.04)"}}
            onMouseEnter={e=>{e.currentTarget.style.boxShadow=`0 4px 20px rgba(0,0,0,0.09)`;e.currentTarget.style.borderColor=`${G.gold}55`;}}
            onMouseLeave={e=>{e.currentTarget.style.boxShadow="0 1px 6px rgba(0,0,0,0.04)";e.currentTarget.style.borderColor=G.creamDark;}}>
            <div style={{width:66,height:66,borderRadius:12,background:`linear-gradient(135deg,${G.black},${G.surface2})`,
              display:"flex",alignItems:"center",justifyContent:"center",fontSize:34,flexShrink:0}}>
              {item.emoji}
            </div>
            <div style={{flex:1,minWidth:0}}>
              <div style={{display:"flex",gap:6,alignItems:"flex-start",marginBottom:2,flexWrap:"wrap"}}>
                <div style={{fontSize:14,fontWeight:700,color:G.black,lineHeight:1.3}}>{item.ar}</div>
                {item.popular && <Badge>🔥</Badge>}
                {item.tag && <Badge color="#60A5FA">{item.tag}</Badge>}
              </div>
              <div style={{fontSize:11,color:"#aaa",marginBottom:6,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{item.desc}</div>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                <div style={{fontSize:18,fontWeight:900,color:G.goldDark}}>{item.price.toFixed(3)}<span style={{fontSize:11,fontWeight:500}}> د.أ</span></div>
                <div style={{fontSize:11,color:"#bbb"}}>⏱ {item.time}د · ⭐ {item.rating}</div>
              </div>
            </div>
            <div style={{color:G.gold,fontSize:16,flexShrink:0}}>›</div>
          </div>
        ))}
      </div>

      {cartCount>0 && (
        <div style={{position:"fixed",bottom:72,right:0,left:0,padding:"0 14px",zIndex:200}}>
          <div style={{maxWidth:480,margin:"0 auto"}}>
            <button onClick={()=>setPhase("cart")} style={{width:"100%",background:`linear-gradient(135deg,${G.gold},${G.goldDark})`,
              border:"none",borderRadius:14,padding:"14px 20px",cursor:"pointer",fontFamily:font,
              display:"flex",justifyContent:"space-between",alignItems:"center",boxShadow:`0 8px 32px ${G.goldGlow}`}}>
              <span style={{fontSize:14,fontWeight:700,color:G.black}}>🛒 عرض السلة ({cartCount})</span>
              <span style={{fontSize:17,fontWeight:900,color:G.black}}>{cartTotal.toFixed(3)} د.أ ›</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════
// KITCHEN DASHBOARD
// ══════════════════════════════════════════════════════════════════════════
function Kitchen({ orders, setOrders }) {
  const [filter, setFilter] = useState("active");

  const advance = (id) => setOrders(prev => prev.map(o => {
    if (o.id!==id) return o;
    const next = {new:"preparing",preparing:"ready",ready:"completed"};
    return {...o, status: next[o.status]||o.status};
  }));

  const counts = {
    new: orders.filter(o=>o.status==="new").length,
    preparing: orders.filter(o=>o.status==="preparing").length,
    ready: orders.filter(o=>o.status==="ready").length,
  };

  const shown = filter==="all" ? orders
    : filter==="active" ? orders.filter(o=>o.status!=="completed")
    : orders.filter(o=>o.status===filter);

  const elapsed = (t) => { const d=Math.floor((Date.now()-new Date(t))/60000); return d<1?"الآن":`${d}د`; };

  const borderColor = { new:`${G.blue}55`, preparing:`${G.orange}55`, ready:`${G.green}55`, completed:G.border };
  const headerBg = { new:`${G.blue}10`, preparing:`${G.orange}10`, ready:`${G.green}12`, completed:G.surface2 };
  const btnMap = { new:{label:"▶ ابدأ التحضير",c:G.orange}, preparing:{label:"✅ جاهز",c:G.green}, ready:{label:"مكتمل",c:G.muted} };

  return (
    <div style={{minHeight:"100vh",background:G.black,fontFamily:font,direction:"rtl",color:G.text,paddingBottom:100}}>
      {/* Header */}
      <div style={{background:G.surface,borderBottom:`1px solid ${G.border}`,padding:"18px 24px"}}>
        <div style={{maxWidth:1200,margin:"0 auto",display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:12}}>
          <div>
            <div style={{fontSize:9,letterSpacing:5,color:G.gold,textTransform:"uppercase",marginBottom:2}}>الوجبة الذهبية</div>
            <div style={{fontSize:24,fontWeight:800}}>🍳 لوحة المطبخ</div>
          </div>
          <div style={{display:"flex",gap:10}}>
            {[
              {label:"جديد",count:counts.new,color:G.blue},
              {label:"يُحضَّر",count:counts.preparing,color:G.orange},
              {label:"جاهز",count:counts.ready,color:G.green},
            ].map((k,i)=>(
              <div key={i} style={{background:G.surface2,borderRadius:12,padding:"10px 18px",textAlign:"center",border:`1px solid ${k.color}33`}}>
                <div style={{fontSize:9,color:k.color,textTransform:"uppercase",letterSpacing:2}}>{k.label}</div>
                <div style={{fontSize:28,fontWeight:900,color:k.color,letterSpacing:-1}}>{k.count}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{maxWidth:1200,margin:"0 auto",padding:"18px 24px"}}>
        {/* Filters */}
        <div style={{display:"flex",gap:8,marginBottom:22,flexWrap:"wrap"}}>
          {[["active","🔄 نشط"],["new","🆕 جديد"],["preparing","🍳 يُحضَّر"],["ready","✅ جاهز"],["all","📋 الكل"]].map(([id,label])=>(
            <button key={id} onClick={()=>setFilter(id)}
              style={{padding:"8px 18px",borderRadius:30,border:`1.5px solid ${filter===id?G.gold:G.borderMid}`,
                background:filter===id?G.gold:"transparent",color:filter===id?G.black:G.sub,
                cursor:"pointer",fontFamily:font,fontWeight:filter===id?700:400,fontSize:13,transition:"all 0.2s"}}>
              {label}
            </button>
          ))}
        </div>

        {/* Orders */}
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(300px,1fr))",gap:14}}>
          {shown.map(order=>(
            <div key={order.id} style={{background:G.surface,borderRadius:18,overflow:"hidden",
              border:`1px solid ${borderColor[order.status]||G.border}`,transition:"all 0.2s"}}>
              {/* Head */}
              <div style={{padding:"14px 18px",background:headerBg[order.status]||G.surface2,
                borderBottom:`1px solid ${G.border}`,display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
                <div>
                  <div style={{fontSize:10,color:G.muted,marginBottom:2}}>رقم الطلب</div>
                  <div style={{fontSize:22,fontWeight:900,color:G.gold,letterSpacing:-0.5}}>{order.id}</div>
                </div>
                <div style={{textAlign:"left"}}>
                  <StatusPill status={order.status}/>
                  <div style={{fontSize:11,color:G.muted,marginTop:5}}>🪑 طاولة {order.table} · {elapsed(order.time)}</div>
                </div>
              </div>
              {/* Items */}
              <div style={{padding:"10px 18px",borderBottom:`1px solid ${G.border}`}}>
                {order.items.map((item,i)=>(
                  <div key={i} style={{display:"flex",justifyContent:"space-between",padding:"6px 0",
                    borderBottom:i<order.items.length-1?`1px solid ${G.border}`:"none"}}>
                    <span style={{fontSize:13,lineHeight:1.4,flex:1,marginLeft:8}}>{item.nameAr}</span>
                    <span style={{fontWeight:700,color:G.gold,fontSize:14,flexShrink:0}}>×{item.qty}</span>
                  </div>
                ))}
              </div>
              {/* Footer */}
              <div style={{padding:"12px 18px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                <div style={{fontSize:16,fontWeight:800,color:G.gold}}>{order.total.toFixed(3)} د.أ</div>
                {order.status!=="completed" ? (
                  <button onClick={()=>advance(order.id)}
                    style={{background: btnMap[order.status]?.c||G.gold, border:"none",borderRadius:10,
                      padding:"8px 16px",cursor:"pointer",fontFamily:font,fontWeight:700,fontSize:13,
                      color: order.status==="ready" ? "#666" : G.black, transition:"all 0.2s"}}>
                    {btnMap[order.status]?.label||"تقدم"}
                  </button>
                ) : <span style={{fontSize:12,color:G.muted}}>✓ مكتمل</span>}
              </div>
            </div>
          ))}
          {shown.length===0 && (
            <div style={{gridColumn:"1/-1",textAlign:"center",padding:60,color:G.muted}}>
              <div style={{fontSize:48,marginBottom:12}}>🍽️</div>
              <div style={{fontSize:16}}>لا توجد طلبات في هذه الفئة</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════
// READY DISPLAY SCREEN
// ══════════════════════════════════════════════════════════════════════════
function DisplayScreen({ orders }) {
  const ready = orders.filter(o=>o.status==="ready");
  return (
    <div style={{minHeight:"100vh",background:G.black,fontFamily:font,direction:"rtl",display:"flex",flexDirection:"column",paddingBottom:80}}>
      <div style={{background:G.surface,borderBottom:`3px solid ${G.gold}`,padding:"28px 40px",textAlign:"center",
        boxShadow:`0 4px 40px ${G.goldGlow}`}}>
        <div style={{fontSize:10,letterSpacing:7,color:G.gold,textTransform:"uppercase",marginBottom:8}}>الوجبة الذهبية · Golden Meal</div>
        <div style={{fontSize:44,fontWeight:900,letterSpacing:-2,color:G.text}}>الطلبات الجاهزة</div>
        <div style={{fontSize:16,color:G.sub,marginTop:4}}>توجه للكاشير عند رؤية رقمك · Collect at cashier</div>
      </div>
      <div style={{flex:1,padding:"40px",display:"flex",flexDirection:"column",alignItems:"center"}}>
        {ready.length===0 ? (
          <div style={{textAlign:"center",marginTop:60}}>
            <div style={{fontSize:80,marginBottom:24}}>⏳</div>
            <div style={{fontSize:28,fontWeight:700,color:G.sub}}>جارٍ التحضير...</div>
            <div style={{fontSize:16,color:G.muted,marginTop:8}}>ستظهر الطلبات الجاهزة هنا</div>
          </div>
        ) : (
          <div style={{width:"100%",maxWidth:960}}>
            <div style={{textAlign:"center",marginBottom:32,fontSize:16,color:G.sub}}>
              جاهز: <strong style={{color:G.green,fontSize:20}}>{ready.length}</strong> طلب
            </div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))",gap:20}}>
              {ready.map((o,i)=>(
                <div key={o.id} style={{background:`linear-gradient(145deg,${G.gold},${G.goldDark})`,
                  borderRadius:22,padding:"30px 22px",textAlign:"center",
                  boxShadow:`0 12px 48px ${G.goldGlow}, 0 0 0 2px ${G.goldLight}44`,
                  animation:`glow 2s ease-in-out ${i*0.4}s infinite`}}>
                  <div style={{fontSize:13,fontWeight:700,color:"rgba(0,0,0,0.55)",marginBottom:10,letterSpacing:1}}>رقم الطلب</div>
                  <div style={{fontSize:38,fontWeight:900,color:G.black,letterSpacing:-2,lineHeight:1}}>{o.id}</div>
                  <div style={{fontSize:15,fontWeight:700,color:"rgba(0,0,0,0.65)",marginTop:10}}>طاولة {o.table}</div>
                  <div style={{marginTop:12,background:"rgba(0,0,0,0.18)",borderRadius:10,padding:"6px 12px",fontSize:12,color:"rgba(0,0,0,0.75)"}}>
                    استلم من الكاشير
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      <style>{`@keyframes glow{0%,100%{transform:scale(1);box-shadow:0 12px 48px rgba(201,168,76,0.18)}50%{transform:scale(1.025);box-shadow:0 16px 64px rgba(201,168,76,0.32)}}`}</style>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════
// ADMIN PANEL
// ══════════════════════════════════════════════════════════════════════════
function Admin({ orders }) {
  const [tab, setTab] = useState("analytics");
  const [menuItems, setMenuItems] = useState(MENU.slice(0,20));
  const [showForm, setShowForm] = useState(false);
  const [newItem, setNewItem] = useState({ar:"",en:"",price:"",time:"",emoji:"🍔",cat:1,desc:""});

  const completed = orders.filter(o=>o.status==="completed");
  const totalRev = completed.reduce((s,o)=>s+o.total,0);
  const avgOrder = completed.length>0 ? totalRev/completed.length : 0;

  const topItems = [...MENU].sort((a,b)=>b.votes-a.votes).slice(0,6);

  const hourData = [
    {h:"10",v:3},{h:"11",v:8},{h:"12",v:18},{h:"13",v:24},
    {h:"14",v:16},{h:"15",v:11},{h:"16",v:6},{h:"17",v:9},
    {h:"18",v:15},{h:"19",v:21},{h:"20",v:19},{h:"21",v:12},
  ];
  const maxH = Math.max(...hourData.map(h=>h.v));

  const inp = {
    width:"100%",padding:"10px 13px",borderRadius:10,border:`1px solid ${G.border}`,
    background:G.surface2,color:G.text,fontSize:14,fontFamily:font,direction:"rtl",
    outline:"none",boxSizing:"border-box",
  };

  const addItem = () => {
    if(!newItem.ar||!newItem.price) return;
    setMenuItems(p=>[...p,{id:Date.now(),cat:newItem.cat,ar:newItem.ar,en:newItem.en,
      price:parseFloat(newItem.price),time:parseInt(newItem.time)||8,
      emoji:newItem.emoji,desc:newItem.desc,rating:0,votes:0}]);
    setNewItem({ar:"",en:"",price:"",time:"",emoji:"🍔",cat:1,desc:""});
    setShowForm(false);
  };

  return (
    <div style={{minHeight:"100vh",background:G.black,fontFamily:font,direction:"rtl",color:G.text,paddingBottom:100}}>
      {/* Header */}
      <div style={{background:G.surface,borderBottom:`1px solid ${G.border}`,padding:"18px 24px"}}>
        <div style={{maxWidth:1200,margin:"0 auto",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div>
            <div style={{fontSize:9,letterSpacing:5,color:G.gold,textTransform:"uppercase",marginBottom:2}}>الوجبة الذهبية</div>
            <div style={{fontSize:24,fontWeight:800}}>⚙️ لوحة الإدارة</div>
          </div>
          <div style={{display:"flex",gap:8,alignItems:"center"}}>
            <div style={{width:8,height:8,borderRadius:50,background:G.green}}/>
            <span style={{fontSize:13,color:G.sub}}>النظام يعمل</span>
          </div>
        </div>
      </div>

      <div style={{maxWidth:1200,margin:"0 auto",padding:"18px 24px"}}>
        {/* Tabs */}
        <div style={{display:"flex",gap:6,marginBottom:24,borderBottom:`1px solid ${G.border}`,paddingBottom:14}}>
          {[["analytics","📊 التحليلات"],["menu","🍔 القائمة"],["tables","🪑 الطاولات"]].map(([id,label])=>(
            <button key={id} onClick={()=>setTab(id)}
              style={{padding:"9px 20px",borderRadius:10,border:"none",
                background:tab===id?G.gold:"transparent",color:tab===id?G.black:G.sub,
                cursor:"pointer",fontFamily:font,fontWeight:tab===id?700:400,fontSize:14,transition:"all 0.2s"}}>
              {label}
            </button>
          ))}
        </div>

        {/* ANALYTICS */}
        {tab==="analytics" && (
          <div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:14,marginBottom:24}}>
              {[
                {label:"إجمالي الطلبات",value:orders.length,color:G.blue,suffix:""},
                {label:"مكتملة",value:completed.length,color:G.green,suffix:""},
                {label:"الإيرادات",value:totalRev.toFixed(2),color:G.gold,suffix:" د.أ"},
                {label:"متوسط الطلب",value:avgOrder.toFixed(2),color:G.orange,suffix:" د.أ"},
              ].map((k,i)=>(
                <div key={i} style={{background:G.surface,borderRadius:16,padding:"18px",border:`1px solid ${G.border}`}}>
                  <div style={{fontSize:12,color:G.sub,marginBottom:6}}>{k.label}</div>
                  <div style={{fontSize:30,fontWeight:900,color:k.color,letterSpacing:-1}}>{k.value}<span style={{fontSize:13,fontWeight:500}}>{k.suffix}</span></div>
                </div>
              ))}
            </div>

            {/* Peak hours */}
            <div style={{background:G.surface,borderRadius:20,padding:26,marginBottom:18,border:`1px solid ${G.border}`}}>
              <div style={{fontSize:16,fontWeight:700,marginBottom:22}}>📊 الطلبات حسب الساعة</div>
              <div style={{display:"flex",gap:6,alignItems:"flex-end",height:140}}>
                {hourData.map((h,i)=>(
                  <div key={i} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:4}}>
                    <div style={{fontSize:10,color:G.sub}}>{h.v}</div>
                    <div style={{width:"100%",background:h.v===maxH?G.gold:`${G.gold}40`,borderRadius:"4px 4px 0 0",
                      height:`${(h.v/maxH)*110}px`,transition:"height 0.4s"}}/>
                    <div style={{fontSize:10,color:G.muted}}>{h.h}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Top items */}
            <div style={{background:G.surface,borderRadius:20,padding:26,border:`1px solid ${G.border}`}}>
              <div style={{fontSize:16,fontWeight:700,marginBottom:18}}>🏆 الأصناف الأكثر طلباً</div>
              {topItems.map((item,i)=>(
                <div key={item.id} style={{display:"flex",alignItems:"center",gap:14,padding:"11px 0",
                  borderBottom:i<5?`1px solid ${G.border}`:"none"}}>
                  <div style={{fontSize:22,fontWeight:800,color:i===0?G.gold:i<3?G.sub:G.muted,width:26,textAlign:"center"}}>{i+1}</div>
                  <div style={{fontSize:22}}>{item.emoji}</div>
                  <div style={{flex:1}}>
                    <div style={{fontSize:14,fontWeight:600,lineHeight:1.3}}>{item.ar}</div>
                    <div style={{fontSize:11,color:G.sub}}>{item.votes} طلب · ⭐ {item.rating}</div>
                  </div>
                  <div>
                    <div style={{fontSize:14,fontWeight:700,color:G.gold,marginBottom:4}}>{item.price.toFixed(3)} د.أ</div>
                    <div style={{width:80,height:3,background:G.surface3,borderRadius:4}}>
                      <div style={{height:"100%",background:G.gold,borderRadius:4,width:`${(item.votes/topItems[0].votes)*100}%`}}/>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* MENU MANAGEMENT */}
        {tab==="menu" && (
          <div>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:18}}>
              <div style={{fontSize:18,fontWeight:700}}>إدارة القائمة ({menuItems.length} صنف معروض)</div>
              <GoldBtn size="sm" onClick={()=>setShowForm(f=>!f)}>{showForm?"✕ إلغاء":"+  إضافة صنف"}</GoldBtn>
            </div>

            {showForm && (
              <div style={{background:G.surface,borderRadius:16,padding:24,marginBottom:18,border:`1px solid ${G.goldBorder}`}}>
                <div style={{fontSize:15,fontWeight:700,color:G.gold,marginBottom:16}}>➕ صنف جديد</div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:12}}>
                  {[
                    {key:"ar",label:"الاسم بالعربية *",ph:"اسم الصنف",dir:"rtl"},
                    {key:"en",label:"الاسم بالإنجليزية",ph:"Item Name",dir:"ltr"},
                    {key:"price",label:"السعر (د.أ) *",ph:"0.000",type:"number"},
                    {key:"time",label:"وقت التحضير (دقيقة)",ph:"8",type:"number"},
                    {key:"emoji",label:"الإيموجي",ph:"🍔"},
                  ].map(f=>(
                    <div key={f.key}>
                      <div style={{fontSize:12,color:G.sub,marginBottom:5}}>{f.label}</div>
                      <input type={f.type||"text"} value={newItem[f.key]} placeholder={f.ph}
                        onChange={e=>setNewItem(p=>({...p,[f.key]:e.target.value}))}
                        style={{...inp,direction:f.dir||"rtl"}}/>
                    </div>
                  ))}
                  <div>
                    <div style={{fontSize:12,color:G.sub,marginBottom:5}}>الفئة</div>
                    <select value={newItem.cat} onChange={e=>setNewItem(p=>({...p,cat:parseInt(e.target.value)}))} style={inp}>
                      {CATS.map(c=><option key={c.id} value={c.id}>{c.ar}</option>)}
                    </select>
                  </div>
                </div>
                <div style={{marginBottom:14}}>
                  <div style={{fontSize:12,color:G.sub,marginBottom:5}}>الوصف</div>
                  <input value={newItem.desc} placeholder="وصف الصنف والمكونات" onChange={e=>setNewItem(p=>({...p,desc:e.target.value}))} style={inp}/>
                </div>
                <GoldBtn onClick={addItem}>💾 حفظ الصنف</GoldBtn>
              </div>
            )}

            <div style={{display:"grid",gap:10}}>
              {menuItems.map(item=>(
                <div key={item.id} style={{background:G.surface,borderRadius:12,padding:"14px 18px",
                  border:`1px solid ${G.border}`,display:"flex",alignItems:"center",gap:14}}>
                  <div style={{fontSize:26,width:36,textAlign:"center"}}>{item.emoji}</div>
                  <div style={{flex:1,minWidth:0}}>
                    <div style={{fontSize:14,fontWeight:700,lineHeight:1.3}}>{item.ar}</div>
                    <div style={{fontSize:11,color:G.sub}}>{CATS.find(c=>c.id===item.cat)?.ar} · ⏱ {item.time}د · {item.votes} طلب</div>
                  </div>
                  <div style={{fontSize:16,fontWeight:800,color:G.gold,whiteSpace:"nowrap"}}>{item.price.toFixed(3)} د.أ</div>
                  <button onClick={()=>setMenuItems(p=>p.filter(x=>x.id!==item.id))}
                    style={{background:"#EF444422",color:G.red,border:`1px solid #EF444444`,borderRadius:8,
                      padding:"6px 12px",cursor:"pointer",fontFamily:font,fontSize:12,flexShrink:0}}>
                    حذف
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TABLES */}
        {tab==="tables" && (
          <div>
            <div style={{fontSize:18,fontWeight:700,marginBottom:18}}>🪑 إدارة الطاولات (16 طاولة)</div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(150px,1fr))",gap:14}}>
              {Array.from({length:16},(_,i)=>{
                const tOrders = orders.filter(o=>o.table===(i+1)&&o.status!=="completed");
                const busy = tOrders.length>0;
                const st = busy ? tOrders[0].status : null;
                const stColors = {new:G.blue,preparing:G.orange,ready:G.green};
                const sc = stColors[st];
                return (
                  <div key={i} style={{background:G.surface,borderRadius:16,padding:18,textAlign:"center",
                    border:`1.5px solid ${busy?`${sc}55`:G.border}`,position:"relative",transition:"all 0.2s"}}>
                    {busy&&<div style={{position:"absolute",top:10,left:10,width:8,height:8,borderRadius:50,background:sc}}/>}
                    <div style={{fontSize:30,marginBottom:8}}>🪑</div>
                    <div style={{fontSize:15,fontWeight:700,marginBottom:4}}>طاولة {i+1}</div>
                    {busy ? (
                      <div>
                        <StatusPill status={st}/>
                        <div style={{fontSize:10,color:G.muted,marginTop:6}}>{tOrders[0].id}</div>
                      </div>
                    ) : <div style={{fontSize:12,color:G.muted}}>فارغة</div>}
                    <div style={{marginTop:10,fontSize:10,color:`${G.gold}99`,background:`${G.gold}12`,
                      borderRadius:6,padding:"3px 8px",display:"inline-block"}}>QR ✓</div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════
// ROOT
// ══════════════════════════════════════════════════════════════════════════
export default function App() {
  const [view, setView] = useState("landing");
  const [orders, setOrders] = useState(initOrders());
  return (
    <div style={{fontFamily:font,minHeight:"100vh",background:G.black}}>
      {view==="landing" && <Landing setView={setView}/>}
      {view==="menu"    && <CustomerMenu orders={orders} setOrders={setOrders}/>}
      {view==="kitchen" && <Kitchen orders={orders} setOrders={setOrders}/>}
      {view==="display" && <DisplayScreen orders={orders}/>}
      {view==="admin"   && <Admin orders={orders}/>}
      <DemoNav view={view} setView={setView}/>
    </div>
  );
}
