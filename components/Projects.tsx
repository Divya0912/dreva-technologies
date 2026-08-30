"use client";

import { motion } from "framer-motion";
import {
  FaExternalLinkAlt,
  FaGithub,
  FaArrowRight,
} from "react-icons/fa";

const projects = [
  {
    number: "01",
    title: "SriCarz",
    category: "WEB APPLICATION",
    description:
      "A web-based E-Rental Car system designed to make vehicle browsing and rental management simple and convenient.",
    technologies: ["PHP", "MySQL", "Bootstrap", "JavaScript"],
    gradient: "from-orange-500/30 via-red-500/15 to-purple-600/20",
    accent: "text-orange-400",
  },
  {
    number: "02",
    title: "Web Experience",
    category: "WEB DEVELOPMENT",
    description:
      "A responsive digital experience focused on clean interfaces, usability and modern web technologies.",
    technologies: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    gradient: "from-red-500/30 via-orange-500/15 to-pink-600/20",
    accent: "text-red-400",
  },
  {
    number: "03",
    title: "Creative Project",
    category: "SOFTWARE PROJECT",
    description:
      "A software project combining problem solving, interface design and practical development techniques.",
    technologies: ["Java", "Database", "Git"],
    gradient: "from-purple-500/30 via-red-500/15 to-orange-500/20",
    accent: "text-purple-400",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative min-h-screen overflow-hidden border-t border-white/5 bg-[#0d0503] px-6 py-24"
    >
      {/* Orange glow */}

      <motion.div
        className="absolute left-[-120px] top-[20%] h-[450px] w-[450px] rounded-full bg-orange-600/10 blur-[150px]"
        animate={{
          x: [0, 70, 0],
          y: [0, 40, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Red / purple glow */}

      <motion.div
        className="absolute right-[-150px] bottom-[10%] h-[500px] w-[500px] rounded-full bg-red-600/10 blur-[160px]"
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.3, 0.7, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-xs uppercase tracking-[0.3em] text-orange-400">
            Selected Work
          </p>

          <div className="mt-2 flex items-center gap-3">
            <h2 className="text-4xl font-bold text-white md:text-5xl">
              FEATURED
            </h2>

            <span className="font-serif text-4xl italic text-orange-400 md:text-5xl">
              Projects
            </span>

            <span className="text-orange-400">✦</span>
          </div>

          <div className="mt-4 h-[2px] w-14 bg-gradient-to-r from-orange-400 to-transparent" />
        </motion.div>

        {/* Projects */}

        <div className="mt-16 space-y-24">

          {projects.map((project, index) => (
            <motion.article
              key={project.number}
              initial={{
                opacity: 0,
                y: 70,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
                amount: 0.15,
              }}
              transition={{
                duration: 0.8,
              }}
              className={`grid items-center gap-10 lg:grid-cols-2 ${
                index % 2 !== 0 ? "lg:[&>*:first-child]:order-2" : ""
              }`}
            >

              {/* PROJECT VISUAL */}

              <motion.div
                whileHover={{
                  rotateY: index % 2 === 0 ? 3 : -3,
                  rotateX: -2,
                  scale: 1.02,
                }}
                transition={{
                  duration: 0.4,
                }}
                className="group relative"
                style={{
                  perspective: "1200px",
                }}
              >

                {/* Glow */}

                <div
                  className={`absolute inset-8 rounded-[2rem] bg-gradient-to-br ${project.gradient} blur-[50px]`}
                />

                {/* Browser */}

                <div className="relative overflow-hidden rounded-[1.7rem] border border-white/10 bg-[#111019]/80 shadow-2xl backdrop-blur-xl">

                  {/* Browser top */}

                  <div className="flex h-11 items-center gap-2 border-b border-white/10 px-5">

                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/10" />

                    <div className="ml-4 h-5 flex-1 rounded-full bg-white/[0.035]" />

                  </div>

                  {/* Project screen */}

                  <div
                    className={`relative aspect-[16/10] overflow-hidden bg-gradient-to-br ${project.gradient}`}
                  >

                    {/* Grid */}

                    <div
                      className="absolute inset-0 opacity-[0.08]"
                      style={{
                        backgroundImage: `
                          linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px),
                          linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)
                        `,
                        backgroundSize: "40px 40px",
                      }}
                    />

                    {/* Big number */}

                    <span className="absolute left-8 top-7 text-xs tracking-[0.3em] text-white/30">
                      PROJECT {project.number}
                    </span>

                    {/* Fake interface */}

                    <div className="absolute inset-x-8 bottom-8 top-16 rounded-2xl border border-white/10 bg-black/25 p-5 backdrop-blur-md">

                      <div className="flex items-center justify-between">

                        <div className="h-3 w-24 rounded-full bg-white/20" />

                        <div className="h-7 w-7 rounded-full bg-white/10" />

                      </div>

                      <div className="mt-8 grid grid-cols-3 gap-3">

                        <div className="col-span-2 h-24 rounded-xl border border-white/10 bg-white/[0.05]" />

                        <div className="h-24 rounded-xl border border-white/10 bg-white/[0.04]" />

                      </div>

                      <div className="mt-3 grid grid-cols-4 gap-3">

                        <div className="h-12 rounded-lg bg-white/[0.04]" />
                        <div className="h-12 rounded-lg bg-white/[0.04]" />
                        <div className="h-12 rounded-lg bg-white/[0.04]" />
                        <div className="h-12 rounded-lg bg-white/[0.04]" />

                      </div>

                    </div>

                    {/* Floating light */}

                    <motion.div
                      animate={{
                        x: ["-100%", "300%"],
                      }}
                      transition={{
                        duration: 5,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: index * 1.5,
                      }}
                      className="absolute top-0 h-full w-1/3 skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/[0.08] to-transparent"
                    />

                  </div>

                </div>

                {/* Corner decoration */}

                <motion.div
                  animate={{
                    rotate: [0, 90, 180, 270, 360],
                  }}
                  transition={{
                    duration: 15,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute -right-3 -top-3 text-2xl text-orange-400/60"
                >
                  ✦
                </motion.div>

              </motion.div>

              {/* PROJECT INFORMATION */}

              <div
                className={
                  index % 2 !== 0 ? "lg:pr-10" : "lg:pl-10"
                }
              >

                <p
                  className={`text-xs tracking-[0.3em] ${project.accent}`}
                >
                  {project.category}
                </p>

                <div className="mt-3 flex items-center gap-4">

                  <span className="text-sm text-white/20">
                    {project.number}
                  </span>

                  <h3 className="text-4xl font-bold text-white md:text-5xl">
                    {project.title}
                  </h3>

                </div>

                <div className="mt-5 h-px w-16 bg-gradient-to-r from-orange-400 to-transparent" />

                <p className="mt-6 max-w-lg text-sm leading-8 text-white/45">
                  {project.description}
                </p>

                {/* Tech */}

                <div className="mt-7 flex flex-wrap gap-2">

                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/10 bg-white/[0.035] px-3 py-1.5 text-[10px] text-white/45"
                    >
                      {tech}
                    </span>
                  ))}

                </div>

                {/* Buttons */}

                <div className="mt-8 flex items-center gap-3">

                  <motion.button
                    whileHover={{
                      scale: 1.04,
                    }}
                    className="flex items-center gap-3 rounded-full bg-orange-500 px-5 py-3 text-xs font-medium text-black"
                  >
                    View Project
                    <FaArrowRight />
                  </motion.button>

                  <button className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-white/45 transition hover:border-white/30 hover:text-white">
                    <FaGithub />
                  </button>

                  <button className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-white/45 transition hover:border-white/30 hover:text-white">
                    <FaExternalLinkAlt className="text-xs" />
                  </button>

                </div>

              </div>

            </motion.article>
          ))}

        </div>

        {/* Bottom */}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-24 text-center"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-white/25">
            More projects coming soon
          </p>

          <div className="mx-auto mt-5 h-px w-20 bg-gradient-to-r from-transparent via-orange-400 to-transparent" />
        </motion.div>

      </div>
    </section>
  );
}