import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Star } from "./Ornament";

const nav = [
  { label: "Home", to: "/" },
  { label: "Films", to: "/films" },
  { label: "Plates", to: "/gallery" },
  { label: "Flagship Series", to: "/series" },
  { label: "Original Worlds", to: "/worlds" },
  { label: "Director’s Profile", to: "/portfolio" },
  { label: "Marginalia", to: "/marginalia" },
  { label: "Old Masters AI", to: "/old-masters-ai" },
  { label: "Contact", to: "/contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-obsidian/95 backdrop-blur-md">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:bg-obsidian focus:px-4 focus:py-2 focus:text-gold-bright"
      >
        Skip to content
      </a>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 sm:px-6 xl:gap-5">
        <Link
          to="/"
          onClick={() => setOpen(false)}
          className="flex shrink-0 items-center gap-3"
        >
          <img
            src="/media/brand/profile-logo.jpg"
            alt="Saint & Specter medallion"
            className="h-10 w-10 rounded-full border border-line object-cover"
          />
          <span className="font-display text-sm tracking-[0.14em] text-silver uppercase sm:text-base">
            Saint &amp; Specter
          </span>
        </Link>

        <nav className="hidden min-w-0 items-center gap-1 xl:flex 2xl:gap-1.5" aria-label="Main">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                `inline-flex min-h-11 items-center whitespace-nowrap px-2 py-2 text-[0.85rem] font-medium tracking-wide transition-colors duration-300 xl:px-2.5 xl:text-[0.9rem] 2xl:px-3 2xl:text-[0.95rem] ${
                  isActive ? "text-gold-bright" : "text-silver hover:text-gold-bright"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="flex h-11 w-11 items-center justify-center text-gold-bright xl:hidden"
        >
          {open ? (
            <Star className="h-4 w-4" />
          ) : (
            <span className="flex w-6 flex-col gap-[6px]">
              <span className="h-0.5 w-full bg-gold-bright" />
              <span className="h-0.5 w-full bg-gold-bright" />
              <span className="h-0.5 w-full bg-gold-bright" />
            </span>
          )}
        </button>
      </div>

      {open && (
        <nav className="border-t border-line bg-obsidian px-6 pt-4 pb-8 xl:hidden" aria-label="Main">
          <ul className="flex flex-col items-stretch gap-1">
            {nav.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === "/"}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `flex min-h-12 items-center justify-center px-4 py-3 text-lg font-medium tracking-wide ${
                      isActive ? "text-gold-bright" : "text-silver"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
