"use client";

import { motion } from "framer-motion";
import {
  FaCode,
  FaLaptopCode,
  FaProjectDiagram,
  FaCoffee,
} from "react-icons/fa";

const stats = [
  {
    number: "01",
    value: "3+",
    label: "Years Learning",
    icon: FaCode,
  },
  {
    number: "02",
    value: "10+",
    label: "Projects",
    icon: FaLaptopCode,
  },
  {
    number: "03",
    value: "5+",
    label: "Technologies",
    icon: FaProjectDiagram,
  },
  {
    number: "04",
    value: "∞",
    label: "Ideas",
    icon: FaCoffee,
  },
];

export default function Stats() {
  return (
    <section
      id="stats"
      className="relative overflow-hidden bg-transparent px-6 py-24"
    >
      {/* Ambient glow */}

      <div className="absolute left-1/2 top-1/2 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-500/10 blur-[130px]" />

      {/* Decorative stars */}

      <span className="absolute left-[12%] top-[25%] text-2xl text-purple-200/40">
        ✦
      </span>

      <span className="absolute right-[15%] top-[30%] text-xl text-blue-200/40">
        ✧
      </span>

      <span className="absolute bottom-[20%] left-[30%] text-xl text-white/30">
        ⋆
      </span>

      <div className="relative z-10 mx-auto max-w-6xl">

        {/* Small intro */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-12 text-center"
        >
          <p className="font-serif text-xl italic text-white/30">
            A few numbers from my journey ✦
          </p>
        </motion.div>

        {/* Stats */}

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

          {stats.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <motion.div
                key={stat.number}
                initial={{
                  opacity: 0,
                  y: 40,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.12,
                }}
                whileHover={{
                  y: -8,
                }}
                className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] p-7 backdrop-blur-xl transition duration-500 hover:border-purple-300/20"
              >

                {/* Background glow */}

                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-purple-400/10 blur-3xl transition duration-500 group-hover:bg-purple-400/20" />

                {/* Number */}

                <div className="relative flex items-center justify-between">

                  <span className="text-xs tracking-[0.3em] text-white/20">
                    {stat.number}
                  </span>

                  <Icon className="text-lg text-purple-200/60 transition duration-500 group-hover:scale-110 group-hover:text-purple-200" />

                </div>

                {/* Value */}

                <div className="relative mt-8">

                  <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      delay: 0.3 + index * 0.1,
                    }}
                    className="text-5xl font-bold tracking-tight text-white"
                  >
                    {stat.value}
                  </motion.p>

                  <p className="mt-2 text-sm text-white/35">
                    {stat.label}
                  </p>

                </div>

                {/* Bottom line */}

                <div className="relative mt-7 h-px w-full overflow-hidden bg-white/10">

                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: "100%" }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 1,
                      delay: 0.4 + index * 0.1,
                    }}
                    className="h-full bg-gradient-to-r from-purple-300/40 via-pink-300/30 to-transparent"
                  />

                </div>

              </motion.div>
            );
          })}

        </div>

        {/* Connecting statement */}

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{
            opacity: 1,
            scale: 1,
          }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mx-auto mt-10 max-w-3xl text-center"
        >
          <div className="rounded-[2rem] border border-white/10 bg-white/[0.025] px-8 py-7 backdrop-blur-xl">

            <p className="text-sm leading-7 text-white/35">
              Numbers tell a little of the story.
              <span className="text-purple-200/60">
                {" "}
                The projects, experiments and lessons behind them
              </span>{" "}
              tell the rest.
            </p>

          </div>
        </motion.div>

      </div>
    </section>
  );
}