import { useEffect, useState } from "react";
import { getPledgers } from "../services/projectService";

export default function usePledgers(projectId) {
  const [pledgers, setPledgers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError("");
      try {
        const data = await getPledgers(projectId);
        if (!cancelled) setPledgers(data.pledgers);
      } catch (err) {
        if (!cancelled) setError(err.message || "Unable to load pledgers.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [projectId]);

  return { pledgers, loading, error };
}
