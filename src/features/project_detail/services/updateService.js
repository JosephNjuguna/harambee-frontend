
const API_URL = import.meta.env.VITE_API_BASE_URL;

export async function getProjectUpdates(projectId) {
  if (!API_URL) return null;

  const response = await fetch(
    `${API_URL}/projects/${projectId}/updates`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch project updates.");
  }

  return response.json();
}
