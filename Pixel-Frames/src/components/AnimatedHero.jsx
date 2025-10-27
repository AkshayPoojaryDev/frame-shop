import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function AnimatedHero() {
  const nav = useNavigate();

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center bg-gradient-to-br from-indigo-700 via-purple-600 to-pink-500 overflow-hidden text-white">
      {/* Background gradient accents */}
      <motion.div
        className="absolute top-[-10rem] left-[-10rem] w-[30rem] h-[30rem] bg-white/10 rounded-full blur-3xl"
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 6, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-[-10rem] right-[-10rem] w-[28rem] h-[28rem] bg-pink-400/20 rounded-full blur-3xl"
        animate={{ scale: [1.2, 1, 1.2] }}
        transition={{ duration: 7, repeat: Infinity }}
      />

      {/* Layout grid */}
      <div className="relative z-10 max-w-7xl w-full px-8 grid grid-cols-1 md:grid-cols-2 items-center gap-10">
        {/* Left - Text Content */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center md:text-left"
        >
          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
            <span className="block">Frame Your</span>
            <span className="block text-yellow-300">Memories</span>
            <span className="block">With Style</span>
          </h1>

          <p className="mt-5 text-gray-200 text-lg max-w-md mx-auto md:mx-0">
            Upload your photo, preview live, and get a handcrafted frame
            delivered to your door — fast, safe, and beautiful.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => nav("/frames")}
              className="bg-white text-indigo-700 font-semibold px-6 py-3 rounded-md shadow-lg"
            >
              Start Framing
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => nav("/profile")}
              className="border border-white/80 px-6 py-3 rounded-md text-white font-medium"
            >
              Sign In
            </motion.button>
          </div>
        </motion.div>

        {/* Right - Dynamic 3D Frame Stack */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
          className="relative flex justify-center md:justify-end"
        >
          <div className="relative w-[320px] h-[420px]">
            {/* Glowing circle */}
            <motion.div
              className="absolute inset-0 rounded-full blur-3xl bg-gradient-to-tr from-yellow-400/30 to-pink-500/40"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 6, repeat: Infinity }}
            />

            {/* Floating frames */}
            {["/assets/frame-wood.png", "/assets/frame-metal.png", "/assets/frame-wood.png"].map(
              (src, i) => (
                <motion.img
                  key={i}
                  src={src}
                  alt="frame"
                  className={`absolute w-[260px] h-[360px] object-cover rounded-lg border-4 border-white shadow-2xl ${
                    i === 0
                      ? "z-30 rotate-2 top-0 left-4"
                      : i === 1
                      ? "z-20 -rotate-3 top-6 left-10 opacity-80"
                      : "z-10 rotate-6 top-12 left-16 opacity-60"
                  }`}
                  animate={{
                    y: [0, -10, 0],
                    rotate: [i * 3, i * 3 + 2, i * 3],
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 5 + i,
                    ease: "easeInOut",
                  }}
                />
              )
            )}
          </div>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-center text-gray-200"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <div className="border border-gray-200 w-5 h-8 rounded-full flex items-start justify-center mx-auto p-1">
          <div className="w-1 h-2 bg-gray-200 rounded-full"></div>
        </div>
        <p className="text-xs mt-2 tracking-widest">SCROLL</p>
      </motion.div>
    </section>
  );
}
