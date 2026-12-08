"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";
import { FiCode, FiLayout, FiCpu } from "react-icons/fi";

const faces = [
  { cls: "front", icon: <FiCode size={34} /> },
  { cls: "back", icon: <FiLayout size={34} /> },
  { cls: "right", icon: <FiCpu size={34} /> },
  { cls: "left", icon: <FiCode size={34} /> },
  { cls: "top", icon: <FiLayout size={34} /> },
  { cls: "bottom", icon: <FiCpu size={34} /> },
];

export default function SpinningBox() {
  const ref = useRef(null);
  // Pause the spin when the box is off-screen so it costs nothing while scrolling
  const inView = useInView(ref);

  return (
    <div ref={ref} className="scene mx-auto h-[180px] w-[180px]">
      <div
        className="cube"
        style={{ animationPlayState: inView ? "running" : "paused" }}
      >
        {faces.map((f) => (
          <div key={f.cls} className={`cube-face ${f.cls} text-accent`}>
            {f.icon}
          </div>
        ))}
      </div>
    </div>
  );
}