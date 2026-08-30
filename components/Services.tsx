"use client";

import { motion } from "framer-motion";
import {
  FaCode,
  FaPaintBrush,
  FaServer,
  FaDatabase,
} from "react-icons/fa";

const services = [
  {
    icon: FaCode,
    title: "Web Development",
    description:
      "Building responsive web applications using React, JavaScript, HTML, CSS and PHP.",
  },
  {
    icon: FaServer,
    title: "Backend Development",
    description:
      "Developing server-side applications and REST APIs using PHP and Spring Boot.",
  },
  {
    icon: FaDatabase,
    title: "Database Management",
    description:
      "Designing and managing databases using MySQL, PostgreSQL and phpMyAdmin.",
  },
  {
    icon: FaPaintBrush,
    title: "IT Support",
    description:
      "Providing technical support including system debugging, software installation and hardware maintenance.",
  },
];

export default function WhatIDo() {
  return (
    <section
      id="services"
      className="relative min-h-[900px] overflow-hidden bg-[#020812] sm:min-h-[650px] md:min-h-[410px]"
    >

      {/* =====================================
          BACKGROUND
      ===================================== */}

      <motion.div
        className="absolute inset-0 bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/images/what-i-do-bg.png')",
          backgroundSize: "cover",
        }}
        animate={{
          scale: [1, 1.01, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Very light overlay */}
      <div className="absolute inset-0 bg-black/5" />

      {/* =====================================
          SMALL ATMOSPHERIC GLOW
      ===================================== */}

      <motion.div
        className="absolute left-[35%] top-[20%] h-40 w-40 rounded-full bg-cyan-400/10 blur-[80px]"
        animate={{
          opacity: [0.2, 0.45, 0.2],
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* =====================================
          PARTICLES
      ===================================== */}

      <motion.span
        className="absolute left-[8%] top-[48%] h-1 w-1 rounded-full bg-cyan-300 shadow-[0_0_12px_rgba(34,211,238,1)]"
        animate={{
          y: [0, -18, 0],
          opacity: [0.2, 1, 0.2],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
        }}
      />

      <motion.span
        className="absolute left-[48%] top-[30%] h-1 w-1 rounded-full bg-cyan-300 shadow-[0_0_12px_rgba(34,211,238,1)]"
        animate={{
          y: [0, 15, 0],
          opacity: [0.2, 1, 0.2],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
        }}
      />

      {/* =====================================
          CONTENT
      ===================================== */}

      <div className="relative z-10 mx-auto flex min-h-full max-w-[1250px] flex-col justify-center px-6 py-10 md:px-8">

        {/* ===================================
            TITLE
        =================================== */}

        <motion.div
          initial={{ opacity: 0, x: -25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-5"
        >
          <h2 className="text-[26px] font-bold leading-none tracking-tight text-white md:text-[29px]">
            WHAT{" "}
            <span className="text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]">
              I DO
            </span>

            <motion.span
              className="ml-2 inline-block text-cyan-300"
              animate={{
                rotate: [0, 15, -15, 0],
                scale: [1, 1.15, 1],
              }}
              transition={{
                duration: 2.2,
                repeat: Infinity,
              }}
            >
              ✦
            </motion.span>
          </h2>

          <div className="mt-3 h-[2px] w-[65px] bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.9)]" />
        </motion.div>

        {/* ===================================
            CARDS
        =================================== */}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4 md:gap-4">

          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.title}
                initial={{
                  opacity: 0,
                  y: 25,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                  amount: 0.3,
                }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.12,
                }}
                whileHover={{
                  y: -5,
                }}
                className="group relative"
              >

                {/* Neon glow */}

                <div
                  className="
                    absolute
                    -inset-[1px]
                    rounded-lg
                    bg-cyan-400/0
                    blur-md
                    transition-all
                    duration-300
                    group-hover:bg-cyan-400/20
                  "
                />

                {/* CARD */}

                <div
                  className="
                    relative
                    min-h-[175px] md:min-h-[190px]
                    rounded-lg
                    border
                    border-cyan-400/40
                    bg-[#03121c]/65
                    px-4
                    py-4
                    backdrop-blur-[3px]
                    transition-all
                    duration-300
                    group-hover:border-cyan-300
                    group-hover:shadow-[0_0_22px_rgba(34,211,238,0.22)]
                  "
                >

                  {/* ICON */}

                  <motion.div
                    whileHover={{
                      scale: 1.1,
                    }}
                    className="
                      mb-3
                      flex
                      h-11
                      w-11
                      items-center
                      justify-center
                      rounded-lg
                      border
                      border-cyan-400/50
                      bg-cyan-400/5
                      text-xl
                      text-cyan-300
                      shadow-[0_0_12px_rgba(34,211,238,0.12)]
                      transition-all
                      duration-300
                      group-hover:shadow-[0_0_20px_rgba(34,211,238,0.35)]
                    "
                  >
                    <Icon />
                  </motion.div>

                  {/* TITLE */}

                  <h3 className="mb-2 text-[14px] font-semibold text-white md:text-[15px]">
                    {service.title}
                  </h3>

                  {/* DESCRIPTION */}

                  <p className="max-w-full text-[11px] leading-[1.55] text-white/55 md:text-xs">
                    {service.description}
                  </p>

                  {/* Small glowing dot */}

                  <motion.span
                    className="
                      absolute
                      bottom-4
                      right-4
                      h-1
                      w-1
                      rounded-full
                      bg-cyan-300
                    "
                    animate={{
                      opacity: [0.2, 1, 0.2],
                      boxShadow: [
                        "0 0 3px rgba(34,211,238,0.3)",
                        "0 0 12px rgba(34,211,238,1)",
                        "0 0 3px rgba(34,211,238,0.3)",
                      ],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                    }}
                  />

                </div>
              </motion.div>
            );
          })}

        </div>
      </div>
    </section>
  );
}