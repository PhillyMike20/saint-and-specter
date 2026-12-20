import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Star } from "./Ornament";

const nav = [
  { label: "Films", to: "/films" },
  { label: "Portfolio", to: "/portfolio" },
  { label: "Exhibitions", to: "/exhibitions" },
  { label: "Marginalia", to: "/marginalia" },
  { label: "Old Masters AI", to: "/old-masters-ai" },
  { label: "Archive", to: "/archive" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-gold/15 bg-obsidian/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-3 sm:px-6">
        <Link
          to="/"
          onClick={() => setOpen(false)}
          className="flex shrink-0 items-center gap-3"
        >
          <img
            src="/media/brand/profile-logo.jpg"
            alt="Saint & Specter medallion"
            className="h-10 w-10 rounded-full border border-gold/30 object-cover"
          />
          <span className="font-display text-[0.68rem] tracking-[0.18em] text-silver uppercase sm:text-[0.74rem]">
            Saint &amp; Specter
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `tracked text-[0.58rem] transition-colors duration-300 ${
                  isActive ? "text-gold-bright" : "text-silver/70 hover:text-gold"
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
          className="flex h-9 w-9 items-center justify-center text-gold lg:hidden"
        >
          {open ? (
            <Star className="h-3 w-3" />
          ) : (
            <span className="flex w-5 flex-col gap-[5px]">
              <span className="h-px w-full bg-gold/80" />
              <span className="h-px w-full bg-gold/80" />
            </span>
          )}
        </button>
      </div>

      {open && (
        <nav className="border-t border-gold/15 bg-obsidian px-6 pt-8 pb-10 lg:hidden">
          <ul className="flex flex-col items-center gap-6">
            {nav.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `tracked font-display text-xs ${
                      isActive ? "text-gold-bright" : "text-silver/80"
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
