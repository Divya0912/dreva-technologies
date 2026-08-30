"use client";

import { motion } from "framer-motion";
import {
  FaCode,
  FaLightbulb,
  FaUsers,
  FaRocket,
} from "react-icons/fa";

const aboutCards = [
  {
    icon: FaCode,
    title: "Full-Stack Developer",
    text: "Building responsive web applications using React, JavaScript, PHP and SQL databases.",
  },
  {
    icon: FaLightbulb,
    title: "Problem Solver",
    text: "Turning real-world requirements into practical and efficient software solutions.",
  },
  {
    icon: FaUsers,
    title: "IT Support",
    text: "Experienced in hardware maintenance, network configuration, software installation and system debugging.",
  },
  {
    icon: FaRocket,
    title: "Continuous Learner",
    text: "Always improving my technical skills and exploring new technologies and development tools.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative min-h-screen overflow-hidden bg-[#050008]"
    >
      {/* =====================================
          ABOUT BACKGROUND
      ===================================== */}

      <motion.div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/images/about-bg.png')",
        }}
        animate={{
          scale: [1, 1.02, 1],
        }}
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Dark transparent overlay */}
      <div className="absolute inset-0 bg-[#050008]/20" />

      {/* =====================================
          PINK ATMOSPHERIC GLOW
      ===================================== */}

      <motion.div
        className="absolute left-[25%] top-[35%] h-[400px] w-[400px] rounded-full bg-pink-600/10 blur-[130px]"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.25, 0.5, 0.25],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* =====================================
          FLOATING PARTICLES
      ===================================== */}

      <motion.span
        className="absolute left-[18%] top-[30%] h-1 w-1 rounded-full bg-pink-400 shadow-[0_0_15px_rgba(244,63,94,0.9)]"
        animate={{
          y: [0, -25, 0],
          opacity: [0.2, 1, 0.2],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
        }}
      />

      <motion.span
        className="absolute left-[46%] top-[20%] h-1 w-1 rounded-full bg-fuchsia-400 shadow-[0_0_15px_rgba(217,70,239,0.9)]"
        animate={{
          y: [0, 20, 0],
          opacity: [0.2, 1, 0.2],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
        }}
      />

      <motion.span
        className="absolute right-[18%] top-[25%] h-1 w-1 rounded-full bg-pink-300 shadow-[0_0_15px_rgba(244,114,182,0.9)]"
        animate={{
          y: [0, -20, 0],
          x: [0, 10, 0],
          opacity: [0.2, 1, 0.2],
        }}
        transition={{
          duration: 4.5,
          repeat: Infinity,
        }}
      />

      {/* =====================================
          MAIN CONTENT
      ===================================== */}

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center px-5 py-20 sm:px-6 md:px-12">

        <div className="grid w-full items-center gap-8 sm:gap-10 lg:grid-cols-[0.95fr_1.45fr] lg:gap-12">

          {/* =====================================
              LEFT SIDE
          ===================================== */}

          <motion.div
            initial={{
              opacity: 0,
              x: -60,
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
              duration: 1,
              ease: "easeOut",
            }}
            className="w-full max-w-md"
          >

            {/* TITLE */}

            <motion.div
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
              }}
              transition={{
                duration: 0.8,
              }}
            >
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">

                ABOUT{" "}

                <span
                  className="font-[cursive] font-normal italic text-pink-400"
                  style={{
                    textShadow:
                      "0 0 10px rgba(244,63,94,0.8), 0 0 25px rgba(236,72,153,0.5)",
                  }}
                >
                  Me
                </span>

                <span className="ml-2 text-pink-400">+</span>
              </h2>

              {/* Neon underline */}

              <motion.div
                initial={{
                  width: 0,
                }}
                whileInView={{
                  width: 65,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  delay: 0.4,
                  duration: 0.7,
                }}
                className="mt-4 h-[3px] rounded-full bg-gradient-to-r from-pink-500 to-fuchsia-400 shadow-[0_0_15px_rgba(236,72,153,0.9)]"
              />
            </motion.div>

            {/* DESCRIPTION */}

            <motion.p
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
              }}
              transition={{
                delay: 0.3,
                duration: 0.8,
              }}
              className="mt-6 max-w-sm text-sm leading-6 text-white/75 sm:mt-8 sm:leading-7 md:text-base"
            >
              I’m a detail-oriented Software Engineering graduate with hands-on
              experience in full-stack web development, IT support, and data
              management. I enjoy building practical, user-focused applications
              and solving real-world problems through technology.
            </motion.p>

            {/* BUTTON */}

            <motion.a
              href="#contact"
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
              }}
              transition={{
                delay: 0.5,
                duration: 0.8,
              }}
              whileHover={{
                scale: 1.04,
                boxShadow:
                  "0 0 25px rgba(236,72,153,0.45)",
              }}
              whileTap={{
                scale: 0.97,
              }}
              className="mt-6 inline-flex w-full max-w-[230px] items-center justify-center gap-4 rounded-xl border border-pink-500/70 bg-pink-950/20 px-5 py-3 text-sm font-medium text-white backdrop-blur-md transition sm:mt-7 sm:w-auto sm:max-w-none sm:px-6"
            >
              Know More About Me

              <span className="text-lg text-pink-400">
                →
              </span>
            </motion.a>

          </motion.div>

          {/* =====================================
              RIGHT SIDE — 4 CARDS
          ===================================== */}

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

            {aboutCards.map((card, index) => {
              const Icon = card.icon;

              return (
                <motion.div
                  key={card.title}
                  initial={{
                    opacity: 0,
                    y: 35,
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
                    delay: 0.15 * index,
                    duration: 0.7,
                    ease: "easeOut",
                  }}
                  whileHover={{
                    y: -6,
                    scale: 1.015,
                    boxShadow:
                      "0 0 30px rgba(236,72,153,0.18)",
                  }}
                  className="group relative min-h-[105px] overflow-hidden rounded-xl border border-pink-500/35 bg-[#10030d]/55 p-4 backdrop-blur-md transition-all duration-300 sm:p-5"
                >

                  {/* Neon border glow */}

                  <div className="pointer-events-none absolute inset-0 rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <div className="absolute inset-0 rounded-xl border border-pink-400/60 shadow-[inset_0_0_20px_rgba(236,72,153,0.08)]" />
                  </div>

                  <div className="flex items-start gap-3 sm:gap-5">

                    {/* ICON */}

                    <motion.div
                      animate={{
                        y: [0, -3, 0],
                      }}
                      transition={{
                        duration: 3 + index,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-xl text-pink-400"
                      style={{
                        filter:
                          "drop-shadow(0 0 8px rgba(244,63,94,0.8))",
                      }}
                    >
                      <Icon />
                    </motion.div>

                    {/* TEXT */}

                    <div>
                      <h3 className="text-sm font-semibold text-white md:text-base">
                        {card.title}
                      </h3>

                      <p className="mt-1.5 text-xs leading-5 text-white/55 md:mt-2 md:text-[13px]">
                        {card.text}
                      </p>
                    </div>

                  </div>

                </motion.div>
              );
            })}

          </div>

        </div>
      </div>

      {/* =====================================
          BOTTOM FADE
      ===================================== */}

      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#050008] to-transparent" />

    </section>
  );
}