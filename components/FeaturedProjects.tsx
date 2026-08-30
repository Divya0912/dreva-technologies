"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";

export default function FeaturedProjects() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const projects = [
    {
      title: "SriCarz",
      description:
        "Web-based e-rental car system developed as my Final Year Project, featuring car listings, booking management and an admin dashboard.",
      image: null,
      technologies: ["PHP", "MySQL", "Bootstrap", "XAMPP"],
      color: "orange",
      type: "Academic Project",
      link: null,
    },
    {
      title: "Harta Intelek",
      description:
        "Web-based Intellectual Property Management System developed for Majlis Daerah Kampar with registration, user management and reporting features.",
      image: "/images/Harta-Intelek-System-Screensort/harta-intelek.png",
      technologies: ["React", "JavaScript", "Render"],
      color: "purple",
      type: "Live Project",
      link: "https://harta-intelek-frontend.onrender.com/login",
    },
    {
      title: "Mini Games Platform",
      description:
        "Interactive mini-games platform featuring multiple browser games, user registration, settings, results and an administration portal.",
      image: "/images/mdk-games/main page games.png",
      technologies: ["Firebase", "JavaScript", "Web Development"],
      color: "pink",
      type: "Live Project",
      link: "https://minigamesmdkpr.web.app",
      adminLink: "https://minigamesmdkpr.web.app/admin",
    },
  ];

  return (
    <>
      <section
        id="projects"
        ref={sectionRef}
        className={`featured-section ${visible ? "show" : ""}`}
      >
        {/* =================================
            PARTICLES
        ================================= */}

        <div className="particles">
          <span className="particle p1" />
          <span className="particle p2" />
          <span className="particle p3" />
          <span className="particle p4" />
          <span className="particle p5" />
          <span className="particle p6" />
        </div>

        {/* =================================
            FLOATING SHAPES
        ================================= */}

        <div className="floating-shape shape-one">◇</div>
        <div className="floating-shape shape-two">✦</div>
        <div className="floating-shape shape-three">◇</div>

        {/* =================================
            MAIN CONTAINER
        ================================= */}

        <div className="featured-container">

          {/* =================================
              LEFT HEADING
          ================================= */}

          <div className="featured-heading">
            <div className="diamond-icon">◆</div>

            <h2>
              FEATURED
              <span>PROJECTS</span>
            </h2>

            <div className="heading-line" />

            <p>
              A showcase of projects I've built
              <br />
              with creativity and technology.
            </p>
          </div>

          {/* =================================
              PROJECT CARDS
          ================================= */}

          <div className="projects-wrapper">
            {projects.map((project, index) => (
              <div
                className={`project-card ${project.color}`}
                key={project.title}
                style={
                  {
                    "--delay": `${index * 0.18}s`,
                  } as CSSProperties
                }
              >
                <div className="card-glow" />

                <div className="project-inner">

                  {/* IMAGE */}

                  <div className="project-image-wrapper">
                    <div className="image-glow" />

                    {project.image ? (
                      <img
                        src={project.image}
                        alt={`${project.title} project screenshot`}
                        className="project-image"
                      />
                    ) : (
                      <div className="project-placeholder">
                        <span>SC</span>
                      </div>
                    )}
                  </div>

                  {/* CONTENT */}

                  <div className="project-content">
                    <h3>{project.title}</h3>

                    <p>{project.description}</p>

                    {/* TECHNOLOGIES */}

                    <div className="technology-list">
                      {project.technologies.map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>

                    {/* PROJECT LINK */}

                    {project.link ? (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="view-project"
                      >
                        View Project
                        <span>↗</span>
                      </a>
                    ) : (
                      <span className="view-project academic-project">
                        Academic Project
                        <span>◆</span>
                      </span>
                    )}

                    {/* ADMIN LINK */}

                    {project.adminLink && (
                      <a
                        href={project.adminLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="view-project admin-project"
                      >
                        Admin Portal
                        <span>↗</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* =================================
              VIEW ALL PROJECTS
          ================================= */}

          <button className="view-all">
            <span>View All Projects</span>
            <span className="arrow">→</span>
          </button>
        </div>
      </section>

      {/* =========================================
          CSS
      ========================================= */}

      <style>{`

        * {
          box-sizing: border-box;
        }

        /* =========================================
           SECTION
        ========================================= */

        .featured-section {
          position: relative;
          width: 100%;
          min-height: 430px;
          padding: 65px 5% 70px;
          overflow: hidden;

          background-image: url("/images/featured-projects-bg.png");
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;

          color: white;
        }

        .featured-section::before {
          content: "";
          position: absolute;
          inset: 0;

          background:
            linear-gradient(
              90deg,
              rgba(5, 2, 15, 0.25),
              rgba(5, 2, 15, 0.08),
              rgba(5, 2, 15, 0.18)
            );

          pointer-events: none;
        }

        .featured-section::after {
          content: "";

          position: absolute;
          left: 0;
          right: 0;
          bottom: -30px;

          height: 70px;

          background:
            radial-gradient(
              ellipse,
              rgba(255, 50, 170, 0.35),
              transparent 70%
            );

          filter: blur(20px);

          pointer-events: none;
        }

        /* =========================================
           CONTAINER
        ========================================= */

        .featured-container {
          position: relative;
          z-index: 5;

          max-width: 1450px;
          margin: auto;

          display: grid;

          grid-template-columns: 190px 1fr;

          gap: 55px;

          align-items: center;
        }

        /* =========================================
           HEADING
        ========================================= */

        .featured-heading {
          position: relative;

          animation:
            headingFloat
            5s
            ease-in-out
            infinite;
        }

        .diamond-icon {
          position: absolute;

          top: -8px;
          left: -135px;

          font-size: 55px;

          color: #ff319b;

          text-shadow:
            0 0 8px #ff319b,
            0 0 20px #ff319b,
            0 0 40px rgba(255, 49, 155, 0.7);

          transform: rotate(15deg);

          animation:
            diamondPulse
            2.5s
            ease-in-out
            infinite;
        }

        .featured-heading h2 {
          margin: 0;

          font-family: Arial, sans-serif;

          font-size: 32px;

          line-height: 1.08;

          font-weight: 800;

          letter-spacing: -1px;

          text-transform: uppercase;
        }

        .featured-heading h2 span {
          display: block;

          margin-top: 4px;

          color: #ff9b28;

          text-shadow:
            0 0 7px rgba(255, 155, 40, 0.7),
            0 0 20px rgba(255, 120, 20, 0.4);
        }

        .heading-line {
          width: 48px;

          height: 2px;

          margin-top: 16px;

          background: #ff9b28;

          box-shadow:
            0 0 6px #ff9b28,
            0 0 15px rgba(255, 155, 40, 0.8);

          animation:
            lineGlow
            2s
            ease-in-out
            infinite;
        }

        .featured-heading p {
          margin-top: 17px;

          color: rgba(255, 255, 255, 0.65);

          font-size: 11px;

          line-height: 1.65;
        }

        /* =========================================
           PROJECT WRAPPER
        ========================================= */

        .projects-wrapper {
          display: grid;

          grid-template-columns:
            repeat(3, minmax(0, 1fr));

          gap: 18px;
        }

        /* =========================================
           PROJECT CARD
        ========================================= */

        .project-card {
          position: relative;

          min-height: 205px;

          border-radius: 11px;

          padding: 1px;

          background:
            linear-gradient(
              135deg,
              rgba(255, 255, 255, 0.35),
              rgba(255, 255, 255, 0.03)
            );

          overflow: hidden;

          opacity: 0;

          transform:
            translateY(35px)
            scale(0.97);

          animation:
            cardReveal
            0.8s
            cubic-bezier(0.2, 0.8, 0.2, 1)
            forwards;

          animation-delay: var(--delay);

          transition:
            transform 0.35s ease,
            filter 0.35s ease;
        }

        .project-card::before {
          content: "";

          position: absolute;

          inset: 0;

          border-radius: inherit;

          background:
            linear-gradient(
              120deg,
              transparent 20%,
              rgba(255,255,255,0.5),
              transparent 80%
            );

          transform: translateX(-120%);

          transition:
            transform 0.7s ease;
        }

        .project-card:hover::before {
          transform: translateX(120%);
        }

        .project-card:hover {
          transform:
            translateY(-8px)
            scale(1.015);

          filter: brightness(1.12);

          z-index: 10;
        }

        /* =========================================
           CARD COLORS
        ========================================= */

        .project-card.orange {
          background:
            linear-gradient(
              135deg,
              #ff9b27,
              #6f285d,
              #ff7b22
            );

          box-shadow:
            0 0 20px rgba(255, 136, 30, 0.15);
        }

        .project-card.purple {
          background:
            linear-gradient(
              135deg,
              #b849ff,
              #51208b,
              #a52bff
            );

          box-shadow:
            0 0 20px rgba(160, 55, 255, 0.18);
        }

        .project-card.pink {
          background:
            linear-gradient(
              135deg,
              #ff398f,
              #741a66,
              #ff328d
            );

          box-shadow:
            0 0 20px rgba(255, 40, 140, 0.18);
        }

        /* =========================================
           INNER CARD
        ========================================= */

        .project-inner {
          position: relative;

          width: 100%;
          height: 100%;

          min-height: 203px;

          padding: 18px;

          border-radius: 10px;

          background:
            linear-gradient(
              135deg,
              rgba(19, 5, 28, 0.94),
              rgba(8, 5, 20, 0.97)
            );

          display: flex;

          align-items: center;

          gap: 17px;

          overflow: hidden;
        }

        /* =========================================
           IMAGE
        ========================================= */

        .project-image-wrapper {
          position: relative;

          width: 105px;
          min-width: 105px;

          height: 130px;

          display: flex;

          align-items: center;

          justify-content: center;
        }

        .image-glow {
          position: absolute;

          width: 85%;
          height: 85%;

          background:
            radial-gradient(
              circle,
              rgba(255, 75, 190, 0.4),
              transparent 70%
            );

          filter: blur(15px);

          animation:
            imageGlow
            3s
            ease-in-out
            infinite;
        }

        .project-image {
          position: relative;

          width: 90px;
          height: 120px;

          object-fit: cover;

          border-radius: 4px;

          border:
            1px solid
            rgba(255,255,255,0.2);

          box-shadow:
            0 0 12px rgba(255, 50, 180, 0.35),
            0 8px 25px rgba(0,0,0,0.5);

          transition:
            transform 0.4s ease,
            box-shadow 0.4s ease;
        }

        .project-card:hover .project-image {
          transform:
            translateY(-4px)
            rotate(-1deg)
            scale(1.04);

          box-shadow:
            0 0 22px rgba(255, 60, 190, 0.55),
            0 15px 30px rgba(0,0,0,0.55);
        }

        /* =========================================
           PLACEHOLDER
        ========================================= */

        .project-placeholder {
          position: relative;

          width: 90px;
          height: 120px;

          display: flex;

          align-items: center;

          justify-content: center;

          border-radius: 4px;

          background:
            linear-gradient(
              145deg,
              rgba(255, 155, 40, 0.18),
              rgba(255, 255, 255, 0.04)
            );

          border:
            1px solid
            rgba(255,255,255,0.2);

          box-shadow:
            0 0 18px rgba(255, 155, 40, 0.25),
            0 8px 25px rgba(0,0,0,0.5);
        }

        .project-placeholder span {
          font-size: 34px;

          font-weight: 800;

          color: #ff9b28;

          text-shadow:
            0 0 8px rgba(255,155,40,0.8),
            0 0 20px rgba(255,155,40,0.4);
        }

        /* =========================================
           CONTENT
        ========================================= */

        .project-content {
          flex: 1;

          min-width: 0;
        }

        .project-content h3 {
          margin: 0 0 9px;

          font-size: 16px;

          font-weight: 700;

          color: white;

          text-shadow:
            0 0 8px rgba(255,255,255,0.2);
        }

        .project-content p {
          margin: 0;

          max-width: 210px;

          color:
            rgba(255,255,255,0.65);

          font-size: 10px;

          line-height: 1.55;
        }

        /* =========================================
           TECHNOLOGIES
        ========================================= */

        .technology-list {
          display: flex;

          flex-wrap: wrap;

          gap: 5px;

          margin-top: 12px;
        }

        .technology-list span {
          padding: 4px 8px;

          border-radius: 20px;

          font-size: 8px;

          color: white;

          background:
            rgba(255,255,255,0.08);

          border:
            1px solid
            rgba(255,255,255,0.12);

          backdrop-filter: blur(5px);

          transition:
            background 0.25s ease,
            transform 0.25s ease;
        }

        .technology-list span:hover {
          background:
            rgba(255,255,255,0.18);

          transform:
            translateY(-2px);
        }

        /* =========================================
           PROJECT LINKS
        ========================================= */

        .view-project {
          margin-top: 13px;

          background: transparent;

          color:
            rgba(255,255,255,0.75);

          font-size: 9px;

          cursor: pointer;

          padding: 0;

          display: inline-flex;

          align-items: center;

          gap: 7px;

          text-decoration: none;

          transition:
            color 0.25s ease,
            gap 0.25s ease;
        }

        .academic-project {
          cursor: default;
        }

        .admin-project {
          display: flex;
          margin-top: 7px;
        }

        .view-project span {
          font-size: 14px;

          transition:
            transform 0.25s ease;
        }

        .view-project:hover {
          color: white;

          gap: 10px;
        }

        .view-project:hover span {
          transform:
            translate(2px, -2px);
        }

        /* =========================================
           VIEW ALL
        ========================================= */

        .view-all {
          position: absolute;

          right: 0;
          top: -38px;

          display: flex;

          align-items: center;

          gap: 9px;

          background: none;

          border: none;

          color:
            rgba(255,255,255,0.8);

          font-size: 11px;

          cursor: pointer;

          transition:
            color 0.25s ease,
            gap 0.25s ease;
        }

        .view-all::after {
          content: "";

          position: absolute;

          bottom: -5px;
          left: 0;

          width: 0;

          height: 1px;

          background: #ff9b28;

          box-shadow:
            0 0 7px #ff9b28;

          transition:
            width 0.3s ease;
        }

        .view-all:hover {
          color: white;

          gap: 13px;
        }

        .view-all:hover::after {
          width: 100%;
        }

        .view-all .arrow {
          color: #ff9b28;

          font-size: 17px;

          text-shadow:
            0 0 7px #ff9b28;
        }

        /* =========================================
           FLOATING SHAPES
        ========================================= */

        .floating-shape {
          position: absolute;

          z-index: 2;

          color: #ff3a9d;

          font-size: 22px;

          opacity: 0.65;

          text-shadow:
            0 0 8px currentColor,
            0 0 18px currentColor;

          pointer-events: none;
        }

        .shape-one {
          left: 15%;
          top: 72%;

          animation:
            floatOne
            6s
            ease-in-out
            infinite;
        }

        .shape-two {
          right: 5%;
          top: 15%;

          color: #ff9b28;

          animation:
            floatTwo
            5s
            ease-in-out
            infinite;
        }

        .shape-three {
          left: 47%;
          top: 10%;

          color: #9b46ff;

          animation:
            floatThree
            7s
            ease-in-out
            infinite;
        }

        /* =========================================
           PARTICLES
        ========================================= */

        .particles {
          position: absolute;

          inset: 0;

          pointer-events: none;

          z-index: 1;
        }

        .particle {
          position: absolute;

          width: 3px;
          height: 3px;

          border-radius: 50%;

          background: white;

          box-shadow:
            0 0 6px #ff38a5,
            0 0 12px #ff38a5;

          animation:
            particleBlink
            2s
            ease-in-out
            infinite;
        }

        .p1 {
          left: 7%;
          top: 25%;
        }

        .p2 {
          left: 33%;
          top: 18%;

          animation-delay: .5s;
        }

        .p3 {
          left: 58%;
          top: 80%;

          animation-delay: 1s;
        }

        .p4 {
          right: 25%;
          top: 20%;

          animation-delay: 1.4s;
        }

        .p5 {
          right: 9%;
          top: 70%;

          animation-delay: .7s;
        }

        .p6 {
          left: 50%;
          top: 55%;

          animation-delay: 1.8s;
        }

        /* =========================================
           ANIMATIONS
        ========================================= */

        @keyframes cardReveal {
          0% {
            opacity: 0;

            transform:
              translateY(35px)
              scale(0.96);
          }

          100% {
            opacity: 1;

            transform:
              translateY(0)
              scale(1);
          }
        }

        @keyframes headingFloat {
          0%, 100% {
            transform:
              translateY(0);
          }

          50% {
            transform:
              translateY(-4px);
          }
        }

        @keyframes diamondPulse {
          0%, 100% {
            opacity: .55;

            transform:
              rotate(15deg)
              scale(.9);
          }

          50% {
            opacity: 1;

            transform:
              rotate(15deg)
              scale(1.08);
          }
        }

        @keyframes lineGlow {
          0%, 100% {
            box-shadow:
              0 0 5px #ff9b28;
          }

          50% {
            box-shadow:
              0 0 14px #ff9b28,
              0 0 25px rgba(255,155,40,.5);
          }
        }

        @keyframes imageGlow {
          0%, 100% {
            opacity: .45;

            transform:
              scale(.9);
          }

          50% {
            opacity: .8;

            transform:
              scale(1.1);
          }
        }

        @keyframes particleBlink {
          0%, 100% {
            opacity: .2;

            transform:
              scale(.7);
          }

          50% {
            opacity: 1;

            transform:
              scale(1.5);
          }
        }

        @keyframes floatOne {
          0%, 100% {
            transform:
              translate(0, 0)
              rotate(0deg);
          }

          50% {
            transform:
              translate(12px, -18px)
              rotate(20deg);
          }
        }

        @keyframes floatTwo {
          0%, 100% {
            transform:
              translateY(0)
              rotate(0);
          }

          50% {
            transform:
              translateY(-20px)
              rotate(30deg);
          }
        }

        @keyframes floatThree {
          0%, 100% {
            transform:
              translate(0,0)
              rotate(0);
          }

          50% {
            transform:
              translate(15px,15px)
              rotate(90deg);
          }
        }

        /* =========================================
           TABLET
        ========================================= */

        @media (max-width: 1100px) {

          .featured-container {
            grid-template-columns: 160px 1fr;

            gap: 35px;
          }

          .projects-wrapper {
            gap: 12px;
          }

          .project-inner {
            padding: 13px;

            gap: 10px;
          }

          .project-image-wrapper {
            width: 75px;
            min-width: 75px;
          }

          .project-image,
          .project-placeholder {
            width: 70px;
            height: 100px;
          }

          .featured-heading h2 {
            font-size: 27px;
          }
        }

        /* =========================================
           MOBILE
        ========================================= */

        @media (max-width: 800px) {

          .featured-section {
            min-height: auto;

            padding:
              55px 20px
              60px;
          }

          .featured-container {
            display: block;

            max-width: 600px;
          }

          .featured-heading {
            margin-bottom: 38px;

            text-align: center;
          }

          .featured-heading h2 {
            font-size: 30px;
          }

          .heading-line {
            margin-left: auto;
            margin-right: auto;
          }

          .featured-heading p {
            font-size: 11px;
          }

          .diamond-icon {
            display: none;
          }

          /* ONE CARD PER ROW */

          .projects-wrapper {
            grid-template-columns: 1fr;

            gap: 18px;
          }

          /* MOBILE CARD */

          .project-card {
            min-height: 185px;

            width: 100%;
          }

          .project-inner {
            min-height: 183px;

            padding: 18px;

            gap: 16px;
          }

          .project-image-wrapper {
            width: 90px;

            min-width: 90px;

            height: 120px;
          }

          .project-image,
          .project-placeholder {
            width: 78px;

            height: 105px;
          }

          .project-placeholder span {
            font-size: 28px;
          }

          .project-content h3 {
            font-size: 16px;

            margin-bottom: 7px;
          }

          .project-content p {
            max-width: none;

            font-size: 10px;

            line-height: 1.6;
          }

          .technology-list {
            margin-top: 10px;

            gap: 4px;
          }

          .technology-list span {
            font-size: 8px;

            padding: 4px 7px;
          }

          .view-project {
            margin-top: 11px;

            font-size: 9px;
          }

          .admin-project {
            margin-top: 6px;
          }

          /* VIEW ALL */

          .view-all {
            position: relative;

            top: auto;
            right: auto;

            margin-top: 30px;

            margin-left: auto;
            margin-right: auto;
          }

          /* LESS DECORATION ON MOBILE */

          .shape-three {
            display: none;
          }

          .shape-two {
            right: 8%;

            top: 8%;

            font-size: 17px;
          }

          .shape-one {
            left: 8%;

            top: 82%;

            font-size: 17px;
          }
        }

        /* =========================================
           SMALL MOBILE
        ========================================= */

        @media (max-width: 450px) {

          .featured-section {
            padding:
              48px 15px
              50px;
          }

          .featured-heading {
            margin-bottom: 30px;
          }

          .featured-heading h2 {
            font-size: 27px;
          }

          .featured-heading p {
            font-size: 10px;
          }

          .project-inner {
            min-height: 175px;

            padding: 14px;

            gap: 12px;
          }

          .project-image-wrapper {
            width: 72px;

            min-width: 72px;

            height: 105px;
          }

          .project-image,
          .project-placeholder {
            width: 65px;

            height: 90px;
          }

          .project-placeholder span {
            font-size: 24px;
          }

          .project-content h3 {
            font-size: 14px;
          }

          .project-content p {
            font-size: 9px;

            line-height: 1.55;
          }

          .technology-list span {
            font-size: 7px;

            padding:
              3px 6px;
          }

          .view-project {
            font-size: 8px;
          }
        }

      `}</style>
    </>
  );
}