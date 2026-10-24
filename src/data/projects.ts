
export interface Project {
  slug: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  featured: boolean;
  status: "development" | "completed";
  demoUrl?: string;
  githubUrl?: string;
}

export const projects: Project[] = [
  {
    slug: "nafeka-website",
    title: "Nafeka Website",
    category: "Company Profile",
    description:
      "Website company profile Nafeka yang menampilkan identitas, layanan, dan ekosistem digital.",
    technologies: ["HTML", "CSS", "JavaScript", "Nginx"],
    featured: true,
    status: "completed",
    demoUrl: "https://nafeka.my.id/",
  },
  {
    slug: "mainkode-platform",
    title: "MainKode Platform",
    category: "Web Development",
    description:
      "Website portfolio dan showcase proyek digital yang dikembangkan menggunakan Astro.",
    technologies: ["Astro", "Tailwind CSS", "TypeScript"],
    featured: true,
    status: "development",
  },
  
{
  slug: "katakode",
  title: "KataKode",
  category: "Blog & Publishing Platform",
  description:
    "Platform blog untuk berbagi cerita, tutorial, pengalaman pengembangan, dan wawasan seputar dunia pemrograman serta teknologi.",
  technologies: ["Astro", "Tailwind CSS"],
  featured: true,
  status: "development",
}

];
