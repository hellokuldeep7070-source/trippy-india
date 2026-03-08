import { useState, useMemo } from "react";
import { SpeedInsights } from '@vercel/speed-insights/react';

const TREKS = [
  { name: "Triund Trek", region: "Himachal Pradesh", difficulty: "Easy", days: "1-2", altitude: "2875m" },
  { name: "Kheerganga Trek", region: "Himachal Pradesh", difficulty: "Easy", days: "2-3", altitude: "2950m" },
  { name: "Beas Kund Trek", region: "Himachal Pradesh", difficulty: "Easy", days: "3-4", altitude: "3540m" },
  { name: "Hampta Pass Trek", region: "Himachal Pradesh", difficulty: "Moderate", days: "4-5", altitude: "4270m" },
  { name: "Chandrakhani Pass", region: "Himachal Pradesh", difficulty: "Moderate", days: "3-4", altitude: "3660m" },
  { name: "Bhrigu Lake Trek", region: "Himachal Pradesh", difficulty: "Moderate", days: "3-4", altitude: "4300m" },
  { name: "Pin Parvati Pass", region: "Himachal Pradesh", difficulty: "Hard", days: "10-11", altitude: "5319m" },
  { name: "Bara Bhangal Trek", region: "Himachal Pradesh", difficulty: "Hard", days: "8-9", altitude: "4580m" },
  { name: "Spiti Valley Trek", region: "Himachal Pradesh", difficulty: "Hard", days: "7-8", altitude: "4550m" },
  { name: "Nag Tibba Trek", region: "Uttarakhand", difficulty: "Easy", days: "2-3", altitude: "3022m" },
  { name: "Chopta Tungnath Trek", region: "Uttarakhand", difficulty: "Easy", days: "2-3", altitude: "3680m" },
  { name: "Kedarkantha Trek", region: "Uttarakhand", difficulty: "Easy", days: "4-5", altitude: "3810m" },
  { name: "Dayara Bugyal", region: "Uttarakhand", difficulty: "Easy", days: "4-5", altitude: "3408m" },
  { name: "Valley of Flowers", region: "Uttarakhand", difficulty: "Moderate", days: "5-6", altitude: "3658m" },
  { name: "Har Ki Dun Trek", region: "Uttarakhand", difficulty: "Moderate", days: "6-7", altitude: "3566m" },
  { name: "Brahmatal Trek", region: "Uttarakhand", difficulty: "Moderate", days: "6-7", altitude: "3853m" },
  { name: "Roopkund Trek", region: "Uttarakhand", difficulty: "Hard", days: "8-9", altitude: "5029m" },
  { name: "Pangarchulla Peak", region: "Uttarakhand", difficulty: "Hard", days: "6-7", altitude: "4700m" },
  { name: "Rupin Pass Trek", region: "Uttarakhand", difficulty: "Hard", days: "8-9", altitude: "4650m" },
  { name: "Kedar Tal Trek", region: "Uttarakhand", difficulty: "Hard", days: "7-8", altitude: "4750m" },
];

const INTERESTS = [
  "🏔️ Summit Climbing", "🏕️ Camping Under Stars", "❄️ Snow Trekking",
  "📸 Photography", "🌸 Meadows & Bugyals", "🧊 Glacier Walks",
  "🛕 Temple Visits", "🦅 Bird Watching", "🌊 River Crossings", "🧘 Mindful Hiking"
];

const BUDGETS = ["Budget (₹1.5k-3k/day)", "Mid-range (₹3k-7k/day)", "Premium (₹7k+/day)"];

const DIFF_COLOR = { Easy: "#4ade80", Moderate: "#facc15", Hard: "#f87171" };
const REGION_COLOR = { "Himachal Pradesh": "#7ec8e3", "Uttarakhand": "#a78bfa" };

const MountainBg = () => (
  <svg viewBox="0 0 1440 320" preserveAspectRatio="none" style={{
    position: "fixed", bottom: 0, left: 0, width: "100%", height: "260px",
    pointerEvents: "none", zIndex: 0, opacity: 0.18,
  }}>
    <polygon points="0,320 180,80 360,200 520,40 700,180 860,20 1040,160 1200,60 1380,140 1440,100 1440,320" fill="#a8c8e8" />
    <polygon points="0,320 200,140 400,240 600,100 800,220 1000,80 1200,190 1440,120 1440,320" fill="#6a9bbf" opacity="0.7"/>
    <polygon points="0,320 100,200 300,280 500,180 700,260 900,160 1100,240 1300,170 1440,200 1440,320" fill="#4a7a9b" opacity="0.5"/>
  </svg>
);

const Snow = () => (
  <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 1, overflow: "hidden" }}>
    {[...Array(18)].map((_, i) => (
      <div key={i} style={{
        position: "absolute",
        width: `${[3,2,4,2,3,4,2,3,2,4,3,2,3,4,2,3,2,4][i]}px`,
        height: `${[3,2,4,2,3,4,2,3,2,4,3,2,3,4,2,3,2,4][i]}px`,
        background: "rgba(255,255,255,0.7)", borderRadius: "50%",
        left: `${[5,15,25,35,45,55,65,75,85,95,10,20,40,60,70,80,30,50][i]}%`,
        top: `${[10,30,5,50,20,70,15,40,60,25,80,45,35,55,10,65,75,20][i]}%`,
        animation: `snowfall ${[8,10,7,12,9,11,8,10,9,7,11,8,10,9,8,11,7,10][i]}s linear ${[0,2,4,1,3,0,2,5,1,3,0,4,2,1,3,0,2,4][i]}s infinite`,
        opacity: 0.4,
      }} />
    ))}
  </div>
);

