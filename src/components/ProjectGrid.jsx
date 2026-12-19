import { Link } from "react-router-dom";
import { Arrow } from "./Icons";
import array from "../assets/array.svg";
import lisp from "../assets/lisp.svg";
import peers from "../assets/peers.svg";
import landscape from "../assets/landscape.svg";

const illustrations = {
  "llm-accelerator": array,
  "lisp-interpreter": lisp,
  "meow-talk": peers,
  "rpg-engine": landscape,
};

export function ProjectCover({ project }) {
  const { slug, figures } = project;
  const src = illustrations[slug] || `${import.meta.env.BASE_URL}assets/${figures[0].file}`;

  return (
    <span className={`cover cover-${slug}`}>
      <img src={src} alt="" loading={project.featured ? "eager" : "lazy"} />
    </span>
  );
}

export default function ProjectGrid({ projects, heading: Heading = "h3" }) {
  return (
    <div className="project-grid">
      {projects.map((project) => (
        <Link className="project" key={project.slug} to={`/projects/${project.slug}`}>
          <ProjectCover project={project} />
          <div className="project-title">
            <Heading>{project.title}</Heading>
            <Arrow />
          </div>
          <p>{project.summary}</p>
        </Link>
      ))}
    </div>
  );
}
