import { useRef, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS, type Project } from "../data/projects";
import { batchReveal, gsap, useGSAP, MOTION_OK, REVEAL, REVEAL_START } from "../lib/gsap";
import { GitHubIcon } from "./icons";
import { PROJECT_PREVIEWS } from "./ProjectPreviews";
import { cn } from "../utils/cn";

/**
 * A project's Live Demo or GitHub button. Until its URL is added in
 * src/data/projects.ts, it keeps the same look but is not a link: it can't be
 * clicked and is not in the tab order.
 */
function ProjectLink({
  href,
  project,
  className,
  children,
}: {
  href: string;
  project: string;
  className: string;
  children: ReactNode;
}) {
  if (!href) {
    return (
      <span className={cn(className, "pointer-events-none")}>
        {children}
        <span className="sr-only">: {project} (link coming soon)</span>
      </span>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <span className="sr-only">: {project} (opens in a new tab)</span>
    </a>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const Preview = PROJECT_PREVIEWS[project.id];
  return (
    <article className="group flex h-full flex-col rounded-[14px] border border-line bg-white p-3 transition-[translate,border-color,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-[#d6d6d6] hover:shadow-[0_16px_32px_-22px_rgb(0_0_0/0.3)] sm:p-4 md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:items-center md:gap-6 lg:flex">
      <div className="overflow-hidden rounded-[10px] bg-mist">
        <Preview className="block h-auto w-full transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-[1.025]" />
      </div>

      <div className="flex flex-1 flex-col px-1 pb-1 pt-5 md:py-2 lg:pt-5">
        <p className="text-[0.8125rem] font-semibold tabular-nums text-muted">{project.number}</p>
        <h3 className="mt-1 text-[1.1875rem] font-bold leading-tight tracking-[-0.02em]">{project.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{project.summary}</p>
        <ul aria-label={`Technologies used in ${project.name}`} className="mt-4 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <li key={tag} className="rounded-full border border-line px-2.5 py-1 text-xs font-medium text-[#4d4d4d]">
              {tag}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap gap-2 pt-5">
          <ProjectLink href={project.links.live} project={project.name} className="btn btn-dark btn-sm">
            Live Demo
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </ProjectLink>
          <ProjectLink href={project.links.github} project={project.name} className="btn btn-outline btn-sm">
            <GitHubIcon className="h-4 w-4" />
            GitHub
          </ProjectLink>
        </div>
      </div>
    </article>
  );
}

/** Landing-page section: three practice projects with Live Demo and GitHub buttons. */
export default function Projects() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, (_context, contextSafe) => {
        gsap.from("[data-projects='head'] > *", {
          ...REVEAL,
          stagger: 0.1,
          scrollTrigger: { trigger: "[data-projects='head']", start: REVEAL_START, once: true },
        });
        batchReveal("[data-projects='card']", contextSafe);
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="projects" aria-labelledby="projects-title" className="section-y">
      <div className="shell">
        <div data-projects="head" className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-10">
          <h2 id="projects-title" className="t-h2">
            <span className="eyebrow-line mb-4">
              <span className="eyebrow">Projects</span>
            </span>
            <span className="sr-only">: </span>
            Putting what I learn into practice.
          </h2>
          <p className="max-w-[24rem] text-sm leading-relaxed text-muted">
            Practice projects built with React and TypeScript, from planning tasks to tracking expenses and checking the
            weather.
          </p>
        </div>

        <ul className="mt-8 grid gap-4 lg:mt-10 lg:grid-cols-3">
          {PROJECTS.map((project) => (
            <li key={project.id} data-projects="card">
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
