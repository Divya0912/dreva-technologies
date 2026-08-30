"use client";

import { motion } from "framer-motion";
import {
  FaReact,
  FaJsSquare,
  FaHtml5,
  FaCss3Alt,
  FaPhp,
  FaGitAlt,
} from "react-icons/fa";

import {
  SiNextdotjs,
  SiMysql,
  SiPostgresql,
  SiSpringboot,
  SiTailwindcss,
  SiGithub,
} from "react-icons/si";

const skills = [
  { name: "React", icon: FaReact },
  { name: "JavaScript", icon: FaJsSquare },
  { name: "HTML", icon: FaHtml5 },
  { name: "CSS", icon: FaCss3Alt },
  { name: "PHP", icon: FaPhp },
  { name: "Next.js", icon: SiNextdotjs },
  { name: "MySQL", icon: SiMysql },
  { name: "PostgreSQL", icon: SiPostgresql },
  { name: "Spring Boot", icon: SiSpringboot },
  { name: "Tailwind", icon: SiTailwindcss },
  { name: "Git", icon: FaGitAlt },
  { name: "GitHub", icon: SiGithub },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative min-h-screen overflow-hidden bg-[#11142f] px-6 py-32"
    >
      {/* DREAMY GLOW */}

      <div className="absolute left-[-120px] top-20 h-[400px] w-[400px] rounded-full bg-purple-500/20 blur-[120px]" />

      <div className="absolute right-[-120px] bottom-20 h-[400px] w-[400px] rounded-full bg-blue-500/20 blur-[120px]" />

      {/* STARS */}

      <div className="absolute left-[12%] top-[15%] text-2xl text-white/70">
        ✦
      </div>

      <div className="absolute right-[15%] top-[20%] text-xl text-purple-200">
        ✧
      </div>

      <div className="absolute left-[25%] bottom-[18%] text-lg text-white/50">
        ⋆
      </div>

      <div className="absolute right-[30%] bottom-[25%] text-2xl text-white/60">
        ✦
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">

        {/* HEADING */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-sm uppercase tracking-[0.4em] text-purple-300">
            My Universe
          </p>

          <h2 className="mt-4 text-5xl font-bold text-white md:text-7xl">
            Technologies
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-white/50">
            The tools and technologies I use to turn ideas into digital
            experiences.
          </p>
        </motion.div>

        {/* CENTER VISUAL */}

        <div className="relative mx-auto mt-20 flex min-h-[520px] max-w-5xl items-center justify-center">

          {/* CLOUD LEFT */}

          <motion.div
            animate={{ x: [0, 15, 0] }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute left-0 top-10 hidden text-7xl opacity-40 md:block"
          >
            ☁️
          </motion.div>

          {/* CLOUD RIGHT */}

          <motion.div
            animate={{ x: [0, -15, 0] }}
            transition={{
              duration: 7,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute right-0 bottom-20 hidden text-8xl opacity-30 md:block"
          >
            ☁️
          </motion.div>

          {/* BIG ORBIT */}

          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: 30,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute h-[430px] w-[430px] rounded-full border border-purple-300/20"
          />

          <motion.div
            animate={{ rotate: -360 }}
            transition={{
              duration: 22,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute h-[330px] w-[330px] rounded-full border border-blue-300/20"
          />

          {/* CENTER GLASS */}

          <div className="relative z-20 flex h-56 w-56 flex-col items-center justify-center rounded-full border border-white/20 bg-white/[0.08] shadow-[0_0_100px_rgba(139,92,246,0.35)] backdrop-blur-xl">

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="text-6xl"
            >
              💻
            </motion.div>

            <p className="mt-4 text-lg font-semibold text-white">
              Code & Create
            </p>

            <p className="mt-1 text-xs text-white/40">
              Software Engineering
            </p>

          </div>

          {/* FLOATING TECHNOLOGIES */}

          {skills.map((skill, index) => {
            const Icon = skill.icon;

            const positions = [
              "left-[8%] top-[20%]",
              "left-[24%] top-[5%]",
              "right-[22%] top-[4%]",
              "right-[5%] top-[22%]",
              "left-[3%] top-[50%]",
              "right-[4%] top-[52%]",
              "left-[17%] bottom-[5%]",
              "left-[37%] bottom-0",
              "right-[37%] bottom-0",
              "right-[17%] bottom-[5%]",
              "left-[8%] bottom-[25%]",
              "right-[8%] bottom-[25%]",
            ];

            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{
                  delay: index * 0.08,
                  duration: 0.5,
                }}
                animate={{
                  y: [0, index % 2 === 0 ? -8 : 8, 0],
                }}
                className={`absolute ${positions[index]} z-30`}
              >
                <div className="group flex cursor-pointer flex-col items-center">

                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-white/[0.08] text-2xl text-purple-200 shadow-[0_0_25px_rgba(139,92,246,0.15)] backdrop-blur-xl transition duration-300 group-hover:scale-110 group-hover:bg-white/[0.15]">

                    <Icon />

                  </div>

                  <span className="mt-2 whitespace-nowrap text-[10px] text-white/50">
                    {skill.name}
                  </span>

                </div>
              </motion.div>
            );
          })}

        </div>
      </div>
    </section>
  );
}