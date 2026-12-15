
import { useCallback, useEffect, useState } from "react";
import {
  createProjectComment,
  getProjectComments,
} from "../services/commentService";

const demoComments = [
  {
    id: 1,
    name: "Mary W.",
    date: "2 days ago",
    message: "Great idea. The schools in my area really need this.",
  },
  {
    id: 2,
    name: "Peter K.",
    date: "4 days ago",
    message: "Pledged. Good luck with the project!",
  },
  {
    id: 3,
    name: "James M.",
    date: "1 week ago",
    message: "Looking forward to seeing this project come to life.",
  },
];

export default function useComments(projectId) {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function loadComments() {
      setLoading(true);
      setError("");

      try {
        const data = await getProjectComments(projectId);

        if (!cancelled) {
          setComments(
            data
              ? Array.isArray(data)
                ? data
                : data.results || data.comments || []
              : demoComments
          );
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || "Unable to load comments.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadComments();

    return () => {
      cancelled = true;
    };
  }, [projectId]);

  const addComment = useCallback(
    async (text, token) => {
      if (!text.trim()) return;

      setSubmitting(true);
      setError("");

      try {
        if (import.meta.env.VITE_API_BASE_URL) {
          const created = await createProjectComment(
            projectId,
            text.trim(),
            token
          );

          setComments((previous) => [created, ...previous]);
        } else {
          setComments((previous) => [
            {
              id: Date.now(),
              name: "You",
              date: "Just now",
              message: text.trim(),
            },
            ...previous,
          ]);
        }
      } catch (err) {
        setError(err.message || "Unable to post comment.");
        throw err;
      } finally {
        setSubmitting(false);
      }
    },
    [projectId]
  );

  return { comments, loading, error, submitting, addComment };
}
