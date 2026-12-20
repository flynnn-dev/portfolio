import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { projects } from "../constants/index.js";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const ExternalLinkIcon = () => (
  <svg
    aria-hidden="true"
    className="size-3.5 shrink-0 text-white-50 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M7 17L17 7" />
    <path d="M7 7h10v10" />
  </svg>
);

const ProjectCard = ({ project, featured = false }) => {
  const Wrapper = project.url ? "a" : "div";
  const linkProps = project.url
    ? {
        href: project.url,
        target: "_blank",
        rel: "noopener noreferrer",
      }
    : {};

  return (
    <Wrapper
      {...linkProps}
      className={`showcase-card group ${
        featured ? "first-project-wrapper" : "project"
      }`}
    >
      <div className="image-wrapper">
        <img src={project.imgPath} alt={project.alt ?? project.title} />
      </div>

      <div className={featured ? "text-content" : "mt-5 space-y-2"}>
        <div className="flex items-center justify-between gap-3">
          <h2
            className={
              project.url
                ? "transition-colors duration-300 group-hover:text-white-50"
                : ""
            }
          >
            {project.title}
          </h2>
          {project.url && (
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-black-50 bg-black-100 px-3 py-1 text-xs font-medium text-white-50 transition-colors duration-300 group-hover:border-white-50/40 group-hover:text-white">
              Live
              <ExternalLinkIcon />
            </span>
          )}
        </div>

        {project.description && (
          <p
            className={`text-white-50 ${
              featured ? "md:text-xl" : "text-sm md:text-base"
            }`}
          >
            {project.description}
          </p>
        )}
      </div>
    </Wrapper>
  );
};

const ShowcaseSection = () => {
  const sectionRef = useRef(null);
  const featuredProject = projects.find((project) => project.featured) ?? projects[0];
  const secondaryProjects = projects.filter((project) => project !== featuredProject);

  useGSAP(
    () => {
      const cards = gsap.utils.toArray(".showcase-card");

      cards.forEach((card, index) => {
        gsap.fromTo(
          card,
          {
            y: 50,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            delay: index * 0.2,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top bottom-=100",
              toggleActions: "play none none none",
            },
          },
        );
      });

      gsap.fromTo(
        sectionRef.current,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 1.2,
          ease: "power2.out",
        },
      );
    },
    { scope: sectionRef },
  );

  if (!featuredProject) return null;

  return (
    <section id="work" ref={sectionRef} className="app-showcase">
      <div className="w-full">
        <div className="showcaselayout">
          {/* LEFT */}
          <ProjectCard project={featuredProject} featured />

          {/* RIGHT */}
          <div className="project-list-wrapper overflow-hidden">
            {secondaryProjects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ShowcaseSection;
