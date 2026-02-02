import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Landing from "./pages/Landing";
import Inspect from "./pages/Inspect";

function App() {
  const [page, setPage] = useState(0); // 0 = Landing, 1 = Inspect
  const [theme, setTheme] = useState("dark");

  const toggleTheme = () =>
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));

  // Scroll down from Inspect → Landing
  useEffect(() => {
    const onWheel = (e) => {
      if (page === 1 && e.deltaY > 40) {
        setPage(0);
      }
    };

    window.addEventListener("wheel", onWheel);
    return () => window.removeEventListener("wheel", onWheel);
  }, [page]);

  return (
    <motion.div
      animate={{ y: page === 0 ? "0vh" : "-100vh" }}
      transition={{ duration: 0.9, ease: "easeInOut" }}
      style={{ height: "200vh" }}
    >
      {/* Landing */}
      <div
        style={{ height: "100vh" }}
        onClick={() => setPage(1)}
        onTouchStart={() => setPage(1)}
      >
        <Landing
          theme={theme}
          toggleTheme={toggleTheme}
          goHome={() => setPage(0)}
          goInspect={() => setPage(1)}
        />
      </div>

      {/* Inspect */}
      <div style={{ height: "100vh" }}>
        <Inspect
          theme={theme}
          toggleTheme={toggleTheme}
          goHome={() => setPage(0)}
          goInspect={() => setPage(1)}
        />
      </div>
    </motion.div>
  );
}


export default App;
