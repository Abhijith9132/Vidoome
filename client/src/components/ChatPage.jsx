import { useState, useRef } from 'react'
import LocalVideo from '../assets/videoCall/localVideo';
import RemoteVideo from '../assets/videoCall/remoteVideo';
import MessagBox from '../assets/messaging/messageBox';
import InputBox from '../assets/messaging/inputBox';
import useSocket from '../hooks/useSocket';
import usePeerConnection from '../hooks/usePeerConnection';
import ConnectionStatusBar from '../assets/messaging/connectionStatusBar';
import startWebRtcNegotiation from '../utils/startWebRtcNegotiation';
import ChangeLocalMediaStream from '../assets/videoCall/changeCam'

const countries = [
  "🌍 Any Country", "🇮🇳 India", "🇺🇸 USA", "🇬🇧 UK",
  "🇦🇺 Australia", "🇨🇦 Canada", "🇩🇪 Germany",
  "🇫🇷 France", "🇧🇷 Brazil", "🇯🇵 Japan", "🇰🇷 South Korea"
];

export default function ChatPage({ username, setUsername }) {
  const [message, setMessage] = useState([])
  const [peerConnection, setPeerConnection] = useState(null)
  const [ChangeCamOverly, setChangeCamOverly] = useState(null)
  const [updateUser, setUpdateUser] = useState(0)
  const [stream, setStream] = useState(null)
  const [selectedDeviceId, setSelectedDeviceId] = useState(null)
  const [strangerdata, setStrangerData] = useState(null)
  const [showReport, setShowReport] = useState(false)
  const [reportReason, setReportReason] = useState("")
  const [reportSent, setReportSent] = useState(false)
  const [selectedCountry, setSelectedCountry] = useState("🌍 Any Country")
  const [showCountry, setShowCountry] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [isCamOff, setIsCamOff] = useState(false)

  const localVideo = useRef(null)
  const remoteVideo = useRef(null)

  const { socket, strangerUserId, strangerUsername, connectionStatus } = useSocket(
    username, remoteVideo.current, setMessage, updateUser,
    peerConnection, setPeerConnection, setStrangerData)

  usePeerConnection(setPeerConnection)
  startWebRtcNegotiation(socket, strangerdata, peerConnection, stream)

  function handleReport() {
    if (!reportReason) { alert("Please select a reason!"); return; }
    setReportSent(true);
    setTimeout(() => {
      setShowReport(false);
      setReportSent(false);
      setReportReason("");
    }, 2000);
  }

  function toggleMute() {
    if (stream) {
      stream.getAudioTracks().forEach(track => {
        track.enabled = !track.enabled;
      });
      setIsMuted(!isMuted);
    }
  }

  function toggleCam() {
    if (stream) {
      stream.getVideoTracks().forEach(track => {
        track.enabled = !track.enabled;
      });
      setIsCamOff(!isCamOff);
    }
  }

  return (
    <div style={styles.wrapper}>

      {/* TOP NAVBAR */}
      <div style={styles.navbar}>
        <div style={styles.navLeft}>
          <div style={styles.logoDot}>▶</div>
          <span style={styles.logoText}>Vidoome</span>
        </div>

        <div style={styles.navCenter}>
          <div style={styles.countryWrapper}>
            <button style={styles.countryBtn} onClick={() => setShowCountry(!showCountry)}>
              🌍 {selectedCountry} ▾
            </button>
            {showCountry && (
              <div style={styles.countryDropdown}>
                {countries.map(c => (
                  <div
                    key={c}
                    style={{
                      ...styles.countryOption,
                      background: selectedCountry === c ? "#ffe4f0" : "white"
                    }}
                    onClick={() => { setSelectedCountry(c); setShowCountry(false); }}
                  >
                    {c}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div style={styles.navRight}>
          <button style={styles.reportBtn} onClick={() => setShowReport(true)}>
            🚩 Report
          </button>
          <button style={styles.homeBtn} onClick={() => window.location.href = "/"}>
            🏠 Home
          </button>
        </div>
      </div>

      {/* MAIN CHAT AREA */}
      <div id='chatPage' style={styles.chatArea}>

        {/* VIDEO SECTION */}
        <div id='videoCall' style={styles.videoSection}>
          <ChangeLocalMediaStream
            peerConnection={peerConnection}
            localVideo={localVideo.current}
            ChangeCamOverly={ChangeCamOverly}
            setChangeCamOverly={setChangeCamOverly}
            selectedDeviceId={selectedDeviceId}
            setSelectedDeviceId={setSelectedDeviceId}
            setStream={setStream}
          />

          {/* YOUR VIDEO with label */}
          <div style={styles.videoWrapper}>
            <div style={styles.videoLabel}>📷 You</div>
            <LocalVideo
              localVideo={localVideo}
              peerConnection={peerConnection}
              setChangeCamOverly={setChangeCamOverly}
              setStream={setStream}
              stream={stream}
              selectedDeviceId={selectedDeviceId}
              socket={socket}
              strangerUserId={strangerUserId}
            />
            {isCamOff && (
              <div style={styles.camOffOverlay}>
                <span style={{ fontSize: "32px" }}>📷</span>
                <span style={{ fontSize: "13px", opacity: 0.8 }}>Camera Off</span>
              </div>
            )}
          </div>

          {/* STRANGER VIDEO with label */}
          <div style={styles.videoWrapper}>
            <div style={{
              ...styles.videoLabel,
              background: "linear-gradient(135deg, #ff4757, #e91e8c)"
            }}>
              👤 {strangerUsername || "Stranger"}
            </div>
            <RemoteVideo
              remoteVideo={remoteVideo}
              peerConnection={peerConnection}
              setChangeCamOverly={setChangeCamOverly}
            />
          </div>

          {/* CONTROL BUTTONS */}
          <div style={styles.controls}>
            <button
              style={{
                ...styles.controlBtn,
                background: isMuted ? "#ff4757" : "rgba(255,255,255,0.15)",
              }}
              onClick={toggleMute}
              title={isMuted ? "Unmute" : "Mute"}
            >
              {isMuted ? "🔇" : "🎤"}
              <span style={styles.controlLabel}>{isMuted ? "Unmuted" : "Mute"}</span>
            </button>

            <button
              style={{
                ...styles.controlBtn,
                background: isCamOff ? "#ff4757" : "rgba(255,255,255,0.15)",
              }}
              onClick={toggleCam}
              title={isCamOff ? "Turn On Camera" : "Turn Off Camera"}
            >
              {isCamOff ? "📷" : "🎥"}
              <span style={styles.controlLabel}>{isCamOff ? "Cam Off" : "Cam On"}</span>
            </button>

            <button
              style={{
                ...styles.controlBtn,
                background: "linear-gradient(135deg, #e91e8c, #ff4757)",
              }}
              onClick={() => window.location.reload()}
              title="Stop Chat"
            >
              ⏹️
              <span style={styles.controlLabel}>Stop</span>
            </button>
          </div>
        </div>

        {/* MESSAGING SECTION */}
        <div id='messaging' style={styles.messagingSection}>
          <ConnectionStatusBar strangerUsername={strangerUsername} />
          <MessagBox
            message={message}
            username={username}
            socket={socket}
            setMessage={setMessage}
            strangerUsername={strangerUsername}
            strangerUserId={strangerUserId}
            connectionStatus={connectionStatus}
          />
          <InputBox
            socket={socket}
            setMessage={setMessage}
            setUsername={setUsername}
            setUpdateUser={setUpdateUser}
            strangerUserId={strangerUserId}
            username={username}
            strangerUsername={strangerUsername}
          />
        </div>
      </div>

      {/* REPORT MODAL */}
      {showReport && (
        <div style={styles.modalOverlay}>
          <div style={styles.modal}>
            {reportSent ? (
              <div style={styles.reportSuccess}>
                <p style={{ fontSize: "40px" }}>✅</p>
                <p style={{ fontWeight: "700", fontSize: "18px" }}>Report Sent!</p>
                <p style={{ color: "#666" }}>Thank you for keeping Vidoome safe.</p>
              </div>
            ) : (
              <>
                <h2 style={styles.modalTitle}>🚩 Report User</h2>
                <p style={styles.modalSub}>Please select a reason:</p>
                {[
                  "Nudity / Sexual Content",
                  "Harassment / Bullying",
                  "Hate Speech",
                  "Underage User",
                  "Spam / Bot",
                  "Other"
                ].map(reason => (
                  <div
                    key={reason}
                    style={{
                      ...styles.reasonOption,
                      background: reportReason === reason ? "#ffe4f0" : "#f8f9fa",
                      border: reportReason === reason ? "2px solid #e91e8c" : "2px solid #eee",
                    }}
                    onClick={() => setReportReason(reason)}
                  >
                    {reason}
                  </div>
                ))}
                <div style={styles.modalButtons}>
                  <button style={styles.cancelBtn} onClick={() => setShowReport(false)}>Cancel</button>
                  <button style={styles.submitBtn} onClick={handleReport}>Submit Report</button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

const styles = {
  wrapper: {
    display: "flex",
    flexDirection: "column",
    height: "100vh",
    width: "100vw",
    background: "#0f0f0f",
    fontFamily: "'Segoe UI', sans-serif",
    overflow: "hidden",
  },
  navbar: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "10px 20px",
    background: "linear-gradient(135deg, #e91e8c, #ff4757)",
    boxShadow: "0 2px 10px rgba(233,30,140,0.4)",
    zIndex: 100,
    height: "56px",
    flexShrink: 0,
  },
  navLeft: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
  },
  logoDot: {
    background: "white",
    color: "#e91e8c",
    width: "30px",
    height: "30px",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "12px",
    fontWeight: "800",
  },
  logoText: {
    fontSize: "20px",
    fontWeight: "800",
    color: "white",
    letterSpacing: "-0.5px",
  },
  navCenter: { position: "relative" },
  countryWrapper: { position: "relative" },
  countryBtn: {
    background: "rgba(255,255,255,0.2)",
    color: "white",
    border: "2px solid rgba(255,255,255,0.4)",
    borderRadius: "20px",
    padding: "6px 16px",
    fontSize: "13px",
    fontWeight: "600",
    cursor: "pointer",
  },
  countryDropdown: {
    position: "absolute",
    top: "40px",
    left: "50%",
    transform: "translateX(-50%)",
    background: "white",
    borderRadius: "12px",
    boxShadow: "0 10px 40px rgba(0,0,0,0.3)",
    zIndex: 999,
    minWidth: "200px",
    overflow: "hidden",
  },
  countryOption: {
    padding: "10px 16px",
    fontSize: "14px",
    cursor: "pointer",
    color: "#333",
    transition: "background 0.2s",
  },
  navRight: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },
  reportBtn: {
    background: "rgba(255,255,255,0.2)",
    color: "white",
    border: "2px solid rgba(255,255,255,0.4)",
    borderRadius: "20px",
    padding: "6px 14px",
    fontSize: "13px",
    fontWeight: "600",
    cursor: "pointer",
  },
  homeBtn: {
    background: "white",
    color: "#e91e8c",
    border: "none",
    borderRadius: "20px",
    padding: "6px 14px",
    fontSize: "13px",
    fontWeight: "700",
    cursor: "pointer",
  },
  chatArea: {
    display: "flex",
    flex: 1,
    overflow: "hidden",
    padding: "10px",
    gap: "10px",
  },
  videoSection: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    position: "relative",
  },
  videoWrapper: {
    flex: 1,
    position: "relative",
    borderRadius: "14px",
    overflow: "hidden",
    border: "2px solid rgba(233,30,140,0.3)",
    boxShadow: "0 4px 20px rgba(233,30,140,0.15)",
    background: "#1a0a12",
  },
  videoLabel: {
    position: "absolute",
    top: "10px",
    left: "10px",
    background: "linear-gradient(135deg, #e91e8c, #ff6b35)",
    color: "white",
    padding: "4px 12px",
    borderRadius: "20px",
    fontSize: "12px",
    fontWeight: "700",
    zIndex: 10,
    boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
  },
  camOffOverlay: {
    position: "absolute",
    top: 0, left: 0,
    width: "100%", height: "100%",
    background: "rgba(0,0,0,0.8)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    color: "white",
    gap: "8px",
    zIndex: 5,
  },
  controls: {
    display: "flex",
    justifyContent: "center",
    gap: "12px",
    padding: "8px 0",
    flexShrink: 0,
  },
  controlBtn: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "4px",
    padding: "10px 20px",
    borderRadius: "12px",
    border: "none",
    color: "white",
    cursor: "pointer",
    fontSize: "20px",
    transition: "transform 0.2s, opacity 0.2s",
    minWidth: "70px",
  },
  controlLabel: {
    fontSize: "11px",
    fontWeight: "600",
    letterSpacing: "0.5px",
  },
  messagingSection: {
    width: "340px",
    display: "flex",
    flexDirection: "column",
    background: "linear-gradient(180deg, #1a0a12 0%, #150810 100%)",
    borderRadius: "14px",
    border: "2px solid rgba(233,30,140,0.2)",
    overflow: "hidden",
  },
  modalOverlay: {
    position: "fixed",
    top: 0, left: 0,
    width: "100vw", height: "100vh",
    background: "rgba(0,0,0,0.75)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000,
  },
  modal: {
    background: "white",
    borderRadius: "16px",
    padding: "32px",
    width: "400px",
    boxShadow: "0 20px 60px rgba(0,0,0,0.4)",
  },
  modalTitle: {
    fontSize: "22px",
    fontWeight: "800",
    color: "#1a1a2e",
    marginBottom: "8px",
  },
  modalSub: {
    color: "#666",
    fontSize: "14px",
    marginBottom: "16px",
  },
  reasonOption: {
    padding: "12px 16px",
    borderRadius: "10px",
    marginBottom: "8px",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: "500",
    color: "#333",
  },
  modalButtons: {
    display: "flex",
    gap: "10px",
    marginTop: "20px",
  },
  cancelBtn: {
    flex: 1, padding: "12px",
    background: "#f8f9fa",
    color: "#333",
    border: "2px solid #eee",
    borderRadius: "10px",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
  },
  submitBtn: {
    flex: 1, padding: "12px",
    background: "linear-gradient(135deg, #e91e8c, #ff4757)",
    color: "white",
    border: "none",
    borderRadius: "10px",
    fontSize: "14px",
    fontWeight: "700",
    cursor: "pointer",
  },
  reportSuccess: {
    textAlign: "center",
    padding: "20px",
  },
};