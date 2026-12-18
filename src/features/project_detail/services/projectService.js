import { apiRequest } from "./apiClient";

export function getProject(projectId) {
  return apiRequest(
    `/api/project-detail/projects/${encodeURIComponent(projectId)}`
  );
}

// Public list of who pledged: [{ name, amount, pledgedAt }] (no emails/phones).
export async function getPledgers(projectId) {
  const data = await apiRequest(
    `/api/project-detail/projects/${encodeURIComponent(projectId)}/pledgers`
  );
  return {
    count: data?.count ?? 0,
    pledgers: data?.pledgers ?? [],
  };
}
