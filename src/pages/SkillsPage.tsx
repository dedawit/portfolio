import React from "react";
import {
  FaNodeJs,
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaDocker,
  FaJava,
  FaPython,
} from "react-icons/fa";
import {
  SiNestjs,
  SiExpress,
  SiSharp,
  SiTypescript,
  SiPostgresql,
  SiMongodb,
  SiRabbitmq,
  SiMysql,
} from "react-icons/si";

interface Skill {
  name: string;
  icon: React.ReactNode;
}
interface Category {
  title: string;
  skills: Skill[];
}

const categories: Category[] = [
  {
    title: "Backend",
    skills: [
      { name: "NestJS", icon: <SiNestjs className="w-5 h-5 text-red-500" /> },
      {
        name: "Node.js",
        icon: <FaNodeJs className="w-5 h-5 text-green-500" />,
      },
      {
        name: "Express.js",
        icon: <SiExpress className="w-5 h-5 text-gray-500" />,
      },
      {
        name: "gRPC",
        icon: (
          <span className="w-5 h-5 text-xs font-bold text-accent-500 flex items-center">
            gRPC
          </span>
        ),
      },
      {
        name: "RabbitMQ",
        icon: <SiRabbitmq className="w-5 h-5 text-orange-500" />,
      },
      { name: "Java", icon: <FaJava className="w-5 h-5 text-red-500" /> },
      {
        name: "Python",
        icon: <FaPython className="w-5 h-5 text-yellow-500" />,
      },
      { name: "C#", icon: <SiSharp className="w-5 h-5 text-purple-500" /> },
    ],
  },
  {
    title: "Frontend",
    skills: [
      { name: "React.js", icon: <FaReact className="w-5 h-5 text-cyan-400" /> },
      {
        name: "TypeScript",
        icon: <SiTypescript className="w-5 h-5 text-blue-500" />,
      },
      {
        name: "JavaScript",
        icon: <FaJsSquare className="w-5 h-5 text-yellow-400" />,
      },
      { name: "HTML5", icon: <FaHtml5 className="w-5 h-5 text-orange-500" /> },
      { name: "CSS3", icon: <FaCss3Alt className="w-5 h-5 text-blue-500" /> },
    ],
  },
  {
    title: "Databases",
    skills: [
      {
        name: "PostgreSQL",
        icon: <SiPostgresql className="w-5 h-5 text-blue-400" />,
      },
      { name: "MySQL", icon: <SiMysql className="w-5 h-5 text-orange-400" /> },
      {
        name: "MongoDB",
        icon: <SiMongodb className="w-5 h-5 text-green-500" />,
      },
    ],
  },
  {
    title: "DevOps",
    skills: [
      { name: "Docker", icon: <FaDocker className="w-5 h-5 text-blue-400" /> },
    ],
  },
];

const SkillsPage: React.FC = () => {
  return (
    <div className="py-16">
      <div className="container mx-auto px-4">
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Skills & Technologies
          </h1>
          <p className="text-gray-500 dark:text-gray-400 max-w-xl">
            My core technical toolkit, built through 4+ years of professional
            backend development (coding since 2023) and 18+ delivered projects.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {categories.map((cat) => (
            <div
              key={cat.title}
              className="bg-white dark:bg-charcoal-900 rounded-xl border border-gray-200 dark:border-charcoal-700 p-6"
            >
              <h2 className="text-sm font-semibold text-accent-500 uppercase tracking-wider mb-4">
                {cat.title}
              </h2>
              <div className="grid grid-cols-2 gap-3">
                {cat.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex items-center gap-3 bg-gray-50 dark:bg-charcoal-800 rounded-lg px-3 py-2.5 border border-transparent hover:border-accent-500/30 transition-colors"
                  >
                    {skill.icon}
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 bg-white dark:bg-charcoal-900 rounded-xl border border-gray-200 dark:border-charcoal-700 p-6">
          <h2 className="text-sm font-semibold text-accent-500 uppercase tracking-wider mb-4">
            Education
          </h2>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <p className="font-semibold text-gray-900 dark:text-white">
                BSc in Information Systems
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Addis Ababa University
              </p>
            </div>
            <span className="text-xs bg-amber-100 dark:bg-amber-900/30 text-accent-600 dark:text-accent-400 px-3 py-1 rounded-full font-medium self-start sm:self-auto">
              Graduate
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkillsPage;
