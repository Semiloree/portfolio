"use client";

// Smooth-scrolls to an in-page section instead of a hard navigation.
export default function SmoothLink({ href, className, onClick, children }) {
  function handleClick(e) {
    if (href.startsWith("#")) {
      e.preventDefault();
      const target = document.getElementById(href.slice(1));
      if (target) {
        const offset = 70;
        const top =
          target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: "smooth" });
      }
      if (history.pushState) history.pushState(null, "", href);
    }
    onClick?.(e);
  }

  return (
    <a href={href} className={className} onClick={handleClick}>
      {children}
    </a>
  );
}
