import React, { useEffect, useRef, useState } from "react";
import { FiArrowUpRight, FiMenu, FiX } from "react-icons/fi";
import { profile } from "../data/portfolioData";

const sections = [
  ["top", "Home"],
  ["sentinelops", "AI work"],
  ["experience", "Experience"],
  ["projects", "Projects"],
  ["education", "Education"],
  ["contact", "Contact"],
];

export default function Header() {
  const header = useRef(null);
  const mobile = useRef(null);
  const [active, setActive] = useState("top");

  useEffect(() => {
    const bar = header.current;
    const menu = mobile.current;
    const targets = sections.map(([id]) => document.getElementById(id));
    const root = document.documentElement;
    let frame;
    function update() {
      frame = undefined;
      const bottom = window.scrollY + window.innerHeight >= root.scrollHeight - 2;
      const passed = targets.filter(el => el.getBoundingClientRect().top <= bar.offsetHeight + 28);
      // On tall screens both end sections can share the same scroll position.
      const linked = targets.find(el => "#" + el.id === window.location.hash);
      const atEnd = linked && linked.getBoundingClientRect().top >= bar.offsetHeight - 1
        ? linked.id : "contact";
      setActive(bottom ? atEnd : passed.at(-1)?.id || "top");
    }
    function schedule() {
      frame ??= requestAnimationFrame(update);
    }
    function measure() {
      root.style.setProperty("--header", bar.offsetHeight + "px");
      if (!menu.getClientRects().length) menu.open = false;
      schedule();
    }
    function closeOutside(event) {
      if (!menu.contains(event.target)) menu.open = false;
    }
    function onKey(event) {
      if (event.key === "Escape" && menu.open) {
        menu.open = false;
        menu.querySelector("summary").focus();
      }
    }
    const observer = window.ResizeObserver && new ResizeObserver(measure);
    observer?.observe(bar);
    observer?.observe(document.body);
    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measure);
    window.addEventListener("hashchange", schedule);
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    document.addEventListener("keydown", onKey);
    return () => {
      observer?.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
      window.removeEventListener("hashchange", schedule);
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const links = sections.map(([id, label]) => (
    <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined}
      onClick={() => { mobile.current.open = false; }}>
      {label}
    </a>
  ));
  const resume = (
    <a className="resume-link" href={profile.resumeHref} target="_blank" rel="noreferrer"
      onClick={() => { mobile.current.open = false; }}>
      Résumé <FiArrowUpRight aria-hidden="true" />
    </a>
  );

  return (
    <header ref={header}>
      <div className="container navbar">
        <a className="brand" href="#top">
          <img src="/sai-96.webp" srcSet="/sai-96.webp 1x, /sai-192.webp 2x"
            width="44" height="44" alt="" />
          {profile.name}
        </a>
        <nav aria-label="Main">{links}</nav>
        {resume}
        <details ref={mobile} className="mobile">
          <summary aria-label="Navigation menu"><FiMenu /><FiX /></summary>
          <nav aria-label="Mobile">{links}{resume}</nav>
        </details>
      </div>
    </header>
  );
}
