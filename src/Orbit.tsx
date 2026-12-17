import { useRef } from "react";
import { Braces, Database, Terminal } from "lucide-react";

export function Orbit() {
  const surface = useRef<HTMLElement>(null);
  function move(x: number, y: number) {
    const el = surface.current;
    if (!el) return;
    el.style.setProperty("--dx", x + "px");
    el.style.setProperty("--dy", y + "px");
  }
  return (
    <figure
      ref={surface}
      onPointerMove={(e) => {
        if (
          e.pointerType !== "mouse" ||
          matchMedia("(prefers-reduced-motion: reduce)").matches
        )
          return;
        const box = e.currentTarget.getBoundingClientRect();
        move(
          ((e.clientX - box.left) / box.width - 0.5) * 24,
          ((e.clientY - box.top) / box.height - 0.5) * 24,
        );
      }}
      onPointerLeave={() => move(0, 0)}
    >
      <div className="track" />
      <div className="track inner" />
      <div className="portrait">
        <img src="/profile%20photo.jpeg" alt="Tanmay Pawar" />
      </div>
      <div className="satellites" aria-hidden="true">
        <span>
          <svg
            viewBox="0 0 40 40"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          >
            {[0, 60, 120].map((r) => (
              <ellipse
                key={r}
                cx="20"
                cy="20"
                rx="18"
                ry="7"
                transform={"rotate(" + r + " 20 20)"}
              />
            ))}
            <circle cx="20" cy="20" r="2.5" fill="currentColor" />
          </svg>
          React
        </span>
        <span>
          <Terminal />
          Node.js
        </span>
        <span>
          <Database />
          MongoDB
        </span>
        <span>
          <Braces />
          Express
        </span>
      </div>
    </figure>
  );
}
