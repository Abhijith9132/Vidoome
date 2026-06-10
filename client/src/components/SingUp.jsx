import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function SingUp({ setUsername }) {
  const navigate = useNavigate();
  const [gender, setGender] = useState("");
  const [age, setAge] = useState("");
  const [preference, setPreference] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [showTerms, setShowTerms] = useState(false);

  function handleStart() {
    if (!gender || !age || !preference) {
      alert("Please fill all fields before starting!");
      return;
    }
    if (!agreed) {
      alert("Please agree to the terms to continue!");
      return;
    }
    setUsername(gender);
    navigate("/chat");
  }

  return (
    <div style={styles.page}>
      {/* LEFT SIDE */}
      <div style={styles.left}>
        <div style={styles.overlay}>
          <h1 style={styles.brandTitle}>Vidoome</h1>
          <p style={styles.brandSub}>Meet Real People. Instantly.</p>
          <p style={styles.brandDesc}>
            Connect face-to-face with strangers from around the world.
            No registration. No limits. Just real conversations.
          </p>
          <div style={styles.stats}>
            <div style={styles.statBox}>
              <span style={styles.statNum}>10K+</span>
              <span style={styles.statLabel}>Online Now</span>
            </div>
            <div style={styles.statBox}>
              <span style={styles.statNum}>150+</span>
              <span style={styles.statLabel}>Countries</span>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div style={styles.right}>
        <div style={styles.card}>
          {/* Logo */}
          <div style={styles.logoRow}>
            <div style={styles.logoDot}>▶</div>
            <span style={styles.logoText}>Vidoome</span>
          </div>

          <h2 style={styles.cardTitle}>Free Video Chat</h2>
          <p style={styles.cardSub}>No registration needed. Start chatting instantly!</p>

          {/* WHO ARE YOU */}
          <p style={styles.sectionLabel}>Who are you?</p>

          <select style={styles.select} value={gender} onChange={e => setGender(e.target.value)}>
            <option value="">Select your gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other / Prefer not to say</option>
          </select>

          <select style={styles.select} value={age} onChange={e => setAge(e.target.value)}>
            <option value="">Select your age</option>
            <option value="18-20">18 - 20</option>
            <option value="21-25">21 - 25</option>
            <option value="26-30">26 - 30</option>
            <option value="31-40">31 - 40</option>
            <option value="40+">40+</option>
          </select>

          {/* WHO DO YOU WANT TO CHAT WITH */}
          <p style={styles.sectionLabel}>Who do you want to chat with?</p>

          <select style={styles.select} value={preference} onChange={e => setPreference(e.target.value)}>
            <option value="">Select preference</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="any">Any / No preference</option>
          </select>

          {/* 18+ WARNING */}
          <div style={styles.warningBox}>
            ⚠️ <strong>18+ Only.</strong> By continuing you confirm you are at least 18 years old.
            Nudity, harassment and illegal content are strictly prohibited.
          </div>

          {/* AGREE CHECKBOX */}
          <label style={styles.checkRow}>
            <input
              type="checkbox"
              checked={agreed}
              onChange={e => setAgreed(e.target.checked)}
              style={{ marginRight: 8 }}
            />
            I agree to the{" "}
            <span style={styles.link} onClick={() => setShowTerms(true)}>
              Terms of Service
            </span>
            {" "}and confirm I am 18+
          </label>

          {/* START BUTTON */}
          <button style={styles.startBtn} onClick={handleStart}>
            🎥 Start Video Chat
          </button>

          <p style={styles.footer}>
            By using Vidoome you agree to our Terms. Report abuse: support@vidoome.com
          </p>
        </div>
      </div>

      {/* TERMS OF SERVICE POPUP */}
      {showTerms && (
        <div style={styles.modalOverlay}>
          <div style={styles.modal}>
            <h2 style={styles.modalTitle}>Terms of Service</h2>
            <div style={styles.modalBody}>
              <p><strong>1. Age Requirement</strong><br />You must be at least 18 years old to use Vidoome.</p>
              <p><strong>2. Prohibited Content</strong><br />Nudity, sexual content, harassment, hate speech, and illegal content are strictly prohibited.</p>
              <p><strong>3. No Recording</strong><br />Recording or sharing conversations without consent is prohibited.</p>
              <p><strong>4. Privacy</strong><br />Do not share personal information like phone numbers or addresses.</p>
              <p><strong>5. Reporting</strong><br />Please report any violations to support@vidoome.com</p>
              <p><strong>6. Disclaimer</strong><br />Vidoome is not responsible for user behavior. Use at your own risk.</p>
            </div>
            <button style={styles.closeBtn} onClick={() => setShowTerms(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  page: {
    display: "flex",
    height: "100vh",
    width: "100vw",
    fontFamily: "'Segoe UI', sans-serif",
    overflow: "hidden",
  },
  left: {
    flex: 1,
    background: "linear-gradient(135deg, #e91e8c, #ff6b35, #ff4757)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  overlay: {
    padding: "40px",
    color: "white",
    maxWidth: "400px",
  },
  brandTitle: {
    fontSize: "52px",
    fontWeight: "900",
    margin: "0 0 10px 0",
    letterSpacing: "-1px",
  },
  brandSub: {
    fontSize: "22px",
    fontWeight: "600",
    margin: "0 0 20px 0",
    opacity: 0.95,
  },
  brandDesc: {
    fontSize: "16px",
    lineHeight: "1.7",
    opacity: 0.9,
    marginBottom: "40px",
  },
  stats: {
    display: "flex",
    gap: "20px",
  },
  statBox: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    background: "rgba(255,255,255,0.2)",
    padding: "12px 20px",
    borderRadius: "12px",
  },
  statNum: {
    fontSize: "22px",
    fontWeight: "800",
  },
  statLabel: {
    fontSize: "12px",
    opacity: 0.9,
  },
  right: {
    flex: 1,
    background: "#f8f9fa",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    overflowY: "auto",
  },
  card: {
    background: "white",
    borderRadius: "20px",
    padding: "40px",
    width: "420px",
    boxShadow: "0 10px 40px rgba(0,0,0,0.1)",
  },
  logoRow: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    marginBottom: "20px",
  },
  logoDot: {
    background: "linear-gradient(135deg, #e91e8c, #ff4757)",
    color: "white",
    width: "36px",
    height: "36px",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "14px",
  },
  logoText: {
    fontSize: "24px",
    fontWeight: "800",
    background: "linear-gradient(135deg, #e91e8c, #ff4757)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },
  cardTitle: {
    fontSize: "26px",
    fontWeight: "700",
    color: "#1a1a2e",
    margin: "0 0 8px 0",
  },
  cardSub: {
    color: "#666",
    fontSize: "14px",
    marginBottom: "24px",
  },
  sectionLabel: {
    fontSize: "13px",
    fontWeight: "600",
    color: "#999",
    textTransform: "uppercase",
    letterSpacing: "1px",
    margin: "16px 0 8px 0",
  },
  select: {
    width: "100%",
    padding: "14px 16px",
    borderRadius: "10px",
    border: "2px solid #eee",
    fontSize: "15px",
    color: "#333",
    marginBottom: "10px",
    background: "white",
    cursor: "pointer",
    outline: "none",
    boxSizing: "border-box",
  },
  warningBox: {
    background: "#fff3cd",
    border: "1px solid #ffc107",
    borderRadius: "10px",
    padding: "12px 16px",
    fontSize: "13px",
    color: "#856404",
    marginTop: "16px",
    lineHeight: "1.6",
  },
  checkRow: {
    display: "flex",
    alignItems: "center",
    fontSize: "13px",
    color: "#555",
    margin: "16px 0",
    cursor: "pointer",
    gap: "4px",
  },
  link: {
    color: "#e91e8c",
    fontWeight: "600",
    cursor: "pointer",
    textDecoration: "underline",
  },
  startBtn: {
    width: "100%",
    padding: "16px",
    background: "linear-gradient(135deg, #e91e8c, #ff4757)",
    color: "white",
    border: "none",
    borderRadius: "12px",
    fontSize: "17px",
    fontWeight: "700",
    cursor: "pointer",
    letterSpacing: "0.5px",
  },
  footer: {
    fontSize: "11px",
    color: "#aaa",
    textAlign: "center",
    marginTop: "16px",
    lineHeight: "1.6",
  },
  modalOverlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    background: "rgba(0,0,0,0.6)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000,
  },
  modal: {
    background: "white",
    borderRadius: "16px",
    padding: "32px",
    width: "480px",
    maxHeight: "80vh",
    overflowY: "auto",
    boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
  },
  modalTitle: {
    fontSize: "22px",
    fontWeight: "800",
    color: "#1a1a2e",
    marginBottom: "16px",
  },
  modalBody: {
    fontSize: "14px",
    color: "#555",
    lineHeight: "1.8",
  },
  closeBtn: {
    marginTop: "20px",
    width: "100%",
    padding: "12px",
    background: "linear-gradient(135deg, #e91e8c, #ff4757)",
    color: "white",
    border: "none",
    borderRadius: "10px",
    fontSize: "15px",
    fontWeight: "700",
    cursor: "pointer",
  },
};