import { useEffect, useRef, useState, type CSSProperties } from "react";
import SiteFooter from "./SiteFooter";

type ViewMode = "grid" | "list";

type Project = {
  name: string;
  discipline: string;
  image?: string;
  imageClass?: string;
  background: string;
  // Which part of the wide hero image the square card shows (CSS object-position).
  imagePosition?: string;
  // Makes the card picture bigger (over 1) or smaller (under 1) inside the card.
  imageScale?: number;
  // Extra list-view thumbnails from the case study, shown after the hero image.
  thumbs?: string[];
  // Page opened when the project is clicked, if it has one.
  href?: string;
};

// Square thumbnails cut from each case study's images.
const thumbs = (slug: string) => [1, 2, 3].map((n) => `/assets/thumbs/${slug}-${n}.jpg`);

// Card images are the projects' hero images; each card shows a square crop of it.
const projects: Project[] = [
  {
    name: "Pinpoint",
    discipline: "Branding & Product",
    image: "/assets/cards/pinpoint-style-guide.jpg",
    imageClass: "project-image--cover",
    background: "#e6e6e6",
    thumbs: thumbs("pinpoint"),
    href: "/pinpoint",
  },
  {
    name: "Apprenticeships",
    discipline: "Graphic Design",
    image: "/assets/cards/apprenticeships-card.jpg",
    imageClass: "project-image--cover",
    imageScale: 1.1,
    background: "#d6d6d6",
    thumbs: thumbs("apprenticeships"),
    href: "/apprenticeships",
  },
  {
    name: "School Jam",
    discipline: "UX/UI Design",
    image: "/assets/cards/school-jam-card.jpg",
    imageClass: "project-image--cover",
    background: "#d4ebe5",
    thumbs: thumbs("school-jam"),
    href: "/school-jam",
  },
  {
    name: "Mojubá Capoeira",
    discipline: "Graphic Design",
    image: "/assets/cards/mojuba-card.jpg",
    imageClass: "project-image--cover",
    background: "#000000",
    thumbs: thumbs("mojuba"),
    href: "/mojuba",
  },
  {
    name: "Dialogue",
    discipline: "Graphic Design",
    image: "/assets/cards/dialogue-card.jpg",
    imageClass: "project-image--cover",
    background: "#ffffff",
    thumbs: thumbs("dialogue"),
    href: "/dialogue",
  },
  {
    name: "Functional Skills",
    discipline: "Graphic Design",
    image: "/assets/cards/functional-skills-card.jpg",
    imageClass: "project-image--cover",
    imageScale: 0.9,
    background: "#d5eae5",
    thumbs: thumbs("functional-skills"),
    href: "/functional-skills",
  },
  {
    name: "Mantra Lingua",
    discipline: "Graphic Design",
    image: "/assets/cards/mantra-lingua-card.jpg",
    imageClass: "project-image--cover",
    background: "#62466B",
    thumbs: thumbs("mantra-lingua"),
    href: "/mantra-lingua",
  },
  {
    name: "Various Editorial",
    discipline: "Graphic Design",
    image: "/assets/high-life/hero-cover.jpg",
    imageClass: "project-image--cover",
    imageScale: 1.15,
    background: "#dde3de",
    thumbs: thumbs("various-editorial"),
    href: "/various-editorial",
  },
];

// Covers the whole card/row so any click opens the project page.
function ProjectLink({ project }: { project: Project }) {
  if (!project.href) return null;
  return (
    <a aria-label={`${project.name} case study`} className="project-link" href={project.href} />
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card" style={{ backgroundColor: project.background }}>
      <ProjectLink project={project} />
      {project.image ? (
        <img
          alt={`${project.name} project`}
          className={`project-image ${project.imageClass ?? ""}`}
          src={project.image}
          style={{
            ...(project.imagePosition ? { objectPosition: project.imagePosition } : {}),
            ...(project.imageScale ? { "--image-scale": project.imageScale } : {}),
          } as CSSProperties}
        />
      ) : null}
      <div className="project-caption">
        <div className="project-label">
          <h2>{project.name}</h2>
          <p>{project.discipline}</p>
        </div>
      </div>
    </article>
  );
}

// Each list row shows 4 thumbnails: the project's hero image, then its extra thumbs.
// Any missing ones (e.g. Coming soon) stay as grey placeholders.
const LIST_THUMBNAILS = 4;

