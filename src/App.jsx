import { useState, useEffect } from "react";

const COLORS = {
  lime: "#C8F135",
  orange: "#FF6B35",
  coral: "#FF8C61",
  sky: "#38BDF8",
  mint: "#34D399",
  yellow: "#FCD34D",
  pink: "#F472B6",
  bg: "#0D0D0D",
  card: "#1A1A1A",
  card2: "#222222",
  border: "#2E2E2E",
  text: "#F5F5F5",
  muted: "#888",
};

const FOOD_DB = [
  { name: "Chicken Breast (150g)", cal: 248, p: 46, c: 0, f: 5, emoji: "🍗", xp: 30 },
  { name: "Brown Rice (200g)", cal: 216, p: 5, c: 45, f: 2, emoji: "🍚", xp: 20 },
  { name: "Greek Yogurt (200g)", cal: 120, p: 17, c: 9, f: 2, emoji: "🥛", xp: 25 },
  { name: "Banana", cal: 89, p: 1, c: 23, f: 0, emoji: "🍌", xp: 15 },
  { name: "Salmon (150g)", cal: 280, p: 39, c: 0, f: 13, emoji: "🐟", xp: 35 },
  { name: "Oats (80g)", cal: 295, p: 10, c: 52, f: 5, emoji: "🌾", xp: 20 },
  { name: "Eggs x2", cal: 143, p: 12, c: 1, f: 10, emoji: "🥚", xp: 20 },
  { name: "Almonds (30g)", cal: 174, p: 6, c: 6, f: 15, emoji: "🥜", xp: 18 },
  { name: "Sweet Potato (150g)", cal: 129, p: 2, c: 30, f: 0, emoji: "🍠", xp: 22 },
  { name: "Protein Shake", cal: 160, p: 30, c: 8, f: 2, emoji: "💪", xp: 28 },
  { name: "Avocado (half)", cal: 120, p: 1, c: 6, f: 11, emoji: "🥑", xp: 20 },
  { name: "Broccoli (200g)", cal: 68, p: 6, c: 13, f: 1, emoji: "🥦", xp: 15 },
];

const CHALLENGES = [
  { icon: "🔥", label: "Log 3 meals", reward: 50, target: 3, key: "meals" },
  { icon: "💧", label: "Drink 8 glasses", reward: 30, target: 8, key: "water" },
  { icon: "🥦", label: "Eat 5 veggies", reward: 40, target: 5, key: "veggies" },
  { icon: "💪", label: "Hit protein goal", reward: 60, target: 1, key: "protein" },
];

const LEVELS = [
  { level: 1, name: "Rookie", min: 0, max: 300 },
  { level: 2, name: "Grinder", min: 300, max: 700 },
  { level: 3, name: "Athlete", min: 700, max: 1200 },
  { level: 4, name: "Pro", min: 1200, max: 2000 },
  { level: 5, name: "Legend", min: 2000, max: 9999 },
];

function getLevel(xp) {
  return LEVELS.find((l) => xp >= l.min && xp < l.max) || LEVELS[LEVELS.length - 1];
}

function XPBar({ xp }) {
  const lvl = getLevel(xp);
  const pct = ((xp - lvl.min) / (lvl.max - lvl.min)) * 100;
  return (
    <div style={{ background: COLORS.card2, borderRadius: 8, height: 8, width: "100%", overflow: "hidden" }}>
      <div style={{ height: "100%", width: `${pct}%`, background: `linear-gradient(90deg, ${COLORS.lime}, ${COLORS.mint})`, borderRadius: 8, transition: "width 0.6s cubic-bezier(.4,0,.2,1)" }} />
    </div>
  );
}

function MacroRing({ value, goal, color, label, unit = "g" }) {
  const pct = Math.min(1, value / goal);
  const r = 28, circ = 2 * Math.PI * r;
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
      <svg width="72" height="72" viewBox="0 0 72 72">
        <circle cx="36" cy="36" r={r} fill="none" stroke={COLORS.card2} strokeWidth="7" />
        <circle cx="36" cy="36" r={r} fill="none" stroke={color} strokeWidth="7"
          strokeDasharray={`${pct * circ} ${circ}`} strokeLinecap="round"
          transform="rotate(-90 36 36)" style={{ transition: "stroke-dasharray 0.6s" }} />
        <text x="36" y="33" textAnchor="middle" fontSize="13" fontWeight="800" fill={COLORS.text} fontFamily="'Nunito', sans-serif">{value}</text>
        <text x="36" y="46" textAnchor="middle" fontSize="8" fill={COLORS.muted}>{unit}</text>
      </svg>
      <span style={{ fontSize: 11, color: COLORS.muted, fontWeight: 600 }}>{label}</span>
      <span style={{ fontSize: 10, color, fontWeight: 700 }}>{Math.round(pct * 100)}%</span>
    </div>
  );
}

