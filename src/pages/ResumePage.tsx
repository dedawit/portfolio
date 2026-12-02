import React from "react";
import { Download, Mail, Phone, Github, Linkedin, Globe } from "lucide-react";

const ResumePage: React.FC = () => {
  const handlePrint = () => window.print();

  const sectionHead =
    "text-xs font-bold text-amber-600 dark:text-amber-400 uppercase tracking-widest mb-2 print:mb-1 border-b border-gray-200 dark:border-charcoal-600 print:border-gray-300 pb-1";

  return (
    <>
      {/* Download button — hidden on print */}
      <div className="no-print py-4 bg-gray-50 dark:bg-charcoal-950 border-b border-gray-200 dark:border-charcoal-700">
        <div className="container mx-auto px-4 flex justify-end">
          <button
            onClick={handlePrint}
            className="inline-flex items-center gap-2 bg-accent-500 hover:bg-accent-600 text-white px-5 py-2.5 rounded-lg font-medium text-sm transition-colors"
          >
            <Download size={15} /> Download PDF
          </button>
        </div>
      </div>

      {/* Resume body — always white on print */}
      <div className="bg-white dark:bg-charcoal-900 text-gray-900 dark:text-gray-100 max-w-4xl mx-auto my-8 shadow-lg dark:shadow-none rounded-xl overflow-hidden print:my-0 print:rounded-none print:max-w-none print:shadow-none print:bg-white print:text-gray-900">
        {/* Header */}
        <div className="bg-gray-900 dark:bg-charcoal-800 text-white px-10 py-7 print:px-6 print:py-4 flex items-center justify-between gap-6">
          <div className="flex-1">
            <h1 className="text-3xl print:text-2xl font-bold mb-0.5">
              Dawit Girma
            </h1>
            <p className="text-amber-400 text-base print:text-sm font-medium mb-3 print:mb-2">
              Backend Software Engineer
            </p>
            <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-gray-300 print:text-gray-400">
              <span className="flex items-center gap-1">
                <Mail size={11} /> realdavis7779@gmail.com
              </span>
              <span className="flex items-center gap-1">
                <Phone size={11} /> +251 970 713 033
              </span>
              <span className="flex items-center gap-1">
                <Github size={11} /> github.com/dedawit
              </span>
              <span className="flex items-center gap-1">
                <Linkedin size={11} /> linkedin.com/in/dedawit
              </span>
              <span className="flex items-center gap-1">
                <Globe size={11} /> dev.to/dedawit
              </span>
            </div>
          </div>
          <img
            src="/profile/dawit3.webp"
            alt="Dawit Girma"
            className="w-20 h-20 print:w-16 print:h-16 rounded-full object-cover border-2 border-amber-400 shrink-0"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 print:grid-cols-3">
          {/* Left column */}
          <div className="col-span-1 bg-gray-50 dark:bg-charcoal-800 print:bg-gray-50 px-5 py-6 print:px-4 print:py-3 border-r border-gray-200 dark:border-charcoal-700 print:border-gray-200">
            <section className="mb-5 print:mb-3">
              <h2 className={sectionHead}>Summary</h2>
              <p className="text-xs text-gray-600 dark:text-gray-300 print:text-gray-600 leading-relaxed">
                Backend engineer with 4+ years of professional experience
                (coding since 2023) delivering scalable APIs, microservices, and
                distributed systems. Specialises in NestJS, gRPC, and
                event-driven architectures, alongside active cybersecurity
                practice and daily CTF problem-solving. BSc Information Systems,
                Addis Ababa University.
              </p>
            </section>

            <section className="mb-5 print:mb-3">
              <h2 className={sectionHead}>Skills</h2>
              {[
                {
                  label: "Backend",
                  items:
                    "NestJS · Node.js · Express · gRPC · RabbitMQ · Java · Python · C#",
                },
                {
                  label: "Frontend",
                  items: "React.js · TypeScript · JavaScript · HTML5 · CSS3",
                },
                { label: "Databases", items: "PostgreSQL · MySQL · MongoDB" },
                {
                  label: "DevOps & Security",
                  items: "Docker · Offensive Security · CTF Challenges",
                },
              ].map((s) => (
                <div key={s.label} className="mb-2 print:mb-1">
                  <p className="text-xs font-semibold text-gray-700 dark:text-gray-200 print:text-gray-700">
                    {s.label}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 print:text-gray-500 leading-snug">
                    {s.items}
                  </p>
                </div>
              ))}
            </section>

            <section className="mb-5 print:mb-3">
              <h2 className={sectionHead}>Education</h2>
              <p className="text-xs font-semibold text-gray-800 dark:text-gray-100 print:text-gray-800">
                BSc in Information Systems
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 print:text-gray-500 mt-0.5">
                Addis Ababa University
              </p>
              <p className="text-xs text-gray-400 dark:text-gray-500 print:text-gray-400 mt-0.5">
                Addis Ababa, Ethiopia
              </p>
            </section>

            <section>
              <h2 className={sectionHead}>Cybersecurity & CTFs</h2>
              <ul className="list-disc list-inside text-xs text-gray-600 dark:text-gray-300 print:text-gray-600 space-y-1 print:space-y-0.5 leading-relaxed">
                <li>
                  Self-directed cybersecurity practitioner and educator utilizing
                  curated online resources and daily Capture The Flag (CTF) labs.
                </li>
                <li>
                  Active daily competitor on{" "}
                  <span className="font-semibold text-gray-800 dark:text-gray-200 print:text-gray-800">
                    TryHackMe (Top 15%)
                  </span>
                  , CyLabs, and Buna Bytes (local platform).
                </li>
                <li>
                  Competed in national and local CTF competitions, including the{" "}
                  <span className="font-semibold text-gray-800 dark:text-gray-200 print:text-gray-800">
                    INSA 7th Cyber Awareness CTF
                  </span>{" "}
                  (October).
                </li>
              </ul>
            </section>
          </div>

          {/* Right column */}
          <div className="col-span-2 px-7 py-6 print:px-5 print:py-3 bg-white dark:bg-charcoal-900 print:bg-white">
            <section className="mb-5 print:mb-3">
              <h2 className={sectionHead}>Experience</h2>
              <div className="flex justify-between items-start mb-1">
                <div>
                  <p className="text-sm print:text-xs font-bold text-gray-800 dark:text-gray-100 print:text-gray-800">
                    Backend Software Engineer
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 print:text-gray-500">
                    Freelance & Contract
                  </p>
                </div>
                <span className="text-xs text-gray-400 dark:text-gray-500 print:text-gray-400 shrink-0 ml-2">
                  2023 – Present (4+ yrs)
                </span>
              </div>
              <ul className="list-disc list-inside text-xs text-gray-600 dark:text-gray-300 print:text-gray-600 space-y-1 print:space-y-0.5 mt-1.5 leading-relaxed">
                <li>
                  Architected NestJS microservice systems using gRPC and
                  RabbitMQ for inter-service communication.
                </li>
                <li>
                  Built and optimised PostgreSQL schemas and REST APIs using
                  TypeORM and Mongoose.
                </li>
                <li>
                  Delivered full-stack features with React.js frontends
                  consuming NestJS backends; authored NestJS tutorials on
                  Dev.to.
                </li>
              </ul>
            </section>

            <section>
              <h2 className={sectionHead}>Key Projects</h2>
              <div className="space-y-2.5 print:space-y-1.5">
                {[
                  {
                    title: "Construction ERP",
                    tech: "NestJS · gRPC · RabbitMQ · PostgreSQL · Docker",
                    desc: "Enterprise resource planning for construction companies — NestJS microservices with event-driven architecture.",
                  },
                  {
                    title: "Homez E-Commerce Platform",
                    tech: "NestJS · gRPC · RabbitMQ · PostgreSQL · Docker",
                    desc: "Scalable e-commerce backend with microservice architecture and async inter-service communication.",
                  },
                  {
                    title: "Video Transcode Service (HLS)",
                    tech: "NestJS · FFmpeg · Node.js · MinIO",
                    desc: "Backend service that transcodes uploaded videos to HLS format for adaptive bitrate streaming.",
                  },
                  {
                    title: "CoachChatt – Team Management",
                    tech: "React · NestJS · PostgreSQL",
                    desc: "Platform for sports coaches to manage teams, schedules, and player communications.",
                  },
                ].map((p) => (
                  <div key={p.title}>
                    <div className="flex justify-between items-baseline gap-2 flex-wrap">
                      <p className="text-xs font-semibold text-gray-800 dark:text-gray-100 print:text-gray-800">
                        {p.title}
                      </p>
                      <span className="text-xs text-amber-600 dark:text-amber-400 print:text-amber-600 shrink-0">
                        {p.tech}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 print:text-gray-500 leading-snug">
                      {p.desc}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </>
  );
};

export default ResumePage;
