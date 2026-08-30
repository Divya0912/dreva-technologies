"use client";

import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedinIn,
  FaEnvelope,
  FaReact,
} from "react-icons/fa";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-[#03010b]"
    >

      {/* =========================================
          HERO BACKGROUND IMAGE
      ========================================= */}

      <motion.div
        className="absolute inset-0 bg-cover bg-[center_top] bg-no-repeat md:bg-center"
        style={{
          backgroundImage: "url('/images/hero-bg.png')",
        }}
        animate={{
          scale: [1, 1.025, 1],
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Dark overlay */}

      <div className="absolute inset-0 bg-black/10" />

      {/* =========================================
          BACKGROUND ATMOSPHERIC EFFECT
      ========================================= */}

      <motion.div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30"
        style={{
          backgroundImage: "url('/images/hero-bg.png')",
        }}
        animate={{
          scale: [1, 1.025, 1],
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* =========================================
          FLOATING PARTICLES
      ========================================= */}

      <motion.span
        className="absolute left-[48%] top-[25%] h-1 w-1 rounded-full bg-cyan-300 shadow-[0_0_15px_rgba(34,211,238,0.9)]"
        animate={{
          y: [0, -30, 0],
          opacity: [0.3, 1, 0.3],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
        }}
      />

      <motion.span
        className="absolute left-[75%] top-[20%] h-1.5 w-1.5 rounded-full bg-pink-400 shadow-[0_0_15px_rgba(236,72,153,0.9)]"
        animate={{
          y: [0, 25, 0],
          x: [0, -15, 0],
          opacity: [0.3, 1, 0.3],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
        }}
      />

      <motion.span
        className="absolute left-[87%] top-[65%] h-1 w-1 rounded-full bg-purple-300 shadow-[0_0_15px_rgba(168,85,247,0.9)]"
        animate={{
          y: [0, -25, 0],
          opacity: [0.2, 1, 0.2],
        }}
        transition={{
          duration: 3.5,
          repeat: Infinity,
        }}
      />

      {/* =========================================
          FLOATING TECHNOLOGY ICONS
      ========================================= */}

      <motion.div
        className="absolute left-[45%] top-[27%] hidden md:block"
        animate={{
          y: [0, -12, 0],
          rotate: [0, 4, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <div className="flex h-14 w-14 items-center justify-center rounded-full border border-cyan-400/40 bg-black/20 text-2xl text-cyan-300 backdrop-blur-md">
          <FaReact />
        </div>
      </motion.div>

      <motion.div
        className="absolute right-[28%] top-[32%] hidden md:block"
        animate={{
          y: [0, 15, 0],
          x: [0, 5, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <div className="flex h-14 w-14 items-center justify-center rounded-full border border-pink-400/40 bg-black/20 text-sm font-bold text-pink-300 backdrop-blur-md">
          {"</>"}
        </div>
      </motion.div>

      <motion.div
        className="absolute left-[40%] top-[58%] hidden md:block"
        animate={{
          y: [0, -10, 0],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-blue-400/40 bg-black/20 text-sm font-bold text-blue-300 backdrop-blur-md">
          TS
        </div>
      </motion.div>

      <motion.div
        className="absolute right-[25%] top-[58%] hidden md:block"
        animate={{
          y: [0, 12, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <div className="rounded-full border border-purple-400/40 bg-black/20 px-5 py-3 text-xs font-medium text-purple-300 backdrop-blur-md">
          Next.js
        </div>
      </motion.div>

      {/* =========================================
          HERO CONTENT
      ========================================= */}

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center px-5 sm:px-6 md:px-12">

        <motion.div
          initial={{
            opacity: 0,
            x: -50,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            duration: 1,
            ease: "easeOut",
          }}
          className="w-full max-w-xl pt-16 sm:pt-10"
        >

          {/* Greeting */}

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-4 text-sm font-medium tracking-wide text-white/70"
          >
            Hello, I'm
          </motion.p>

          {/* Name */}

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.8 }}
            className="text-[42px] font-bold leading-tight tracking-tight text-white sm:text-6xl md:text-7xl"
          >
            Divya{" "}
            <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
              Sri
            </span>
          </motion.h1>

          {/* Profession */}

          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.55 }}
            className="mt-4 text-sm font-semibold tracking-[0.18em] text-fuchsia-400"
          >
            SOFTWARE ENGINEER
          </motion.h2>

          {/* Updated Professional Summary */}

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="mt-5 max-w-md text-sm leading-6 text-white/70 sm:leading-7 md:text-base"
          >
            Software Engineering graduate with hands-on experience in
            full-stack web development, IT support, and data management.
            I build modern, scalable and user-focused digital solutions.
          </motion.p>

          {/* =========================================
              BUTTONS
          ========================================= */}

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="mt-7 flex flex-col gap-3 sm:flex-row sm:gap-4"
          >

            {/* VIEW MY WORK */}

            <motion.a
              href="#projects"
              whileHover={{
                scale: 1.04,
                boxShadow: "0 0 30px rgba(168,85,247,0.35)",
              }}
              whileTap={{
                scale: 0.97,
              }}
              className="w-full rounded-xl bg-gradient-to-r from-purple-500 to-fuchsia-500 px-6 py-3 text-sm font-semibold text-white sm:w-auto"
            >
              View My Work →
            </motion.a>

            {/* DOWNLOAD CV */}

            <motion.a
              href="/Divya-Sri-CV.pdf"
              download="Divya-Sri-CV.pdf"
              whileHover={{
                scale: 1.04,
                borderColor: "rgba(168,85,247,0.7)",
              }}
              whileTap={{
                scale: 0.97,
              }}
              className="w-full rounded-xl border border-purple-400/40 bg-black/20 px-6 py-3 text-sm text-white backdrop-blur-md sm:w-auto"
            >
              Download CV ↓
            </motion.a>

          </motion.div>

          {/* =========================================
              SOCIAL
          ========================================= */}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1 }}
            className="mt-7 flex items-center gap-4 pb-8 sm:mt-8"
          >

            <span className="text-xs text-white/50">
              Let's connect
            </span>

            <div className="h-px w-12 bg-white/20" />

            {/* GitHub */}

            <a
              href="https://github.com/Divya0912"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-black/20 text-white/60 transition hover:border-purple-400/50 hover:text-purple-300"
            >
              <FaGithub />
            </a>

            {/* LinkedIn */}

            <a
              href="https://www.linkedin.com/in/divya-sri-ramesh-797096222"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-black/20 text-white/60 transition hover:border-cyan-400/50 hover:text-cyan-300"
            >
              <FaLinkedinIn />
            </a>

            {/* Email */}

            <a
              href="mailto:drevia050202@gmail.com"
              aria-label="Email"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-black/20 text-white/60 transition hover:border-pink-400/50 hover:text-pink-300"
            >
              <FaEnvelope />
            </a>

          </motion.div>

        </motion.div>

      </div>

      {/* Bottom fade */}

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#03010b] to-transparent" />

    </section>
  );
}