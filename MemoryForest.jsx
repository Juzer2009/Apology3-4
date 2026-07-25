import React from "react";
import { motion } from "framer-motion";
import { HUD, PageFrame, NextButton } from "./components/HUD";
import { Heart } from "./components/Sprites";

const PHOTO_1 = "https://customer-assets-m6fa6gv7.emergentagent.net/job_192180f5-fcc9-4a76-a3d5-aa48caacca5c/artifacts/xqh5olzh_IMG20251201120318.webp";
const PHOTO_2 = "https://customer-assets-m6fa6gv7.emergentagent.net/job_192180f5-fcc9-4a76-a3d5-aa48caacca5c/artifacts/rnrfsg0j_IMG20251201213119.webp";

const Polaroid = ({ src, caption, rotate = -3, delay = 0, testId }) => (
  <motion.div
    initial={{ opacity: 0, y: 60, rotate: rotate - 8 }}
    whileInView={{ opacity: 1, y: 0, rotate }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ delay, duration: 0.9, ease: [0.2, 0.9, 0.2, 1] }}
    whileHover={{ rotate: 0, y: -10, scale: 1.02 }}
    className="bg-[color:var(--cream)] p-2 pb-6 sm:p-3 sm:pb-8 shadow-[0_16px_40px_-8px_rgba(0,0,0,0.4)] border border-[color:var(--ink)]/10 w-[220px] sm:w-[260px] lg:w-[300px]"
    data-testid={testId}
  >
    <div className="relative w-full aspect-[3/4] overflow-hidden bg-[color:var(--midnight)]">
      <img
        src={src}
        alt={caption}
        className="w-full h-full"
        style={{
          objectFit: "contain",
          objectPosition: "center",
          display: "block",
          filter: "saturate(0.95) contrast(1.02)",
          backgroundColor: "#070a1e",
        }}
      />
      {/* spotlight */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 40%, transparent 40%, rgba(0,0,0,0.35) 100%)",
        }}
      />
    </div>
    <div className="mt-4 flex items-center justify-between">
      <span className="font-dialog text-sm sm:text-xl text-[color:var(--ink)]">{caption}</span>
      <Heart size={16} />
    </div>
  </motion.div>
);

const MemoryForest = () => {
  return (
    <PageFrame bg="dusk" testId="memory-forest-page">
      <HUD />

      {/* Pine tree silhouettes */}
      <svg className="absolute inset-0 w-full h-full opacity-30 pointer-events-none" preserveAspectRatio="none">
        <defs>
          <pattern id="trees" x="0" y="0" width="120" height="200" patternUnits="userSpaceOnUse">
            <polygon points="60,20 90,90 75,90 100,160 20,160 45,90 30,90" fill="#070a1e" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#trees)" />
      </svg>

      {/* Fireflies */}
      {Array.from({ length: 20 }).map((_, i) => (
        <div
          key={i}
          className="absolute twinkle pointer-events-none"
          style={{
            top: `${20 + Math.random() * 60}%`,
            left: `${Math.random() * 100}%`,
            width: "4px",
            height: "4px",
            background: "#ffcf3f",
            borderRadius: "50%",
            boxShadow: "0 0 12px #ffcf3f",
            animationDelay: `${Math.random() * 3}s`,
          }}
        />
      ))}

      <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-10 pt-28 pb-24">
        <div className="chapter-num mb-4" style={{ color: "var(--gold)" }}>
          CHAPTER 03 · MEMORY FOREST
        </div>
        <div className="overflow-hidden">
          <motion.h2
            initial={{ y: "110%" }}
            whileInView={{ y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.2, 0.9, 0.2, 1] }}
            className="font-serif-ed leading-[0.95]"
            style={{ fontSize: "clamp(2.4rem, 6vw, 5.5rem)" , fontWeight: 400 }}
          >
            A memory I'll <span className="italic text-[color:var(--heart)]">always treasure.</span>
          </motion.h2>
        </div>

        {/* Editorial marquee */}
        <div className="mt-10 border-y-2 border-[color:var(--cream)]/25 py-4 overflow-hidden">
          <div className="marquee">
            <div className="marquee-track font-serif-ed italic text-2xl text-[color:var(--gold)]/70">
              <span>—— every polaroid says: a memory I'll always treasure ——</span>
              <span>—— every polaroid says: a memory I'll always treasure ——</span>
              <span>—— every polaroid says: a memory I'll always treasure ——</span>
            </div>
          </div>
        </div>

        <div className="mt-20 flex flex-col items-center justify-center gap-10 sm:flex-row sm:flex-wrap sm:gap-16 md:gap-24">
          <Polaroid
            src={PHOTO_1}
            caption="us · under the neon"
            rotate={-5}
            delay={0.1}
            testId="polaroid-1"
          />
          <Polaroid
            src={PHOTO_2}
            caption="you & me · quiet nights"
            rotate={4}
            delay={0.35}
            testId="polaroid-2"
          />
        </div>

        <div className="mt-20 flex justify-start">
          <div style={{ color: "#ffcf3f" }}>
            <NextButton to="/team-mistake" testId="forest-continue-btn" label="▸ FACE WHAT HAPPENED" variant="heart" />
          </div>
        </div>
      </div>
    </PageFrame>
  );
};

export default MemoryForest;