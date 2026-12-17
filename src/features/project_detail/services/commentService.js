import { apiRequest } from "./apiClient";

const commentsPath = (projectId) =>
  `/api/project-detail/projects/${encodeURIComponent(projectId)}/comments`;

export function getProjectComments(projectId) {
  return apiRequest(commentsPath(projectId));
}

export function createProjectComment(projectId, text) {
  return apiRequest(commentsPath(projectId), {
    method: "POST",
    body: { text },
  });
}