import { Link } from "react-router-dom";

const columns = [
  {
    heading: "Cinema",
    links: [
      { label: "Home", to: "/" },
      { label: "Films", to: "/films" },
      { label: "Flagship Series", to: "/series" },
      { label: "Plates", to: "/gallery" },
      { label: "Original Worlds", to: "/worlds" },
      { label: "Director’s Profile", to: "/portfolio" },
    ],
  },
  {
    heading: "Studio",
    links: [
      { label: "Marginalia", to: "/marginalia" },
      { label: "Old Masters AI", to: "/old-masters-ai" },
      { label: "Contact", to: "/contact" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-line px-6 py-16 text-center">
      <div className="mx-auto grid max-w-3xl justify-items-center gap-12 sm:grid-cols-3">
        {columns.map((column) => (
          <div key={column.heading}>
            <p className="tracked text-xs text-gold">{column.heading}</p>
            <ul className="mt-5 space-y-3">
              {column.links.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="font-body text-base text-silver transition-colors duration-300 hover:text-gold-bright"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <p className="tracked text-xs text-gold">Elsewhere</p>
          <ul className="mt-5 space-y-3">
            <li>
              <a
                href="https://x.com/saintandspecter"
                target="_blank"
                rel="noreferrer noopener"
                className="font-body text-base text-silver transition-colors duration-300 hover:text-gold-bright"
              >
                X / Social
              </a>
            </li>
            <li>
              <a
                href="https://ko-fi.com/saintandspecter"
                target="_blank"
                rel="noreferrer noopener"
                className="font-body text-base text-silver transition-colors duration-300 hover:text-gold-bright"
              >
                Support
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-16 text-center">
        <img
          src="/media/brand/profile-logo.jpg"
          alt="Saint & Specter medallion"
          className="mx-auto h-16 w-16 rounded-full border border-line object-cover"
        />
        <p className="tracked mt-5 text-xs text-muted">
          Saint &amp; Specter — Myth · Literature · Faith · Fantasy · The Supernatural
        </p>
      </div>
    </footer>
  );
}
