"use client";

import React, { useEffect, useRef, useState } from "react";

const defaultThoughts = [
  {
    name: "Anu",
    message: "Amazing work!\nKeep shining ✨",
    color: "yellow",
    rotate: "-3deg",
  },
  {
    name: "Harish",
    message: "Your projects\nare inspiring!",
    color: "green",
    rotate: "2deg",
  },
  {
    name: "Priya",
    message: "Love the\ndesign & vibes!",
    color: "pink",
    rotate: "-2deg",
  },
  {
    name: "Karthik",
    message: "Great creativity\nand dedication!",
    color: "blue",
    rotate: "3deg",
  },
];

export default function Thoughts() {
  const [visible, setVisible] = useState(false);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [thoughts, setThoughts] = useState(defaultThoughts);
  const messageRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(true);
    }, 150);

    const savedThoughts = localStorage.getItem("wallOfThoughts");

    if (savedThoughts) {
      try {
        setThoughts(JSON.parse(savedThoughts));
      } catch {
        setThoughts(defaultThoughts);
      }
    }

    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const cleanName = name.trim();
    const cleanMessage = message.trim();

    if (!cleanName || !cleanMessage) {
      alert("Please enter your name and message 💚");
      return;
    }

    const colors = ["yellow", "green", "pink", "blue"];

    const newThought = {
      name: cleanName,
      message: cleanMessage,
      color: colors[thoughts.length % colors.length],
      rotate: `${(thoughts.length % 5) - 2}deg`,
    };

    const updatedThoughts = [...thoughts, newThought].slice(-12);

    setThoughts(updatedThoughts);

    localStorage.setItem("wallOfThoughts", JSON.stringify(updatedThoughts));

    setName("");
    setMessage("");

    setTimeout(() => {
      messageRef.current?.focus();
    }, 100);
  };

  return (
    <section
      id="wall"
      className={`thoughts-section ${visible ? "show" : ""}`}
    >
      
      {/* Decorative floating elements */}
      <div className="thought-star star-1">✦</div>
      <div className="thought-star star-2">✧</div>
      <div className="thought-star star-3">✦</div>
      <div className="thought-star star-4">♡</div>
      <div className="thought-star star-5">✧</div>

      <div className="thoughts-container">

        {/* ================= LEFT TITLE ================= */}
        <div className="thoughts-heading">
          <div className="heading-line"></div>

          <h2>
            WALL OF
            <span>THOUGHTS</span>
          </h2>

          <div className="heading-underline"></div>
        </div>


      {/* ================= STICKY NOTES ================= */}
<div className="notes-wrapper">
  {thoughts.map((thought, index) => {
    return (
      <div
        key={`${thought.name}-${index}`}
        className={`sticky-note ${thought.color}`}
        style={
          {
            "--rotate": thought.rotate,
            "--delay": `${index * 0.18}s`,
          } as React.CSSProperties
        }
      >
        {/* Pin */}
        <div className="pin">
          <div className="pin-head"></div>
          <div className="pin-shadow"></div>
        </div>

        {/* Paper shine */}
        <div className="paper-shine"></div>

        {/* Quote */}
        <div className="quote-mark">“</div>

        {/* Message */}
        <div className="note-message">
          {thought.message.split("\n").map((line, i) => {
            return (
              <React.Fragment key={i}>
                {line}
                {i < thought.message.split("\n").length - 1 && <br />}
              </React.Fragment>
            );
          })}
        </div>

        {/* Name */}
        <div className="note-name">
          — {thought.name}
        </div>

        {/* Glow */}
        <div className="note-glow"></div>
      </div>
    );
  })}


        </div>


        {/* ================= MESSAGE FORM ================= */}
        <div className="message-area">

          <div className="form-glow"></div>

          <h3>Leave a Message</h3>

          <form onSubmit={handleSubmit}>

            <div className="input-group">
              <input
                type="text"
                placeholder="Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="input-group message-input">
              <textarea
                ref={messageRef}
                placeholder="Your Message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>

            <button type="submit">
              <span>Post Message</span>
              <span className="send-icon">➤</span>
            </button>

          </form>

        </div>

      </div>


      {/* ================= STYLES ================= */}
      <style jsx>{`

        /* =========================================
           MAIN SECTION
        ========================================= */

        .thoughts-section {
          position: relative;
          width: 100%;
          min-height: 430px;
          overflow: hidden;

          /* WALL OF THOUGHTS BACKGROUND */
          background-image: url("/images/thought-bg.png");
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;

          color: white;

          padding: 55px 5%;
          box-sizing: border-box;
        }


        .thoughts-container {
          position: relative;
          z-index: 5;

          width: 100%;
          max-width: 1500px;
          margin: 0 auto;

          display: grid;
          grid-template-columns:
            180px
            1fr
            285px;

          align-items: center;
          gap: 28px;
        }


        /* =========================================
           HEADING
        ========================================= */

        .thoughts-heading {
          position: relative;
          align-self: center;

          opacity: 0;
          transform: translateX(-40px);

          transition:
            opacity 0.8s ease,
            transform 0.8s ease;
        }

        .show .thoughts-heading {
          opacity: 1;
          transform: translateX(0);
        }


        .thoughts-heading h2 {
          margin: 0;

          font-family:
            "Arial",
            sans-serif;

          font-size: 28px;
          line-height: 1.15;

          font-weight: 800;

          letter-spacing: -0.8px;
        }


        .thoughts-heading h2 span {
          display: block;

          color: #a8df35;

          text-shadow:
            0 0 8px rgba(150, 255, 50, 0.7),
            0 0 18px rgba(80, 255, 80, 0.35);
        }


        .heading-line {
          width: 34px;
          height: 2px;

          margin-bottom: 10px;

          background: #a8df35;

          box-shadow:
            0 0 8px #a8df35,
            0 0 15px rgba(168, 223, 53, 0.7);
        }


        .heading-underline {
          width: 52px;
          height: 2px;

          margin-top: 12px;

          background: #a8df35;

          box-shadow:
            0 0 8px #a8df35,
            0 0 15px rgba(168, 223, 53, 0.6);
        }


        /* =========================================
           NOTES AREA
        ========================================= */

        .notes-wrapper {
          display: flex;
          justify-content: center;
          align-items: center;

          gap: 22px;

          min-width: 0;
        }


        /* =========================================
           STICKY NOTE
        ========================================= */

        .sticky-note {
          position: relative;

          width: 145px;
          height: 145px;

          flex-shrink: 0;

          padding: 30px 16px 15px;

          box-sizing: border-box;

          transform:
            rotate(var(--rotate))
            translateY(30px);

          opacity: 0;

          animation:
            noteAppear 0.8s cubic-bezier(.17,.67,.35,1.3)
            var(--delay)
            forwards;

          transition:
            transform 0.35s ease,
            box-shadow 0.35s ease;

          filter: drop-shadow(
            0 12px 14px rgba(0, 0, 0, 0.45)
          );
        }


        .show .sticky-note {
          animation:
            noteAppear 0.8s cubic-bezier(.17,.67,.35,1.3)
            var(--delay)
            forwards,
            noteFloat 4s ease-in-out
            calc(var(--delay) + 0.8s)
            infinite;
        }


        .sticky-note:hover {
          transform:
            rotate(0deg)
            translateY(-10px)
            scale(1.06) !important;

          z-index: 20;

          filter: drop-shadow(
            0 18px 25px rgba(0, 0, 0, 0.6)
          );
        }


        /* =========================================
           NOTE COLORS
        ========================================= */

        .sticky-note.yellow {
          background:
            linear-gradient(
              145deg,
              #ffe66d 0%,
              #f8cf38 100%
            );

          color: #17220b;

          box-shadow:
            0 0 12px rgba(255, 220, 70, 0.35),
            inset 0 0 18px rgba(255,255,255,0.15);
        }


        .sticky-note.green {
          background:
            linear-gradient(
              145deg,
              #d5ed55 0%,
              #9bc83b 100%
            );

          color: #16230d;

          box-shadow:
            0 0 15px rgba(170, 255, 60, 0.3),
            inset 0 0 18px rgba(255,255,255,0.15);
        }


        .sticky-note.pink {
          background:
            linear-gradient(
              145deg,
              #ff8b99 0%,
              #e9687c 100%
            );

          color: #271117;

          box-shadow:
            0 0 15px rgba(255, 80, 130, 0.35),
            inset 0 0 18px rgba(255,255,255,0.15);
        }


        .sticky-note.blue {
          background:
            linear-gradient(
              145deg,
              #a8d9ee 0%,
              #72b8d8 100%
            );

          color: #10202b;

          box-shadow:
            0 0 15px rgba(80, 190, 255, 0.35),
            inset 0 0 18px rgba(255,255,255,0.18);
        }


        /* =========================================
           PAPER SHINE
        ========================================= */

        .paper-shine {
          position: absolute;

          top: 0;
          left: 0;

          width: 100%;
          height: 35%;

          background:
            linear-gradient(
              180deg,
              rgba(255,255,255,0.18),
              transparent
            );

          pointer-events: none;
        }


        /* =========================================
           PIN
        ========================================= */

        .pin {
          position: absolute;

          top: -12px;
          left: 50%;

          width: 20px;
          height: 27px;

          transform: translateX(-50%);

          z-index: 5;
        }


        .pin-head {
          width: 14px;
          height: 14px;

          margin: 0 auto;

          border-radius: 50%;

          background:
            radial-gradient(
              circle at 35% 30%,
              #ffffff 0%,
              #22b7a8 20%,
              #087c72 55%,
              #043c37 100%
            );

          box-shadow:
            0 2px 4px rgba(0,0,0,0.5),
            0 0 7px rgba(0,255,220,0.55);
        }


        .pin-shadow {
          position: absolute;

          top: 12px;
          left: 8px;

          width: 3px;
          height: 17px;

          background: #24433d;

          transform: rotate(5deg);

          border-radius: 3px;
        }


        /* =========================================
           QUOTE
        ========================================= */

        .quote-mark {
          position: absolute;

          top: 13px;
          left: 12px;

          font-size: 25px;
          line-height: 1;

          font-weight: 900;

          opacity: 0.65;
        }


        /* =========================================
           NOTE TEXT
        ========================================= */

        .note-message {
          position: relative;
          z-index: 2;

          font-size: 13px;
          line-height: 1.45;

          font-weight: 600;

          text-align: center;
        }


        .note-name {
          position: absolute;

          bottom: 15px;
          left: 0;

          width: 100%;

          text-align: center;

          font-size: 12px;

          font-weight: 700;
        }


        /* =========================================
           NOTE GLOW
        ========================================= */

        .note-glow {
          position: absolute;

          inset: -2px;

          border-radius: 2px;

          opacity: 0;

          transition: opacity 0.3s ease;

          pointer-events: none;
        }


        .sticky-note:hover .note-glow {
          opacity: 1;
        }


        /* =========================================
           MESSAGE FORM
        ========================================= */

        .message-area {
          position: relative;

          min-height: 220px;

          padding: 18px 18px 16px;

          border: 1px solid rgba(50, 255, 220, 0.7);

          border-radius: 14px;

          background:
            linear-gradient(
              145deg,
              rgba(0, 25, 22, 0.65),
              rgba(0, 12, 15, 0.45)
            );

          box-shadow:
            0 0 10px rgba(0,255,220,0.35),
            inset 0 0 25px rgba(0,255,180,0.06);

          opacity: 0;
          transform: translateX(45px);

          transition:
            opacity 0.8s ease 0.35s,
            transform 0.8s ease 0.35s;
        }


        .show .message-area {
          opacity: 1;
          transform: translateX(0);
        }


        /* =========================================
           FORM GLOW ANIMATION
        ========================================= */

        .form-glow {
          position: absolute;

          top: 0;
          left: 0;

          width: 3px;
          height: 55px;

          background: #43ff39;

          border-radius: 5px;

          box-shadow:
            0 0 8px #43ff39,
            0 0 18px #43ff39,
            0 0 30px rgba(0,255,220,0.8);

          animation:
            formLight 3s linear infinite;
        }


        .message-area h3 {
          position: relative;

          margin: -1px 0 14px;

          font-family:
            "Brush Script MT",
            "Segoe Script",
            cursive;

          font-size: 25px;

          font-weight: 500;

          font-style: italic;

          color: #b9ed43;

          text-shadow:
            0 0 7px rgba(120,255,40,0.7),
            0 0 15px rgba(80,255,100,0.35);
        }


        /* =========================================
           INPUTS
        ========================================= */

        .input-group {
          margin-bottom: 10px;
        }


        .input-group input,
        .input-group textarea {
          width: 100%;

          box-sizing: border-box;

          border: 1px solid rgba(40, 255, 220, 0.28);

          border-radius: 7px;

          outline: none;

          background:
            rgba(0, 10, 14, 0.68);

          color: white;

          font-family: Arial, sans-serif;

          font-size: 11px;

          padding: 8px 11px;

          transition:
            border 0.25s ease,
            box-shadow 0.25s ease,
            background 0.25s ease;
        }


        .input-group input {
          height: 32px;
        }


        .input-group textarea {
          height: 62px;

          resize: none;
        }


        .input-group input::placeholder,
        .input-group textarea::placeholder {
          color: rgba(255,255,255,0.6);
        }


        .input-group input:focus,
        .input-group textarea:focus {
          border-color: #35ffd9;

          background:
            rgba(0, 20, 22, 0.8);

          box-shadow:
            0 0 8px rgba(0,255,220,0.35);
        }


        /* =========================================
           BUTTON
        ========================================= */

        .message-area button {
          width: 145px;

          height: 31px;

          display: flex;

          align-items: center;
          justify-content: center;

          gap: 8px;

          margin: 4px auto 0;

          border: 1px solid #3bff8a;

          border-radius: 18px;

          background:
            linear-gradient(
              135deg,
              rgba(40,210,90,0.95),
              rgba(0,145,100,0.95)
            );

          color: white;

          font-size: 10px;

          font-weight: 700;

          cursor: pointer;

          box-shadow:
            0 0 8px rgba(50,255,120,0.4);

          transition:
            transform 0.25s ease,
            box-shadow 0.25s ease;
        }


        .message-area button:hover {
          transform: translateY(-2px) scale(1.03);

          box-shadow:
            0 0 12px rgba(50,255,120,0.75),
            0 0 25px rgba(50,255,120,0.35);
        }


        .send-icon {
          font-size: 11px;

          animation:
            sendFloat 1.5s ease-in-out infinite;
        }


        /* =========================================
           FLOATING DECORATIONS
        ========================================= */

        .thought-star {
          position: absolute;

          z-index: 2;

          color: #83d43d;

          font-size: 17px;

          text-shadow:
            0 0 8px #63ff3d,
            0 0 15px rgba(50,255,100,0.6);

          opacity: 0.75;

          pointer-events: none;

          animation:
            starFloat 4s ease-in-out infinite;
        }


        .star-1 {
          left: 7%;
          top: 24%;
          animation-delay: 0s;
        }


        .star-2 {
          left: 9%;
          top: 58%;
          animation-delay: 1s;
        }


        .star-3 {
          left: 19%;
          top: 20%;
          animation-delay: 2s;
        }


        .star-4 {
          left: 26%;
          top: 68%;
          animation-delay: 0.5s;
        }


        .star-5 {
          right: 4%;
          top: 13%;
          animation-delay: 1.5s;
        }


        /* =========================================
           ANIMATIONS
        ========================================= */

        @keyframes noteAppear {
          0% {
            opacity: 0;

            transform:
              rotate(var(--rotate))
              translateY(45px)
              scale(0.75);
          }

          70% {
            transform:
              rotate(var(--rotate))
              translateY(-5px)
              scale(1.03);
          }

          100% {
            opacity: 1;

            transform:
              rotate(var(--rotate))
              translateY(0)
              scale(1);
          }
        }


        @keyframes noteFloat {
          0%,
          100% {
            margin-top: 0;
          }

          50% {
            margin-top: -5px;
          }
        }


        @keyframes formLight {
          0% {
            top: 0;
            opacity: 0.5;
          }

          45% {
            opacity: 1;
          }

          100% {
            top: calc(100% - 55px);
            opacity: 0.6;
          }
        }


        @keyframes starFloat {
          0%,
          100% {
            transform:
              translateY(0)
              rotate(0deg);

            opacity: 0.5;
          }

          50% {
            transform:
              translateY(-9px)
              rotate(12deg);

            opacity: 1;
          }
        }


        @keyframes sendFloat {
          0%,
          100% {
            transform: translateX(0);
          }

          50% {
            transform: translateX(3px);
          }
        }


        /* =========================================
           TABLET
        ========================================= */

        /* =========================================
           TABLET
        ========================================= */

        @media (max-width: 1050px) and (min-width: 851px) {

          .thoughts-section {
           padding: 50px 3%;
          }

          .thoughts-container {
           grid-template-columns: 145px 1fr 235px;
           gap: 18px;
          }

          .notes-wrapper {
           gap: 10px;
          }

          .sticky-note {
           width: 115px;
           height: 130px;
           padding: 28px 9px 14px;
          }

          .note-message {
           font-size: 10px;
          }

          .note-name {
           font-size: 10px;
          }

          .thoughts-heading h2 {
           font-size: 23px;
          }

          .message-area {
           padding: 16px;
          }

          .message-area h3 {
           font-size: 22px;
          }
        }


        /* =========================================
           MOBILE
        ========================================= */

        @media (max-width: 850px) {

          .thoughts-section {
           min-height: auto;
           padding: 55px 20px 60px;
          }

          .thoughts-container {
           width: 100%;
           max-width: 500px;
           margin: 0 auto;

           display: flex;
           flex-direction: column;

           gap: 35px;
          }

          .thoughts-heading {
           width: 100%;
           text-align: center;

           transform: translateY(-20px);
          }

          .show .thoughts-heading {
           transform: translateY(0);
          }

          .thoughts-heading h2 {
           font-size: 27px;
          }

          .heading-line,
          .heading-underline {
           margin-left: auto;
           margin-right: auto;
          }

          .notes-wrapper {
           width: 100%;

           display: grid;
           grid-template-columns: repeat(2, minmax(0, 145px));

           justify-content: center;
           align-items: center;

           gap: 28px 22px;
          }

          .sticky-note {
           width: 145px;
           height: 145px;

           justify-self: center;
          }

          .note-message {
           font-size: 12px;
           line-height: 1.45;
          }

          .note-name {
           font-size: 11px;
           bottom: 14px;
          }

          .message-area {
           width: 100%;
           max-width: 360px;

           min-height: 220px;

           margin: 0 auto;
          }

          .message-area h3 {
           font-size: 24px;
          }

          .thought-star {
           font-size: 14px;
          }

          .star-1 {
           left: 5%;
           top: 20%;
          }

          .star-2 {
           left: 4%;
           top: 55%;
          }

          .star-3 {
           left: 12%;
           top: 38%;
          }

          .star-4 {
           left: auto;
           right: 7%;
           top: 62%;
          }

          .star-5 {
           right: 5%;
           top: 15%;
          }
        }


        /* =========================================
           SMALL MOBILE
        ========================================= */

        @media (max-width: 480px) {

          .thoughts-section {
           padding: 45px 15px 55px;
          }

          .thoughts-container {
           gap: 30px;
          }

          .thoughts-heading h2 {
           font-size: 25px;
          }

          .notes-wrapper {
           grid-template-columns: repeat(2, minmax(0, 135px));
           gap: 24px 14px;
          }

          .sticky-note {
           width: 135px;
           height: 135px;

           padding: 28px 10px 14px;
          }

          .note-message {
           font-size: 10.5px;
          }

          .note-name {
           font-size: 10px;
           bottom: 13px;
          }

          .quote-mark {
           top: 11px;
           left: 10px;
           font-size: 22px;
          }

          .message-area {
           max-width: 100%;
           padding: 16px;
          }

          .message-area h3 {
           font-size: 22px;
          }
        }


        /* =========================================
           VERY SMALL PHONES
        ========================================= */

        @media (max-width: 350px) {

          .notes-wrapper {
           grid-template-columns: 1fr;
          }

          .sticky-note {
           width: 145px;
           height: 145px;
          }
        }

      `}</style>
    </section>
  );
}