import { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import Home from "./pages/Home";

function App() {
  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);

  const smoothX = useSpring(mouseX, { stiffness: 80, damping: 20, mass: 0.5 });
  const smoothY = useSpring(mouseY, { stiffness: 80, damping: 20, mass: 0.5 });

  useEffect(() => {
    window.scrollTo(0, 0);

    const moveCursor = (e) => {
      mouseX.set(e.clientX - 150);
      mouseY.set(e.clientY - 150);
    };

    window.addEventListener("mousemove", moveCursor);
    return () => window.removeEventListener("mousemove", moveCursor);
  }, [mouseX, mouseY]);

  return (
    <div className="relative   bg-slate-950 text-white overflow-x-hidden  w-full max-w-[100vw]">
      <motion.div
        className="pointer-events-none fixed top-0 left-0 w-[300px] h-[300px] rounded-full bg-cyan-500/10 blur-[90px] z-[9999]"
        style={{ x: smoothX, y: smoothY }}
      />
      <Home />
    </div>
  );
}

export default App;