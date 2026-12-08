"use client";

import { useState } from "react";
import Image from "next/image";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

// variant "phone" = tall phone-style frame (UI/UX), "wide" = laptop-style frame (web apps)
export default function ProjectSlider({ images, title, variant = "wide" }) {
  const [index, setIndex] = useState(0);
  const total = images.length;

  const prev = () => setIndex((i) => (i === 0 ? total - 1 : i - 1));
  const next = () => setIndex((i) => (i === total - 1 ? 0 : i + 1));

  const frame =
    variant === "phone"
      ? "mx-auto h-[410px] w-[200px] rounded-[28px] shadow-[0_4px_8px_rgba(0,0,0,0.6)] dark:shadow-[0_4px_8px_rgba(255,255,255,0.35)]"
      : "mx-auto aspect-[16/10] w-full max-w-[500px] rounded-xl border-[6px] border-black bg-background shadow-[0_4px_8px_rgba(0,0,0,0.6)] dark:border-white dark:shadow-[0_4px_8px_rgba(255,255,255,0.35)]";

  return (
    <div className={`group relative overflow-hidden ${frame}`}>
      <div
        className="flex h-full transition-transform duration-500 ease-out"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {images.map((src, i) => (
          <div key={src} className="relative h-full w-full flex-shrink-0">
            <Image
              src={src}
              alt={`${title} screenshot ${i + 1}`}
              fill
              sizes={variant === "phone" ? "200px" : "500px"}
              className="object-contain"
            />
          </div>
        ))}
      </div>

      {total > 1 && (
        <>
          <button
            onClick={prev}
            aria-label="Previous image"
            className="absolute left-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white"
          >
            <FiChevronLeft />
          </button>
          <button
            onClick={next}
            aria-label="Next image"
            className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white"
          >
            <FiChevronRight />
          </button>
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-black/60 px-3 py-1 text-xs text-white">
            {index + 1} / {total}
          </div>
        </>
      )}
    </div>
  );
}