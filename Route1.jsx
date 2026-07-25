import React from "react";
import { motion } from "framer-motion";
import { HUD, PageFrame, NextButton } from "./components/HUD";

// Typewriter effect component
const Typewriter = ({ text, speed = 50 }) => {
  const [displayed, setDisplayed] = React.useState("");
  React.useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setDisplayed((prev) => prev + text[index]);
      index++;
      if (index >= text.length) clearInterval(interval);
    }, speed);
    return () => clearInterval(interval);
  }, [text, speed]);
  return <span>{displayed}</span>;
};

const Route1 = () => {
  return (
    <PageFrame bg="#000000" testId="route1-page">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0" style={{ background: "#000000" }} />
        {Array.from({ length: 40 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              top: `${Math.random() * 85}%`,
              left: `${Math.random() * 100}%`,
              width: `${2 + Math.random() * 3}px`,
              height: `${2 + Math.random() * 3}px`,
              background: i % 2 === 0 ? "#060606" : "#ffcf3f",
              opacity: 0.8 + Math.random() * 0.2,
              animation: `twinkle ${2 + Math.random() * 3}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          />
        ))}
        <motion.div
          initial={{ x: "-20vw", y: "20vh", opacity: 0 }}
          animate={{ x: "120vw", y: "-20vh", opacity: [0, 1, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeOut" }}
          className="absolute top-0 left-0 h-1 w-24 rounded-full"
          style={{
            background: "linear-gradient(90deg, transparent, #090909 40%, #ffcf3f 80%, transparent)",
            filter: "blur(1px)",
            transform: "rotate(-20deg)",
          }}
        />
      </div>

      <HUD />
      <div className="relative z-10 max-w-3xl mx-auto px-6 sm:px-10 pt-32 pb-24 text-center">
        <div className="chapter-num mb-4" style={{ color: "var(--gold)" }}>
          CHAPTER 01 · BEFORE ANYTHING ELSE
        </div>
        <motion.h2
          initial={{ y: "110%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="font-serif-ed leading-[1.1]"
          style={{ fontSize: "clamp(2.4rem, 6vw, 4rem)", fontWeight: 400, color: "#f04a4a" }}
        >
          A truth I need to say.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-8 font-dialog text-xl sm:text-2xl max-w-2xl mx-auto"
          style={{ color: "#ffcf3f" }}
        >
          I was scared to speak, but I can’t hide anymore.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="mt-12 flex justify-end"
        >
          <div style={{ color: "#ffcf3f" }}>
            <NextButton to="/gym-1" testId="route1-next-btn" label="▸ GO TO GYM 1" />
          </div>
        </motion.div>
      </div>
    </PageFrame>
  );
};

export default Route1;