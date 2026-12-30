import { Fragment, type ReactNode } from "react";
import { motion } from "motion/react";
import { ArrowDown, ArrowRight, Check } from "lucide-react";
import type {
  ArchitectureLayer,
  CaseStudy as CaseStudyData,
} from "@/types/types";
import SpotlightCard from "@/components/SpotlightCard";
import { cn } from "@/lib/utils";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.4 }}
      className="space-y-6"
    >
      <div className="flex items-center gap-4">
        <h2 className="text-lg font-semibold uppercase text-spectrum-blue-400">
          {title}
        </h2>
        <hr className="w-1/16 border-gray-800" />
      </div>
      {children}
    </motion.section>
  );
}

function ArchitectureDiagram({ layers }: { layers: ArchitectureLayer[] }) {
  return (
    <div className="flex flex-col md:flex-row md:items-stretch gap-3">
      {layers.map((layer, i) => (
        <Fragment key={layer.name}>
          {i > 0 && (
            <div
              aria-hidden
              className="flex items-center justify-center text-gray-600"
            >
              <ArrowDown className="h-5 w-5 md:hidden" />
              <ArrowRight className="hidden h-5 w-5 md:block" />
            </div>
          )}
          <div className="flex-1 rounded-lg border border-gray-800 bg-spectrum-blue-1000/50 p-5">
            <h3 className="mb-3 text-xs font-medium uppercase tracking-widest text-gray-500">
              {layer.name}
            </h3>
            <ul className="space-y-2">
              {layer.items.map((item) => (
                <li key={item} className="text-sm text-gray-300">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Fragment>
      ))}
    </div>
  );
}

const prose = "text-gray-400 leading-relaxed max-w-[72ch] whitespace-pre-line";

export default function CaseStudy({ data }: { data: CaseStudyData }) {
  const { context, architecture, decisions, challenge, results, ai } = data;

  return (
    <div className="space-y-20">
      <Section title="Contexto">
        <p className={prose}>{context}</p>
      </Section>

      {architecture && (
        <Section title="Arquitectura">
          <p className={prose}>{architecture.summary}</p>
          <ArchitectureDiagram layers={architecture.layers} />
        </Section>
      )}

      {decisions && decisions.length > 0 && (
        <Section title="Decisiones clave">
          {/* 3 columnas en lg solo si la cantidad es múltiplo de 3; si no, 2 para que la grilla cierre pareja */}
          <div
            className={cn(
              "grid grid-cols-1 md:grid-cols-2 gap-4",
              decisions.length % 3 === 0 && "lg:grid-cols-3",
            )}
          >
            {decisions.map((d) => (
              <SpotlightCard
                key={d.title}
                className="bg-spectrum-blue-1000/50 border-gray-800 h-full"
              >
                <h3 className="mb-3 font-semibold text-white">{d.title}</h3>
                <p className="text-sm leading-relaxed text-gray-400">
                  {d.description}
                </p>
              </SpotlightCard>
            ))}
          </div>
        </Section>
      )}

      {challenge && (
        <Section title="El mayor desafío">
          <p className={prose}>{challenge}</p>
        </Section>
      )}

      {results && results.length > 0 && (
        <Section title="Resultado">
          <ul className="space-y-3 max-w-[72ch]">
            {results.map((r) => (
              <li key={r} className="flex gap-3 text-gray-400">
                <Check className="mt-1 h-4 w-4 shrink-0 text-spectrum-blue-400" />
                <span>{r}</span>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {ai && (
        <Section title="Uso de IA">
          <p className={prose}>{ai}</p>
        </Section>
      )}
    </div>
  );
}
