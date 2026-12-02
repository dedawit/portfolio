import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, MapPin, Briefcase, GraduationCap } from "lucide-react";
import SkillsOrbit from "./SkillsOrbit";

const Hero: React.FC = () => {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="md:w-1/2">
          <div className="flex items-center gap-2 mb-4">
            <span className="inline-flex items-center gap-1.5 bg-amber-100 dark:bg-amber-900/30 text-accent-600 dark:text-accent-400 text-xs font-semibold px-3 py-1 rounded-full">
              <span className="w-2 h-2 rounded-full bg-accent-500 animate-pulse" />
              Available for work
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-gray-900 dark:text-white leading-tight">
            Hi, I'm <span className="text-accent-500">Dawit Girma</span>
          </h1>

          <p className="text-lg md:text-xl font-medium text-gray-600 dark:text-gray-300 mb-4">
            Backend Software Engineer
          </p>

          <p className="text-gray-500 dark:text-gray-400 mb-6 max-w-lg leading-relaxed">
            4+ years building production-grade backend systems (coding since
            2023) — microservices, REST APIs, real-time services, and cloud
            infrastructure. I turn complex requirements into clean, scalable
            architecture using NestJS, Node.js, PostgreSQL, Docker, gRPC, and
            RabbitMQ.
          </p>

          <div className="flex flex-wrap gap-4 text-sm text-gray-500 dark:text-gray-400 mb-8">
            <span className="flex items-center gap-1.5">
              <MapPin size={14} className="text-accent-500" /> Addis Ababa,
              Ethiopia
            </span>
            <span className="flex items-center gap-1.5">
              <Briefcase size={14} className="text-accent-500" /> 4+ Years
              Experience (Since 2023)
            </span>
            <span className="flex items-center gap-1.5">
              <GraduationCap size={14} className="text-accent-500" /> BSc
              Information Systems, AAU
            </span>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-accent-500 hover:bg-accent-600 text-white px-6 py-3 rounded-lg font-medium transition-colors"
            >
              Contact Me <ArrowRight size={16} />
            </Link>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 border border-gray-300 dark:border-charcoal-600 text-gray-700 dark:text-gray-300 hover:border-accent-500 hover:text-accent-500 px-6 py-3 rounded-lg font-medium transition-colors"
            >
              View Projects
            </Link>
          </div>
        </div>

        <div className="md:w-1/2 flex justify-center">
          <div className="relative">
            <div className="w-56 h-56 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-accent-500 shadow-xl shadow-amber-500/20">
              <img
                src="profile/dawit3.webp"
                alt="Dawit Girma"
                className="w-full h-full object-cover"
              />
            </div>
            <SkillsOrbit />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
