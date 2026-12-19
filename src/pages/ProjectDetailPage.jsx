import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Arrow } from "../components/Icons";
import PageMeta from "../components/PageMeta";
import { ProjectCover } from "../components/ProjectGrid";
import { projects, projectCategories } from "../data/projects";
import NotFoundPage from "./NotFoundPage";

const asset = (file) => `${import.meta.env.BASE_URL}assets/${file}`;

function ProjectDemo({ project }) {
  const [playing, setPlaying] = useState(false);
  const { file, poster, alt, width, height } = project.demo;
  return (
    <figure className="demo">
      <button type="button" onClick={() => setPlaying(!playing)}>
        {playing || poster ? (
          <img src={asset(playing ? file : poster)} width={width} height={height} alt={alt} loading="lazy" />
        ) : (
          <ProjectCover project={project} />
        )}
        <span className="demo-label">{playing ? "Stop demo" : "Play demo"}</span>
      </button>
    </figure>
  );
}

function ProjectFigures({ project }) {
  const { figures, demo } = project;
  return (
    <section className={`gallery gallery-${project.slug}`} aria-label="Project photos and figures">
      {demo && <ProjectDemo key={project.slug} project={project} />}
      {figures?.map(({ file, title, alt, width, height, wide }) => (
        <figure key={file} className={wide ? "wide" : undefined}>
          <a href={asset(file)} target="_blank" rel="noreferrer" aria-label={`Open ${title} at full size`}>
            <img src={asset(file)} width={width} height={height} alt={alt} loading="lazy" />
            <span>{title} <Arrow /></span>
          </a>
        </figure>
      ))}
    </section>
  );
}

function ResultTable({ table, heading }) {
  return (
    <table aria-label={heading}>
      <thead>
        <tr>{table.headers.map((column) => <th scope="col" key={column}>{column}</th>)}</tr>
      </thead>
      <tbody>
        {table.rows.map(([label, ...values]) => (
          <tr key={label}>
            <th scope="row">{label}</th>
            {values.map((value, index) => <td key={table.headers[index + 1]}>{value}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const index = projects.findIndex((project) => project.slug === slug);
  if (index < 0) return <NotFoundPage />;

  const project = projects[index];
  const category = projectCategories.find(({ id }) => id === project.categoryId);
  const previous = projects.at(index - 1);
  const next = projects[(index + 1) % projects.length];

  return (
    <main className="detail wrap">
      <PageMeta title={`${project.title} — Zhengwen Tang`} description={project.summary} />
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/projects"><Arrow direction="left" /> Projects</Link>
        <span aria-hidden="true">/</span>
        <Link to={`/projects?section=${category.id}`}>{category.label}</Link>
      </nav>

      <header className="detail-header">
        <h1>{project.title}</h1>
        <p className="byline">{project.context} · {project.date}</p>
        <p className="lead">{project.lead}</p>
        <ul className="tech-list" aria-label="Technologies">
          {project.technologies.map((item) => <li key={item}>{item}</li>)}
        </ul>
        {(project.report || project.links) && (
          <div className="actions">
            {project.report && (
              <>
                <a href={asset(project.report)} target="_blank" rel="noreferrer">Read report <Arrow /></a>
                <a href={asset(project.report)} download>Download PDF <Arrow direction="down" /></a>
              </>
            )}
            {project.links?.map(({ label, href }) => (
              <a key={href} href={href} target="_blank" rel="noreferrer">{label} <Arrow /></a>
            ))}
          </div>
        )}
      </header>

      {project.sections.map(({ heading, paragraphs, code, output, table }) => (
        <section className="detail-section" key={heading}>
          <h2>{heading}</h2>
          <div className="detail-body">
            {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {code && (
              <div className="code-example">
                <pre><code>{code}</code></pre>
                {output && <div className="code-output">Output <samp>{output}</samp></div>}
              </div>
            )}
            {table && <ResultTable table={table} heading={heading} />}
          </div>
        </section>
      ))}

      {(project.figures || project.demo) && <ProjectFigures project={project} />}

      <nav className="pager" aria-label="Project navigation">
        <Link to={`/projects/${previous.slug}`}>
          <span><Arrow direction="left" /> Previous project</span>
          {previous.title}
        </Link>
        <Link to={`/projects/${next.slug}`}>
          <span>Next project <Arrow direction="right" /></span>
          {next.title}
        </Link>
      </nav>
    </main>
  );
}
