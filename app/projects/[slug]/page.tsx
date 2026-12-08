import { notFound } from "next/navigation";
import { projects } from "@/data/projects";

export default async function Detail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound(); // seperti abort(404)

  return (<><h1>{project.name}</h1><p>{project.desc}</p></>);
}
