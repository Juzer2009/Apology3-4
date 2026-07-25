import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HUD, PageFrame } from "./components/HUD";
import { Pikachu, Heart } from "./components/Sprites";

const Final = () => {
  const [thanks, setThanks] = useState(false);

  return (
    <PageFrame bg="midnight" testId="final-page">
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
              background: i % 2 === 0 ? "#060503" : "#ffcf3f",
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

      {/* Deep sky gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 
            "linear-gradient(to bottom, #070a1e 0%, #10132b 40%, #2a1a3d 75%,#4a2a3a 100%)",
        }}
      />

      {/* Stars */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 100 }).map((_, i) => (
          <div
            key={i}
            className="absolute twinkle"
            style={{
              top: `${Math.random() * 70}%`,
              left: `${Math.random() * 100}%`,
              width: `${1 + Math.random() * 2}px`,
              height: `${1 + Math.random() * 2}px`,
              background: "#fff7ea",
              animationDelay: `${Math.random() * 4}s`,
            }}
          />
        ))}
      </div>

      {/* Shooting star */}
      <div className="absolute top-10 left-0 w-40 h-1 bg-gradient-to-r from-transparent via-white to-transparent shoot" />

      {/* Moon */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, delay: 0.3 }}
        className="absolute top-16 right-20"
      >
        <div
          className="rounded-full"
          style={{
            width: 90,
            height: 90,
            background: "radial-gradient(circle at 35% 35%, #fff7ea, #ffcf3f 70%, #b4a7ff)",
            boxShadow: "0 0 60px rgba(255, 207, 63, 0.4)",
          }}
        />
      </motion.div>

      {/* Ground */}
      <div className="absolute bottom-0 left-0 right-0 h-1/3"
        style={{
          background: "linear-gradient(to top, #070a1e 30%, transparent)",
        }}
      />

      {/* Campfire scene */}
      <div className="relative z-10 min-h-screen flex flex-col justify-between items-center px-6 pb-20">
        <div className="max-w-3xl mx-auto text-center pt-32">
          <div className="chapter-num mb-4" style={{ color: "var(--gold)" }}>
            CHAPTER 06 · FINAL SCENE
          </div>
          <div className="overflow-hidden">
            <motion.h2
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: [0.2, 0.9, 0.2, 1] }}
              className="font-serif-ed italic leading-[1.05]"
              style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)", fontWeight: 300, color: "#f04a4a" }}
            >
              “Every Pokémon Trainer falls sometimes.
            </motion.h2>
          </div>
          <div className="overflow-hidden mt-2">
            <motion.h2
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1, delay: 0.7 }}
              className="font-serif-ed italic leading-[1.05]"
              style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)", fontWeight: 300, color: "#ffcf3f" }}
            >
              What matters is getting back up...
            </motion.h2>
          </div>
          <div className="overflow-hidden mt-2">
            <motion.h2
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1, delay: 1.2 }}
              className="font-serif-ed italic leading-[1.05]"
              style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)", fontWeight: 300 }}
            >
              learning...
            </motion.h2>
          </div>
          <div className="overflow-hidden mt-2">
            <motion.h2
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1, delay: 1.7 }}
              className="font-serif-ed italic leading-[1.05]"
              style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)", fontWeight: 300, color: "#f04a4a" }}
            >
              and protecting the people who matter most.” 
            </motion.h2>
          </div>
        </div>

        {/* Pikachu + Campfire */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.2, duration: 1.2 }}
          className="relative flex items-end justify-center gap-6 my-16"
        >
          {/* Pikachu */}
          <div className="floaty">
            <Pikachu pixel={11} />
          </div>
          {/* Campfire */}
          <div className="relative">
            {/* Flames */}
            <div className="fire-glow flex items-end justify-center relative" style={{ height: 90 }}>
              <div
                className="absolute bottom-8 w-6 h-14 rounded-t-full"
                style={{ background: "radial-gradient(circle at 50% 60%, #fff7ea, #ffcf3f 40%, #e63946 80%)" }}
              />
              <div
                className="absolute bottom-8 w-3 h-10 rounded-t-full opacity-80"
                style={{ background: "radial-gradient(circle at 50% 60%, #fff7ea, #ff5d8f)" }}
              />
            </div>
            {/* Logs */}
            <div className="flex gap-1">
              <div className="w-16 h-3 bg-[#5a3a24] border border-[#2b1a10] rotate-6" />
              <div className="w-16 h-3 bg-[#5a3a24] border border-[#2b1a10] -rotate-6" />
            </div>
            {/* Glow */}
            <div
              className="absolute -inset-8 rounded-full pointer-events-none fire-glow"
              style={{ background: "radial-gradient(circle, rgba(255,207,63,0.25), transparent 70%)" }}
            />
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          {!thanks ? (
            <motion.button
              key="btn"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ delay: 2.6, duration: 0.8 }}
              onClick={() => setThanks(true)}
              data-testid="thank-you-btn"
              className="pixel-btn heart !text-sm !py-5 !px-8"
            >
              ♥ THANK YOU, MARBI ♥
            </motion.button>
          ) : (
            <motion.div
              key="thanks"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9 }}
              className="text-center max-w-xl"
              data-testid="thank-you-message"
            >
              <div className="flex justify-center gap-2 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ scale: 0, y: 0 }}
                    animate={{ scale: 1, y: [0, -12, 0] }}
                    transition={{ delay: i * 0.15, duration: 0.9 }}
                  >
                    <Heart size={28} />
                  </motion.div>
                ))}
              </div>
              <p className="font-serif-ed italic leading-tight"
                 style={{ fontSize: "clamp(2.4rem, 5vw, 3.8rem)", color: "#ffcf3f" }}>
                Thank you for reading, Marbi.
              </p>
              <p className="mt-4 font-dialog text-2xl text-[color:var(--gold)]/70">
                — I’ll keep trying. every single day.
              </p>
              <p className="mt-8 font-pixel text-[10px] text-[color:var(--gold)]">
                ♪ END OF JOURNEY · SAVE GAME ♪
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PageFrame>
  );
};

export default Final;