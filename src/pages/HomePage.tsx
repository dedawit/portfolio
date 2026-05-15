import React from "react";
import Hero from "../components/Hero";
import { Link } from "react-router-dom";
import { ArrowRight, Server, Database, Cloud } from "lucide-react";

const highlights = [
  {
    icon: <Server className="w-6 h-6 text-accent-500" />,
    title: "Microservices & APIs",
    desc: "Designed and delivered production microservice systems using NestJS, gRPC, and RabbitMQ.",
  },
  {
    icon: <Database className="w-6 h-6 text-accent-500" />,
    title: "Database Engineering",
    desc: "PostgreSQL, TypeORM, migrations, query optimization, and Mongoose for MongoDB workloads.",
  },
  {
    icon: <Cloud className="w-6 h-6 text-accent-500" />,
    title: "DevOps & Infrastructure",
    desc: "Docker-based deployments, containerized services, and cloud-ready architectures.",
  },
];

const HomePage: React.FC = () => {
  return (
    <div>
      <Hero />

      <section className="py-16 bg-gray-100 dark:bg-charcoal-900 border-y border-gray-200 dark:border-charcoal-700">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 text-center">
            What I Do
          </h2>
          <p className="text-center text-gray-500 dark:text-gray-400 mb-10 max-w-xl mx-auto text-sm">
            I specialize in backend engineering — building systems that are fast,
            reliable, and easy to maintain.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {highlights.map((item) => (
              <div
                key={item.title}
                className="bg-white dark:bg-charcoal-800 rounded-xl p-6 border border-gray-200 dark:border-charcoal-700 hover:border-accent-500/40 transition-colors"
              >
                <div className="mb-3">{item.icon}</div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
            18+ Projects Delivered
          </h2>
          <p className="text-gray-500 dark:text-gray-400 mb-6 max-w-lg mx-auto text-sm">
            From ERP systems and e-commerce platforms to media sites and
            real-time services — explore the full list.
          </p>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 bg-accent-500 hover:bg-accent-600 text-white px-6 py-3 rounded-lg font-medium transition-colors"
          >
            View All Projects <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
