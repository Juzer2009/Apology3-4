import React from "react";
import { motion } from "framer-motion";
import { HUD, PageFrame, NextButton } from "./components/HUD";
import { Eevee, Lapras, Pikachu, Umbreon } from "./components/Sprites";

const Gym1 = () => {
  const cards = [
    { name: "Pikachu", compliment: "Your Electric smile", sprite: <Pikachu size={120} /> },
    { name: "Eevee", compliment: "Your Eyes.", sprite: <Eevee size={120} /> },
    { name: "Lapras", compliment: "Your hairs", sprite: <Lapras size={120} /> },
    { name: "Umbreon", compliment: "YOU", sprite: <Umbreon size={120} /> },
  ];

  return (
    <PageFrame bg="midnight" testId="gym1-page">
      <HUD />

      <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-10 pt-28 pb-24">
        <div
          className="chapter-num mb-6 text-center"
          style={{ color: "#f04a4a", fontSize: "clamp(1rem, 2.2vw, 1.4rem)" }}
        >
          CHAPTER 02 · THINGS I LOVE ABOUT YOU
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {cards.map((card, i) => (
            <motion.div
              key={i}
              className="flip-card"
              initial={{ rotateY: 0 }}
              whileHover={{ rotateY: 180 }}
              transition={{ duration: 0.8 }}
            >
              <div className="flip-card-inner">
                <div className="flip-card-front bg-[color:var(--cream)] p-6 shadow-lg flex items-center justify-center">
                  {card.sprite}
                </div>
                <div className="flip-card-back bg-[color:var(--poke-red)] p-6 shadow-lg flex items-center justify-center">
                  <span className="font-serif-ed italic text-2xl text-[color:var(--gold)]" style={{ transform: "rotateY(180deg)" }}>
                    {card.compliment}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 flex justify-start">
          <div style={{ color: "#ffcf3f" }}>
            <NextButton to="/memory-forest" testId="gym1-next-btn" label="▸ CONTINUE THE JOURNEY" variant="heart" />
          </div>
        </div>
      </div>
    </PageFrame>
  );
};

export default Gym1;