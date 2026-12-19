import { Link, useSearchParams } from "react-router-dom";
import PageMeta from "../components/PageMeta";
import ProjectGrid from "../components/ProjectGrid";
import { projects, projectCategories } from "../data/projects";

const filters = [{ id: "", label: "All" }, ...projectCategories];

export default function ProjectsPage() {
  const [search] = useSearchParams();
  const selected = filters.find(({ id }) => id === search.get("section")) ?? filters[0];
  const visible = selected.id
    ? projects.filter(({ categoryId }) => categoryId === selected.id)
    : projects;

  return (
    <main className="directory wrap">
      <PageMeta title="Projects — Zhengwen Tang" description="Hardware and software projects by Zhengwen Tang, from RISC-V silicon and FPGA inference to a Lisp interpreter." />
      <h1>Projects</h1>
      <nav className="filters" aria-label="Filter projects">
        {filters.map((filter) => (
          <Link
            key={filter.id}
            to={filter.id ? `/projects?section=${filter.id}` : "/projects"}
            aria-current={filter === selected ? "page" : undefined}
          >
            {filter.label}
          </Link>
        ))}
      </nav>
      <ProjectGrid projects={visible} heading="h2" />
    </main>
  );
}
