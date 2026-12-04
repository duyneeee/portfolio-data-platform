import type { Metadata } from "next";
import { ProjectsCatalog } from "@/components/projects/ProjectsCatalog";

export const metadata: Metadata = {
  title: "Projects & Case Studies",
  description:
    "Analytics Engineering & BI Case Studies by Tran Duc Duy: 7-part engineering breakdowns covering Medallion SQL, Star Schema, and Cohort Marts.",
};

export default function ProjectsPage() {
  return <ProjectsCatalog />;
}
