import type { LocalProject } from "@/data/serviceAreas";

interface LocalProjectsSectionProps {
  cityName: string;
  projects?: LocalProject[];
}

const ProjectPhoto = ({ project, featured = false }: { project: LocalProject; featured?: boolean }) => (
  <figure>
    <img
      src={project.image}
      alt={project.alt}
      width={project.width}
      height={project.height}
      loading={featured ? "eager" : "lazy"}
      decoding="async"
      className={featured
        ? "mx-auto h-auto max-h-[640px] w-full rounded-lg object-contain"
        : "aspect-[4/3] w-full rounded-lg bg-muted/30 object-contain"}
    />
    <figcaption className="mt-3 text-sm leading-relaxed text-muted-foreground">
      {project.caption}
    </figcaption>
  </figure>
);

const LocalProjectsSection = ({ cityName, projects }: LocalProjectsSectionProps) => {
  if (!projects?.length) return null;
  const featured = projects.find((project) => project.featured);
  const remaining = projects.filter((project) => project !== featured);

  return (
    <section className="bg-background py-16" aria-labelledby="local-projects-heading">
      <div className="container mx-auto px-4">
        <h2 id="local-projects-heading" className="mb-4 text-center text-3xl font-bold md:text-5xl">
          Recent Projects in <span className="text-accent">{cityName}</span>
        </h2>
        <p className="mx-auto mb-10 max-w-2xl text-center text-muted-foreground">
          Real photos from painting jobs our crews finished in {cityName}.
        </p>
        {featured && (
          <div className="mx-auto mb-8 max-w-3xl text-center">
            <ProjectPhoto project={featured} featured />
          </div>
        )}
        {remaining.length > 0 && (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {remaining.map((project) => <ProjectPhoto key={project.image} project={project} />)}
          </div>
        )}
      </div>
    </section>
  );
};

export default LocalProjectsSection;