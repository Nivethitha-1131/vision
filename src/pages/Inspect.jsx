import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

function Inspect({ theme }) {
  const isDark = theme === "dark";

  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  const [capturedImage, setCapturedImage] = useState(null);
  const [status, setStatus] = useState("idle"); 
  // idle | analyzing | result

  // 🎥 Start camera (browser handles orientation)
  useEffect(() => {
    let stream;

    const startCamera = async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: { ideal: "environment" },
          },
        });

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (err) {
        console.error("Camera access denied:", err);
      }
    };

    startCamera();

    return () => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  // 📸 Capture frame
  const captureImage = async () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const ctx = canvas.getContext("2d");
    ctx.drawImage(video, 0, 0);

    setCapturedImage(canvas.toDataURL("image/png"));
    setStatus("analyzing");

    // ⏳ Simulate AI reasoning (replace with backend call later)
    setTimeout(() => {
      setStatus("result");
    }, 1800);
  };

  return (
    <div style={styles.container(isDark)}>
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={styles.heading}
      >
        Quality Inspection
      </motion.h2>

      <p style={styles.subtext(isDark)}>Point → Snap → Analyze</p>

      {/* 📸 CAMERA CARD */}
      <div style={styles.cameraCard(isDark)}>
        {!capturedImage ? (
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            style={styles.video}
          />
        ) : (
          <img src={capturedImage} alt="Captured" style={styles.video} />
        )}
      </div>

      {/* 🔍 AI THINKING */}
      {status === "analyzing" && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={styles.thinking(isDark)}
        >
          🔍 Visionz AI analyzing packaging integrity…
        </motion.div>
      )}

      {/* 📊 RESULT CARD */}
      {status === "result" && (
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          style={styles.resultCard(isDark)}
        >
          <h4 style={{ marginBottom: "8px" }}>❌ Defect Detected</h4>
          <p><b>Type:</b> Seal Damage</p>
          <p><b>Cause:</b> Improper heat sealing temperature</p>
          <p><b>Recommended Action:</b> Recalibrate sealing unit</p>
        </motion.div>
      )}

      {/* 📸 ACTION */}
      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        style={styles.primaryBtn}
        onClick={captureImage}
      >
        Capture Image
      </motion.button>

      <canvas ref={canvasRef} style={{ display: "none" }} />
    </div>
  );
}

const styles = {
  container: (dark) => ({
    minHeight: "100vh",
    background: dark ? "#0e1117" : "#f9fafb",
    color: dark ? "#e6edf3" : "#111827",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    paddingTop: "80px",
    fontFamily: "Inter, system-ui, sans-serif",
  }),

  heading: {
    fontSize: "34px",
    fontWeight: "700",
  },

  subtext: (dark) => ({
    color: dark ? "#9ba3b4" : "#6b7280",
    marginBottom: "24px",
  }),

  cameraCard: (dark) => ({
    width: "min(92vw, 460px)",
    aspectRatio: "4 / 3",
    background: dark ? "#161b22" : "#ffffff",
    borderRadius: "18px",
    overflow: "hidden",
    boxShadow: dark
      ? "0 20px 50px rgba(0,0,0,0.55)"
      : "0 10px 30px rgba(0,0,0,0.1)",
    marginBottom: "22px",
  }),

  video: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },

  thinking: (dark) => ({
    marginBottom: "18px",
    fontSize: "14px",
    color: dark ? "#9ba3b4" : "#4b5563",
    letterSpacing: "0.4px",
  }),

  resultCard: (dark) => ({
    marginBottom: "24px",
    background: dark ? "#161b22" : "#ffffff",
    padding: "20px",
    borderRadius: "16px",
    width: "min(92vw, 460px)",
    boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
    lineHeight: "1.6",
  }),

  primaryBtn: {
    padding: "14px 28px",
    borderRadius: "14px",
    border: "none",
    background: "linear-gradient(135deg, #238636, #2ea043)",
    color: "white",
    fontWeight: "600",
    cursor: "pointer",
  },
};

export default Inspect;
