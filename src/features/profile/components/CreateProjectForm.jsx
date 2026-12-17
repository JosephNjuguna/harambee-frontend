import { useState } from "react";
import useCreateProject from "../hooks/useCreateProject";

const EMPTY = { name: "", amount: "", deadline: "", imageUrl: "", description: "" };

// FIX 4: the backend needs a date AFTER today (UTC), so the date picker starts tomorrow.
const tomorrow = () => new Date(Date.now() + 86400000).toISOString().slice(0, 10);

function CreateProjectForm({ onCreated }) {
  const [form, setForm] = useState(EMPTY);
  const { submit, submitting, error } = useCreateProject();

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  async function handleSubmit(e) {
    e.preventDefault();
    const created = await submit(form);
    if (created) {
      setForm(EMPTY);
      onCreated?.(created);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="profile-card max-w-xl space-y-4 p-6">
      <h2 className="text-2xl font-bold">Start a project</h2>

      {error && <p className="form-error">{error}</p>}

      <div>
        <label className="form-label" htmlFor="cp-name">Project name</label>
        <input id="cp-name" className="form-input" required minLength={3} maxLength={80} value={form.name}
          onChange={set("name")} placeholder="e.g. Community Library Van" />
      </div>

      <div>
        <label className="form-label" htmlFor="cp-amount">Amount needed (KES)</label>
        <input id="cp-amount" className="form-input" type="number" min="1" step="1" required
          value={form.amount} onChange={set("amount")} placeholder="100000" />
      </div>

      <div>
        <label className="form-label" htmlFor="cp-deadline">Support deadline</label>
        <input id="cp-deadline" className="form-input" type="date" required min={tomorrow()}
          value={form.deadline} onChange={set("deadline")} />
      </div>

      <div>
        <label className="form-label" htmlFor="cp-image">Image link (URL)</label>
        <input id="cp-image" className="form-input" type="url" required value={form.imageUrl}
          onChange={set("imageUrl")} placeholder="https://example.com/my-project.jpg" />
        <p className="form-hint">Paste a link to an image. It is shown as the project cover.</p>
      </div>

      <div>
        <label className="form-label" htmlFor="cp-desc">Small project description</label>
        <textarea id="cp-desc" className="form-input h-28 resize-y" required maxLength={500}
          value={form.description} onChange={set("description")}
          placeholder="What are you building and why?" />
      </div>

      <button type="submit" className="btn-primary" disabled={submitting}>
        {submitting ? "Creating..." : "Create project"}
      </button>
    </form>
  );
}

export default CreateProjectForm;
