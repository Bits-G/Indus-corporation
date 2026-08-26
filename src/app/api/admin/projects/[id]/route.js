import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function PUT(request, { params }) {
  const { id: idParam } = await params;
  const id = parseInt(idParam);
  const data = await request.json();
  const project = await prisma.project.update({ where: { id }, data });
  return NextResponse.json(project);
}

export async function DELETE(request, { params }) {
  const { id: idParam } = await params;
  const id = parseInt(idParam);
  await prisma.project.delete({ where: { id } });
  return NextResponse.json({ success: true });
}

export async function GET(request, { params }) {
  const { id: idParam } = await params;
  const id = parseInt(idParam);
  const project = await prisma.project.findUnique({ where: { id } });
  if (!project) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(project);
}
