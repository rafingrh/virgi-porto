import Link from "next/link";
import Container from "./Container";
import MobileNav from "./MobileNav";

const links = [
  { href: "/#hero", label: "Beranda" },
  { href: "/#projects", label: "Proyek" },
  { href: "/#about", label: "Tentang" },
  { href: "/#contact", label: "Kontak" },
];

export default function Navbar() {
  return (
    <header className="site-header">
      <Container>
        <div className="header-inner">
          <Link href="/" className="brand">Veyof Studio</Link>
          <nav className="desktop-nav" aria-label="Navigasi utama">
            {links.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}
          </nav>
          <MobileNav links={links} />
        </div>
      </Container>
    </header>
  );
}