export default function TrIppyIndia() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ trek: null, days: 5, travelers: 2, interests: [], budget: "", startDate: "" });
  const [loading, setLoading] = useState(false);
  const [itinerary, setItinerary] = useState(null);
  const [error, setError] = useState(null);
  const [showBooking, setShowBooking] = useState(false);
  const [bookingForm, setBookingForm] = useState({ name: "", email: "", phone: "", startDate: "", endDate: "", notes: "" });

  // Search & filter states
  const [searchQuery, setSearchQuery] = useState("");
  const [filterRegion, setFilterRegion] = useState("All");
  const [filterDiff, setFilterDiff] = useState("All");

  const filteredTreks = useMemo(() => {
    return TREKS.filter(t => {
      const matchSearch = t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.region.toLowerCase().includes(searchQuery.toLowerCase());
      const matchRegion = filterRegion === "All" || t.region === filterRegion;
      const matchDiff = filterDiff === "All" || t.difficulty === filterDiff;
      return matchSearch && matchRegion && matchDiff;
    });
  }, [searchQuery, filterRegion, filterDiff]);

  const toggleInterest = (interest) => {
    setForm(f => ({
      ...f,
      interests: f.interests.includes(interest) ? f.interests.filter(i => i !== interest) : [...f.interests, interest],
    }));
  };

  const generateItinerary = async () => {
    setLoading(true); setError(null);
    try {
      const prompt = `You are a premium Himalayan trek expert for "Trippy India" — a trek-specialist company operating only in Himachal Pradesh and Uttarakhand.

Generate a detailed ${form.days}-day TREK itinerary for:
- Trek Name: ${form.trek.name}
- Region: ${form.trek.region}
- Altitude: ${form.trek.altitude}
- Difficulty: ${form.trek.difficulty}
- Travelers: ${form.travelers} people
- Interests: ${form.interests.join(", ")}
- Budget: ${form.budget}
- Start Date: ${form.startDate || "Flexible"}

Include day-wise campsite/stay locations, acclimatization tips, trail descriptions, and mountain safety advice.

Return ONLY valid JSON (no markdown, no backticks):
{
  "title": "Catchy trek title",
  "tagline": "One line poetic description about this trek",
  "highlights": ["highlight1", "highlight2", "highlight3"],
  "days": [
    {
      "day": 1,
      "title": "Day title",
      "theme": "Short theme e.g. Base Camp to Ridge",
      "morning": { "activity": "Activity name", "description": "2-3 sentence trail description", "tip": "Safety or local tip" },
      "afternoon": { "activity": "Activity name", "description": "2-3 sentence description", "tip": "Tip" },
      "evening": { "activity": "Activity name", "description": "2-3 sentence description", "tip": "Tip" },
      "stay": "Campsite name or stay type",
      "altitude": "Night camp altitude",
      "mustEat": "Local food or trail snack"
    }
  ],
  "packingTips": ["tip1", "tip2", "tip3", "tip4"],
  "bestTime": "Best months to do this trek",
  "safetyNote": "One important safety reminder for this specific trek"
}`;

      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ model: "claude-sonnet-4-20250514", max_tokens: 4000, messages: [{ role: "user", content: prompt }] }),
      });
      const data = await response.json();
      const text = data.content.map(c => c.text || "").join("");
      const clean = text.replace(/```json|```/g, "").trim();
      setItinerary(JSON.parse(clean));
      setStep(3);
    } catch (err) {
      setError("Couldn't generate itinerary. Please try again.");
    }
    setLoading(false);
  };

  const openWhatsApp = () => {
    const msg = `Hi Trippy India! 👋 I'd like to book a trek.\n\n*Trek Details:*\n🏔️ Trek: ${form.trek?.name}\n📍 Region: ${form.trek?.region}\n⛰️ Altitude: ${form.trek?.altitude}\n💪 Difficulty: ${form.trek?.difficulty}\n📅 Duration: ${form.days} days\n👥 Travelers: ${form.travelers}\n💰 Budget: ${form.budget}\n🎯 Interests: ${form.interests.join(", ")}\n✨ Itinerary: ${itinerary?.title}\n\n*My Details:*\n👤 Name: ${bookingForm.name}\n📧 Email: ${bookingForm.email}\n📱 Phone: ${bookingForm.phone}\n🗓️ Travel Dates: ${bookingForm.startDate} to ${bookingForm.endDate}\n📝 Special Requests: ${bookingForm.notes || "None"}\n\nPlease help me finalize this trek booking!`;
    window.open(`https://wa.me/916395375311?text=${encodeURIComponent(msg)}`, "_blank");
  };

  const reset = () => {
    setStep(1); setItinerary(null);
    setForm({ trek: null, days: 5, travelers: 2, interests: [], budget: "", startDate: "" });
    setSearchQuery(""); setFilterRegion("All"); setFilterDiff("All");
  };

  const iStyle = {
    background: "rgba(255,255,255,0.06)", border: "1px solid rgba(126,200,227,0.22)",
    borderRadius: "9px", padding: "0.72rem 1rem", color: "#e8f4ff",
    fontSize: "0.93rem", width: "100%", outline: "none", colorScheme: "dark",
    fontFamily: "'Lora', Georgia, serif",
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(180deg, #060e1c 0%, #0b1d36 30%, #0e2640 60%, #152f52 100%)",
      fontFamily: "'Lora', Georgia, serif",
      color: "#dceeff",
      position: "relative", overflow: "hidden",
    }}>
      <MountainBg />
      <Snow />

      {/* Stars */}
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0 }}>
        {[5,15,25,35,45,55,65,75,85,95,10,30,50,70,20,40,60,80,12,68,48,32,88,22,72].map((l, i) => (
          <div key={i} style={{
            position: "absolute", width: i % 3 === 0 ? "2px" : "1.5px", height: i % 3 === 0 ? "2px" : "1.5px",
            background: "white", borderRadius: "50%", left: `${l}%`,
            top: `${[5,12,8,20,3,15,10,25,6,18,30,7,22,4,28,11,16,9,24,14,19,2,27,13,21][i]}%`,
            animation: `twinkle ${[3,2,4,2.5,3.5,2,3,4,2.5,3,2,3.5,4,2,3,2.5,3,4,2.5,3,2,3.5,3,2,4][i]}s ease-in-out ${[0,1,2,0.5,1.5,0,1,2,0.5,1.5,0,1,2,0.5,1.5,0,1,2,0.5,1.5,0,1,2,0.5,1.5][i]}s infinite alternate`,
          }} />
        ))}
      </div>

      {/* Header */}
      <header style={{
        textAlign: "center", padding: "2.2rem 1rem 1.5rem",
        position: "relative", zIndex: 10,
        borderBottom: "1px solid rgba(126,200,227,0.12)",
      }}>
        <svg width="52" height="36" viewBox="0 0 52 36" style={{ display: "block", margin: "0 auto 0.6rem" }}>
          <polygon points="26,3 42,33 10,33" fill="none" stroke="#7ec8e3" strokeWidth="1.5"/>
          <polygon points="26,3 32,19 20,19" fill="rgba(126,200,227,0.12)"/>
          <line x1="10" y1="33" x2="42" y2="33" stroke="#7ec8e3" strokeWidth="1.5"/>
          <polygon points="8,33 17,15 26,25" fill="none" stroke="#5aaccc" strokeWidth="1.2" opacity="0.6"/>
          <polygon points="44,33 34,17 42,30" fill="none" stroke="#5aaccc" strokeWidth="1.2" opacity="0.6"/>
          <polygon points="26,3 28,9 24,9" fill="rgba(220,240,255,0.7)"/>
        </svg>
        <div style={{ fontSize: "0.62rem", letterSpacing: "0.5em", color: "#7ec8e3", marginBottom: "0.3rem", textTransform: "uppercase", fontFamily: "monospace" }}>❄ Himachal • Uttarakhand ❄</div>
        <h1 style={{
          fontSize: "clamp(2rem, 5vw, 3rem)", fontWeight: "normal", margin: 0, lineHeight: 1.1,
          background: "linear-gradient(135deg, #ffffff 0%, #a8d8f0 40%, #7ec8e3 100%)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", letterSpacing: "0.06em",
        }}>Trippy India</h1>
        <p style={{ color: "#5a9ab5", fontSize: "0.88rem", marginTop: "0.4rem", fontStyle: "italic" }}>
          Trek Itinerary Generator
        </p>
        <div style={{ width: "100px", height: "1px", background: "linear-gradient(90deg, transparent, #7ec8e3, transparent)", margin: "0.8rem auto 0" }} />
      </header>

      <main style={{ maxWidth: "820px", margin: "0 auto", padding: "2rem 1.5rem", position: "relative", zIndex: 10 }}>

        {/* STEP 1 — Trek Search & Select */}
        {step === 1 && (
          <div style={{ animation: "riseUp 0.6s ease" }}>
            <SectionTitle>🏔️ Choose Your Trek</SectionTitle>

            {/* Search Bar */}
            <div style={{ position: "relative", marginBottom: "1rem" }}>
              <span style={{ position: "absolute", left: "1rem", top: "50%", transform: "translateY(-50%)", color: "#7ec8e3", fontSize: "1rem", pointerEvents: "none" }}>🔍</span>
              <input
                type="text"
                placeholder="Search treks... (e.g. Roopkund, snow trek, Himachal)"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                style={{
                  ...iStyle,
                  paddingLeft: "2.6rem",
                  fontSize: "0.92rem",
                  border: "1px solid rgba(126,200,227,0.35)",
                  background: "rgba(126,200,227,0.06)",
                }}
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery("")} style={{
                  position: "absolute", right: "0.8rem", top: "50%", transform: "translateY(-50%)",
                  background: "none", border: "none", color: "#4a7a9b", cursor: "pointer", fontSize: "1rem",
                }}>✕</button>
              )}
            </div>

            {/* Filters */}
            <div style={{ display: "flex", gap: "0.6rem", marginBottom: "1.2rem", flexWrap: "wrap" }}>
              <div style={{ display: "flex", gap: "0.4rem", alignItems: "center" }}>
                <span style={{ fontSize: "0.68rem", color: "#5a8aaa", textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: "monospace" }}>Region:</span>
                {["All", "Himachal Pradesh", "Uttarakhand"].map(r => (
                  <button key={r} onClick={() => setFilterRegion(r)} style={{
                    background: filterRegion === r ? "rgba(126,200,227,0.18)" : "rgba(255,255,255,0.03)",
                    border: `1px solid ${filterRegion === r ? "rgba(126,200,227,0.45)" : "rgba(126,200,227,0.1)"}`,
                    color: filterRegion === r ? "#7ec8e3" : "#6a8aaa",
                    borderRadius: "6px", padding: "0.3rem 0.7rem", cursor: "pointer",
                    fontSize: "0.78rem", fontFamily: "'Lora', Georgia, serif",
                  }}>{r === "Himachal Pradesh" ? "HP" : r === "Uttarakhand" ? "UK" : r}</button>
                ))}
              </div>
              <div style={{ display: "flex", gap: "0.4rem", alignItems: "center" }}>
                <span style={{ fontSize: "0.68rem", color: "#5a8aaa", textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: "monospace" }}>Level:</span>
                {["All", "Easy", "Moderate", "Hard"].map(d => (
                  <button key={d} onClick={() => setFilterDiff(d)} style={{
                    background: filterDiff === d ? `${DIFF_COLOR[d]}22` : "rgba(255,255,255,0.03)",
                    border: `1px solid ${filterDiff === d ? (DIFF_COLOR[d] || "rgba(126,200,227,0.45)") : "rgba(126,200,227,0.1)"}`,
                    color: filterDiff === d ? (DIFF_COLOR[d] || "#7ec8e3") : "#6a8aaa",
                    borderRadius: "6px", padding: "0.3rem 0.7rem", cursor: "pointer",
                    fontSize: "0.78rem", fontFamily: "'Lora', Georgia, serif",
                  }}>{d}</button>
                ))}
              </div>
            </div>

            {/* Results count */}
            <div style={{ fontSize: "0.72rem", color: "#3a6a8a", marginBottom: "0.8rem", fontFamily: "monospace" }}>
              {filteredTreks.length} trek{filteredTreks.length !== 1 ? "s" : ""} found
              {searchQuery && ` for "${searchQuery}"`}
            </div>

            {/* Trek Cards */}
            {filteredTreks.length === 0 ? (
              <div style={{ textAlign: "center", padding: "2.5rem", color: "#3a6a8a", fontStyle: "italic" }}>
                <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>🏔️</div>
                No treks match your search. Try a different keyword!
              </div>
            ) : (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "0.75rem", marginBottom: "1.8rem" }}>
                {filteredTreks.map(t => {
                  const isSelected = form.trek?.name === t.name;
                  return (
                    <button key={t.name} onClick={() => setForm(f => ({ ...f, trek: t }))} style={{
                      background: isSelected ? "rgba(126,200,227,0.14)" : "rgba(255,255,255,0.025)",
                      border: `1px solid ${isSelected ? "rgba(126,200,227,0.5)" : "rgba(126,200,227,0.1)"}`,
                      borderRadius: "12px", padding: "0.9rem 1rem", cursor: "pointer",
                      textAlign: "left", transition: "all 0.18s",
                      outline: isSelected ? "1px solid rgba(126,200,227,0.2)" : "none",
                    }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.5rem" }}>
                        <div style={{ fontWeight: "bold", color: isSelected ? "#a8d8f0" : "#dceeff", fontSize: "0.9rem", lineHeight: 1.3, fontFamily: "'Lora', Georgia, serif" }}>{t.name}</div>
                        {isSelected && <span style={{ color: "#7ec8e3", fontSize: "1rem", flexShrink: 0 }}>✓</span>}
                      </div>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem" }}>
                        <span style={{ fontSize: "0.7rem", background: `${REGION_COLOR[t.region]}18`, border: `1px solid ${REGION_COLOR[t.region]}40`, color: REGION_COLOR[t.region], borderRadius: "4px", padding: "0.15rem 0.45rem" }}>
                          {t.region === "Himachal Pradesh" ? "HP" : "UK"}
                        </span>
                        <span style={{ fontSize: "0.7rem", background: `${DIFF_COLOR[t.difficulty]}18`, border: `1px solid ${DIFF_COLOR[t.difficulty]}50`, color: DIFF_COLOR[t.difficulty], borderRadius: "4px", padding: "0.15rem 0.45rem" }}>
                          {t.difficulty}
                        </span>
                        <span style={{ fontSize: "0.7rem", color: "#4a7a9b", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "4px", padding: "0.15rem 0.45rem" }}>
                          ⛰ {t.altitude}
                        </span>
                        <span style={{ fontSize: "0.7rem", color: "#4a7a9b", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "4px", padding: "0.15rem 0.45rem" }}>
                          📅 {t.days}d
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Selected Trek Summary */}
            {form.trek && (
              <div style={{
                background: "rgba(126,200,227,0.08)", border: "1px solid rgba(126,200,227,0.25)",
                borderRadius: "12px", padding: "0.9rem 1.2rem", marginBottom: "1.5rem",
                display: "flex", alignItems: "center", gap: "0.8rem",
              }}>
                <span style={{ fontSize: "1.4rem" }}>🏔️</span>
                <div>
                  <div style={{ color: "#7ec8e3", fontWeight: "bold", fontSize: "0.95rem" }}>{form.trek.name}</div>
                  <div style={{ color: "#4a7a9b", fontSize: "0.78rem" }}>{form.trek.region} • {form.trek.difficulty} • {form.trek.altitude}</div>
                </div>
                <button onClick={() => setForm(f => ({ ...f, trek: null }))} style={{ marginLeft: "auto", background: "none", border: "none", color: "#3a6a8a", cursor: "pointer", fontSize: "1rem" }}>✕</button>
              </div>
            )}

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.2rem", marginBottom: "1.5rem" }}>
              <div>
                <MLabel>Number of Days</MLabel>
                <CounterBox value={form.days} min={1} max={15} onChange={v => setForm(f => ({ ...f, days: v }))} />
              </div>
              <div>
                <MLabel>No. of Trekkers</MLabel>
                <CounterBox value={form.travelers} min={1} max={20} onChange={v => setForm(f => ({ ...f, travelers: v }))} />
              </div>
            </div>

            <MLabel>Start Date (Optional)</MLabel>
            <input type="date" value={form.startDate} onChange={e => setForm(f => ({ ...f, startDate: e.target.value }))} style={iStyle} />

            <div style={{ marginTop: "2rem", textAlign: "right" }}>
              <MBtn disabled={!form.trek} onClick={() => setStep(2)}>Next: Trek Preferences →</MBtn>
            </div>
          </div>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <div style={{ animation: "riseUp 0.6s ease" }}>
            <SectionTitle>🎯 Trek Preferences</SectionTitle>

            {/* Selected Trek pill */}
            <div style={{ background: "rgba(126,200,227,0.08)", border: "1px solid rgba(126,200,227,0.2)", borderRadius: "10px", padding: "0.65rem 1rem", marginBottom: "1.5rem", display: "flex", gap: "0.8rem", alignItems: "center" }}>
              <span>🏔️</span>
              <span style={{ color: "#7ec8e3", fontSize: "0.88rem" }}>{form.trek?.name}</span>
              <span style={{ color: "#3a6a8a", fontSize: "0.78rem" }}>• {form.trek?.region} • {form.trek?.difficulty}</span>
            </div>

            <MLabel>Select Your Interests</MLabel>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.55rem", marginBottom: "2rem" }}>
              {INTERESTS.map(i => (
                <button key={i} onClick={() => toggleInterest(i)} style={chip(form.interests.includes(i))}>{i}</button>
              ))}
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", marginTop: "2rem" }}>
              <BackBtn onClick={() => setStep(1)}>← Back</BackBtn>
              <MBtn disabled={form.interests.length === 0} onClick={generateItinerary}>✨ Generate Trek Plan</MBtn>
            </div>
          </div>
        )}

        {/* LOADING */}
        {loading && (
          <div style={{ textAlign: "center", padding: "5rem 1rem" }}>
            <div style={{ fontSize: "3rem", marginBottom: "1rem", animation: "float 2s ease-in-out infinite" }}>🏔️</div>
            <div style={{ width: "48px", height: "48px", borderRadius: "50%", border: "2px solid rgba(126,200,227,0.15)", borderTop: "2px solid #7ec8e3", animation: "spin 1s linear infinite", margin: "0 auto 1.5rem" }} />
            <p style={{ color: "#7ec8e3", fontSize: "1.1rem", fontStyle: "italic" }}>Mapping your mountain journey...</p>
            <p style={{ color: "#3a6a8a", fontSize: "0.85rem", marginTop: "0.4rem" }}>The peaks await ❄</p>
          </div>
        )}

        {error && (
          <div style={{ background: "rgba(200,80,80,0.1)", border: "1px solid rgba(200,80,80,0.28)", borderRadius: "12px", padding: "1rem 1.5rem", color: "#e08080" }}>
            {error} <button onClick={() => setStep(2)} style={{ marginLeft: "1rem", color: "#7ec8e3", background: "none", border: "none", cursor: "pointer", textDecoration: "underline" }}>Try again</button>
          </div>
        )}

        {/* STEP 3 — Itinerary */}
        {step === 3 && itinerary && (
          <div style={{ animation: "riseUp 0.6s ease" }}>
            {/* Hero */}
            <div style={{
              background: "linear-gradient(135deg, rgba(126,200,227,0.1), rgba(10,40,80,0.5))",
              border: "1px solid rgba(126,200,227,0.22)", borderRadius: "20px", padding: "2rem",
              marginBottom: "2rem", textAlign: "center", backdropFilter: "blur(8px)",
              position: "relative", overflow: "hidden",
            }}>
              <svg viewBox="0 0 300 50" style={{ position: "absolute", bottom: 0, left: 0, width: "100%", opacity: 0.06 }}>
                <polygon points="0,50 80,5 160,30 240,2 300,20 300,50" fill="#7ec8e3"/>
              </svg>
              <div style={{ display: "flex", justifyContent: "center", gap: "0.5rem", marginBottom: "0.6rem" }}>
                <span style={{ fontSize: "0.65rem", background: `${REGION_COLOR[form.trek?.region]}20`, border: `1px solid ${REGION_COLOR[form.trek?.region]}50`, color: REGION_COLOR[form.trek?.region], borderRadius: "4px", padding: "0.2rem 0.6rem", letterSpacing: "0.08em", fontFamily: "monospace" }}>{form.trek?.region}</span>
                <span style={{ fontSize: "0.65rem", background: `${DIFF_COLOR[form.trek?.difficulty]}20`, border: `1px solid ${DIFF_COLOR[form.trek?.difficulty]}50`, color: DIFF_COLOR[form.trek?.difficulty], borderRadius: "4px", padding: "0.2rem 0.6rem", letterSpacing: "0.08em", fontFamily: "monospace" }}>{form.trek?.difficulty}</span>
                <span style={{ fontSize: "0.65rem", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "#7ec8e3", borderRadius: "4px", padding: "0.2rem 0.6rem", letterSpacing: "0.08em", fontFamily: "monospace" }}>⛰ {form.trek?.altitude}</span>
              </div>
              <h2 style={{ fontSize: "clamp(1.4rem, 4vw, 2.2rem)", margin: "0 0 0.4rem", color: "#e8f4ff", fontWeight: "normal" }}>{itinerary.title}</h2>
              <p style={{ color: "#6aaac8", fontStyle: "italic", margin: "0 0 1.2rem", fontSize: "0.93rem" }}>{itinerary.tagline}</p>
              <div style={{ display: "flex", justifyContent: "center", gap: "1.5rem", flexWrap: "wrap", fontSize: "0.8rem", color: "#4a7a9b" }}>
                <span>🏔️ {form.trek?.name}</span>
                <span>📅 {form.days} Days</span>
                <span>👥 {form.travelers} Trekkers</span>
                <span>💰 {form.budget.split(" ")[0]}</span>
              </div>
            </div>

            {/* Highlights */}
            <div style={{ marginBottom: "1.8rem" }}>
              <MLabel>❄ Trek Highlights</MLabel>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.55rem" }}>
                {itinerary.highlights?.map((h, i) => (
                  <span key={i} style={{ background: "rgba(126,200,227,0.08)", border: "1px solid rgba(126,200,227,0.22)", borderRadius: "20px", padding: "0.35rem 0.9rem", fontSize: "0.82rem", color: "#7ec8e3" }}>{h}</span>
                ))}
              </div>
            </div>

            {/* Safety Note */}
            {itinerary.safetyNote && (
              <div style={{ background: "rgba(248,113,113,0.08)", border: "1px solid rgba(248,113,113,0.25)", borderRadius: "10px", padding: "0.8rem 1.2rem", marginBottom: "1.5rem", fontSize: "0.84rem", color: "#fca5a5" }}>
                ⚠️ <strong>Safety:</strong> {itinerary.safetyNote}
              </div>
            )}

            {/* Days */}
            <MLabel>Day-by-Day Trek Plan</MLabel>
            {itinerary.days?.map(day => (
              <div key={day.day} style={{
                background: "rgba(255,255,255,0.025)", border: "1px solid rgba(126,200,227,0.1)",
                borderRadius: "16px", marginBottom: "1rem", overflow: "hidden", backdropFilter: "blur(4px)",
              }}>
                <div style={{ background: "linear-gradient(90deg, rgba(126,200,227,0.12), rgba(10,30,60,0.4))", padding: "0.75rem 1.2rem", display: "flex", alignItems: "center", gap: "1rem", borderBottom: "1px solid rgba(126,200,227,0.08)" }}>
                  <span style={{ background: "linear-gradient(135deg, #7ec8e3, #4a9ab5)", color: "#060e1c", fontWeight: "bold", borderRadius: "50%", width: "32px", height: "32px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.85rem", flexShrink: 0 }}>{day.day}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: "bold", color: "#e8f4ff", fontSize: "0.95rem" }}>{day.title}</div>
                    <div style={{ fontSize: "0.74rem", color: "#4a7a9b", fontStyle: "italic" }}>{day.theme}</div>
                  </div>
                  {day.altitude && <span style={{ fontSize: "0.72rem", color: "#5a8aaa", background: "rgba(126,200,227,0.08)", border: "1px solid rgba(126,200,227,0.15)", borderRadius: "4px", padding: "0.15rem 0.5rem", flexShrink: 0 }}>⛰ {day.altitude}</span>}
                </div>
                <div style={{ padding: "1rem 1.2rem" }}>
                  {["morning", "afternoon", "evening"].map(t => day[t] && (
                    <div key={t} style={{ display: "grid", gridTemplateColumns: "70px 1fr", gap: "0.8rem", marginBottom: "0.8rem", paddingBottom: "0.8rem", borderBottom: t !== "evening" ? "1px solid rgba(126,200,227,0.06)" : "none" }}>
                      <div style={{ fontSize: "0.68rem", textTransform: "uppercase", letterSpacing: "0.08em", color: "#7ec8e3", paddingTop: "2px" }}>
                        {t === "morning" ? "🌄 AM" : t === "afternoon" ? "🌤️ PM" : "🌌 Eve"}
                      </div>
                      <div>
                        <div style={{ fontWeight: "bold", color: "#dceeff", marginBottom: "0.2rem", fontSize: "0.9rem" }}>{day[t].activity}</div>
                        <div style={{ color: "#6a8fa8", fontSize: "0.82rem", lineHeight: 1.55, marginBottom: "0.25rem" }}>{day[t].description}</div>
                        {day[t].tip && <div style={{ fontSize: "0.75rem", color: "#5aaac8", fontStyle: "italic" }}>❄ {day[t].tip}</div>}
                      </div>
                    </div>
                  ))}
                  <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginTop: "0.3rem" }}>
                    {day.stay && <span style={{ fontSize: "0.76rem", color: "#4a6a8a" }}>🏕️ {day.stay}</span>}
                    {day.mustEat && <span style={{ fontSize: "0.76rem", color: "#7ec8e3" }}>🍲 {day.mustEat}</span>}
                  </div>
                </div>
              </div>
            ))}

            {/* Packing */}
            {itinerary.packingTips?.length > 0 && (
              <div style={{ background: "rgba(255,255,255,0.025)", border: "1px solid rgba(126,200,227,0.1)", borderRadius: "14px", padding: "1.2rem", marginBottom: "1rem" }}>
                <MLabel>🎒 Packing Tips</MLabel>
                <ul style={{ margin: 0, padding: "0 0 0 1.2rem", color: "#6a8fa8", lineHeight: 1.9, fontSize: "0.87rem" }}>
                  {itinerary.packingTips.map((t, i) => <li key={i}>{t}</li>)}
                </ul>
              </div>
            )}

            {itinerary.bestTime && (
              <div style={{ background: "rgba(126,200,227,0.06)", border: "1px solid rgba(126,200,227,0.16)", borderRadius: "10px", padding: "0.8rem 1.2rem", marginBottom: "2rem", fontSize: "0.85rem", color: "#7ec8e3", fontStyle: "italic" }}>
                📅 Best Time: {itinerary.bestTime}
              </div>
            )}

            {/* CTA */}
            <div style={{ textAlign: "center", padding: "1.5rem", borderTop: "1px solid rgba(126,200,227,0.1)" }}>
              <p style={{ color: "#4a6a8a", fontSize: "0.87rem", marginBottom: "1rem", fontStyle: "italic" }}>Ready for the summit? Book with Trippy India!</p>
              <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
                <BackBtn onClick={reset}>← Plan Another Trek</BackBtn>
                <button onClick={() => setShowBooking(true)} style={{
                  background: "linear-gradient(135deg, #25D366, #128C7E)",
                  color: "#fff", border: "none", borderRadius: "10px",
                  padding: "0.75rem 1.8rem", fontWeight: "bold", cursor: "pointer",
                  fontSize: "0.93rem", display: "flex", alignItems: "center", gap: "0.5rem",
                  fontFamily: "'Lora', Georgia, serif",
                }}>
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  Book This Trek
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* WhatsApp Booking Modal */}
      {showBooking && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(4,10,22,0.92)", zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center", padding: "1rem", animation: "riseUp 0.3s ease", backdropFilter: "blur(6px)" }}
          onClick={e => e.target === e.currentTarget && setShowBooking(false)}>
          <div style={{ background: "linear-gradient(160deg, #0c1c32, #081422)", border: "1px solid rgba(126,200,227,0.28)", borderRadius: "20px", padding: "2rem", maxWidth: "480px", width: "100%", boxShadow: "0 0 80px rgba(126,200,227,0.08)", maxHeight: "90vh", overflowY: "auto", position: "relative" }}>
            <svg viewBox="0 0 400 70" style={{ position: "absolute", bottom: 0, left: 0, width: "100%", borderRadius: "0 0 20px 20px", opacity: 0.05 }}>
              <polygon points="0,70 100,12 200,45 300,8 400,35 400,70" fill="#7ec8e3"/>
            </svg>
            <div style={{ textAlign: "center", marginBottom: "1.5rem" }}>
              <div style={{ fontSize: "2rem", marginBottom: "0.3rem" }}>🏔️</div>
              <h3 style={{ margin: 0, color: "#e8f4ff", fontWeight: "normal", fontSize: "1.35rem" }}>Book via WhatsApp</h3>
              <p style={{ color: "#4a7a9b", fontSize: "0.83rem", margin: "0.3rem 0 0", fontStyle: "italic" }}>Fill your details — we'll connect you instantly!</p>
            </div>
            <div style={{ background: "rgba(126,200,227,0.07)", border: "1px solid rgba(126,200,227,0.16)", borderRadius: "10px", padding: "0.65rem 1rem", marginBottom: "1.2rem", fontSize: "0.79rem", color: "#7ec8e3", textAlign: "center" }}>
              🏔️ {form.trek?.name} &nbsp;•&nbsp; {form.trek?.region} &nbsp;•&nbsp; {form.trek?.difficulty} &nbsp;•&nbsp; {form.days} Days
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
                <div><MLabel>Full Name *</MLabel><input placeholder="Riya Sharma" value={bookingForm.name} onChange={e => setBookingForm(f => ({ ...f, name: e.target.value }))} style={{ ...iStyle, fontSize: "0.87rem" }} /></div>
                <div><MLabel>Phone *</MLabel><input placeholder="+91 98765 43210" value={bookingForm.phone} onChange={e => setBookingForm(f => ({ ...f, phone: e.target.value }))} style={{ ...iStyle, fontSize: "0.87rem" }} /></div>
              </div>
              <div><MLabel>Email Address *</MLabel><input placeholder="riya@email.com" value={bookingForm.email} onChange={e => setBookingForm(f => ({ ...f, email: e.target.value }))} style={iStyle} /></div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
                <div><MLabel>Start Date</MLabel><input type="date" value={bookingForm.startDate} onChange={e => setBookingForm(f => ({ ...f, startDate: e.target.value }))} style={{ ...iStyle, fontSize: "0.87rem" }} /></div>
                <div><MLabel>End Date</MLabel><input type="date" value={bookingForm.endDate} onChange={e => setBookingForm(f => ({ ...f, endDate: e.target.value }))} style={{ ...iStyle, fontSize: "0.87rem" }} /></div>
              </div>
              <div><MLabel>Special Requests</MLabel><textarea placeholder="Dietary needs, fitness level, any medical conditions..." value={bookingForm.notes} onChange={e => setBookingForm(f => ({ ...f, notes: e.target.value }))} rows={3} style={{ ...iStyle, resize: "vertical" }} /></div>
            </div>
            <div style={{ display: "flex", gap: "0.8rem", marginTop: "1.5rem" }}>
              <BackBtn onClick={() => setShowBooking(false)}>Cancel</BackBtn>
              <button disabled={!bookingForm.name || !bookingForm.email || !bookingForm.phone} onClick={openWhatsApp} style={{
                flex: 2, background: bookingForm.name && bookingForm.email && bookingForm.phone ? "linear-gradient(135deg, #25D366, #128C7E)" : "rgba(37,211,102,0.1)",
                color: bookingForm.name && bookingForm.email && bookingForm.phone ? "#fff" : "#1a4030",
                border: "none", borderRadius: "9px", padding: "0.8rem", fontWeight: "bold",
                cursor: bookingForm.name && bookingForm.email && bookingForm.phone ? "pointer" : "not-allowed",
                fontSize: "0.93rem", display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem",
                fontFamily: "'Lora', Georgia, serif",
              }}>
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Send on WhatsApp
              </button>
            </div>
            <p style={{ textAlign: "center", fontSize: "0.7rem", color: "#1a3a5a", marginTop: "0.8rem" }}>You'll be redirected to WhatsApp with all trek details pre-filled ❄</p>
          </div>
        </div>
      )}

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,600;1,400&display=swap');
        @keyframes riseUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
        @keyframes twinkle { from { opacity: 0.08; } to { opacity: 0.8; } }
        @keyframes snowfall { 0% { transform: translateY(-30px); opacity: 0; } 10% { opacity: 0.6; } 90% { opacity: 0.3; } 100% { transform: translateY(100vh) translateX(20px); opacity: 0; } }
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-track { background: #060e1c; }
        ::-webkit-scrollbar-thumb { background: #3a7a9b; border-radius: 3px; }
        input[type="date"]::-webkit-calendar-picker-indicator { filter: invert(0.6) sepia(1) hue-rotate(180deg); }
        button:hover { opacity: 0.9; }
      `}</style>
      <SpeedInsights />
    </div>
  );
}

function SectionTitle({ children }) {
  return <h2 style={{ fontSize: "1.45rem", fontWeight: "normal", color: "#e8f4ff", marginBottom: "1.4rem", marginTop: 0, borderLeft: "2px solid #7ec8e3", paddingLeft: "1rem" }}>{children}</h2>;
}

function MLabel({ children }) {
  return <div style={{ fontSize: "0.66rem", textTransform: "uppercase", letterSpacing: "0.18em", color: "#7ec8e3", marginBottom: "0.52rem", fontFamily: "monospace" }}>{children}</div>;
}

function CounterBox({ value, min, max, onChange }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
      <button onClick={() => onChange(Math.max(min, value - 1))} style={{ background: "rgba(126,200,227,0.08)", border: "1px solid rgba(126,200,227,0.2)", color: "#7ec8e3", borderRadius: "8px", width: "36px", height: "36px", cursor: "pointer", fontSize: "1.2rem", display: "flex", alignItems: "center", justifyContent: "center" }}>−</button>
      <span style={{ fontSize: "1.8rem", color: "#7ec8e3", minWidth: "2rem", textAlign: "center" }}>{value}</span>
      <button onClick={() => onChange(Math.min(max, value + 1))} style={{ background: "rgba(126,200,227,0.08)", border: "1px solid rgba(126,200,227,0.2)", color: "#7ec8e3", borderRadius: "8px", width: "36px", height: "36px", cursor: "pointer", fontSize: "1.2rem", display: "flex", alignItems: "center", justifyContent: "center" }}>+</button>
    </div>
  );
}

function MBtn({ children, disabled, onClick }) {
  return (
    <button onClick={onClick} disabled={disabled} style={{
      background: disabled ? "rgba(126,200,227,0.07)" : "linear-gradient(135deg, #3a8ab0, #1a6a90)",
      color: disabled ? "#1a3a5a" : "#e8f4ff",
      border: `1px solid ${disabled ? "rgba(126,200,227,0.1)" : "rgba(126,200,227,0.35)"}`,
      borderRadius: "10px", padding: "0.8rem 2rem", cursor: disabled ? "not-allowed" : "pointer",
      fontSize: "0.95rem", fontFamily: "'Lora', Georgia, serif", letterSpacing: "0.03em",
    }}>{children}</button>
  );
}

function BackBtn({ children, onClick }) {
  return (
    <button onClick={onClick} style={{ background: "transparent", color: "#7ec8e3", border: "1px solid rgba(126,200,227,0.2)", borderRadius: "10px", padding: "0.7rem 1.4rem", cursor: "pointer", fontSize: "0.88rem", fontFamily: "'Lora', Georgia, serif" }}>{children}</button>
  );
}

const chip = (active) => ({
  background: active ? "rgba(126,200,227,0.16)" : "rgba(255,255,255,0.03)",
  border: `1px solid ${active ? "rgba(126,200,227,0.45)" : "rgba(126,200,227,0.1)"}`,
  color: active ? "#7ec8e3" : "#7a9ab5", borderRadius: "8px", padding: "0.42rem 0.85rem",
  cursor: "pointer", fontSize: "0.845rem", transition: "all 0.15s", fontFamily: "'Lora', Georgia, serif",
});
