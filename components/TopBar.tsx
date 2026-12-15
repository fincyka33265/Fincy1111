"use client";

import { useEffect, useState } from "react";

const sections = [
  { id: "overview", n: "01" },
  { id: "work", n: "02" },
  { id: "about", n: "03" },
  { id: "contact", n: "04" },
];

export default function TopBar() {
  const [active, setActive] = useState("overview");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header className="topbar">
      <span className="brand">Your Name</span>
      <nav aria-label="Sections">
        <span className="label">Section</span>
        {sections.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className={`dot${active === s.id ? " active" : ""}`}
            aria-current={active === s.id ? "true" : undefined}
          >
            {s.n}
          </a>
        ))}
      </nav>
      <a className="contact-btn" href="#contact">Get in touch</a>
    </header>
  );
}
