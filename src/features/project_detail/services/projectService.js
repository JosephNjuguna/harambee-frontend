import { apiRequest } from "./apiClient";

export function getProject(projectId) {
  return apiRequest(
    `/api/project-detail/projects/${encodeURIComponent(projectId)}`
  );
}