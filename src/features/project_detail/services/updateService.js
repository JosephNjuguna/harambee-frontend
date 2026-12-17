import { apiRequest } from "./apiClient";

export function getProjectUpdates(projectId) {
  return apiRequest(
    `/api/project-detail/projects/${encodeURIComponent(projectId)}/updates`
  );
}