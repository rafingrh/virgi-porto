import Image from "next/image";
import Link from "next/link";
import Container from "@/components/layout/Container";
import { projects } from "@/data/projects";
import Reveal from "@/components/Reveal";

export default function Projects() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <Container>
        <h2 id="projects-title">Projects</h2>
        <div className="projects-grid">
          {projects.map((project) => (
            <Reveal as="article" key={project.id}>
              <Link className="project-card" href={`/projects/${project.id}`}>
                <Image
                  className="project-image"
                  src={project.image.src}
                  alt={project.image.alt}
                  width={1200}
                  height={900}
                  sizes="(min-width: 64rem) 33vw, (min-width: 48rem) 50vw, 100vw"
                />
                <div className="project-card-content">
                  <p className="project-category">{project.category}</p>
                  <h3>{project.title}</h3>
                  {project.year && <p><strong>Tahun:</strong> {project.year}</p>}
                  {project.role && <p><strong>Peran:</strong> {project.role}</p>}
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
