import React, { useEffect, useState, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollSmoother } from "gsap-trial/ScrollSmoother";

import axios from "axios";

gsap.registerPlugin(ScrollSmoother, ScrollTrigger);

const Passwordchecker = () => {
  const [password, setpassword] = useState('');
  const [strength, setstrength] = useState('');
  const inputRef = useRef(null);
  const underlineRef = useRef(null);
  const headingRef = useRef(null);
  const resultRef = useRef(null);
  const timeoutRef = useRef(null);

  useEffect(() => {
    const smoother = ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: 1.5,
      effects: true,
    });
    return () => smoother.kill();
  }, []);

 

  // ✅ Live checking with backend (debounced)
  useEffect(() => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);

    if (!password) {
      setstrength("");
      gsap.to(underlineRef.current, {
        width: "0%",
        backgroundColor: "transparent",
        duration: 0.3,
      });
      return;
    }

    timeoutRef.current = setTimeout(async () => {
      try {
        const res = await axios.post("http://localhost:5000/check", { password });
         console.log("Response from backend:", res.data.strength);

        setstrength(res.data.strength);
      } catch (error) {
        console.error("Server error:", error);
      }
    }, 400);
  }, [password]);

  useEffect(() => {
    if (!underlineRef.current) return;

    const colorMap = {
      weak: "var(--weak-color)",
      moderate: "var(--moderate-color)",
      strong: "var(--strong-color)",
    };

    gsap.to(underlineRef.current, {
      width:
        strength === "weak"
          ? "33%"
          : strength === "moderate"
          ? "66%"
          : strength === "strong"
          ? "100%"
          : "0%",
      backgroundColor: colorMap[strength] || "transparent",
      duration: 0.6,
      ease: "power2.out",
    });
  }, [strength]);

  const getColor = () => {
    if (strength === "weak") return "var(--weak-color)";
    if (strength === "moderate") return "var(--moderate-color)";
    if (strength === "strong") return "var(--strong-color)";
    return "inherit";
  };

  return (
    <>
      <div
        id="smooth-wrapper"
        className="bg-gradient-to-b from-gray-900 to-gray-950 min-h-screen text-gray-200 flex flex-col items-center px-8"
      >
        <div id="smooth-content" className="w-full max-w-2xl text-center relative z-10">
          <h1
          
            className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold mb-10 mt-20 leading-tight tracking-wide text-gray-300"
          >
            PASSWORD STRENGTH CHECKER
          </h1>
        </div>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-6 w-full">
          <div className="relative w-full sm:w-80 md:w-96">
            <input
              type="password"
              ref={inputRef}
              placeholder="enter password"
              value={password}
              onChange={(e) => setpassword(e.target.value)}
              className="w-full p-3 bg-transparent border-b-2 border-neutral-600 outline-none placeholder-neutral-400"
            />
            <div
              ref={underlineRef}
              className="absolute bottom-0 left-0 h-[4px] w-0 rounded-full"
              style={{ backgroundColor: "#444" }}
            ></div>
          </div>
        </div>

        {strength && (
          <h3
            style={{ color: getColor(), marginTop: "20px" }}
            ref={resultRef}
            className="text-xl sm:text-2xl md:text-3xl font-semibold"
          >
            Strength: <span className="capitalize">{strength}</span>
          </h3>
        )}

        <style>{`
          :root {
            --weak-color: #ef4444;
            --moderate-color: #3b82f6;
            --strong-color: #22c55e;
          }
        `}</style>
      </div>
    </>
  );
};

export default Passwordchecker;
