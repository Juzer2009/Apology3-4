import React from "react";
import { motion } from "framer-motion";
import { HUD, PageFrame, NextButton } from "./components/HUD";

const members = [
  { label: "Hiding", detail: "keeping things in the dark" },
  { label: "Accepting to help", detail: "when I shouldn't have" },
  { label: "Making you feel blamed", detail: "when it was never your fault" },
  { label: "Hurting someone I love", detail: "you" },
];
const TeamMistake = () => {
  return (
    <PageFrame bg="midnight" testId="team-mistake-page">
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{ background: "radial-gradient(circle at top, #232043 0%, #05060b 55%, #020203 100%)" }}
        />
        {Array.from({ length: 40 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              top: `${Math.random() * 85}%`,
              left: `${Math.random() * 100}%`,
              width: `${2 + Math.random() * 3}px`,
              height: `${2 + Math.random() * 3}px`,
              background: i % 2 === 0 ? "#fff7ea" : "#ffcf3f",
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
            background: "linear-gradient(90deg, transparent, #fff7ea 40%, #ffcf3f 80%, transparent)",
            filter: "blur(1px)",
            transform: "rotate(-20deg)",
          }}
        />
      </div>

      <HUD />

      {/* Rain streaks */}
      <div className="absolute inset-0 opacity-40 pointer-events-none">
        {Array.from({ length: 60 }).map((_, i) => (
          <div
            key={i}
            className="absolute"
            style={{
              top: `-10%`,
              left: `${Math.random() * 100}%`,
              width: "1px",
              height: `${20 + Math.random() * 40}px`,
              background: "linear-gradient(to bottom, transparent, #b4a7ff)",
              animation: `shoot ${3 + Math.random() * 3}s linear ${Math.random() * 4}s infinite`,
              transform: "rotate(15deg)",
            }}
          />
        ))}
      </div>

      {/* Big background R (team rocket ref, twisted to M) */}
      <motion.div
        initial={{ opacity: 0, scale: 1.3 }}
        whileInView={{ opacity: 0.08, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.4 }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
      >
        <div
          className="font-serif-ed italic"
          style={{
            fontSize: "min(60vw, 60vh)",
            color: "#e63946",
            lineHeight: 1,
          }}
        >
          M
        </div>
      </motion.div>
      <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-10 pt-28 pb-24">
        <div className="chapter-num mb-4" style={{ color: "gold" }}>
          CHAPTER 04 · TEAM MISTAKE
        </div>

        <div className="overflow-hidden">
          <motion.h2
            initial={{ y: "110%" }}
            whileInView={{ y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.2, 0.9, 0.2, 1] }}
            className="font-serif-ed leading-[0.9]"
            style={{ fontSize: "clamp(2.6rem, 7vw, 6.5rem)", fontWeight: 500 }}
          >
            Not Team Rocket. <br />
            <span className="italic text-[color:var(--poke-red)]">
              Team Mistake.
            </span>
          </motion.h2>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-6 font-dialog text-2xl text-[color:var(--gold)]/75 max-w-xl"
        >
          Members I have to face — and defeat inside myself.
        </motion.p>

        {/* Member list — numbered manifesto */}
        <div className="mt-14 border-t border-[color:var(--cream)]/20">
          {members.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.15, duration: 0.7 }}
              className="border-b border-[color:var(--cream)]/20 py-8 flex flex-col md:flex-row md:items-baseline gap-4 group"
              data-testid={`team-member-${i}`}
            >
              <div className="font-pixel text-[10px] text-[color:var(--poke-red)] w-16">
                0{i + 1}
              </div>
              <div className="flex-1">
                <div
                  className="font-serif-ed italic leading-none"
                  style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)", color: "var(--gold)" }}
                >
                  ✕ {m.label}
                </div>
                <div className="mt-2 font-dialog text-xl text-[color:var(--gold)]/60">
                  {m.detail}
                </div>
              </div>
              <div className="font-pixel text-[8px] text-[color:var(--gold)] opacity-0 group-hover:opacity-100 transition">
                DEFEATED ♥
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mt-14 max-w-2xl"
        >
          <p className="font-serif-ed italic text-2xl sm:text-3xl leading-snug text-[color:var(--gold)]">
            “I can't pretend these things didn't happen.
            <br />
            <span className="text-[color:var(--gold)]">
              But I can choose not to let them control the person I become.
            </span>”
          </p>
        </motion.div>

        <div className="mt-14 flex justify-start">
          <div style={{ color: "#ffcf3f" }}>
            <NextButton to="/letter" testId="team-continue-btn" label="▸ TO THE LETTER" variant="heart" />
          </div>
        </div>
      </div>
    </PageFrame>
  );
};

export default TeamMistake;