function PulseBtn({ onClick, children, color = COLORS.lime, style = {} }) {
  const [pop, setPop] = useState(false);
  return (
    <button onClick={() => { setPop(true); setTimeout(() => setPop(false), 200); onClick && onClick(); }}
      style={{ background: color, border: "none", borderRadius: 14, cursor: "pointer", fontFamily: "'Nunito', sans-serif", fontWeight: 800, fontSize: 14, color: "#000", transform: pop ? "scale(0.93)" : "scale(1)", transition: "transform 0.15s", ...style }}>
      {children}
    </button>
  );
}

export default function FitFuel() {
  const [tab, setTab] = useState("today");
  const [meals, setMeals] = useState([
    { ...FOOD_DB[5], mealType: "Breakfast", id: 1 },
    { ...FOOD_DB[6], mealType: "Breakfast", id: 2 },
    { ...FOOD_DB[3], mealType: "Breakfast", id: 3 },
    { ...FOOD_DB[0], mealType: "Lunch", id: 4 },
    { ...FOOD_DB[1], mealType: "Lunch", id: 5 },
  ]);
  const [water, setWater] = useState(5);
  const [xp, setXp] = useState(420);
  const [streak, setStreak] = useState(7);
  const [showLog, setShowLog] = useState(false);
  const [logMealType, setLogMealType] = useState("Snack");
  const [search, setSearch] = useState("");
  const [toastMsg, setToastMsg] = useState(null);
  const [toastXp, setToastXp] = useState(null);
  const [animXp, setAnimXp] = useState(false);

  const calorieGoal = 2200, proteinGoal = 160, carbGoal = 230, fatGoal = 65;
  const totalCal = meals.reduce((a, m) => a + m.cal, 0);
  const totalP = meals.reduce((a, m) => a + m.p, 0);
  const totalC = meals.reduce((a, m) => a + m.c, 0);
  const totalF = meals.reduce((a, m) => a + m.f, 0);

  const lvl = getLevel(xp);

  const toast = (msg, pts) => {
    setToastMsg(msg); setToastXp(pts);
    setAnimXp(true);
    setTimeout(() => { setToastMsg(null); setToastXp(null); setAnimXp(false); }, 2200);
  };

  const addFood = (food) => {
    const newItem = { ...food, mealType: logMealType, id: Date.now() };
    setMeals((m) => [...m, newItem]);
    setXp((x) => x + food.xp);
    toast(`+${food.xp} XP — ${food.name} logged!`, food.xp);
    setShowLog(false);
    setSearch("");
  };

  const removeFood = (id) => setMeals((m) => m.filter((x) => x.id !== id));

  const addWater = () => {
    if (water < 8) {
      setWater((w) => w + 1);
      setXp((x) => x + 5);
      toast("+5 XP — Hydration +1 💧", 5);
    }
  };

  const challengeProgress = {
    meals: meals.length >= 3 ? 3 : meals.length,
    water,
    veggies: meals.filter((m) => ["🥦", "🍠"].includes(m.emoji)).length,
    protein: totalP >= proteinGoal ? 1 : 0,
  };

  const mealGroups = ["Breakfast", "Lunch", "Dinner", "Snack"];
  const filtered = FOOD_DB.filter((f) => f.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div style={{ minHeight: "100vh", background: COLORS.bg, fontFamily: "'Nunito', sans-serif", display: "flex", justifyContent: "center", alignItems: "flex-start", paddingBottom: 80 }}>
      <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Syne:wght@700;800&display=swap" rel="stylesheet" />

      {/* Toast */}
      {toastMsg && (
        <div style={{ position: "fixed", top: 24, left: "50%", transform: "translateX(-50%)", background: COLORS.lime, color: "#000", borderRadius: 40, padding: "10px 22px", fontWeight: 800, fontSize: 14, zIndex: 999, boxShadow: `0 4px 24px ${COLORS.lime}66`, whiteSpace: "nowrap", animation: "fadeIn 0.2s ease" }}>
          {toastMsg}
        </div>
      )}

      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateX(-50%) translateY(-10px); } to { opacity: 1; transform: translateX(-50%) translateY(0); } }
        @keyframes pop { 0%,100% { transform: scale(1); } 50% { transform: scale(1.15); } }
        ::-webkit-scrollbar { width: 0; }
      `}</style>

      <div style={{ width: "100%", maxWidth: 430, position: "relative" }}>

        {/* ===== HEADER ===== */}
        <div style={{ background: "linear-gradient(135deg, #1A1A1A 0%, #111 100%)", padding: "48px 20px 20px", borderBottom: `1px solid ${COLORS.border}` }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                <span style={{ background: COLORS.lime, color: "#000", borderRadius: 20, padding: "2px 10px", fontSize: 11, fontWeight: 900, letterSpacing: 1 }}>LVL {lvl.level}</span>
                <span style={{ color: COLORS.lime, fontSize: 12, fontWeight: 800 }}>{lvl.name}</span>
              </div>
              <h1 style={{ margin: 0, fontSize: 26, fontWeight: 900, color: COLORS.text, fontFamily: "'Syne', sans-serif" }}>Hey, Alex 👋</h1>
              <p style={{ margin: "3px 0 0", fontSize: 13, color: COLORS.muted }}>Fuel your gains today!</p>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6, justifyContent: "flex-end" }}>
                <span style={{ fontSize: 20 }}>🔥</span>
                <span style={{ fontSize: 22, fontWeight: 900, color: COLORS.orange, fontFamily: "'Syne', sans-serif" }}>{streak}</span>
              </div>
              <p style={{ margin: "2px 0 0", fontSize: 11, color: COLORS.muted }}>day streak</p>
            </div>
          </div>

          {/* XP bar */}
          <div style={{ marginTop: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
              <span style={{ fontSize: 11, color: COLORS.muted, fontWeight: 700 }}>{xp} XP</span>
              <span style={{ fontSize: 11, color: COLORS.muted }}>{lvl.max} XP → LVL {lvl.level + 1}</span>
            </div>
            <XPBar xp={xp} />
          </div>
        </div>

        {/* ===== TABS ===== */}
        <div style={{ display: "flex", background: COLORS.card, borderBottom: `1px solid ${COLORS.border}` }}>
          {[["today", "Today"], ["log", "Log Food"], ["challenges", "Challenges"]].map(([key, label]) => (
            <button key={key} onClick={() => setTab(key)}
              style={{ flex: 1, padding: "14px 0", background: "none", border: "none", cursor: "pointer", fontFamily: "'Nunito', sans-serif", fontWeight: tab === key ? 900 : 600, fontSize: 13, color: tab === key ? COLORS.lime : COLORS.muted, borderBottom: tab === key ? `3px solid ${COLORS.lime}` : "3px solid transparent", transition: "all 0.2s" }}>
              {label}
            </button>
          ))}
        </div>

        {/* ===== TODAY TAB ===== */}
        {tab === "today" && (
          <div style={{ padding: "16px 16px 0" }}>
            {/* Calorie card */}
            <div style={{ background: `linear-gradient(135deg, ${COLORS.orange}22, ${COLORS.coral}11)`, border: `1px solid ${COLORS.orange}44`, borderRadius: 20, padding: "18px 20px", marginBottom: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
                <div>
                  <p style={{ margin: 0, fontSize: 11, color: COLORS.orange, fontWeight: 800, letterSpacing: 1 }}>CALORIES TODAY</p>
                  <p style={{ margin: "4px 0 0", fontSize: 42, fontWeight: 900, color: COLORS.text, fontFamily: "'Syne', sans-serif", lineHeight: 1 }}>{totalCal}</p>
                  <p style={{ margin: "4px 0 0", fontSize: 13, color: COLORS.muted }}>of {calorieGoal} goal · <span style={{ color: COLORS.lime, fontWeight: 700 }}>{calorieGoal - totalCal} left</span></p>
                </div>
                <div style={{ position: "relative", width: 64, height: 64 }}>
                  <svg width="64" height="64" viewBox="0 0 64 64">
                    <circle cx="32" cy="32" r="26" fill="none" stroke={COLORS.card2} strokeWidth="8" />
                    <circle cx="32" cy="32" r="26" fill="none" stroke={COLORS.orange} strokeWidth="8"
                      strokeDasharray={`${Math.min(1, totalCal / calorieGoal) * 163} 163`}
                      strokeLinecap="round" transform="rotate(-90 32 32)" />
                  </svg>
                  <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 900, color: COLORS.orange }}>{Math.round((totalCal / calorieGoal) * 100)}%</div>
                </div>
              </div>
              {/* Cal bar */}
              <div style={{ height: 6, background: COLORS.card2, borderRadius: 3, marginTop: 14, overflow: "hidden" }}>
                <div style={{ height: "100%", background: `linear-gradient(90deg, ${COLORS.orange}, ${COLORS.coral})`, width: `${Math.min(100, (totalCal / calorieGoal) * 100)}%`, borderRadius: 3, transition: "width 0.5s" }} />
              </div>
            </div>

            {/* Macros row */}
            <div style={{ background: COLORS.card, borderRadius: 20, padding: "16px 10px", marginBottom: 12, display: "flex", justifyContent: "space-around", border: `1px solid ${COLORS.border}` }}>
              <MacroRing value={totalP} goal={proteinGoal} color={COLORS.sky} label="Protein" />
              <MacroRing value={totalC} goal={carbGoal} color={COLORS.yellow} label="Carbs" />
              <MacroRing value={totalF} goal={fatGoal} color={COLORS.pink} label="Fat" />
            </div>

            {/* Water tracker */}
            <div style={{ background: COLORS.card, borderRadius: 20, padding: "14px 16px", marginBottom: 12, border: `1px solid ${COLORS.border}` }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                <span style={{ fontWeight: 800, fontSize: 14, color: COLORS.text }}>💧 Hydration</span>
                <span style={{ fontWeight: 900, fontSize: 13, color: COLORS.sky }}>{water}/8 glasses</span>
              </div>
              <div style={{ display: "flex", gap: 5 }}>
                {Array.from({ length: 8 }, (_, i) => (
                  <div key={i} onClick={i === water ? addWater : undefined}
                    style={{ flex: 1, height: 32, borderRadius: 8, background: i < water ? COLORS.sky : COLORS.card2, border: i === water ? `2px dashed ${COLORS.sky}` : "2px solid transparent", cursor: i === water ? "pointer" : "default", transition: "all 0.2s", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>
                    {i < water ? "" : i === water ? "+" : ""}
                  </div>
                ))}
              </div>
            </div>

            {/* Meals by group */}
            {mealGroups.map((group) => {
              const items = meals.filter((m) => m.mealType === group);
              if (!items.length) return null;
              const groupCal = items.reduce((a, m) => a + m.cal, 0);
              return (
                <div key={group} style={{ marginBottom: 10 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6, paddingLeft: 4 }}>
                    <span style={{ fontWeight: 900, fontSize: 13, color: COLORS.text }}>{group}</span>
                    <span style={{ fontSize: 12, color: COLORS.muted, fontWeight: 600 }}>{groupCal} kcal</span>
                  </div>
                  {items.map((item) => (
                    <div key={item.id} style={{ background: COLORS.card, borderRadius: 14, padding: "11px 14px", marginBottom: 6, display: "flex", alignItems: "center", gap: 10, border: `1px solid ${COLORS.border}` }}>
                      <span style={{ fontSize: 22 }}>{item.emoji}</span>
                      <div style={{ flex: 1 }}>
                        <p style={{ margin: 0, fontSize: 13, fontWeight: 700, color: COLORS.text }}>{item.name}</p>
                        <p style={{ margin: "2px 0 0", fontSize: 11, color: COLORS.muted }}>P:{item.p}g C:{item.c}g F:{item.f}g</p>
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <p style={{ margin: 0, fontSize: 14, fontWeight: 900, color: COLORS.orange }}>{item.cal}</p>
                        <p style={{ margin: "1px 0 0", fontSize: 9, color: COLORS.muted }}>kcal</p>
                      </div>
                      <button onClick={() => removeFood(item.id)} style={{ background: "none", border: "none", cursor: "pointer", color: "#555", fontSize: 16, padding: "0 0 0 4px" }}>×</button>
                    </div>
                  ))}
                </div>
              );
            })}

            {/* Add food CTA */}
            <PulseBtn onClick={() => setTab("log")} style={{ width: "100%", padding: "14px", marginBottom: 16, fontSize: 15, borderRadius: 16 }}>
              + Log Food & Earn XP 🎯
            </PulseBtn>
          </div>
        )}

        {/* ===== LOG FOOD TAB ===== */}
        {tab === "log" && (
          <div style={{ padding: "16px" }}>
            <p style={{ margin: "0 0 12px", fontSize: 11, color: COLORS.muted, fontWeight: 700, letterSpacing: 1 }}>MEAL TYPE</p>
            <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
              {mealGroups.map((m) => (
                <button key={m} onClick={() => setLogMealType(m)}
                  style={{ padding: "7px 16px", borderRadius: 20, border: `2px solid ${logMealType === m ? COLORS.lime : COLORS.border}`, background: logMealType === m ? `${COLORS.lime}22` : "none", color: logMealType === m ? COLORS.lime : COLORS.muted, fontWeight: 800, fontSize: 12, cursor: "pointer", fontFamily: "'Nunito', sans-serif", transition: "all 0.2s" }}>
                  {m}
                </button>
              ))}
            </div>

            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="🔍  Search foods..."
              style={{ width: "100%", background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: "13px 16px", color: COLORS.text, fontSize: 14, outline: "none", fontFamily: "'Nunito', sans-serif", boxSizing: "border-box", marginBottom: 14 }} />

            <p style={{ margin: "0 0 10px", fontSize: 11, color: COLORS.muted, fontWeight: 700, letterSpacing: 1 }}>FOOD LIBRARY</p>

            {filtered.map((food) => (
              <div key={food.name} style={{ background: COLORS.card, borderRadius: 14, padding: "12px 14px", marginBottom: 8, display: "flex", alignItems: "center", gap: 10, border: `1px solid ${COLORS.border}` }}>
                <span style={{ fontSize: 26, background: COLORS.card2, borderRadius: 10, padding: "6px 8px" }}>{food.emoji}</span>
                <div style={{ flex: 1 }}>
                  <p style={{ margin: 0, fontSize: 13, fontWeight: 700, color: COLORS.text }}>{food.name}</p>
                  <p style={{ margin: "2px 0 0", fontSize: 11, color: COLORS.muted }}>{food.cal} kcal · P:{food.p}g · C:{food.c}g · F:{food.f}g</p>
                </div>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                  <span style={{ fontSize: 10, color: COLORS.lime, fontWeight: 800 }}>+{food.xp} XP</span>
                  <PulseBtn onClick={() => { addFood(food); setTab("today"); }} color={COLORS.lime}
                    style={{ padding: "6px 14px", borderRadius: 10, fontSize: 12 }}>
                    Add
                  </PulseBtn>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ===== CHALLENGES TAB ===== */}
        {tab === "challenges" && (
          <div style={{ padding: "16px" }}>
            <div style={{ background: `linear-gradient(135deg, ${COLORS.lime}22, ${COLORS.mint}11)`, border: `1px solid ${COLORS.lime}44`, borderRadius: 20, padding: "16px 18px", marginBottom: 16, display: "flex", alignItems: "center", gap: 14 }}>
              <span style={{ fontSize: 40 }}>🏆</span>
              <div>
                <p style={{ margin: 0, fontSize: 12, color: COLORS.lime, fontWeight: 800, letterSpacing: 1 }}>DAILY CHALLENGES</p>
                <p style={{ margin: "3px 0 0", fontSize: 14, color: COLORS.text, fontWeight: 700 }}>Complete all 4 for <span style={{ color: COLORS.lime }}>+180 XP Bonus!</span></p>
                <p style={{ margin: "2px 0 0", fontSize: 12, color: COLORS.muted }}>{CHALLENGES.filter((c) => challengeProgress[c.key] >= c.target).length} / 4 complete</p>
              </div>
            </div>

            {CHALLENGES.map((ch) => {
              const prog = challengeProgress[ch.key];
              const done = prog >= ch.target;
              const pct = Math.min(1, prog / ch.target);
              return (
                <div key={ch.key} style={{ background: done ? `${COLORS.lime}15` : COLORS.card, border: `1px solid ${done ? COLORS.lime + "55" : COLORS.border}`, borderRadius: 18, padding: "16px", marginBottom: 10 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
                    <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                      <span style={{ fontSize: 28, background: done ? `${COLORS.lime}33` : COLORS.card2, borderRadius: 12, padding: "8px 10px" }}>{ch.icon}</span>
                      <div>
                        <p style={{ margin: 0, fontSize: 14, fontWeight: 800, color: done ? COLORS.lime : COLORS.text }}>{ch.label}</p>
                        <p style={{ margin: "3px 0 0", fontSize: 11, color: COLORS.muted }}>{prog} / {ch.target} {done ? "✓ Done!" : ""}</p>
                      </div>
                    </div>
                    <div style={{ background: done ? `${COLORS.lime}33` : COLORS.card2, borderRadius: 10, padding: "6px 10px", textAlign: "center" }}>
                      <p style={{ margin: 0, fontSize: 14, fontWeight: 900, color: done ? COLORS.lime : COLORS.muted }}>+{ch.reward}</p>
                      <p style={{ margin: 0, fontSize: 9, color: COLORS.muted }}>XP</p>
                    </div>
                  </div>
                  <div style={{ height: 7, background: COLORS.card2, borderRadius: 4, overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${pct * 100}%`, background: done ? COLORS.lime : `linear-gradient(90deg, ${COLORS.sky}, ${COLORS.mint})`, borderRadius: 4, transition: "width 0.5s" }} />
                  </div>
                </div>
              );
            })}

            {/* Streak bonuses */}
            <p style={{ margin: "16px 0 10px 2px", fontSize: 11, color: COLORS.muted, fontWeight: 700, letterSpacing: 1 }}>STREAK BONUSES</p>
            {[[3, "3-Day Streak", "+15 XP/day", "🔥"], [7, "Week Warrior", "+30 XP/day", "⚡"], [14, "Fortnight Fire", "+50 XP/day", "💥"], [30, "Monthly MVP", "+100 XP/day", "👑"]].map(([days, label, bonus, icon]) => {
              const unlocked = streak >= days;
              return (
                <div key={days} style={{ background: COLORS.card, borderRadius: 14, padding: "12px 14px", marginBottom: 8, display: "flex", alignItems: "center", gap: 12, border: `1px solid ${unlocked ? COLORS.orange + "55" : COLORS.border}`, opacity: unlocked ? 1 : 0.5 }}>
                  <span style={{ fontSize: 24 }}>{icon}</span>
                  <div style={{ flex: 1 }}>
                    <p style={{ margin: 0, fontSize: 13, fontWeight: 800, color: unlocked ? COLORS.text : COLORS.muted }}>{label}</p>
                    <p style={{ margin: "2px 0 0", fontSize: 11, color: COLORS.muted }}>{days} day streak</p>
                  </div>
                  <span style={{ fontWeight: 900, fontSize: 13, color: unlocked ? COLORS.orange : COLORS.muted }}>{bonus}</span>
                  {unlocked && <span style={{ fontSize: 14 }}>✅</span>}
                </div>
              );
            })}
          </div>
        )}

        {/* ===== BOTTOM NAV ===== */}
        <div style={{ position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: 430, background: COLORS.card, borderTop: `1px solid ${COLORS.border}`, display: "flex", padding: "10px 0 18px" }}>
          {[["today", "🍽️", "Today"], ["log", "➕", "Log"], ["challenges", "🏆", "Challenges"]].map(([key, icon, label]) => (
            <button key={key} onClick={() => setTab(key)}
              style={{ flex: 1, background: "none", border: "none", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 3, fontFamily: "'Nunito', sans-serif" }}>
              <span style={{ fontSize: 22 }}>{icon}</span>
              <span style={{ fontSize: 10, fontWeight: tab === key ? 900 : 600, color: tab === key ? COLORS.lime : COLORS.muted }}>{label}</span>
              {tab === key && <div style={{ width: 20, height: 3, borderRadius: 2, background: COLORS.lime }} />}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
