"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaHome,
  FaUser,
  FaCode,
  FaBriefcase,
  FaFolderOpen,
  FaComments,
  FaEnvelope,
  FaGithub,
  FaLinkedinIn,
} from "react-icons/fa";

const items = [
  {
    label: "HOME",
    icon: FaHome,
    id: "home",
  },
  {
    label: "ABOUT",
    icon: FaUser,
    id: "about",
  },
  {
    label: "SKILLS",
    icon: FaCode,
    id: "technologies",
  },
  {
    label: "JOURNEY",
    icon: FaBriefcase,
    id: "journey",
  },
  {
    label: "PROJECTS",
    icon: FaFolderOpen,
    id: "projects",
  },
  {
    label: "WALL",
    icon: FaComments,
    id: "thoughts",
  },
  {
    label: "CONTACT",
    icon: FaEnvelope,
    id: "contact",
  },
];

export default function Navbar() {
  const [activeId, setActiveId] = useState("home");

  const scrollTo = (id: string) => {
    setActiveId(id);

    const element = document.getElementById(id);

    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <motion.aside
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="fixed left-3 top-3 z-50 hidden h-[calc(100vh-24px)] w-[76px] flex-col items-center rounded-2xl border border-white/10 bg-black/40 py-5 backdrop-blur-2xl md:flex"
    >
      {/* Logo */}

      <button
        onClick={() => scrollTo("home")}
        className="mb-7 flex items-center justify-center"
      >
        <img
          src="/images/dreva-logo.png"
          alt="Drevia Technologies"
          className="h-auto w-[58px] object-contain"
        />
      </button>

      {/* Navigation */}

      <div className="flex flex-1 flex-col items-center gap-2">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = activeId === item.id;

          return (
            <motion.button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              whileHover={{
                scale: 1.08,
                y: -2,
              }}
              whileTap={{
                scale: 0.95,
              }}
              className={`group relative flex w-[64px] flex-col items-center gap-1 rounded-xl px-2 py-2 text-[8px] transition-all duration-300 ${
                isActive
                  ? "bg-gradient-to-r from-purple-700/80 to-pink-600/60 text-white shadow-[0_0_20px_rgba(168,85,247,0.35)]"
                  : "text-white/45 hover:text-white"
              }`}
            >
              <Icon className="text-[13px]" />

              <span>{item.label}</span>

              {/* Hover glow */}
              <span className="absolute inset-0 -z-10 rounded-xl bg-purple-500/20 opacity-0 blur-xl transition group-hover:opacity-100" />
            </motion.button>
          );
        })}
      </div>

      {/* Social */}

      <div className="flex flex-col items-center gap-4 border-t border-white/10 pt-4">
        {/* GitHub */}
        <a
          href="https://github.com/Divya0912"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className="text-white/40 transition hover:text-white"
        >
          <FaGithub />
        </a>

        {/* LinkedIn */}
        <a
          href="https://www.linkedin.com/in/divya-sri-ramesh-797096222"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="text-white/40 transition hover:text-cyan-400"
        >
          <FaLinkedinIn />
        </a>

        {/* Email */}
        <a
          href="mailto:dreavia050202@gmail.com"
          aria-label="Email"
          className="text-white/40 transition hover:text-pink-400"
        >
          <FaEnvelope />
        </a>
      </div>
    </motion.aside>
  );
}