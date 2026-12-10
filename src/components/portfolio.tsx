"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import ProjectLinks from "@/components/project-links";
import { projectPath } from "@/lib/projects";
import {
  MapPin,
  Linkedin,
  Menu,
  X,
  Copy,
  Check,
  GraduationCap,
  Award,
  ExternalLink,
  Code2,
  Server,
  Database,
  Cloud,
  BriefcaseBusiness,
  Layers3,
  Building2,
  ChevronDown,
  Globe2,
  Workflow,
  ShieldCheck,
} from "lucide-react";
import {
  profile,
  projects,
  expertise,
  experience,
  education,
  certifications,
  type Project,
} from "@/lib/profile";

const navigation = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "expertise", label: "Expertise" },
  { id: "work", label: "Projects" },
  { id: "education", label: "Education" },
];
const skillIcons = {
  frontend: Code2,
  backend: Server,
  data: Database,
  cloud: Cloud,
};

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [filter, setFilter] = useState("All projects");
  const [selected, setSelected] = useState<Project | null>(null);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">(
    "idle",
  );
  const dialogRef = useRef<HTMLDialogElement>(null);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-15% 0px -60% 0px" },
    );
    document
      .querySelectorAll("main section[id]")
      .forEach((section) => observer.observe(section));
    return () => {
      observer.disconnect();
      if (copyTimer.current) clearTimeout(copyTimer.current);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  useEffect(() => {
    if (selected) {
      dialogRef.current?.showModal();
      document.body.style.overflow = "hidden";
    } else {
      dialogRef.current?.close();
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [selected]);

  async function copyProfile() {
    try {
      await navigator.clipboard.writeText(profile.linkedin);
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }
    if (copyTimer.current) clearTimeout(copyTimer.current);
    copyTimer.current = setTimeout(() => setCopyState("idle"), 3500);
  }

  const visibleProjects = projects.filter(
    (project) => filter === "All projects" || project.category === filter,
  );

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <header className="site-header">
        <nav
          className="shell flex items-center justify-between"
          aria-label="Main navigation"
        >
          <a href="#home" className="brand" aria-label="Syed Hasnain home">
            <span className="brand-monogram">
              sh<span>.</span>
            </span>
            <span className="brand-name">
              Syed Hasnain<span>Software Engineer</span>
            </span>
          </a>
          <div className="desktop-nav">
            {navigation.map(({ id, label }) => (
              <a
                key={id}
                href={`#${id}`}
                className={activeSection === id ? "active" : ""}
                aria-current={activeSection === id ? "location" : undefined}
              >
                {label}
              </a>
            ))}
          </div>
          <a className="header-contact" href="#contact">
            <Linkedin size={15} /> Let’s connect
          </a>
          <button
            className="mobile-menu"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </nav>
        <div
          id="mobile-navigation"
          className="mobile-navigation"
          hidden={!menuOpen}
        >
          {[...navigation, { id: "contact", label: "Contact" }].map(
            ({ id, label }) => (
              <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>
                {label}
              </a>
            ),
          )}
        </div>
      </header>
      <main id="main">
        <section id="home" className="hero shell" aria-labelledby="hero-title">
          <div className="hero-grid">
            <div className="hero-copy">
              <div className="eyebrow hero-eyebrow">
                <span /> SOFTWARE ENGINEER · MERN STACK
              </div>
              <h1 id="hero-title">
                Syed Hasnain
                <br />
                <span>Mehadi.</span>
              </h1>
              <p className="hero-role">
                Senior Software Engineer <span>at NeoSOFT</span>
              </p>
              <p className="hero-summary">{profile.summary}</p>
              <div className="hero-tags" aria-label="Primary technologies">
                {["React & Next.js", "Node.js", "TypeScript", "AWS"].map(
                  (skill) => (
                    <span key={skill}>{skill}</span>
                  ),
                )}
              </div>
              <div className="hero-actions">
                <a className="button button-primary" href="#experience">
                  <BriefcaseBusiness size={17} /> Explore my experience
                </a>
                <a
                  className="button button-secondary"
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Linkedin size={17} /> View LinkedIn
                </a>
              </div>
            </div>
            <aside
              className="profile-overview"
              aria-label="Professional overview"
            >
              <div className="overview-heading">
                <span className="eyebrow">AT A GLANCE</span>
                <Code2 size={22} />
              </div>
              <div className="overview-role">
                <span className="current-badge">Current role</span>
                <h2>Senior Software Engineer</h2>
                <p>
                  NeoSOFT <span>· Full-time · Hybrid</span>
                </p>
              </div>
              <dl className="overview-details">
                <div>
                  <dt>
                    <MapPin size={16} />
                    Based in
                  </dt>
                  <dd>Mumbai, India</dd>
                </div>
                <div>
                  <dt>
                    <Layers3 size={16} />
                    Specialization
                  </dt>
                  <dd>Full-stack development</dd>
                </div>
                <div>
                  <dt>
                    <Code2 size={16} />
                    Core stack
                  </dt>
                  <dd>MongoDB · Express · React · Node</dd>
                </div>
                <div>
                  <dt>
                    <Globe2 size={16} />
                    Languages
                  </dt>
                  <dd>English & Hindi</dd>
                </div>
              </dl>
              <div className="overview-footer">
                <span className="overview-avatar">SH</span>
                <p>
                  From interface to infrastructure.
                  <br />
                  <strong>Building across the stack.</strong>
                </p>
              </div>
            </aside>
          </div>
          <div className="career-summary">
            <div>
              <strong>5+</strong>
              <span>Years of experience</span>
            </div>
            <div>
              <strong>3</strong>
              <span>Companies</span>
            </div>
            <div>
              <strong>8</strong>
              <span>Professional projects</span>
            </div>
            <a href="#about">
              A little more about me <ChevronDown size={17} />
            </a>
          </div>
        </section>

        <section
          id="about"
          className="section section-tinted"
          aria-labelledby="about-title"
        >
          <div className="shell">
            <SectionHeading
              eyebrow="INTRODUCTION"
              title="Software engineering across the stack."
              id="about-title"
            />
            <div className="about-grid">
              <div className="about-copy">
                {profile.about.map((paragraph, index) => (
                  <p
                    key={paragraph}
                    className={index === 0 ? "lead-paragraph" : ""}
                  >
                    {paragraph}
                  </p>
                ))}
                <div className="language-note">
                  <Globe2 size={17} />
                  <span>
                    English <small>Professional</small>
                  </span>
                  <span>
                    Hindi <small>Native / bilingual</small>
                  </span>
                </div>
              </div>
              <div className="capability-list">
                {[
                  {
                    icon: Layers3,
                    title: "End-to-end development",
                    text: "Responsive UIs, RESTful APIs, databases, and frontend–backend integration.",
                  },
                  {
                    icon: Workflow,
                    title: "Connected applications",
                    text: "Microservices, gRPC, WebSockets, and payment gateway integrations.",
                  },
                  {
                    icon: Cloud,
                    title: "Cloud & delivery",
                    text: "AWS services, Docker, server deployment, and version-controlled workflows.",
                  },
                  {
                    icon: ShieldCheck,
                    title: "Engineering practices",
                    text: "Reusable code, unit and end-to-end tests, code reviews, documentation, and mentoring.",
                  },
                ].map(({ icon: Icon, title, text }) => (
                  <div className="capability" key={title}>
                    <span className="capability-icon">
                      <Icon size={19} />
                    </span>
                    <div>
                      <h3>{title}</h3>
                      <p>{text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          id="experience"
          className="section shell"
          aria-labelledby="experience-title"
        >
          <SectionHeading
            eyebrow="CAREER TIMELINE"
            title="Professional experience."
            id="experience-title"
            description="From MERN stack development to building full-stack platforms and scalable services."
          />
          <div className="career-timeline">
            {experience.map((company) => (
              <article className="company-group" key={company.company}>
                <div className="company-summary">
                  <span className="company-logo">{company.shortName}</span>
                  <h3>{company.company}</h3>
                  <p className="company-date">{company.date}</p>
                  <span className="employment-type">{company.employment}</span>
                  <p className="company-location">
                    <MapPin size={14} />
                    {company.location}
                  </p>
                </div>
                <div className="company-roles">
                  {company.roles.map((role) => (
                    <div className="role-entry" key={role.title}>
                      <div className="role-heading">
                        <h4>{role.title}</h4>
                        {role.current && (
                          <span className="current-badge">Current</span>
                        )}
                      </div>
                      <div className="role-meta">
                        <span>{role.date}</span>
                        {role.mode && (
                          <>
                            <i />
                            <span>{role.mode}</span>
                          </>
                        )}
                      </div>
                      {role.responsibilities.length > 0 && (
                        <ul className="responsibility-list">
                          {role.responsibilities.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      )}
                      <div className="skill-chips role-skills">
                        {role.technologies.map((technology) => (
                          <span key={technology}>{technology}</span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          id="expertise"
          className="section section-tinted"
          aria-labelledby="expertise-title"
        >
          <div className="shell">
            <SectionHeading
              eyebrow="SKILLS & TECHNOLOGIES"
              title="Technical expertise."
              id="expertise-title"
              description="Hands-on experience across the application lifecycle, from the first component to production services."
            />
            <div className="expertise-grid">
              {expertise.map((group) => {
                const Icon = skillIcons[group.id as keyof typeof skillIcons];
                return (
                  <article className="expertise-card" key={group.id}>
                    <div className="expertise-card-heading">
                      <span className="expertise-icon">
                        <Icon size={21} />
                      </span>
                      <h3>{group.title}</h3>
                    </div>
                    <p>{group.description}</p>
                    <div className="skill-chips">
                      {group.skills.map((skill) => (
                        <span key={skill}>{skill}</span>
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section
          id="work"
          className="section shell"
          aria-labelledby="work-title"
        >
          <SectionHeading
            eyebrow="PROFESSIONAL WORK"
            title="Projects & integrations."
            id="work-title"
            description="Education, healthcare, enterprise portals, and commerce integrations across my professional journey."
          />
          <div className="project-toolbar">
            <div
              className="filter-list"
              role="group"
              aria-label="Filter projects"
            >
              {["All projects", "Platforms", "Integrations"].map((category) => (
                <button
                  key={category}
                  className={filter === category ? "filter active" : "filter"}
                  aria-pressed={filter === category}
                  onClick={() => setFilter(category)}
                >
                  {category}
                  {category === "All projects" && (
                    <span>{projects.length}</span>
                  )}
                </button>
              ))}
            </div>
            <span className="project-count" role="status">
              {visibleProjects.length} projects
            </span>
          </div>
          <div className="project-grid">
            {visibleProjects.map((project) => (
              <article
                className={`project-card project-${project.id}`}
                key={project.id}
              >
                <div className="project-card-top">
                  <span className="project-category">{project.discipline}</span>
                  {project.id === "hubblehox" && (
                    <span className="current-badge">Ongoing</span>
                  )}
                </div>
                <h3>
                  <Link href={projectPath(project)}>
                    {project.name}
                  </Link>
                </h3>
                <div className="project-meta">
                  <span>{project.company}</span>
                  <span>{project.date}</span>
                </div>
                <p>{project.description}</p>
                <div className="project-card-bottom">
                  <div className="skill-chips">
                    {project.technologies.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>
                  <button
                    className="project-details-button"
                    onClick={() => setSelected(project)}
                    aria-label={`More about ${project.name}`}
                  >
                    Details <span>+</span>
                  </button>
                </div>
                <ProjectLinks project={project} />
              </article>
            ))}
          </div>
        </section>

        <section
          id="education"
          className="section section-tinted"
          aria-labelledby="education-title"
        >
          <div className="shell">
            <SectionHeading
              eyebrow="LEARNING & DEVELOPMENT"
              title="Education & certifications."
              id="education-title"
            />
            <div className="education-grid">
              <div>
                <h3 className="subsection-heading">
                  <GraduationCap size={20} />
                  Education
                </h3>
                <div className="education-list">
                  {education.map((item) => (
                    <article className="education-item" key={item.abbreviation}>
                      <span className="degree-badge">{item.abbreviation}</span>
                      <div>
                        <span className="item-date">{item.date}</span>
                        <h4>{item.degree}</h4>
                        <p>{item.school}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="subsection-heading">
                  <Award size={20} />
                  Certifications
                </h3>
                <div className="certification-list">
                  {certifications.map((cert) => (
                    <article
                      className="certification-item"
                      key={cert.credential}
                    >
                      <div className="certification-meta">
                        <span>{cert.issuer}</span>
                        <span>Issued {cert.date}</span>
                      </div>
                      <h4>{cert.name}</h4>
                      <div className="certification-skills">
                        {cert.skills.join(" · ")}
                      </div>
                      <details className="credential-details">
                        <summary>Credential ID</summary>
                        <code>{cert.credential}</code>
                      </details>
                      <a
                        href={`https://www.udemy.com/certificate/${cert.credential}/`}
                        target="_blank"
                        rel="noreferrer"
                        className="text-link"
                      >
                        View credential <ExternalLink size={14} />
                        <span className="sr-only"> for {cert.name}</span>
                      </a>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="contact"
          className="section shell contact-section"
          aria-labelledby="contact-title"
        >
          <div>
            <span className="eyebrow">LET’S CONNECT</span>
            <h2 id="contact-title">
              Good work starts with
              <br />a conversation.
            </h2>
            <p>
              Have a project or an engineering opportunity in mind?
              <br className="desktop-break" /> Connect with me on LinkedIn to
              start a conversation.
            </p>
            <span className="contact-location">
              <MapPin size={16} />
              {profile.location}
            </span>
          </div>
          <div className="contact-panel">
            <Linkedin size={29} />
            <h3>Find me on LinkedIn</h3>
            <p>
              Professional updates, experience,
              <br />
              and a direct way to get in touch.
            </p>
            <a
              className="button button-primary"
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              Connect with Hasnain <ExternalLink size={15} />
            </a>
            <button className="copy-button" onClick={copyProfile}>
              {copyState === "copied" ? (
                <Check size={15} />
              ) : (
                <Copy size={15} />
              )}
              Copy profile link
            </button>
            <span className="copy-feedback" role="status">
              {copyState === "copied"
                ? "Profile link copied"
                : copyState === "failed"
                  ? "Please use the LinkedIn button above"
                  : ""}
            </span>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="shell">
          <a href="#home" className="footer-brand">
            Syed Hasnain Mehadi<span>.</span>
          </a>
          <p>
            © {new Date().getFullYear()} · Built with Next.js & Tailwind CSS
          </p>
          <a href="#home">Back to top</a>
        </div>
      </footer>
      <dialog
        ref={dialogRef}
        className="project-dialog"
        onCancel={() => setSelected(null)}
        onClose={() => setSelected(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) setSelected(null);
        }}
        aria-labelledby="project-dialog-title"
      >
        {selected && (
          <>
            <div className="dialog-top">
              <span className="eyebrow">PROJECT OVERVIEW</span>
              <button
                onClick={() => setSelected(null)}
                aria-label="Close project details"
              >
                <X size={22} />
              </button>
            </div>
            <div className="dialog-content">
              <span className="project-category">{selected.discipline}</span>
              <h2 id="project-dialog-title">{selected.name}</h2>
              <dl className="dialog-facts">
                <div>
                  <dt>Organization</dt>
                  <dd>
                    <Building2 size={16} />
                    {selected.company}
                  </dd>
                </div>
                <div>
                  <dt>Timeline</dt>
                  <dd>{selected.date}</dd>
                </div>
              </dl>
              <p>{selected.description}</p>
              <h3>Technologies</h3>
              <div className="skill-chips">
                {selected.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>
              <ProjectLinks project={selected} />
              <Link className="project-page-link" href={projectPath(selected)}>
                Read the {selected.name} project overview
              </Link>
              <a
                className="button button-primary"
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                <Linkedin size={17} /> View professional profile
              </a>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}

function SectionHeading({
  eyebrow,
  title,
  id,
  description,
}: {
  eyebrow: string;
  title: string;
  id: string;
  description?: string;
}) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2 id={id}>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}
