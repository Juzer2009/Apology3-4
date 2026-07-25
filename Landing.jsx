import React from "react";
import { motion } from "framer-motion";
import { HUD, PageFrame, NextButton } from "./components/HUD";

const Landing = () => {
  return (
    <PageFrame bg="green" testId="landing-page">
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(180deg, #9fe57a 0%, #4fb14b 45%, #2b7a3b 100%)",
          }}
        />
        <div
          className="absolute top-14 right-12 sm:right-20 h-24 w-24 rounded-full"
          style={{
            background: "radial-gradient(circle, #fff7c2 0%, #ffd76b 60%, transparent 80%)",
            filter: "blur(2px)",
          }}
        />
        <div
          className="absolute bottom-0 left-0 right-0 h-1/3"
          style={{
            background: "linear-gradient(180deg, transparent 0%, rgba(17, 63, 34, 0.25) 100%)",
          }}
        />
        {Array.from({ length: 16 }).map((_, i) => (
          <div
            key={i}
            className="absolute bottom-0 rounded-t-full"
            style={{
              left: `${(i / 15) * 100}%`,
              width: `${18 + (i % 3) * 6}px`,
              height: `${34 + (i % 4) * 8}px`,
              background: i % 2 === 0 ? "#2e7d32" : "#3f8f3c",
              transform: `translateX(-50%) ${i % 2 === 0 ? "rotate(-8deg)" : "rotate(8deg)"}`,
              opacity: 0.85,
            }}
          />
        ))}
      </div>

      <HUD />
      <div className="relative z-10 max-w-3xl mx-auto px-6 sm:px-10 pt-4 pb-24 flex flex-col items-center text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-serif-ed font-bold text-[color:var(--gold)]"
          style={{ textAlign: "center", fontSize: "clamp(2.8rem, 6vw, 4.8rem)" }}
        >
          Welcome to Apology Region
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="mt-6 font-dialog max-w-2xl"
          style={{ textAlign: "top center", color: "#ffd76b", fontSize: "clamp(1.15rem, 2.2vw, 1.6rem)" }}
        >
          A journey of honesty, growth, and trust.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-10 w-full flex justify-end"
          style={{ textAlign: "top center", width: "100%" }}
        >
          <div style={{ color: "#ffd76b" }}>
            <NextButton to="/route-1" testId="landing-next-btn" label="BEGIN YOUR JOURNEY ▸" variant="heart" />
          </div>
        </motion.div>
      </div>
    </PageFrame>
  );
};

export default Landing;