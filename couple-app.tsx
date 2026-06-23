import { useState, useEffect } from "react";

const FIREBASE_URL = "https://hayum-387b7-default-rtdb.firebaseio.com";

const db = {
  async set(path, data) {
    await fetch(`${FIREBASE_URL}/${path}.json`, {
      method: "PUT",
      body: JSON.stringify(data),
    });
  },
  async get(path) {
    const res = await fetch(`${FIREBASE_URL}/${path}.json`);
    return res.json();
  },
};

const TIME_OPTIONS = [
  "19:00", "20:00", "21:00", "22:00", "23:00", "24:00 (자정)",
  { label: "오늘 못 봐 ㅠㅠ", value: "cant_meet", special: true },
];

const FOOD_OPTIONS = [
  { emoji: "🥩", label: "삼겹살" },
  { emoji: "🍗", label: "치킨" },
  { emoji: "🍕", label: "피자" },
  { emoji: "🫀", label: "막창" },
  { emoji: "🙏", label: "미안 나는\n밥 먹어버렸어 ㅜ", value: "already_ate", wide: true },
];

const STAY_OPTIONS = [
  { emoji: "🏠", label: "집 갈래", value: "home" },
  { emoji: "🌙", label: "자고 갈래 🥹", value: "stay" },
];

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(160deg, #1a0a2e 0%, #16213e 55%, #0f3460 100%)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "24px 16px 56px",
    fontFamily: "'Segoe UI', system-ui, sans-serif",
    color: "#fff",
  },
  card: {
    background: "rgba(255,255,255,0.07)",
    backdropFilter: "blur(12px)",
    border: "1px solid rgba(255,255,255,0.12)",
    borderRadius: "20px",
    padding: "22px",
    width: "100%",
    maxWidth: "400px",
    marginBottom: "14px",
    boxSizing: "border-box",
  },
  sectionTitle: {
    fontSize: "14px",
    fontWeight: "700",
    color: "#c4b5fd",
    marginBottom: "14px",
  },
  chip: (selected, special) => ({
    padding: "10px 16px",
    borderRadius: "50px",
    border: selected
      ? special ? "2px solid #f87171" : "2px solid #a78bfa"
      : "1.5px solid rgba(255,255,255,0.18)",
    background: selected
      ? special ? "rgba(248,113,113,0.2)" : "rgba(167,139,250,0.2)"
      : "rgba(255,255,255,0.05)",
    color: selected
      ? special ? "#fecaca" : "#e9d5ff"
      : "#cbd5e1",
    fontWeight: selected ? "700" : "400",
    fontSize: "14px",
    cursor: "pointer",
    transition: "all 0.15s",
    outline: "none",
    whiteSpace: "nowrap",
  }),
  foodGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: "10px",
  },
  foodBtn: (selected, wide) => ({
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "6px",
    padding: "16px 8px",
    borderRadius: "16px",
    border: selected ? "2px solid #f472b6" : "1.5px solid rgba(255,255,255,0.15)",
    background: selected ? "rgba(244,114,182,0.2)" : "rgba(255,255,255,0.05)",
    color: selected ? "#fce7f3" : "#cbd5e1",
    fontSize: "13px",
    fontWeight: selected ? "700" : "400",
    cursor: "pointer",
    transition: "all 0.15s",
    outline: "none",
    gridColumn: wide ? "span 2" : "span 1",
    textAlign: "center",
    lineHeight: "1.4",
    whiteSpace: "pre-line",
  }),
  stayBtn: (selected) => ({
    flex: 1,
    padding: "18px 10px",
    borderRadius: "16px",
    border: selected ? "2px solid #34d399" : "1.5px solid rgba(255,255,255,0.15)",
    background: selected ? "rgba(52,211,153,0.15)" : "rgba(255,255,255,0.05)",
    color: selected ? "#a7f3d0" : "#94a3b8",
    fontSize: "15px",
    fontWeight: selected ? "700" : "400",
    cursor: "pointer",
    transition: "all 0.15s",
    outline: "none",
  }),
  submitBtn: (ready) => ({
    width: "100%",
    maxWidth: "400px",
    padding: "18px",
    borderRadius: "50px",
    border: "none",
    background: ready
      ? "linear-gradient(90deg, #a78bfa, #f472b6)"
      : "rgba(255,255,255,0.08)",
    color: ready ? "#fff" : "#475569",
    fontSize: "16px",
    fontWeight: "700",
    cursor: ready ? "pointer" : "not-allowed",
    transition: "all 0.2s",
    marginTop: "8px",
    boxSizing: "border-box",
  }),
  resultRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "14px 0",
    borderBottom: "1px solid rgba(255,255,255,0.08)",
  },
  badge: (color) => ({
    background: color,
    borderRadius: "8px",
    padding: "5px 13px",
    fontSize: "13px",
    fontWeight: "600",
    textAlign: "right",
    maxWidth: "55%",
    lineHeight: "1.4",
  }),
};

