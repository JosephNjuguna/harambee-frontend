import { useState, useEffect } from "react";
import { getProjects } from "../services/projectService.js";

export default function useProjects() {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let ignore = false;

        async function fetchProjects() {
            try {
                setLoading(true);
                setError(null);

                const data = await getProjects();

                if (!ignore) {
                    setProjects(data);
                }
            } catch (err) {
                if (!ignore) {
                    setError(
                        "Unable to load projects. Please try again later."
                    );

                    console.error("Failed to load projects:", err);
                }
            } finally {
                if (!ignore) {
                    setLoading(false);
                }
            }
        }

        fetchProjects();

        return () => {
            ignore = true;
        };
    }, []);

    return {
        projects,
        loading,
        error,
    };
}