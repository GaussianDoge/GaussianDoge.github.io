import { Link } from "react-router-dom";
import { Arrow } from "../components/Icons";
import PageMeta from "../components/PageMeta";

export default function NotFoundPage() {
  return (
    <main className="not-found wrap">
      <PageMeta title="Page not found — Zhengwen Tang" description="This portfolio page could not be found." />
      <h1>Page not found</h1>
      <Link className="text-link" to="/projects">Browse projects <Arrow direction="right" /></Link>
    </main>
  );
}
