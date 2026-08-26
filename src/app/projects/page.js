import { prisma } from "@/lib/prisma";
import ProjectsClient from "@/components/ProjectsClient";

export default async function Projects() {
  const projects = await prisma.project.findMany({ orderBy: { createdAt: "desc" } });
  return <ProjectsClient projects={projects} />;
}
