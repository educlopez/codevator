"use client";

import { createContext, type ReactNode, useContext } from "react";
import { FALLBACK_PROJECTS, type Project } from "@/lib/projects";

const ProjectsContext = createContext<Project[]>(FALLBACK_PROJECTS);

/** Hands the list read by the root layout to the footer, a client component. */
export function ProjectsProvider({
  children,
  projects,
}: {
  children: ReactNode;
  projects: Project[];
}) {
  return (
    <ProjectsContext.Provider value={projects}>
      {children}
    </ProjectsContext.Provider>
  );
}

export const useProjects = () => useContext(ProjectsContext);
