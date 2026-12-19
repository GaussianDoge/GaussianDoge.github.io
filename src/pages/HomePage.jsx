import { Link } from "react-router-dom";
import { Arrow, SocialIcon } from "../components/Icons";
import PageMeta from "../components/PageMeta";
import ProjectGrid from "../components/ProjectGrid";
import { profile, experience, coursework } from "../data/home";
import { projects } from "../data/projects";
import processor from "../assets/processor.svg";

const selectedProjects = projects.filter((project) => project.featured);

function SocialLinks() {
  const links = [
    { name: "Email", href: `mailto:${profile.email}` },
    { name: "GitHub", href: profile.github },
    { name: "LinkedIn", href: profile.linkedin },
  ];

  return (
    <ul className="social-links" aria-label="Contact links">
      {links.map(({ name, href }) => (
        <li key={name}>
          <a href={href} target={name === "Email" ? undefined : "_blank"} rel="noreferrer">
            <SocialIcon name={name} />
            {name}
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function HomePage() {
  return (
    <main className="home wrap">
      <PageMeta title={`${profile.name} — Computer Science & Engineering`} description={profile.introduction} />
      <section className="hero" id="home" aria-labelledby="name">
        <div className="intro">
          <h1 id="name">{profile.name}</h1>
          <p>{profile.introduction}</p>
          <SocialLinks />
        </div>
        <img className="processor" src={processor} width="600" height="406" alt="" />
      </section>

      <section id="work" tabIndex={-1} aria-labelledby="selected-title">
        <div className="section-heading">
          <h2 id="selected-title">Selected projects</h2>
          <Link to="/projects" className="text-link">All projects <Arrow direction="right" /></Link>
        </div>
        <ProjectGrid projects={selectedProjects} />
      </section>

      <section className="home-section" id="experience" tabIndex={-1} aria-labelledby="experience-title">
        <h2 id="experience-title">Experience</h2>
        <div className="role">
          <div>
            <h3>{experience.role}</h3>
            <p>{experience.organization}</p>
          </div>
          <span>{experience.date}</span>
        </div>
        <p className="role-description">{experience.description}</p>
      </section>

      <section className="home-section" id="coursework" tabIndex={-1} aria-labelledby="coursework-title">
        <div className="section-heading">
          <h2 id="coursework-title">Coursework</h2>
          <p>B.S. Computer Science & Engineering · UCLA</p>
        </div>
        <div className="courses">
          {coursework.map(({ subject, courses }) => (
            <div key={subject}>
              <h3>{subject}</h3>
              <ul>
                {courses.map((course) => <li key={course}>{course}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="home-section contact" id="contact" tabIndex={-1} aria-labelledby="contact-title">
        <h2 id="contact-title">Contact</h2>
        <a href={`mailto:${profile.email}`} className="email-link">
          {profile.email} <Arrow />
        </a>
      </section>
    </main>
  );
}
