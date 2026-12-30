import { PLACEHOLDER, type ImageData } from "@/lib/image";

export type Project = {
  id: string;
  title: string;
  category: string;
  year?: string;
  role?: string;
  area?: string;
  software?: string[];
  description: string;
  story?: { problem?: string; solution?: string; result?: string };
  image: ImageData;
  gallery?: ImageData[];
  drawings?: ImageData[];
};

export const projects: Project[] = [
  {
    id: "chika-coffee",
    title: "Chika Coffee – Industrial Minimalist Cafe",
    category: "Komersial / F&B",
    description: "Terinspirasi dari karakter pabrik dan warehouse, desain ini memadukan material unfinished, tekstur dinding, elemen kayu, dan pencahayaan ambient. Area custom bar, photobooth, dan billiard dirancang dengan estetika yang saling terhubung.",
    image: { src: PLACEHOLDER, alt: "Gambar placeholder untuk proyek Chika Coffee" },
  },
  {
    id: "kitchen-dining-mr-egi",
    title: "Modern Scandinavian Minimalist – Kitchen & Dining",
    category: "Residensial",
    description: "Konsep Modern Scandinavian Minimalist menggabungkan warna netral, material kayu, kabinet minimalis, dan ambient lighting untuk menciptakan area kitchen dan dining yang hangat, nyaman, dan fungsional.",
    image: { src: PLACEHOLDER, alt: "Gambar placeholder untuk proyek kitchen dan dining" },
  },
  {
    id: "living-room-mrs-hanna",
    title: "Korean Aesthetic Style – Living Room",
    category: "Residensial",
    description: "Konsep Korean Aesthetic memadukan warna putih dan natural wood dengan elemen lengkungan, custom shelving, dan kabinet terintegrasi untuk ruang yang bersih, elegan, dan fungsional.",
    image: { src: PLACEHOLDER, alt: "Gambar placeholder untuk proyek living room" },
  },
];
