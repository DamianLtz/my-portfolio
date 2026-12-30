import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { Project } from "@/types/types";
import SpotlightCard from "../SpotlightCard";
import Badge from "../badge/Badge";

export default function Card({
  id,
  date,
  title,
  description,
  technologies,
  href,
  inProgress,
  caseStudy,
}: Project) {
  const inner = (
    <SpotlightCard className="bg-spectrum-blue-1000/50 border-gray-800 transition-all duration-300 group-hover:border-gray-700 h-full backdrop-blur-sm">
      <div className="flex h-full flex-col gap-6 text-start">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center rounded-full bg-gray-800/50 px-3 py-1 text-xs font-medium leading-none text-gray-400 outline outline-gray-700/50">
              <span className="py-0.5">{date}</span>
            </div>
            {inProgress && (
              <div className="flex items-center rounded-full bg-violet-950/60 px-3 py-1 text-xs font-medium leading-none text-violet-400 outline outline-violet-800/40">
                <span className="py-0.5">En curso</span>
              </div>
            )}
          </div>
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-800 bg-gray-900 transition-all duration-300 group-hover:bg-gray-800 group-hover:text-spectrum-blue-400">
            <ArrowUpRight className="h-5 w-5 transition-all duration-300 group-hover:rotate-45" />
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-2xl font-bold text-white transition-colors duration-300 group-hover:text-spectrum-blue-400">
            {title}
          </h3>
          <p className="line-clamp-3 text-base leading-relaxed text-gray-400">
            {description}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-2">
          {technologies.map((tech, i) => (
            <Badge key={`${tech}-${i}`} text={tech} />
          ))}
        </div>

        {caseStudy && (
          <p className="mt-auto flex items-center gap-2 pt-2 text-sm font-medium text-gray-400 transition-colors duration-300 group-hover:text-spectrum-blue-400">
            Cómo lo construí
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </p>
        )}
      </div>
    </SpotlightCard>
  );

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="group block"
      >
        {inner}
      </a>
    );
  }

  return (
    <Link to={`/proyectos/${id}`} className="group block">
      {inner}
    </Link>
  );
}
