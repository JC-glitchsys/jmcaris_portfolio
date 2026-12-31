import { useEffect, useState } from "react";
import { FeaturedProject } from "../case/LakbayLanao";
import { Link } from "react-router-dom";
import { ArrowUpRight, Layers3 } from "lucide-react";
import { Reveal, SectionHeading } from "../sumi/Ink";
import { asset } from "../sumi/hooks";
import { galleryPages, type GalleryPageData } from "../gallery/galleryData";

type Tone = "gray" | "orange" | "blue";

type Project = {
  title: string;
  description: string;
  slug: GalleryPageData["slug"];
  href: string;
  cta: string;
  /** Each project has its own accent color. */
  tone: Tone;
};

type ProjectPreview = { id: string; image: string; focus?: string };

const projects: Project[] = [
  {
    title: "Visual and Editorial",
    description: "Layouts, pubmats, and publication releases.",
    slug: "visual-editorial",
    href: "/visual-editorial",
    cta: "Open the gallery",
    tone: "blue",
  },
  {
    title: "UI/UX Design",
    description: "Interfaces, prototypes, and design systems.",
    slug: "ui-ux-design",
    href: "/ui-ux-design",
    cta: "See the designs",
    tone: "orange",
  },
  {
    title: "Frontend Projects",
    description: "React websites and interactive experiences.",
    slug: "frontend-projects",
    href: "/frontend-projects",
    cta: "Browse the builds",
    tone: "gray",
  },
];

function ProjectCard({ project }: { project: Project }) {
  const hasFourPreviews = project.slug === "visual-editorial" || project.slug === "frontend-projects";
  const isEditorial = project.slug === "visual-editorial";
  // Use the editorial bento layout for its four cover tiles.
  const previews: ProjectPreview[] = project.slug === "visual-editorial"
    ? ["7.3.png", "10.png", "1.4.png", "15.png"].map((file) => ({ id: file, image: `gallery/visual-editorial/${file}` }))
    : galleryPages[project.slug].items.flatMap((item) => {
        const image = item.image ?? item.images?.[0]?.image;
        return image ? [{ id: item.id, image, focus: item.focus }] : [];
      }).slice(0, 4);
  const [pendingPreviews, setPendingPreviews] = useState(previews.length);
  const [showSkeleton, setShowSkeleton] = useState(previews.length > 0);

  useEffect(() => {
    setPendingPreviews(previews.length);
    setShowSkeleton(previews.length > 0);
    const fallback = window.setTimeout(() => setShowSkeleton(false), 4000);
    return () => window.clearTimeout(fallback);
  }, [previews.length]);

  useEffect(() => {
    if (pendingPreviews === 0) setShowSkeleton(false);
  }, [pendingPreviews]);

  const resolvePreview = () => setPendingPreviews((count) => Math.max(0, count - 1));

  return (
    <Link
      to={project.href}
      aria-label={`${project.title}: ${project.cta}`}
      aria-busy={showSkeleton}
      data-tone={project.tone}
      className={`work-card group ${project.slug === "frontend-projects" ? "work-card-frontend" : ""}`}
    >
      {showSkeleton && (
        <span className="work-card-skeleton" aria-hidden="true">
          <span className={`work-previews ${hasFourPreviews ? "work-previews-four" : ""} ${isEditorial ? "work-previews-editorial" : ""}`}>
            {previews.map((item) => <span key={item.id} className="work-tile work-skeleton-tile" />)}
          </span>
          <span className="work-body">
            <span className="work-skeleton-bar h-5 w-3/4" />
            <span className="work-skeleton-bar mt-3 h-3 w-full" />
            <span className="work-skeleton-bar mt-2 h-3 w-4/5" />
            <span className="mt-5 flex items-center justify-between gap-4 border-t pt-4" style={{ borderColor: "var(--w-edge)" }}>
              <span className="work-skeleton-bar h-2 w-24" />
              <span className="work-skeleton-arrow" />
            </span>
          </span>
        </span>
      )}

      <span className={showSkeleton ? "invisible" : "contents"} aria-hidden={showSkeleton}>
        <span className={`work-previews ${hasFourPreviews ? "work-previews-four" : ""} ${isEditorial ? "work-previews-editorial" : ""}`} aria-hidden="true">
          {previews.map((item) => (
            <span key={item.id} className="work-tile">
              <img
                src={asset(item.image!)}
                alt=""
                loading="lazy"
                decoding="async"
                draggable={false}
                onLoad={resolvePreview}
                onError={resolvePreview}
                style={{ objectPosition: item.focus ?? "50% 30%" }}
              />
            </span>
          ))}
        </span>

        <span className="work-body">
          <span className="sumi-h3 block">{project.title}</span>
          <span className="sumi-text mt-2 block text-[0.85rem]!">{project.description}</span>

          <span
            className="mt-5 flex items-center justify-between gap-4 border-t pt-4"
            style={{ borderColor: "var(--w-edge)" }}
          >
            <span className="sumi-label text-[0.58rem]!" style={{ color: "var(--ink)" }}>
              {project.cta}
            </span>
            <span className="work-arrow" aria-hidden="true">
              <ArrowUpRight className="size-4.5" strokeWidth={1.6} />
            </span>
          </span>
        </span>
      </span>
    </Link>
  );
}

export default function ThingsImBuilding() {
  

  return (
    <section id="projects" className="scroll-mt-12 py-16 sm:py-24">
      <div className="mx-auto max-w-360">
        <SectionHeading
          align="center"
          eyebrow="Creative Space"
          icon={<Layers3 size={14} style={{ color: "var(--gold-deep)" }} aria-hidden="true" />}
          subtitle="Designing ideas. Building experiences. A first look at each collection."
        >
          Things I’m <span className="sumi-accent">Building.</span>
        </SectionHeading>

        <FeaturedProject />

        <div className="grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => (
            <Reveal key={project.slug} delay={index * 0.12} className="h-full">
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
