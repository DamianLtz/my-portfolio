import type { ReactNode } from "react";
import type { Project } from "@/types/types";
import Badge from "@/components/badge/Badge";

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="space-y-3 py-6">
      <dt className="text-xs font-medium uppercase tracking-widest text-gray-500">
        {label}
      </dt>
      <dd>{children}</dd>
    </div>
  );
}

export default function ProjectSidebar({ project }: { project: Project }) {
  const role = project.caseStudy?.role ?? [];

  return (
    <dl className="divide-y divide-gray-800 rounded-lg border border-gray-800 bg-spectrum-blue-1000/50 px-6 backdrop-blur-sm">
      <Field label="Estado">
        <p className="text-sm text-gray-300">
          {project.inProgress ? "En curso" : "Finalizado"}
        </p>
      </Field>

      {role.length > 0 && (
        <Field label="Mi rol">
          <div className="flex flex-wrap gap-2">
            {role.map((r) => (
              <Badge key={r} text={r} withColor />
            ))}
          </div>
        </Field>
      )}

      <Field label="Stack">
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech, i) => (
            <Badge key={`${tech}-${i}`} text={tech} />
          ))}
        </div>
      </Field>
    </dl>
  );
}
