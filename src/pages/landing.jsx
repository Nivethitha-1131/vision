import { motion } from "framer-motion";

function Landing({ theme, toggleTheme })
 {
  const isDark = theme === "dark";

  return (
    <div style={styles.container(isDark)}>
      {/* Theme Toggle */}
      <button style={styles.themeToggle(isDark)} onClick={toggleTheme}>
        {isDark ? "🌙" : "☀️"}
      </button>

      {/* VISIONZ AI */}
      <motion.h1
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9 }}
        style={styles.title(isDark)}
      >
        VISIONZ AI
      </motion.h1>

      {/* Tagline */}
      <motion.p
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        style={styles.tagline(isDark)}
      >
        Snap. Scan. Ship.
      </motion.p>
    </div>
  );
}

const styles = {
  container: (dark) => ({
    height: "100vh",
    width: "100vw",
    background: dark
      ? "radial-gradient(circle at top, #111827, #0e1117)"
      : "linear-gradient(180deg, #ffffff, #f3f4f6)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "Inter, system-ui, sans-serif",
    overflow: "hidden",
  }),

  /* 🔥 FIXED GRADIENT TEXT */
  title: (dark) => ({
    fontSize: "64px",
    fontWeight: "900",
    letterSpacing: "4px",
    marginBottom: "16px",

    /* IMPORTANT FIX */
    backgroundImage: dark
      ? "linear-gradient(90deg, #60a5fa, #22d3ee, #a78bfa)"
      : "linear-gradient(90deg, #0f172a, #1f2933, #0f172a)",

    backgroundSize: "100%",
    backgroundRepeat: "no-repeat",

    WebkitBackgroundClip: "text",
    backgroundClip: "text",
    color: "transparent",

    textShadow: dark
      ? "0 0 30px rgba(96,165,250,0.35)"
      : "0 0 14px rgba(0,0,0,0.25)",
  }),

  /* ✨ CLEAN TAGLINE */
  tagline: (dark) => ({
    fontSize: "18px",
    fontWeight: "600",
    letterSpacing: "1.2px",
    color: dark ? "#d1d5db" : "#111827",
  }),

  themeToggle: (dark) => ({
    position: "absolute",
    top: "20px",
    right: "20px",
    fontSize: "20px",
    background: "transparent",
    border: "none",
    cursor: "pointer",
    color: dark ? "#e6edf3" : "#111827",
  }),
};

export default Landing;
