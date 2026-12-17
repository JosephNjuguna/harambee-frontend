import { apiFetch } from "../../../lib/api";

export async function getProjects() {
    const projects = await apiFetch("/api/projects/", {
        method: "GET",
        skipAuthRedirect: true,
    });

    if (!Array.isArray(projects)) {
        throw new Error("Invalid projects response.");
    }

    return projects;
}
