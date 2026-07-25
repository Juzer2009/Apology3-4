import React from "react";
import { motion } from "framer-motion";
import { HUD, PageFrame, NextButton } from "./components/HUD";
import { Heart } from "./components/Sprites";

const paragraphs = [
  "I don't expect this website to erase what happened.",
  "I know that trust isn't rebuilt because of a gift, a website, or beautiful words. It's rebuilt through actions, patience, honesty, and consistency.",
  "I'm deeply sorry for hurting you.",
  "Looking back, I understand that my actions caused pain, and that's something I never wanted for someone who means so much to me.",
  "If I could go back and make a different choice, I would — without a second thought.",
  "Since I can't change the past, the only thing I can change is how I act from today onward.",
  "I don't want to make promises that sound nice just for this moment. I want to make promises that I intend to keep.",
];

const promises = [
  "I promise to not interfere in your cases.",
  "I promise to make sure you don't feel blamed while you are sharing.",
  "I promise to try not to hide things from now on.",
  "Most importantly — I promise to keep trying to become someone you can feel safe trusting again.",
];

const closing = [
  "I know that earning trust takes time. I don't expect you to forget what happened overnight. I'll respect whatever pace you need.",
  "Thank you for reading this. And thank you for being someone who has brought so much happiness into my life.",
  "I'm truly sorry."
];

const Reveal = ({ children, delay = 0, testId }) => (
  <motion.p
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ delay, duration: 0.9, ease: [0.2, 0.9, 0.2, 1] }}
    data-testid={testId}
  >
    {children}
  </motion.p>
);

const Letter = () => {
  return (
    <PageFrame bg="#000000" testId="letter-page">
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
              background: i % 2 === 0 ? "#050505" : "#0d0d0d",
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
            background: "linear-gradient(90deg, transparent, #010101 40%, #ffcf3f 80%, transparent)",
            filter: "blur(1px)",
            transform: "rotate(-20deg)",
          }}
        />
      </div>

      <HUD />

      {/* Corner ornaments */}
      <div className="absolute top-24 left-6 hidden md:block">
        <Heart size={20} fill="#e63946" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-6 sm:px-10 pt-32 pb-24">
        <div className="chapter-num mb-4" style={{ color: "var(--gold)" }}>
          CHAPTER 05 · THE LETTER
        </div>

        <div className="overflow-hidden">
          <motion.h2
            initial={{ y: "110%" }}
            whileInView={{ y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.2, 0.9, 0.2, 1] }}
            className="font-serif-ed leading-[0.9]"
            style={{ fontSize: "clamp(3rem, 8vw, 6.5rem)", fontWeight: 400, color: "#f04a4a" }}
          >
            Dear <span className="italic" style={{ color: "var(--gold)" }}>Marbi,</span>
          </motion.h2>
        </div>

        <div className="mt-12 space-y-8 font-serif-ed text-white text-xl sm:text-2xl leading-[1.55]">
          {paragraphs.map((p, i) => (
            <Reveal key={i} delay={i * 0.05} testId={`letter-para-${i}`}>{p}</Reveal>
          ))}
        </div>

        {/* Promises block */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-16 border-4 border-[color:var(--cream)]/30 p-8 sm:p-10 bg-[color:var(--cream)]/10 backdrop-blur-sm"
          style={{ boxShadow: "0 12px 0 0 rgba(255,207,63,0.25)" }}
        >
            <div className="font-pixel text-[10px] text-[color:var(--poke-red)] mb-6">
            ♥ FOUR PROMISES ♥
          </div>
          <ul className="space-y-6">
            {promises.map((p, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: i * 0.15 }}
                className="flex gap-4 items-start"
                data-testid={`promise-${i}`}
              >
                <span className="font-pixel text-[10px] text-[color:var(--poke-red)] mt-1 shrink-0">
                  0{i + 1}
                </span>
                <span className="font-serif-ed italic text-xl sm:text-2xl leading-snug text-white">
                  {p}
                </span>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        <div className="mt-16 space-y-8 font-serif-ed text-white text-xl sm:text-2xl leading-[1.55]">
          {closing.map((p, i) => (
            <Reveal key={i} delay={i * 0.06} testId={`letter-closing-${i}`}>
                {i === closing.length - 1 ? (
                <span className="font-serif-ed italic text-[color:var(--poke-red)] text-3xl">
                  {p}
                </span>
              ) : (
                p
              )}
            </Reveal>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 flex items-center gap-3"
        >
          <Heart size={28} />
          <span className="font-dialog text-2xl text-white/80">
            — your trainer, forever trying
          </span>
        </motion.div>

        <div className="mt-16 flex justify-start">
          <div style={{ color: "#ffcf3f" }}>
            <NextButton to="/final" testId="letter-continue-btn" label="▸ FINAL SCENE" variant="heart" />
          </div>
        </div>
      </div>
    </PageFrame>
  );
};

export default Letter;