import React, { useState } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function AnimatedHero() {
  const nav = useNavigate();
  const [hovered, setHovered] = useState(false);

  // Parallax 3D motion tracking
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-100, 100], [10, -10]);
  const rotateY = useTransform(x, [-100, 100], [-10, 10]);

  function handleMouseMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const offsetX = e.clientX - rect.left - rect.width / 2;
    const offsetY = e.clientY - rect.top - rect.height / 2;
    x.set(offsetX);
    y.set(offsetY);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <section className="relative flex flex-col md:flex-row items-center justify-center md:justify-between min-h-[90vh] px-6 md:px-12 bg-gray-50 text-gray-900 overflow-hidden">
      {/* background subtle blobs */}
      <motion.div
        className="absolute -top-32 left-1/2 -translate-x-1/2 w-96 h-96 bg-indigo-100/50 rounded-full blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-pink-100/30 rounded-full blur-3xl"
        animate={{ scale: [1.1, 0.9, 1.1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      {/* TEXT SIDE */}
      <div className="relative z-10 w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left mt-20 md:mt-0">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-5xl sm:text-6xl lg:text-7xl font-serif font-bold leading-tight text-gray-900"
        >
          Frame Your <br className="hidden sm:block" /> <span className="text-indigo-600 italic">Memories.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-6 text-gray-600 text-lg max-w-md leading-relaxed"
        >
          Premium custom framing, handcrafted to preserve your most cherished moments. Upload, preview, and order in minutes.
        </motion.p>

        <div className="mt-10 flex gap-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => nav("/frames")}
            className="btn-pill bg-gray-900 text-white shadow-lg hover:bg-black hover:shadow-xl"
          >
            Start Framing
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => nav("/frames")}
            className="btn-pill bg-white text-gray-900 border border-gray-200 shadow-sm hover:border-gray-400"
          >
            Explore Collection
          </motion.button>
        </div>
      </div>

      {/* RIGHT FRAMES with 3D hover */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="relative w-full md:w-1/2 flex justify-center md:justify-end mt-16 md:mt-0"
      >
        <motion.div
          className="relative w-64 h-80 md:w-96 md:h-[500px] cursor-pointer perspective-1000"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => {
            setHovered(false);
            handleMouseLeave();
          }}
          onMouseMove={handleMouseMove}
          style={{ rotateX, rotateY }}
        >
          {[
            {
              src: "/assets/Frame1.jpg",
              base: { rotate: 2, x: 0, y: 0, z: 0 },
              hover: { x: -120, y: -20, z: 50, rotate: -8 },
            },
            {
              src: "/assets/Frame2.webp",
              base: { rotate: -3, x: 3, y: 3, z: 0 },
              hover: { x: 0, y: 0, z: 80, rotate: 0 },
            },
            {
              src: "/assets/Frame3.webp",
              base: { rotate: 4, x: 5, y: 5, z: 0 },
              hover: { x: 120, y: 20, z: 50, rotate: 8 },
            },
          ].map((frame, i) => (
            <motion.img
              key={i}
              src={frame.src}
              alt={`frame-${i + 1}`}
              className="absolute object-cover rounded-lg shadow-2xl w-full h-full will-change-transform border-8 border-white"
              animate={{
                rotate: hovered ? frame.hover.rotate : frame.base.rotate,
                x: hovered ? frame.hover.x : frame.base.x,
                y: hovered ? frame.hover.y : frame.base.y,
                scale: hovered ? 1.05 : 1,
                zIndex: 30 - i,
              }}
              transition={{
                type: "spring",
                stiffness: 120,
                damping: 12,
              }}
            />
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
