"use client";

import { motion } from "framer-motion";
import {
  FaCode,
  FaBriefcase,
  FaDesktop,
  FaGraduationCap,
  FaRocket,
} from "react-icons/fa";

const journey = [
  {
    year: "2022",
    title: "Certificate in IT",
    description:
      "Completed a Certificate in Information Technology at Kolej Komuniti Paya Besar with a CGPA of 3.32.",
    icon: FaGraduationCap,
  },
  {
    year: "2023",
    title: "IT Support Internship",
    description:
      "Gained hands-on IT support and management experience at Imika Empire Sdn. Bhd.",
    icon: FaBriefcase,
  },
  {
    year: "2025",
    title: "Software Engineering",
    description:
      "Pursued a Bachelor of Information Technology (Hons) majoring in Software Engineering at UNIRAZAK.",
    icon: FaCode,
  },
  {
    year: "2025",
    title: "PERINTIS Trainee",
    description:
      "Supported data management, grant monitoring and administrative coordination at STeP.",
    icon: FaDesktop,
  },
  {
    year: "2026",
    title: "IT & Software Development",
    description:
      "Worked on web systems, database solutions and IT support at Majlis Daerah Kampar.",
    icon: FaRocket,
  },
];

export default function Journey() {
  return (
    <section
      id="experience"
      className="relative min-h-[380px] overflow-hidden"
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/images/journey-bg.png')",
        }}
      />

      {/* Very subtle overlay */}
      <div className="absolute inset-0 bg-[#020817]/10" />

      {/* Main content */}
      <div className="relative z-10 mx-auto flex min-h-[380px] max-w-[1500px] items-start px-8 pt-20 lg:px-16">
        {/* LEFT TITLE */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="w-[220px] shrink-0 pt-0"
        >
          <h2 className="text-[30px] font-bold leading-tight text-white">
            MY
          </h2>

          <h2 className="mt-1 text-[30px] font-bold leading-tight text-[#21a8ff]">
            JOURNEY
            <motion.span
              animate={{
                opacity: [0.5, 1, 0.5],
                rotate: [0, 10, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="ml-2 inline-block text-[21px] text-cyan-300"
            >
              ✦
            </motion.span>
          </h2>

          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 58 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-4 h-[2px] rounded-full bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.9)]"
          />
        </motion.div>

        {/* TIMELINE */}
        <div className="relative flex-1 pt-0">
          {/* MAIN LINE */}
          <div className="absolute left-[6%] right-[6%] top-[27px] h-[2px] bg-cyan-400/70 shadow-[0_0_10px_rgba(34,211,238,0.8)]" />

          {/* ANIMATED LIGHT */}
          <motion.div
            className="absolute top-[25px] h-[5px] w-14 rounded-full bg-cyan-300 blur-[2px]"
            animate={{
              left: ["5%", "90%", "5%"],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* JOURNEY ITEMS */}
          <div className="relative grid grid-cols-5 gap-2">
            {journey.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.12,
                  }}
                  className="flex flex-col items-center text-center"
                >
                  {/* ICON */}
                  <motion.div
                    whileHover={{
                      scale: 1.12,
                    }}
                    animate={{
                      boxShadow: [
                        "0 0 8px rgba(34,211,238,0.25)",
                        "0 0 22px rgba(34,211,238,0.6)",
                        "0 0 8px rgba(34,211,238,0.25)",
                      ],
                    }}
                    transition={{
                      boxShadow: {
                        duration: 2.5,
                        repeat: Infinity,
                      },
                    }}
                    className="relative z-10 flex h-[54px] w-[54px] items-center justify-center rounded-full border border-cyan-400 bg-[#031326]/95 text-[20px] text-cyan-300"
                  >
                    <Icon />
                  </motion.div>

                  {/* YEAR */}
                  <p className="mt-3 text-[15px] font-bold text-white">
                    {item.year}
                  </p>

                  {/* TITLE */}
                  <h3 className="mt-1 text-[13px] font-semibold text-white">
                    {item.title}
                  </h3>

                  {/* DESCRIPTION */}
                  <p className="mt-1 max-w-[145px] text-[11px] leading-[18px] text-white/60">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}