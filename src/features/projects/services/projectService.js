import { apiFetch } from "../../../lib/api";

export async function getProjects() {
  const data = await apiFetch("/api/projects/projects", { skipAuthRedirect: true });

  // Accept both shapes: a plain list, or { projects: [...] }
  const projects = Array.isArray(data) ? data : data?.projects;
  if (!Array.isArray(projects)) {
    throw new Error("Invalid projects response.");
  }
  return projects;
}