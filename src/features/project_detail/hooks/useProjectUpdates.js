
import { useEffect, useState } from "react";
import { getProjectUpdates } from "../services/updateService";

const demoUpdates = [
  {
    id: 1,
    date: "5 December 2026",
    title: "Thank you for supporting our idea!",
    message:
      "We are excited by the support so far. We are currently identifying suitable vehicles for the mobile library.",
  },
  {
    id: 2,
    date: "3 December 2026",
    title: "Our journey begins",
    message:
      "We have officially launched our campaign. Thank you to everyone who has shared and supported our vision.",
  },
];

export default function useProjectUpdates(projectId) {
  const [updates, setUpdates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadUpdates() {
      setLoading(true);
      setError("");

      try {
        const data = await getProjectUpdates(projectId);

        if (!cancelled) {
          setUpdates(
            data
              ? Array.isArray(data)
                ? data
                : data.results || data.updates || []
              : demoUpdates
          );
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || "Unable to load project updates.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadUpdates();

    return () => {
      cancelled = true;
    };
  }, [projectId]);

  return { updates, loading, error };
}