function ProjectRow({ project }: { project: Project }) {
  return (
    <article className="project-row">
      <ProjectLink project={project} />
      <div className="project-row-info">
        <h3>{project.name}</h3>
        <p>{project.discipline}</p>
      </div>
      <div className="project-row-media">
        {Array.from({ length: LIST_THUMBNAILS }, (_, index) => {
          const image = index === 0 ? project.image : project.thumbs?.[index - 1];
          return (
            <div
              className="project-thumb"
              key={index}
              style={image ? { backgroundColor: project.background } : undefined}
            >
              {image ? (
                <img
                  alt={index === 0 ? `${project.name} project` : ""}
                  loading="lazy"
                  src={image}
                  style={
                    index === 0
                      ? {
                          objectPosition: project.imagePosition,
                          // Wide covers shown whole on the card are shown whole here too.
                          objectFit: project.imageClass === "project-image--contain" ? "contain" : undefined,
                        }
                      : undefined
                  }
                />
              ) : null}
            </div>
          );
        })}
      </div>
    </article>
  );
}

// All projects in one list, case studies first.
function ProjectList() {
  return (
    <div className="project-list">
      {projects.map((project) => (
        <ProjectRow key={project.name} project={project} />
      ))}
    </div>
  );
}

const TITLE_MAX_SIZE = 298;

// Scales the header name so "EVA CALDAS" always fits the available width.
function FitTitle({ children }: { children: string }) {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const title = titleRef.current;
    const text = textRef.current;
    if (!title || !text) return;

    const fit = () => {
      const styles = getComputedStyle(title);
      const available =
        title.clientWidth - parseFloat(styles.paddingLeft) - parseFloat(styles.paddingRight);
      // Measure at a reference size, then scale so the full name fits.
      title.style.setProperty("--title-size", "100px");
      const measured = text.getBoundingClientRect().width;
      if (!measured || available <= 0) return;
      let size = Math.min(TITLE_MAX_SIZE, (100 * available) / measured);
      title.style.setProperty("--title-size", `${size}px`);
      // Second pass: letter-spacing is in px, so it does not scale with font-size.
      const remeasured = text.getBoundingClientRect().width;
      size = Math.min(TITLE_MAX_SIZE, (size * available) / remeasured);
      title.style.setProperty("--title-size", `${Math.floor(size) - 1}px`);
    };

    fit();
    document.fonts?.ready.then(fit);
    const observer = new ResizeObserver(fit);
    observer.observe(title);
    return () => observer.disconnect();
  }, []);

  return (
    <h1 ref={titleRef}>
      <span ref={textRef} style={{ display: "inline-block" }}>
        {children}
      </span>
    </h1>
  );
}

export default function App() {
  const [view, setView] = useState<ViewMode>("grid");

  return (
    <div className="site-shell">
      <header className="site-header">
        <FitTitle>{"Eva\u00a0\u00a0Caldas"}</FitTitle>
        <div className="nav-row">
          <nav aria-label="Primary navigation">
            <a aria-current="page" className="active" href="#work">
              Work
            </a>
            <a href="/play">Play</a>
            <a href="/about">About</a>
            <a href="#contact">Contact</a>
          </nav>
          <p>Barcelona</p>
        </div>
      </header>

      <main>
        <section className="intro" id="about" aria-labelledby="intro-heading">
          <h2 className="sr-only" id="intro-heading">
            About
          </h2>
          <p>
            <span>Senior Graphic Designer with </span>
            <span>extensive experience in editorial </span>
            <span>design, marketing, and branding </span>
            <span>in London and in Spain.</span>
          </p>
        </section>

        <section className="work-section" id="work" aria-labelledby="work-heading">
          <h2 className="sr-only" id="work-heading">
            Selected work
          </h2>
          <div className="view-switcher" role="group" aria-label="Project view">
            <button
              aria-pressed={view === "grid"}
              className={view === "grid" ? "selected" : ""}
              onClick={() => setView("grid")}
              type="button"
            >
              <img alt="" src="/assets/5749c.svg" />
              <span>Grid</span>
              <span className="switcher-spacer" />
            </button>
            <button
              aria-pressed={view === "list"}
              className={view === "list" ? "selected" : ""}
              onClick={() => setView("list")}
              type="button"
            >
              <span className="switcher-spacer" />
              <span>List</span>
              <img alt="" src="/assets/a140f.svg" />
            </button>
          </div>

          {view === "grid" ? (
            <div className="projects projects--grid">
              {projects.map((project) => (
                <ProjectCard key={project.name} project={project} />
              ))}
            </div>
          ) : (
            <ProjectList />
          )}
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
