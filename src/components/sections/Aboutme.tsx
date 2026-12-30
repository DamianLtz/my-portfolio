import { technologies } from "@/constants/technologies";
import Container from "../container/Container";
import SpotlightCard from "../SpotlightCard";
import Badge from "@/components/badge/Badge";

export default function Aboutme() {
  return (
    <Container classname="py-20" as="section">
      <div className="flex items-center gap-4">
        <h2 className="text-lg font-semibold uppercase text-spectrum-blue-400">
          Sobre mí
        </h2>
        <hr className="w-1/16 border-gray-800" />
      </div>
      <div className="grid grid-cols-12 gap-4 lg:gap-8 my-6">
        <div className="col-span-12 lg:col-span-6 space-y-8 text-gray-400">
          <h3 className="text-4xl font-bold">Más que código</h3>
          <p className="text-inherit max-w-[64ch]">
            Desarrollo software{" "}
            <strong className="text-white">desde 2021</strong>, entre proyectos
            freelance y sistemas para el sector público:{" "}
            <strong className="text-white">
              backoffices, dashboards y herramientas de gestión
            </strong>{" "}
            que equipos reales usan a diario.
          </p>
          <p className="text-inherit max-w-[64ch]">
            Me involucro{" "}
            <strong className="text-white">
              del primer requerimiento a producción
            </strong>
            : me reúno con el sponsor para entender qué necesita, propongo y
            negocio el alcance, diseño la arquitectura, desarrollo front, back y
            base de datos, y hago el deploy.
          </p>
          <p className="text-inherit max-w-[64ch]">
            Mi base es{" "}
            <strong className="text-white">TypeScript en todo el stack</strong>:{" "}
            <strong className="text-white">React</strong> en el frontend y{" "}
            <strong className="text-white">NestJS</strong> en el backend.
            También tengo experiencia con Laravel y PHP, y modernizo{" "}
            <strong className="text-white">sistemas legacy</strong> sin frenar
            la operación.
          </p>
          <p className="text-inherit max-w-[64ch]">
            Uso IA (Claude, Codex y otras) para acelerar la ejecución, no para
            reemplazar el criterio: la arquitectura, las prioridades y las
            decisiones con el negocio las tomo yo.
          </p>
        </div>
        <div className="col-span-12 lg:col-span-6">
          <SpotlightCard className="bg-spectrum-blue-1000">
            <h4 className="uppercase mb-4 text-gray-400 text-sm tracking-widest">
              Frontend
            </h4>
            <div className="flex flex-wrap items-center gap-2">
              {technologies.frontend.map((tech, index) => (
                <Badge key={`${tech}-${index}`} text={tech} />
              ))}
            </div>
            <hr className="my-4 border-gray-700" />
            <h4 className="uppercase mb-4 text-gray-400 text-sm tracking-widest">
              Backend & Data
            </h4>
            <div className="flex flex-wrap items-center gap-2">
              {technologies.backend.map((tech, index) => (
                <Badge key={`${tech}-${index}`} text={tech} />
              ))}
            </div>
            <hr className="my-4 border-gray-700" />
            <h4 className="uppercase mb-4 text-gray-400 text-sm tracking-widest">
              Tooling & Deploy
            </h4>
            <div className="flex flex-wrap items-center gap-2">
              {technologies.tooling.map((tech, index) => (
                <Badge key={`${tech}-${index}`} text={tech} />
              ))}
            </div>
          </SpotlightCard>
        </div>
      </div>
    </Container>
  );
}
