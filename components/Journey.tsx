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
      id="journey"
      className="relative min-h-[700px] overflow-hidden md:min-h-[380px]"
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
      <div className="relative z-10 mx-auto flex min-h-[700px] max-w-[1500px] flex-col px-6 py-14 md:min-h-[380px] md:flex-row md:items-start md:px-8 md:pt-20 lg:px-16">
        
        {/* =====================================
            LEFT TITLE
        ===================================== */}

        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="w-full shrink-0 pb-10 text-center md:w-[220px] md:pb-0 md:text-left"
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
            transition={{
              duration: 0.8,
              delay: 0.3,
            }}
            className="mx-auto mt-4 h-[2px] rounded-full bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.9)] md:mx-0"
          />
        </motion.div>

        {/* =====================================
            TIMELINE
        ===================================== */}

        <div className="relative w-full flex-1">

          {/* =====================================
              DESKTOP HORIZONTAL LINE
          ===================================== */}

          <div className="absolute left-[6%] right-[6%] top-[27px] hidden h-[2px] bg-cyan-400/70 shadow-[0_0_10px_rgba(34,211,238,0.8)] md:block" />

          {/* Desktop animated light */}
          <motion.div
            className="absolute top-[25px] hidden h-[5px] w-14 rounded-full bg-cyan-300 blur-[2px] md:block"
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

          {/* =====================================
              MOBILE VERTICAL LINE
          ===================================== */}

          <div className="absolute bottom-0 left-[27px] top-[27px] w-[2px] bg-cyan-400/40 shadow-[0_0_8px_rgba(34,211,238,0.5)] md:hidden" />

          {/* =====================================
              JOURNEY ITEMS
          ===================================== */}

          <div className="relative grid grid-cols-1 gap-8 md:grid-cols-5 md:gap-2">

            {journey.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={`${item.year}-${item.title}`}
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
                    duration: 0.6,
                    delay: index * 0.12,
                  }}
                  className="relative flex items-start text-left md:flex-col md:items-center md:text-center"
                >

                  {/* =================================
                      MOBILE CONNECTOR
                  ================================= */}

                  <div className="absolute left-[23px] top-[27px] h-[2px] w-[25px] bg-cyan-400/50 md:hidden" />

                  {/* =================================
                      ICON
                  ================================= */}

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
                    className="relative z-10 ml-0 flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-full border border-cyan-400 bg-[#031326]/95 text-[20px] text-cyan-300 md:ml-0"
                  >
                    <Icon />
                  </motion.div>

                  {/* =================================
                      TEXT CONTENT
                  ================================= */}

                  <div className="ml-6 md:ml-0">

                    {/* YEAR */}

                    <p className="mt-0 text-[15px] font-bold text-white md:mt-3">
                      {item.year}
                    </p>

                    {/* TITLE */}

                    <h3 className="mt-1 text-[13px] font-semibold text-white">
                      {item.title}
                    </h3>

                    {/* DESCRIPTION */}

                    <p className="mt-1 max-w-[145px] text-[11px] leading-[18px] text-white/60 md:mx-auto">
                      {item.description}
                    </p>

                  </div>
                </motion.div>
              );
            })}

          </div>
        </div>
      </div>
    </section>
  );
}