function GirlView() {
  const [time, setTime] = useState(null);
  const [food, setFood] = useState(null);
  const [stay, setStay] = useState(null);
  const [saving, setSaving] = useState(false);
  const [done, setDone] = useState(false);

  const cantMeet = time === "cant_meet";
  const ready = time && (cantMeet || (food && stay));

  const handleSubmit = async () => {
    if (!ready) return;
    setSaving(true);
    await db.set("promise", {
      time: cantMeet ? "오늘 못 봐 ㅠㅠ" : time,
      food: cantMeet ? null : food,
      stay: cantMeet ? null : stay,
      cantMeet,
      updatedAt: new Date().toISOString(),
    });
    setSaving(false);
    setDone(true);
  };

  if (done) {
    return (
      <div style={styles.container}>
        <div style={{ textAlign: "center", marginTop: "90px" }}>
          <div style={{ fontSize: "72px", marginBottom: "20px" }}>
            {cantMeet ? "🥺" : "💌"}
          </div>
          <div style={{ fontSize: "24px", fontWeight: "800", marginBottom: "12px" }}>
            {cantMeet ? "유민이한테 전달했어" : "전달 완료!"}
          </div>
          <div style={{ color: "#c4b5fd", fontSize: "15px", lineHeight: "1.7" }}>
            {cantMeet
              ? "오늘은 아쉽지만\n다음에 꼭 보자 🥹"
              : "유민이가 곧 확인할 거야\n설레겠지? 💜"}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={{ textAlign: "center", marginBottom: "24px", width: "100%", maxWidth: "400px" }}>
        <div style={{ fontSize: "40px", marginBottom: "8px" }}>💕</div>
        <h1 style={{ fontSize: "22px", fontWeight: "800", margin: "0 0 6px", letterSpacing: "-0.5px" }}>
          오늘 우리 약속
        </h1>
        <p style={{ color: "#94a3b8", fontSize: "14px", margin: 0 }}>
          선택하면 유민이한테 바로 전달돼 🌙
        </p>
      </div>

      {/* 시간 */}
      <div style={styles.card}>
        <div style={styles.sectionTitle}>⏰ 몇 시에 만날까?</div>
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
          {TIME_OPTIONS.map((t) => {
            const val = typeof t === "string" ? t : t.value;
            const label = typeof t === "string" ? t : t.label;
            const isSpecial = typeof t === "object" && t.special;
            return (
              <button
                key={val}
                style={styles.chip(time === val, isSpecial)}
                onClick={() => {
                  setTime(val);
                  if (val === "cant_meet") { setFood(null); setStay(null); }
                }}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 음식 — 오늘 못 볼 때 숨김 */}
      {!cantMeet && (
        <div style={styles.card}>
          <div style={styles.sectionTitle}>🍽️ 유민이가 먹고 싶은 거!</div>
          <div style={styles.foodGrid}>
            {FOOD_OPTIONS.map((f) => {
              const val = f.value || f.label;
              return (
                <button
                  key={val}
                  style={styles.foodBtn(food === val, f.wide)}
                  onClick={() => setFood(val)}
                >
                  <span style={{ fontSize: "28px" }}>{f.emoji}</span>
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* 숙박 — 오늘 못 볼 때 숨김 */}
      {!cantMeet && (
        <div style={styles.card}>
          <div style={styles.sectionTitle}>🌙 오늘 밤은?</div>
          <div style={{ display: "flex", gap: "12px" }}>
            {STAY_OPTIONS.map((s) => (
              <button
                key={s.value}
                style={styles.stayBtn(stay === s.value)}
                onClick={() => setStay(s.value)}
              >
                <div style={{ fontSize: "28px", marginBottom: "6px" }}>{s.emoji}</div>
                {s.label}
              </button>
            ))}
          </div>
        </div>
      )}

      <button style={styles.submitBtn(ready)} onClick={handleSubmit} disabled={!ready || saving}>
        {saving
          ? "전달 중... 💜"
          : ready
          ? cantMeet
            ? "유민이한테 알려주기 🥺"
            : "유민이한테 전달하기 💌"
          : "아직 다 선택 안 했어요 🥹"}
      </button>
    </div>
  );
}

function BoyView() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const result = await db.get("promise");
      setData(result);
      setLoading(false);
    };
    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  const stayLabel =
    data?.stay === "stay" ? "🌙 자고 갈래 🥹" :
    data?.stay === "home" ? "🏠 집 갈래" : null;

  const updatedAt = data?.updatedAt
    ? new Date(data.updatedAt).toLocaleString("ko-KR", {
        month: "long", day: "numeric", hour: "2-digit", minute: "2-digit",
      })
    : null;

  const foodDisplay =
    data?.food === "already_ate"
      ? "미안 나는 밥 먹어버렸어 ㅜ"
      : data?.food;

  return (
    <div style={styles.container}>
      <div style={{ textAlign: "center", marginBottom: "24px", width: "100%", maxWidth: "400px" }}>
        <div style={{ fontSize: "40px", marginBottom: "8px" }}>📬</div>
        <h1 style={{ fontSize: "22px", fontWeight: "800", margin: "0 0 6px" }}>
          오늘 약속 확인
        </h1>
        <p style={{ color: "#94a3b8", fontSize: "13px", margin: 0 }}>
          {loading ? "불러오는 중..." : updatedAt ? `${updatedAt}에 선택함` : "아직 선택 안 했어"}
        </p>
      </div>

      <div style={{ ...styles.card }}>
        {loading ? (
          <div style={{ textAlign: "center", padding: "40px 0", color: "#64748b" }}>잠깐만...</div>
        ) : !data ? (
          <div style={{ textAlign: "center", padding: "40px 0" }}>
            <div style={{ fontSize: "48px", marginBottom: "12px" }}>😴</div>
            <div style={{ color: "#64748b" }}>아직 선택 안 했어</div>
          </div>
        ) : data.cantMeet ? (
          <div style={{ textAlign: "center", padding: "30px 0" }}>
            <div style={{ fontSize: "52px", marginBottom: "14px" }}>🥺</div>
            <div style={{ fontSize: "18px", fontWeight: "700", marginBottom: "8px" }}>오늘 못 봐 ㅠㅠ</div>
            <div style={{ color: "#94a3b8", fontSize: "14px" }}>다음에 보자고 했어</div>
          </div>
        ) : (
          <>
            <div style={styles.resultRow}>
              <span style={{ color: "#94a3b8", fontSize: "14px" }}>⏰ 만날 시간</span>
              <span style={styles.badge("rgba(167,139,250,0.25)")}>{data.time}</span>
            </div>
            <div style={styles.resultRow}>
              <span style={{ color: "#94a3b8", fontSize: "14px", flexShrink: 0 }}>🍽️ 먹고 싶은 거</span>
              <span style={styles.badge("rgba(244,114,182,0.25)")}>{foodDisplay}</span>
            </div>
            {stayLabel && (
              <div style={{ ...styles.resultRow, borderBottom: "none" }}>
                <span style={{ color: "#94a3b8", fontSize: "14px" }}>🌙 오늘 밤</span>
                <span style={styles.badge("rgba(52,211,153,0.2)")}>{stayLabel}</span>
              </div>
            )}
          </>
        )}
      </div>

      <div style={{
        background: "rgba(167,139,250,0.08)",
        border: "1px solid rgba(167,139,250,0.2)",
        borderRadius: "12px",
        padding: "12px 18px",
        maxWidth: "400px",
        width: "100%",
        textAlign: "center",
        fontSize: "13px",
        color: "#7c6fa0",
        boxSizing: "border-box",
      }}>
        5초마다 자동으로 확인 중 🔄
      </div>
    </div>
  );
}

export default function App() {
  const isBoy = new URLSearchParams(window.location.search).get("view") === "boy";

  return (
    <div>
      <div style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        display: "flex", background: "rgba(0,0,0,0.65)", backdropFilter: "blur(10px)",
      }}>
        <a href="?" style={{
          flex: 1, padding: "13px", textAlign: "center", fontSize: "13px",
          color: !isBoy ? "#c4b5fd" : "#475569",
          fontWeight: !isBoy ? "700" : "400",
          textDecoration: "none",
          borderBottom: !isBoy ? "2px solid #a78bfa" : "2px solid transparent",
        }}>
          💕 여자친구 화면
        </a>
        <a href="?view=boy" style={{
          flex: 1, padding: "13px", textAlign: "center", fontSize: "13px",
          color: isBoy ? "#c4b5fd" : "#475569",
          fontWeight: isBoy ? "700" : "400",
          textDecoration: "none",
          borderBottom: isBoy ? "2px solid #a78bfa" : "2px solid transparent",
        }}>
          📬 유민이 화면
        </a>
      </div>
      <div style={{ paddingTop: "46px" }}>
        {isBoy ? <BoyView /> : <GirlView />}
      </div>
    </div>
  );
}
