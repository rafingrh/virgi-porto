import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Container from "@/components/layout/Container";
import { projects } from "@/data/projects";
import { PLACEHOLDER } from "@/lib/image";
import ProjectImage from "./ProjectImage";
import styles from "./project.module.css";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ id: project.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const project = projects.find((item) => item.id === id);
  if (!project) return { title: "Proyek tidak ditemukan" };
  return {
    title: project.title,
    description: project.description,
    ...(process.env.NEXT_PUBLIC_SITE_URL ? { alternates: { canonical: `/projects/${project.id}` } } : {}),
    openGraph: {
      type: "website",
      locale: "id_ID",
      siteName: "Veyof Studio",
      title: `${project.title} | Veyof Studio`,
      description: project.description,
      ...(process.env.NEXT_PUBLIC_SITE_URL && project.image.src !== PLACEHOLDER
        ? { images: [{ url: project.image.src, alt: project.image.alt }] }
        : {}),
    },
    twitter: {
      card: project.image.src !== PLACEHOLDER && process.env.NEXT_PUBLIC_SITE_URL ? "summary_large_image" : "summary",
      title: `${project.title} | Veyof Studio`,
      description: project.description,
      ...(process.env.NEXT_PUBLIC_SITE_URL && project.image.src !== PLACEHOLDER ? { images: [project.image.src] } : {}),
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { id } = await params;
  const project = projects.find((item) => item.id === id);
  if (!project) notFound();

  const briefDetails: Record<string, { year: string; role: string; software: string }> = {
    "chika-coffee": {
      year: "2025–2026",
      role: "Desain + Drafter (keterlibatan spesifik perlu dikonfirmasi)",
      software: "SketchUp, AutoCAD, Enscape, V-Ray (penggunaan pada proyek perlu dikonfirmasi)",
    },
    "kitchen-dining-mr-egi": {
      year: "2025–2026",
      role: "Desain + Drafter (perlu konfirmasi)",
      software: "SketchUp, AutoCAD, Enscape, V-Ray (penggunaan pada proyek perlu dikonfirmasi)",
    },
    "living-room-mrs-hanna": {
      year: "2025–2026",
      role: "Desain + Drafter (perlu konfirmasi)",
      software: "SketchUp, AutoCAD, Enscape, V-Ray (penggunaan pada proyek perlu dikonfirmasi)",
    },
  };
  const brief = briefDetails[project.id];
  const gallery = project.gallery?.length ? project.gallery : [{ src: PLACEHOLDER, alt: `Placeholder galeri ${project.title}` }];

  return (
    <main id="main-content">
      <section className="section project-detail">
        <Container>
          <Link href="/#projects" className="project-back">← Kembali ke daftar proyek</Link>
          <p className="project-category">{project.category}</p>
          <h1>{project.title}</h1>
          <dl className={styles.details}>
            <div><dt>Tahun</dt><dd>{project.year || brief?.year || "Belum dikonfirmasi"}</dd></div>
            <div><dt>Peran</dt><dd>{project.role || brief?.role || "Belum dikonfirmasi"}</dd></div>
            <div><dt>Luas</dt><dd>{project.area || "Belum tersedia"}</dd></div>
            <div><dt>Software</dt><dd>{project.software?.length ? project.software.join(", ") : brief?.software || "Belum dikonfirmasi"}</dd></div>
          </dl>
          <div className={`${styles.image} ${styles.cover}`}>
            <ProjectImage image={project.image} sizes="(min-width: 80rem) 70rem, 90vw" preload />
          </div>
          <section className={styles.section}>
            <h2>Tentang Proyek</h2>
            <div className={styles.story}><p>{project.description}</p></div>
          </section>
          <section className={styles.section}>
            <h2>Galeri</h2>
            <div className={styles.gallery}>
              {gallery.map((image, index) => (
                <div className={styles.image} key={`${image.src}-${index}`}>
                  <ProjectImage image={image} sizes="(min-width: 64rem) 30vw, (min-width: 48rem) 45vw, 90vw" />
                </div>
              ))}
            </div>
          </section>
          {!!project.drawings?.length && (
            <section className={styles.section}>
              <h2>Gambar Kerja</h2>
              <div className={styles.gallery}>
                {project.drawings.map((drawing, index) => (
                  <a href={drawing.src} className={styles.image} key={`${drawing.src}-${index}`} aria-label={`Lihat ukuran penuh: ${drawing.alt}`}>
                    <ProjectImage image={drawing} sizes="(min-width: 64rem) 30vw, (min-width: 48rem) 45vw, 90vw" contain />
                  </a>
                ))}
              </div>
            </section>
          )}
        </Container>
      </section>
    </main>
  );
}
