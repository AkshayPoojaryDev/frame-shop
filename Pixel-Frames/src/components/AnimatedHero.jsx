import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function AnimatedHero() {
  const nav = useNavigate();
  const [hovered, setHovered] = useState(false);

  return (
    <section className="relative flex flex-col md:flex-row items-center justify-center md:justify-between min-h-[90vh] px-6 md:px-12 bg-gradient-to-b md:bg-gradient-to-r from-indigo-700 via-purple-600 to-pink-500 text-white overflow-hidden">
      {/* background accents */}
      <motion.div
        className="absolute -top-32 left-1/2 -translate-x-1/2 w-72 h-72 md:w-96 md:h-96 bg-white/10 rounded-full blur-3xl"
        animate={{ scale: [1, 1.15, 1], opacity: [0.6, 0.9, 0.6] }}
        transition={{ duration: 6, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-[-8rem] right-[-6rem] w-80 h-80 md:w-[28rem] md:h-[28rem] bg-pink-400/20 rounded-full blur-3xl"
        animate={{ scale: [1.1, 0.9, 1.1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 8, repeat: Infinity }}
      />

      {/* LEFT TEXT */}
      <div className="relative z-10 w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left mt-20 md:mt-0">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight"
        >
          Frame Your <span className="text-yellow-300">Memories</span>
          <br className="hidden sm:block" /> With Style
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-4 text-gray-200 text-base sm:text-lg max-w-md"
        >
          Upload your photo, preview it live, and get a handcrafted frame delivered fast.
        </motion.p>

        <div className="mt-8 flex gap-4 flex-wrap justify-center md:justify-start">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => nav("/frames")}
            className="bg-white text-indigo-700 font-semibold px-6 py-3 rounded-full shadow-md text-sm sm:text-base active:opacity-90"
          >
            Start Framing
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => nav("/profile")}
            className="border border-white/80 text-white font-medium px-6 py-3 rounded-full text-sm sm:text-base active:opacity-90"
          >
            Sign In
          </motion.button>
        </div>
      </div>

      {/* RIGHT FRAMES */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="relative w-full md:w-1/2 flex justify-center md:justify-end mt-10 md:mt-0"
      >
        <div
          className="relative w-56 h-72 sm:w-64 sm:h-80 md:w-80 md:h-[420px] cursor-pointer"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          {[
            {
              src: "/assets/Frame1.jpg",
              base: { rotate: 2, x: 0, y: 0, scale: 1 },
              hover: { x: -120, y: -20, rotate: -8, scale: 1.05 },
            },
            {
              src: "/assets/Frame2.webp",
              base: { rotate: -3, x: 3, y: 3, scale: 1 },
              hover: { x: 0, y: 0, rotate: 0, scale: 1.08 },
            },
            {
              src: "/assets/Frame3.webp",
              base: { rotate: 4, x: 5, y: 5, scale: 1 },
              hover: { x: 120, y: 20, rotate: 8, scale: 1.05 },
            },
          ].map((frame, i) => (
            <motion.img
              key={i}
              src={frame.src}
              alt="frame"
              className="absolute object-cover rounded-lg border-4 border-white shadow-2xl w-full h-full"
              animate={{
                rotate: hovered ? frame.hover.rotate : frame.base.rotate,
                x: hovered ? frame.hover.x : frame.base.x,
                y: hovered ? frame.hover.y : frame.base.y,
                scale: hovered ? frame.hover.scale : frame.base.scale,
                zIndex: 30 - i,
              }}
              transition={{
                type: "spring",
                stiffness: 120,
                damping: 10,
              }}
            />
          ))}
        </div>
      </motion.div>

      {/* SCROLL INDICATOR */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-gray-200 flex flex-col items-center"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <div className="border border-gray-200 w-5 h-8 rounded-full flex items-start justify-center p-1">
          <div className="w-1 h-2 bg-gray-200 rounded-full" />
        </div>
        <p className="text-[10px] mt-1 tracking-widest">SCROLL</p>
      </motion.div>
    </section>
  );
}
