export interface Project {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  link?: string;
  repo?: string;
  image?: string;
  featured: boolean;
  category: "Backend" | "Full-Stack" | "Frontend" | "Marketing" | "Tutorial";
}

export const projects: Project[] = [
  {
    id: 1,
    title: "Construction ERP",
    description:
      "Enterprise resource planning system for construction companies built with NestJS microservices, gRPC inter-service communication, and RabbitMQ event bus.",
    technologies: ["NestJS", "gRPC", "RabbitMQ", "PostgreSQL", "Docker"],
    featured: true,
    category: "Backend",
  },
  {
    id: 2,
    title: "Homez E-Commerce Platform",
    description:
      "Scalable e-commerce backend using NestJS microservice architecture with gRPC and RabbitMQ for async communication between services.",
    technologies: ["NestJS", "gRPC", "RabbitMQ", "PostgreSQL", "Docker"],
    featured: true,
    category: "Backend",
  },
  {
    id: 3,
    title: "Inventory Management System",
    description:
      "Full-stack inventory management solution with payment integration, real-time stock tracking, and reporting dashboard.",
    technologies: ["React", "NestJS", "Node.js", "PostgreSQL"],
    // link: "https://bell-bit.com/",
    image: "projects/inventory.png",
    featured: true,
    category: "Backend",
  },
  {
    id: 4,
    title: "Video Transcode Service (HLS)",
    description:
      "Backend service that transcodes uploaded videos to HLS format for adaptive bitrate streaming, built with NestJS.",
    technologies: ["NestJS", "FFmpeg", "Node.js", "MinIO"],
    featured: true,
    category: "Backend",
  },
  {
    id: 5,
    title: "CoachChatt – Team Management Platform",
    description:
      "Full-stack platform for sports coaches to manage teams, schedules, and player communications.",
    technologies: ["React", "NestJS", "PostgreSQL"],
    featured: true,
    category: "Full-Stack",
  },
  {
    id: 6,
    title: "Electronic Patient Record System",
    description:
      "Digital healthcare solution for managing and tracking patient records with role-based access control.",
    technologies: ["NestJS", "React", "Docker", "PostgreSQL"],
    image: "projects/health.jpg",
    featured: false,
    category: "Backend",
  },
  {
    id: 7,
    title: "Reverse Auction System",
    description:
      "Platform where buyers post requirements and sellers bid competitively, built with real-time bidding via WebSockets.",
    technologies: ["NestJS", "React", "WebSockets", "PostgreSQL"],
    featured: false,
    category: "Full-Stack",
  },
  {
    id: 8,
    title: "Content Management System",
    description:
      "Custom CMS backend with dynamic content types, role-based permissions, and REST API.",
    technologies: ["NestJS", "PostgreSQL", "TypeORM"],
    featured: false,
    category: "Backend",
  },
  {
    id: 9,
    title: "Class Scheduling Management System",
    description:
      "Backend system for managing class schedules, instructor assignments, and student enrollments.",
    technologies: ["NestJS", "PostgreSQL", "TypeORM"],
    featured: false,
    category: "Backend",
  },
  {
    id: 10,
    title: "Gymchatt – Gym Finder Directory",
    description:
      "Frontend directory app for discovering gyms, viewing facilities, and checking availability.",
    technologies: ["React", "TypeScript", "TailwindCSS"],
    featured: false,
    category: "Frontend",
  },
  {
    id: 11,
    title: "My Music Media",
    description:
      "Marketing and community platform for musicians to promote their work and connect with fans.",
    technologies: ["HTML", "CSS", "JavaScript", "PHP"],
    link: "https://mymusicmedia.vip/",
    image: "projects/mmm.png",
    featured: false,
    category: "Marketing",
  },
  {
    id: 12,
    title: "Blue Collar Marketing Website",
    description:
      "Professional marketing website for a blue-collar services business.",
    technologies: ["HTML", "CSS", "JavaScript"],
    featured: false,
    category: "Marketing",
  },
  {
    id: 13,
    title: "Quincy Booth Law Firm",
    description: "Professional marketing website for a law firm.",
    technologies: ["HTML", "CSS", "JavaScript"],
    featured: false,
    category: "Marketing",
  },
  {
    id: 14,
    title: "Optimize with CA",
    description: "Marketing website for a business optimization consultancy.",
    technologies: ["HTML", "CSS", "JavaScript"],
    featured: false,
    category: "Marketing",
  },
  {
    id: 15,
    title: "Dr. Jeffrey Steinhart DC",
    description: "Professional website for a chiropractic medical practice.",
    technologies: ["HTML", "CSS", "JavaScript"],
    featured: false,
    category: "Marketing",
  },
  {
    id: 16,
    title: "MJ A Cole Consulting",
    description: "Marketing website for a professional consulting firm.",
    technologies: ["HTML", "CSS", "JavaScript"],
    featured: false,
    category: "Marketing",
  },
  {
    id: 17,
    title: "No Days Off NDO",
    description: "Sports motivation and marketing platform for athletes.",
    technologies: ["HTML", "CSS", "JavaScript"],
    featured: false,
    category: "Marketing",
  },
  {
    id: 18,
    title: "HG Smart Marketing",
    description: "Marketing agency website with service showcases and CTA.",
    technologies: ["HTML", "CSS", "JavaScript"],
    featured: false,
    category: "Marketing",
  },
  {
    id: 19,
    title: "NestJS Migration Tutorial",
    description:
      "Tutorial project demonstrating database migration strategies in NestJS with TypeORM.",
    technologies: ["NestJS", "TypeORM", "PostgreSQL"],
    featured: false,
    category: "Tutorial",
  },
  {
    id: 20,
    title: "NestJS Cron Jobs Tutorial",
    description:
      "Tutorial showcasing how to implement scheduled cron jobs using NestJS @nestjs/schedule.",
    technologies: ["NestJS", "Node.js"],
    featured: false,
    category: "Tutorial",
  },
  {
    id: 21,
    title: "NestJS Event Emitter Tutorial",
    description:
      "Tutorial on implementing event-driven architecture in NestJS using EventEmitter2.",
    technologies: ["NestJS", "EventEmitter2", "Node.js"],
    featured: false,
    category: "Tutorial",
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const allOtherProjects = projects.filter((p) => !p.featured);
