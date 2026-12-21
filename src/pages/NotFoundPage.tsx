import { Link } from "react-router-dom";
import { DocumentTitle } from "../components/DocumentTitle";

export function NotFoundPage() {
  return (
    <main className="px-6 py-28 text-center">
      <DocumentTitle title="Not Found — Saint & Specter" />
      <p className="tracked text-sm text-gold">Lost Leaf</p>
      <h1 className="silver-text mt-4 font-display text-4xl tracking-[0.12em] uppercase">
        This hall is dark
      </h1>
      <Link to="/" className="tracked mt-10 inline-block text-sm text-gold-bright">
        Return Home →
      </Link>
    </main>
  );
}
