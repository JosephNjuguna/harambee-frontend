import { useCallback, useEffect, useState } from "react";
import { getMyProjects, getPledgedProjects } from "../services/projectService";

export default function useProfileProjects(tab) {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    if (tab !== "pledged" && tab !== "mine") return;
    setLoading(true);
    setError("");
    try {
      setProjects(
        tab === "pledged" ? await getPledgedProjects() : await getMyProjects()
      );
    } catch (err) {
      setProjects([]);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [tab]);

  useEffect(() => {
    load();
  }, [load]);

  return { projects, loading, error, reload: load };
}
