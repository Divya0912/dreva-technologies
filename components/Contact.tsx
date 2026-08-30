"use client";

import React, { useEffect, useState } from "react";

export default function Contact() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(true);
    }, 150);

    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    alert("Thank you! I'll get back to you soon. 💙");

    e.currentTarget.reset();
  };

  const handleGetInTouch = () => {
    const contactSection = document.getElementById("contact");

    if (contactSection) {
      contactSection.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  };

  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="contact"
      className={`contact-section ${visible ? "show" : ""}`}
    >
      {/* =========================================
          BACKGROUND
      ========================================= */}
      <div className="contact-bg"></div>

      {/* Animated background particles */}
      <div className="particles">
        <span className="particle p1"></span>
        <span className="particle p2"></span>
        <span className="particle p3"></span>
        <span className="particle p4"></span>
        <span className="particle p5"></span>
        <span className="particle p6"></span>
        <span className="particle p7"></span>
        <span className="particle p8"></span>
      </div>

      {/* =========================================
          MAIN CONTENT
      ========================================= */}
      <div className="contact-container">

        {/* =====================================
            LEFT SIDE
        ===================================== */}
        <div className="contact-left">

          <div className="small-star star-one">✦</div>

          <h2>
            Let’s Create
            <span>Something</span>
            Great Together!
          </h2>

          <p>
            I'm currently open to new opportunities.
            <br />
            Let's build something amazing together!
          </p>

          <button
            className="contact-button"
            onClick={handleGetInTouch}
            type="button"
          >
            <span>Get In Touch</span>
            <span className="arrow">→</span>
          </button>

        </div>

        {/* =====================================
            CONTACT INFO
        ===================================== */}
        <div className="contact-info">

          <div className="info-glow"></div>

          <h3>CONTACT INFO</h3>

          <a
            href="mailto:drevia050202@gmail.com"
            className="info-item contact-link"
          >
            <span className="info-icon">✉</span>
            <span>drevia050202@gmail.com</span>
          </a>

          <a
            href="https://wa.me/601111571676?text=Hi%20Divya%2C%20I%20found%20your%20portfolio%20and%20would%20like%20to%20get%20in%20touch"
            target="_blank"
            rel="noopener noreferrer"
            className="info-item contact-link"
          >
            <span className="info-icon">💬</span>
            <span>+60 11-1157 1676</span>
          </a>

          <div className="info-item">
            <span className="info-icon">⌖</span>
            <span>Malaysia</span>
          </div>

          <div className="info-item available">
            <span className="status-dot"></span>
            <span>Software Engineering Graduate</span>
            <span className="online-dot"></span>
          </div>

        </div>

        {/* =====================================
            PAPER PLANE
        ===================================== */}
        <div className="plane-area">

          <div className="plane">
            <div className="plane-body">➤</div>
          </div>

          <div className="flight-path">
            <span></span>
          </div>

        </div>

      </div>

      {/* =========================================
          FOOTER
      ========================================= */}
      <div className="contact-footer">

        <div className="copyright">
          © {new Date().getFullYear()} Divya Sri. All rights reserved.
        </div>

        <div className="heart">
          ♥
        </div>

        <div className="built">
          Built with Next.js & Tailwind CSS
        </div>

      </div>

      {/* =========================================
          BACK TO TOP
      ========================================= */}
      <button
        className="back-top"
        onClick={scrollTop}
        aria-label="Back to top"
      >
        ↑
      </button>

      {/* =========================================
          STYLES
      ========================================= */}
      <style jsx>{`

        * {
          box-sizing: border-box;
        }

        /* =========================================
           SECTION
        ========================================= */

        .contact-section {
          position: relative;
          width: 100%;
          min-height: 330px;

          overflow: hidden;

          color: white;

          background: #020817;

          padding: 30px 5% 18px;

          box-sizing: border-box;
        }


        /* =========================================
           BACKGROUND
        ========================================= */

        .contact-bg {
          position: absolute;

          inset: 0;

          z-index: 0;

          background-image: url("/images/contact-bg.png");

          background-size: cover;

          background-position: center;

          background-repeat: no-repeat;

          transform: scale(1.02);

          animation:
            backgroundPulse 10s ease-in-out infinite;

          pointer-events: none;
        }


        .contact-section::after {
          content: "";

          position: absolute;

          inset: 0;

          z-index: 1;

          pointer-events: none;

          background:
            radial-gradient(
              circle at 70% 40%,
              rgba(0, 170, 255, 0.06),
              transparent 35%
            );
        }


        /* =========================================
           PARTICLES
        ========================================= */

        .particles {
          position: absolute;

          inset: 0;

          z-index: 2;

          pointer-events: none;
        }


        .particle {
          position: absolute;

          width: 3px;
          height: 3px;

          border-radius: 50%;

          background: #42cfff;

          box-shadow:
            0 0 6px #42cfff,
            0 0 14px rgba(40, 190, 255, 0.8);

          animation:
            particleFloat 4s ease-in-out infinite;
        }


        .p1 {
          left: 12%;
          top: 25%;
        }

        .p2 {
          left: 30%;
          top: 65%;
          animation-delay: 1s;
        }

        .p3 {
          left: 48%;
          top: 20%;
          animation-delay: 2s;
        }

        .p4 {
          left: 63%;
          top: 70%;
          animation-delay: 0.5s;
        }

        .p5 {
          right: 25%;
          top: 30%;
          animation-delay: 1.5s;
        }

        .p6 {
          right: 12%;
          top: 55%;
          animation-delay: 2.5s;
        }

        .p7 {
          left: 75%;
          top: 15%;
          animation-delay: 3s;
        }

        .p8 {
          left: 42%;
          top: 80%;
          animation-delay: 1.2s;
        }


        /* =========================================
           CONTAINER
        ========================================= */

        .contact-container {
          position: relative;

          z-index: 5;

          width: 100%;

          max-width: 1180px;

          margin: 0 auto;

          min-height: 245px;

          display: grid;

          grid-template-columns:
            1.1fr
            0.8fr
            1fr;

          align-items: center;

          gap: 40px;
        }


        /* =========================================
           LEFT CONTENT
        ========================================= */

        .contact-left {
          position: relative;

          opacity: 0;

          transform: translateX(-45px);

          transition:
            opacity 0.9s ease,
            transform 0.9s ease;
        }


        .show .contact-left {
          opacity: 1;

          transform: translateX(0);
        }


        .contact-left h2 {
          margin: 0;

          font-family: Arial, sans-serif;

          font-size: 30px;

          line-height: 1.05;

          font-weight: 800;

          letter-spacing: -0.8px;

          text-shadow:
            0 0 8px rgba(255,255,255,0.15);
        }


        .contact-left h2 span {
          display: block;

          color: #35d7ff;

          font-size: 33px;

          text-shadow:
            0 0 8px rgba(0,210,255,0.9),
            0 0 18px rgba(0,150,255,0.6),
            0 0 35px rgba(0,120,255,0.25);
        }


        .contact-left p {
          margin: 15px 0 17px;

          font-size: 12px;

          line-height: 1.55;

          color: rgba(255,255,255,0.78);
        }


        /* =========================================
           STAR
        ========================================= */

        .small-star {
          position: absolute;

          right: 12%;

          top: 25px;

          color: #31cfff;

          font-size: 18px;

          text-shadow:
            0 0 8px #20cfff,
            0 0 18px #168cff;

          animation:
            starPulse 2s ease-in-out infinite;
        }


        /* =========================================
           BUTTON
        ========================================= */

        .contact-button {
          display: flex;

          align-items: center;

          justify-content: center;

          gap: 10px;

          width: 132px;

          height: 34px;

          border: 1px solid rgba(0,210,255,0.7);

          border-radius: 8px;

          background:
            linear-gradient(
              135deg,
              #087ec5,
              #168ee8
            );

          color: white;

          font-size: 11px;

          font-weight: 700;

          cursor: pointer;

          box-shadow:
            0 0 10px rgba(0,170,255,0.4),
            inset 0 0 12px rgba(255,255,255,0.08);

          transition:
            transform 0.3s ease,
            box-shadow 0.3s ease;
        }


        .contact-button:hover {
          transform:
            translateY(-3px)
            scale(1.04);

          box-shadow:
            0 0 15px rgba(0,210,255,0.8),
            0 0 30px rgba(0,120,255,0.4);
        }


        .arrow {
          font-size: 15px;

          animation:
            arrowMove 1.4s ease-in-out infinite;
        }


        /* =========================================
           CONTACT INFO
        ========================================= */

        .contact-info {
          position: relative;

          min-height: 160px;

          padding: 17px 19px;

          border-radius: 11px;

          border: 1px solid rgba(0,180,255,0.35);

          background:
            linear-gradient(
              145deg,
              rgba(7,31,58,0.82),
              rgba(4,17,37,0.7)
            );

          box-shadow:
            0 0 12px rgba(0,150,255,0.15),
            inset 0 0 25px rgba(0,150,255,0.05);

          backdrop-filter: blur(3px);

          opacity: 0;

          transform:
            translateY(30px)
            scale(0.96);

          transition:
            opacity 0.9s ease 0.2s,
            transform 0.9s ease 0.2s;
        }


        .show .contact-info {
          opacity: 1;

          transform:
            translateY(0)
            scale(1);
        }


        .contact-info:hover {
          box-shadow:
            0 0 18px rgba(0,170,255,0.3),
            inset 0 0 25px rgba(0,150,255,0.08);
        }


        .contact-info h3 {
          margin: 0 0 13px;

          color: #31d4ff;

          font-size: 14px;

          font-weight: 800;

          letter-spacing: 0.3px;

          text-shadow:
            0 0 8px rgba(0,210,255,0.65);
        }


        .info-item {
          display: flex;

          align-items: center;

          gap: 10px;

          margin: 10px 0;

          color: rgba(255,255,255,0.86);

          font-size: 11px;

          min-width: 0;
        }


        /* =========================================
           CONTACT LINKS
        ========================================= */

        .contact-link {
          text-decoration: none;

          color: inherit;

          cursor: pointer;

          transition:
            transform 0.25s ease,
            color 0.25s ease,
            text-shadow 0.25s ease;
        }


        .contact-link:hover {
          transform: translateX(5px);

          color: #42cfff;

          text-shadow:
            0 0 8px rgba(66,207,255,0.8),
            0 0 18px rgba(66,207,255,0.4);
        }


        .contact-link .info-icon {
          transition:
            transform 0.25s ease;
        }


        .contact-link:hover .info-icon {
          transform: scale(1.15);
        }


        .info-icon {
          width: 18px;

          min-width: 18px;

          text-align: center;

          color: #28d8ff;

          font-size: 15px;

          text-shadow:
            0 0 8px #19cfff;
        }


        .available {
          color: rgba(255,255,255,0.85);
        }


        .online-dot {
          width: 6px;
          height: 6px;

          min-width: 6px;

          margin-left: 2px;

          border-radius: 50%;

          background: #36e95c;

          box-shadow:
            0 0 7px #36e95c,
            0 0 14px rgba(50,255,90,0.6);

          animation:
            onlinePulse 1.7s ease-in-out infinite;
        }


        /* =========================================
           MOVING GLOW
        ========================================= */

        .info-glow {
          position: absolute;

          left: 0;

          top: 15px;

          width: 2px;

          height: 45px;

          background: #24eaff;

          box-shadow:
            0 0 8px #24eaff,
            0 0 18px #24eaff;

          animation:
            infoGlowMove 3s linear infinite;
        }


        /* =========================================
           PAPER PLANE
        ========================================= */

        .plane-area {
          position: relative;

          height: 190px;

          display: flex;

          justify-content: center;

          align-items: center;

          opacity: 0;

          transform:
            translateX(45px)
            scale(0.9);

          transition:
            opacity 1s ease 0.35s,
            transform 1s ease 0.35s;
        }


        .show .plane-area {
          opacity: 1;

          transform:
            translateX(0)
            scale(1);
        }


        .plane {
          position: relative;

          width: 110px;

          height: 110px;

          display: flex;

          align-items: center;

          justify-content: center;

          transform:
            rotate(-8deg);

          animation:
            planeFloat 4s ease-in-out infinite;
        }


        .plane-body {
          font-size: 88px;

          color: #5be3ff;

          transform:
            rotate(-30deg);

          filter:
            drop-shadow(0 0 5px #00cfff)
            drop-shadow(0 0 15px #008cff)
            drop-shadow(0 0 30px rgba(0,140,255,0.7));

          animation:
            planeGlow 2.5s ease-in-out infinite;
        }


        /* =========================================
           FLIGHT PATH
        ========================================= */

        .flight-path {
          position: absolute;

          width: 125px;

          height: 75px;

          left: 5px;

          bottom: 20px;

          border-left:
            2px dashed rgba(60,220,255,0.5);

          border-bottom:
            2px dashed rgba(60,220,255,0.5);

          border-radius:
            0 0 0 60px;

          transform:
            rotate(-25deg);

          opacity: 0.7;
        }


        .flight-path span {
          position: absolute;

          width: 8px;

          height: 8px;

          border-radius: 50%;

          background: #3fe3ff;

          box-shadow:
            0 0 8px #3fe3ff;

          animation:
            pathDot 3s linear infinite;
        }


        /* =========================================
           FOOTER
        ========================================= */

        .contact-footer {
          position: absolute;

          z-index: 6;

          left: 50%;

          bottom: 17px;

          transform:
            translateX(-50%);

          width: 100%;

          max-width: 950px;

          display: flex;

          justify-content: center;

          align-items: center;

          gap: 120px;

          font-size: 10px;

          color:
            rgba(255,255,255,0.65);

          white-space: nowrap;
        }


        .heart {
          color: #ff174f;

          font-size: 18px;

          text-shadow:
            0 0 8px #ff174f,
            0 0 18px rgba(255,0,70,0.5);

          animation:
            heartBeat 1.5s ease-in-out infinite;
        }


        /* =========================================
           BACK TOP
        ========================================= */

        .back-top {
          position: absolute;

          z-index: 10;

          right: 3%;

          bottom: 40px;

          width: 50px;

          height: 50px;

          border-radius: 50%;

          border:
            1px solid rgba(80,210,255,0.65);

          background:
            linear-gradient(
              145deg,
              #126bb5,
              #075090
            );

          color: white;

          font-size: 25px;

          cursor: pointer;

          box-shadow:
            0 0 10px rgba(0,160,255,0.55),
            inset 0 0 10px rgba(255,255,255,0.08);

          transition:
            transform 0.3s ease,
            box-shadow 0.3s ease;
        }


        .back-top:hover {
          transform:
            translateY(-5px)
            scale(1.08);

          box-shadow:
            0 0 18px rgba(0,200,255,0.8),
            0 0 30px rgba(0,130,255,0.45);
        }


        /* =========================================
           ANIMATIONS
        ========================================= */

        @keyframes backgroundPulse {
          0%,
          100% {
            transform: scale(1.02);
          }

          50% {
            transform: scale(1.045);
          }
        }


        @keyframes particleFloat {
          0%,
          100% {
            opacity: 0.25;
            transform: translateY(0);
          }

          50% {
            opacity: 1;
            transform: translateY(-14px);
          }
        }


        @keyframes starPulse {
          0%,
          100% {
            transform: scale(1);
            opacity: 0.6;
          }

          50% {
            transform:
              scale(1.25)
              rotate(10deg);

            opacity: 1;
          }
        }


        @keyframes arrowMove {
          0%,
          100% {
            transform: translateX(0);
          }

          50% {
            transform: translateX(4px);
          }
        }


        @keyframes onlinePulse {
          0%,
          100% {
            transform: scale(1);
            opacity: 0.7;
          }

          50% {
            transform: scale(1.5);
            opacity: 1;
          }
        }


        @keyframes infoGlowMove {
          0% {
            top: 10px;
          }

          50% {
            top: calc(100% - 55px);
          }

          100% {
            top: 10px;
          }
        }


        @keyframes planeFloat {
          0%,
          100% {
            transform:
              translateY(0)
              rotate(-8deg);
          }

          50% {
            transform:
              translateY(-12px)
              rotate(-5deg);
          }
        }


        @keyframes planeGlow {
          0%,
          100% {
            filter:
              drop-shadow(0 0 5px #00cfff)
              drop-shadow(0 0 15px #008cff);
          }

          50% {
            filter:
              drop-shadow(0 0 10px #00e5ff)
              drop-shadow(0 0 25px #008cff)
              drop-shadow(0 0 40px rgba(0,140,255,0.7));
          }
        }


        @keyframes pathDot {
          0% {
            left: 0;
            top: 100%;
          }

          50% {
            left: 50%;
            top: 40%;
          }

          100% {
            left: 100%;
            top: 0;
          }
        }


        @keyframes heartBeat {
          0%,
          100% {
            transform: scale(1);
          }

          15% {
            transform: scale(1.2);
          }

          30% {
            transform: scale(1);
          }

          45% {
            transform: scale(1.15);
          }
        }


        /* =========================================
           TABLET
        ========================================= */

        @media (max-width: 1050px) {

          .contact-container {
            grid-template-columns:
              1fr
              1fr;

            gap: 25px;
          }

          .plane-area {
            display: none;
          }

          .contact-footer {
            gap: 50px;
          }
        }


        /* =========================================
           MOBILE
        ========================================= */

        @media (max-width: 650px) {

          .contact-section {
            min-height: auto;

            padding:
              55px 20px
              95px;
          }


          .contact-container {
            width: 100%;

            display: flex;

            flex-direction: column;

            align-items: center;

            gap: 32px;

            text-align: center;
          }


          /* LEFT CONTENT */

          .contact-left {
            width: 100%;

            max-width: 420px;
          }


          .contact-left h2 {
            font-size: 26px;

            line-height: 1.1;
          }


          .contact-left h2 span {
            font-size: 29px;
          }


          .contact-left p {
            margin:
              14px auto
              18px;

            max-width: 320px;

            font-size: 11px;

            line-height: 1.6;
          }


          .small-star {
            right: 8%;

            top: 12px;

            font-size: 15px;
          }


          .contact-button {
            margin: 0 auto;

            width: 135px;

            height: 36px;
          }


          /* CONTACT INFO */

          .contact-info {
            width: 100%;

            max-width: 360px;

            min-height: auto;

            padding:
              19px 17px;

            text-align: left;

            border-radius: 12px;
          }


          .contact-info h3 {
            font-size: 13px;

            margin-bottom: 14px;
          }


          .info-item {
            width: 100%;

            margin: 11px 0;

            font-size: 10px;

            gap: 9px;
          }


          .info-item span:last-child {
            overflow-wrap: anywhere;
          }


          .available {
            align-items: flex-start;
          }


          .available > span:nth-child(2) {
            flex: 1;
          }


          /* HIDE PLANE */

          .plane-area {
            display: none;
          }


          /* FOOTER */

          .contact-footer {
            position: absolute;

            left: 20px;
            right: 20px;

            bottom: 18px;

            transform: none;

            width: auto;

            max-width: none;

            display: flex;

            flex-direction: column;

            justify-content: center;

            align-items: center;

            gap: 5px;

            font-size: 8px;

            line-height: 1.4;

            white-space: normal;

            text-align: center;
          }


          .heart {
            display: none;
          }


          .copyright,
          .built {
            max-width: 100%;
          }


          /* BACK TO TOP */

          .back-top {
            width: 40px;

            height: 40px;

            right: 18px;

            bottom: 72px;

            font-size: 20px;
          }
        }


        /* =========================================
           SMALL MOBILE
        ========================================= */

        @media (max-width: 400px) {

          .contact-section {
            padding:
              48px 16px
              90px;
          }


          .contact-left h2 {
            font-size: 24px;
          }


          .contact-left h2 span {
            font-size: 27px;
          }


          .contact-left p {
            font-size: 10px;
          }


          .contact-info {
            max-width: 100%;

            padding:
              17px 14px;
          }


          .info-item {
            font-size: 9px;

            gap: 8px;
          }


          .info-icon {
            font-size: 14px;
          }


          .contact-footer {
            font-size: 7.5px;
          }


          .back-top {
            width: 38px;

            height: 38px;

            right: 14px;

            bottom: 68px;

            font-size: 18px;
          }
        }

      `}</style>
    </section>
  );
}