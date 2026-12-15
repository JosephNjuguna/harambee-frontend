
import { useEffect, useState } from "react";
import { getProject } from "../services/projectService";

const demoProject = {
  id: 1,
  name: "Community Library Van",
  creator: "Amina W.",
  createdAt: "2 December 2026",
  category: "Education",
  location: "Kiambu County, Kenya",
  deadline: "27 December 2026",
  status: "Active",
  amountRaised: 62000,
  goalAmount: 100000,
  backers: 48,
  daysLeft: 12,
  imageUrl:
    "https://images.unsplash.com/photo-1507842217343-583bb7270b66",
  description:
    "We want to convert a second-hand van into a mobile library that visits primary schools in Kiambu every week. Funds raised will cover the vehicle, shelving and the first 500 books. Our goal is to make reading resources accessible to children who otherwise have limited access to libraries.",
  mission:
    "We believe every child deserves access to books and learning opportunities. Through this mobile library, we hope to reach more schools and communities.",
};

export default function useProject(projectId) {
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadProject() {
      setLoading(true);
      setError("");

      try {
        const data = await getProject(projectId);

        if (!cancelled) {
          setProject(data || demoProject);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || "Unable to load project.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadProject();

    return () => {
      cancelled = true;
    };
  }, [projectId]);

  return { project, loading, error };
}
