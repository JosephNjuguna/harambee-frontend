import { useState } from "react";
import { createProject } from "../services/projectService";

export default function useCreateProject() {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function submit(form) {
    setSubmitting(true);
    setError("");
    try {
      return await createProject(form);
    } catch (err) {
      setError(err.message);
      return null;
    } finally {
      setSubmitting(false);
    }
  }

  return { submit, submitting, error };
}
