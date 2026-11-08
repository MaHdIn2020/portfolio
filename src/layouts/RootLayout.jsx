// src/layouts/RootLayout.jsx
// Lenis smooth scroll + GSAP ScrollTrigger + section reveals.
// Preloader gates the initial animation on first visit.
import { useEffect, useRef, useState } from "react";
import { Outlet } from "react-router";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Preloader from "../components/Preloader";

export default function RootLayout() {
  const [entered, setEntered] = useState(false);
  const lenisRef = useRef(null);

  // Lock scroll until preloader finishes
  useEffect(() => {
    document.documentElement.style.overflow = entered ? "" : "hidden";
    if (lenisRef.current) {
      if (entered) lenisRef.current.start();
      else lenisRef.current.stop();
    }
    return () => { document.documentElement.style.overflow = ""; };
  }, [entered]);

  // Cursor spotlight — lights the background wherever the pointer goes
  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 3;
    let currentX = targetX;
    let currentY = targetY;
    const root = document.documentElement;
    const step = () => {
      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;
      root.style.setProperty("--spot-x", `${currentX}px`);
      root.style.setProperty("--spot-y", `${currentY}px`);
      raf = requestAnimationFrame(step);
    };
    const onMove = (e) => { targetX = e.clientX; targetY = e.clientY; };
    root.addEventListener("mousemove", onMove);
    raf = requestAnimationFrame(step);
    return () => { root.removeEventListener("mousemove", onMove); cancelAnimationFrame(raf); };
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let lenis = null;
    let tick = null;

    if (!reduced) {
      lenis = new Lenis({ duration: 1.05, smoothWheel: true, wheelMultiplier: 0.92 });
      lenisRef.current = lenis;
      window.__lenis = lenis;
      tick = (time) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      lenis.on("scroll", ScrollTrigger.update);
    }

    window.scrollToSection = (target, offset = -72) => {
      const el = typeof target === "string" ? document.getElementById(target.replace(/^#/, "")) : target;
      if (!el && target !== 0 && target !== "top") return;
      if (window.__lenis) {
        if (target === 0 || target === "top") {
          window.__lenis.scrollTo(0, { duration: 1.15 });
        } else {
          window.__lenis.scrollTo(el, { offset, duration: 1.1 });
        }
      } else if (target === 0 || target === "top") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY + offset;
        window.scrollTo({ top: y, behavior: "smooth" });
      }
    };

    const ctx = gsap.context(() => {
      if (reduced) return;
      gsap.utils.toArray("[data-reveal]").forEach((el) => {
        gsap.fromTo(el, { y: 22, autoAlpha: 0 }, {
          y: 0, autoAlpha: 1, duration: 0.75, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });
    });

    const refresh = setTimeout(() => ScrollTrigger.refresh(), 400);
    return () => {
      clearTimeout(refresh);
      ctx.revert();
      if (tick) gsap.ticker.remove(tick);
      if (lenis) lenis.destroy();
      delete window.__lenis;
    };
  }, []);

  return (
    <>
      <div className="viewport-frame" aria-hidden="true" />
      <div className="cursor-glow" aria-hidden="true" />
      <div className="cursor-spot" aria-hidden="true" />
      {!entered && <Preloader onDone={() => { setEntered(true); setTimeout(() => ScrollTrigger.refresh(), 200); }} />}
      <div style={{ opacity: entered ? 1 : 0, transition: "opacity .6s ease" }}>
        <Navbar />
        <Outlet />
        <Footer />
      </div>
    </>
  );
}
