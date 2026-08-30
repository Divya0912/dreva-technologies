"use client";

import { motion } from "framer-motion";

import {
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaReact,
  FaGitAlt,
  FaCode,
  FaServer,
  FaDatabase,
} from "react-icons/fa";

const technologies = [
  {
    name: "HTML5",
    icon: FaHtml5,
    color: "text-orange-500",
  },
  {
    name: "CSS3",
    icon: FaCss3Alt,
    color: "text-blue-500",
  },
  {
    name: "JavaScript",
    icon: FaJsSquare,
    color: "text-yellow-400",
  },
  {
    name: "React",
    icon: FaReact,
    color: "text-cyan-400",
  },
  {
    name: "PHP",
    icon: FaCode,
    color: "text-indigo-400",
  },
  {
    name: "Spring Boot",
    icon: FaServer,
    color: "text-green-400",
  },
  {
    name: "MySQL",
    icon: FaDatabase,
    color: "text-blue-400",
  },
  {
    name: "PostgreSQL",
    icon: FaDatabase,
    color: "text-sky-400",
  },
  {
    name: "Git & GitHub",
    icon: FaGitAlt,
    color: "text-orange-500",
  },
  {
    name: "VS Code",
    icon: FaCode,
    color: "text-blue-400",
  },
];

export default function TechStack() {
  return (
    <section
      id="technologies"
      className="relative min-h-[250px] overflow-hidden bg-[#030405]"
    >
      {/* =========================================
          YOUR TECH STACK BACKGROUND
      ========================================= */}

      <motion.div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/images/tech-stack-bg.png')",
        }}
        animate={{
          scale: [1, 1.015, 1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Very subtle overlay */}
      <div className="absolute inset-0 bg-black/10" />

      {/* =========================================
          CONTENT
      ========================================= */}

      <div className="relative z-10 mx-auto flex min-h-[250px] max-w-7xl items-center px-5 py-10 sm:px-6 md:px-10 md:py-8">

        <div className="flex w-full flex-col items-center gap-8 md:flex-row md:items-center lg:gap-10">

          {/* =====================================
              LEFT TITLE
          ===================================== */}

          <motion.div
            initial={{
              opacity: 0,
              x: -35,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
              amount: 0.3,
            }}
            transition={{
              duration: 0.8,
            }}
            className="w-full shrink-0 text-center md:w-[175px] md:text-left"
          >
            <h2 className="text-2xl font-bold leading-tight tracking-tight text-white md:text-3xl">
              MY TECH
            </h2>

            <h3
              className="text-2xl font-bold leading-tight md:text-3xl"
              style={{
                color: "#f5b82e",
                textShadow:
                  "0 0 10px rgba(245,184,46,0.35)",
              }}
            >
              STACK
            </h3>

            {/* Decorative line */}

            <div className="mt-4 flex items-center gap-2">
              <motion.div
                initial={{
                  width: 0,
                }}
                whileInView={{
                  width: 75,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  delay: 0.4,
                  duration: 0.7,
                }}
                className="h-[2px] bg-yellow-500/70"
              />

              <span className="h-[2px] w-3 bg-yellow-500/30" />
            </div>
          </motion.div>

          {/* =====================================
              TECHNOLOGIES
          ===================================== */}

          <div className="grid flex-1 grid-cols-2 gap-x-5 gap-y-6 sm:grid-cols-3 md:grid-cols-10 md:gap-x-4 md:gap-y-5">

            {technologies.map((tech, index) => {
              const Icon = tech.icon;

              return (
                <motion.div
                  key={tech.name}
                  initial={{
                    opacity: 0,
                    y: 20,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{
                    once: true,
                    amount: 0.2,
                  }}
                  transition={{
                    delay: index * 0.06,
                    duration: 0.55,
                  }}
                  whileHover={{
                    y: -6,
                    scale: 1.06,
                  }}
                  className="group flex flex-col items-center"
                >

                  {/* ICON BOX */}

                  <motion.div
                    animate={{
                      y: [0, -2, 0],
                    }}
                    transition={{
                      duration: 3 + index * 0.15,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="relative flex h-14 w-14 items-center justify-center rounded-lg border border-yellow-500/30 bg-black/35 backdrop-blur-sm transition-all duration-300 group-hover:border-yellow-400/80 group-hover:bg-yellow-500/5 sm:h-16 sm:w-16 md:h-14 md:w-14"
                  >

                    {/* Neon glow */}

                    <div className="pointer-events-none absolute inset-0 rounded-lg opacity-0 shadow-[0_0_20px_rgba(245,184,46,0.35)] transition-opacity duration-300 group-hover:opacity-100" />

                    <Icon
                      className={`relative z-10 text-[28px] sm:text-[30px] ${tech.color}`}
                    />
                  </motion.div>

                  {/* NAME */}

                  <span className="mt-2 text-center text-[10px] font-medium leading-tight text-white/75 transition-colors duration-300 group-hover:text-white">
                    {tech.name}
                  </span>

                </motion.div>
              );
            })}

          </div>
        </div>
      </div>

      {/* =========================================
          GOLD ATMOSPHERIC GLOW
      ========================================= */}

      <motion.div
        className="pointer-events-none absolute bottom-[-100px] left-1/2 h-[180px] w-[500px] -translate-x-1/2 rounded-full bg-yellow-500/5 blur-[100px]"
        animate={{
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </section>
  );
}