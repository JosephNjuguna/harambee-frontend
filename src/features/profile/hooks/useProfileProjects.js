import { useEffect, useState } from "react";
import { getProfile, getPledgedProjects } from "../services/projectService";

export default function useProfileProjects(tab) {
  const [projects, setProjects] = useState([]);
  const [profile, setProfile] = useState(null); // NEW: { name, email }
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (tab !== "pledged" && tab !== "mine") return;
    let cancelled = false;
    setLoading(true);
    setError("");
    setProjects([]);

    const load = tab === "pledged" ? getPledgedProjects : getProfile;
    load()
      .then((data) => {
        if (cancelled) return;
        setProjects(data.projects);
        setProfile({ name: data.name, email: data.email }); // NEW: keep name and email
      })
      .catch((err) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [tab]);

  return { projects, profile, loading, error }; // NEW: profile is returned
}