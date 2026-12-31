import Image from "next/image";
import Container from "@/components/layout/Container";
import HeroShowcase from "@/components/hero/HeroShowcase";
import Projects from "@/components/Projects";
import Reveal from "@/components/Reveal";
import { about } from "@/data/skills";
import { contact } from "@/data/site";

export default function Home() {
  return (
    <main id="main-content">
      <section id="hero" className="section section-hero" aria-labelledby="hero-title">
        <Container>
          <Reveal className="hero-layout">
            <div className="hero-copy">
              <p className="hero-eyebrow">Virgiawan Oktavian Firdaus · Veyof Studio</p>
              <h1 id="hero-title">Ruang yang indah, dirancang untuk kehidupan.</h1>
              <p className="hero-subtitle">Interior Designer &amp; Drafter</p>
              <p className="hero-description">
                Merancang interior yang menggabungkan estetika, kenyamanan, dan
                ketelitian teknis—dari konsep hingga perencanaan produksi.
              </p>
              <div className="hero-actions">
                <a className="hero-button hero-button-primary" href="#projects">Lihat Proyek <span aria-hidden="true">↗</span></a>
                <a className="hero-button hero-button-secondary" href="#contact">Diskusikan Proyek</a>
              </div>
              <p className="hero-experience">5+ tahun pengalaman <span aria-hidden="true">·</span> Bintaro, Tangerang Selatan</p>
            </div>
            <HeroShowcase />
          </Reveal>
        </Container>
      </section>
      <Projects />
      <section id="about" className="section" aria-labelledby="about-title">
        <Container>
          <div className="about-layout">
            <div className="about-intro">
              <p className="about-eyebrow">Tentang saya</p>
              <h2 id="about-title">About</h2>
              <div className="about-profile-row">
                <figure className="about-portrait">
                  <div className="about-portrait-frame">
                    <Image
                      src="/images/about/portrait.jpg"
                      alt="Virgiawan Oktavian Firdaus, interior designer dan drafter di Veyof Studio"
                      width={927}
                      height={1154}
                      sizes="(min-width: 64rem) 15rem, (min-width: 48rem) 15rem, 18rem"
                      quality={88}
                    />
                  </div>
                  <figcaption>
                    <span className="about-portrait-name">Virgiawan Oktavian Firdaus</span>
                    <span className="about-portrait-role">Interior Designer &amp; Drafter</span>
                  </figcaption>
                </figure>
                <p className="about-profile">{about.profile}</p>
              </div>
            </div>
            <div className="about-details">
              <div>
                <h3>Keahlian</h3>
                {about.skillGroups.map((group) => (
                  <div className="about-group" key={group.title}>
                    <h4>{group.title}</h4>
                    {group.items.length > 0 ? (
                      <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
                    ) : <p>Belum tersedia</p>}
                  </div>
                ))}
              </div>
              <div className="about-education">
                <h3>Pendidikan &amp; Sertifikasi</h3>
                <div className="about-group">
                  <h4>Pendidikan</h4>
                  {about.education.length > 0 ? <ul>{about.education.map((item) => <li key={item}>{item}</li>)}</ul> : <p>Belum tersedia</p>}
                </div>
                <div className="about-group">
                  <h4>Sertifikasi</h4>
                  {about.certifications.length > 0 ? <ul>{about.certifications.map((item) => <li key={item}>{item}</li>)}</ul> : <p>Belum tersedia</p>}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
      <section id="contact" className="section" aria-labelledby="contact-title">
        <Container>
          <div className="contact-layout">
            <div>
              <p className="contact-eyebrow">Contact</p>
              <h2 id="contact-title">Let&apos;s discuss your project.</h2>
              <p className="contact-description">Punya ide untuk ruang Anda? Mari berdiskusi dan wujudkan bersama.</p>
              <a className="contact-cta" href={`mailto:${contact.email}`}>Kirim email <span aria-hidden="true">↗</span></a>
            </div>
            <div className="contact-links">
              <a href={`mailto:${contact.email}`}><span>Email</span><span>{contact.email} ↗</span></a>
              <a href={contact.instagram.url}><span>Instagram</span><span>{contact.instagram.handle} ↗</span></a>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
