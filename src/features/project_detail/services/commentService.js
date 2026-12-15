
const API_URL = import.meta.env.VITE_API_BASE_URL;

export async function getProjectComments(projectId) {
  if (!API_URL) return null;

  const response = await fetch(
    `${API_URL}/projects/${projectId}/comments`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch project comments.");
  }

  return response.json();
}

export async function createProjectComment(projectId, text, token) {
  if (!API_URL) {
    throw new Error("Backend API is not configured.");
  }

  const response = await fetch(
    `${API_URL}/projects/${projectId}/comments`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify({ text }),
    }
  );

  if (!response.ok) {
    throw new Error("Failed to post comment.");
  }

  return response.json();
}
