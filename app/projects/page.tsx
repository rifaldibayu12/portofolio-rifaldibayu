import Link from "next/link";
import { projects } from "@/data/projects";

export default function Projects() {
  return (
    <>
      <h1>Projects</h1>
      {projects.map((p) => (
        <h3 key={p.slug}><Link href={`/projects/${p.slug}`}>{p.name}</Link></h3>
      ))}
    </>
  );
}
