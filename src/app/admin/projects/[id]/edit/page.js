import { prisma } from "@/lib/prisma";
import ProjectForm from "@/components/ProjectForm";

export default async function EditProject({ params }) {
  const { id: idParam } = await params;
  const id = parseInt(idParam);
  const project = await prisma.project.findUnique({ where: { id } });

  if (!project) {
    return <p className="text-center py-20 text-gray-400">Project not found.</p>;
  }

  return <ProjectForm initialData={project} projectId={id} />;
}
