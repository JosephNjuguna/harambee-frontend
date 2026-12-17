import { useState } from "react";
import useCreateProject from "../hooks/useCreateProject";

const EMPTY = { name: "", amount: "", deadline: "", imageUrl: "", description: "" };

// ---------- Rules in one place: change a number here and the whole form follows ----------
const NAME_MIN = 3;
const NAME_MAX = 80;
const DESC_MIN = 150; // minimum characters (see the note about words vs characters)
const DESC_MAX = 500; // the backend rejects anything longer

// Keys we block in the amount box so negatives and decimals can't be typed.
const BLOCKED_KEYS = ["-", "+", "e", "E", "."];

// Dates as "YYYY-MM-DD" in UTC (the backend also uses UTC).
// These strings can be compared directly: "2027-01-05" > "2027-01-04" is true.
const todayUtc = () => new Date().toISOString().slice(0, 10);
const tomorrow = () => new Date(Date.now() + 86400000).toISOString().slice(0, 10);

// True only for links like https://example.com/pic.jpg
function isValidUrl(text) {
  try {
    const url = new URL(text); // throws an error if the text is not a real URL
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

// Looks at the form values and returns one message per bad field.
// An empty object {} means everything is valid.
function validate(form) {
  const errors = {};

  const name = form.name.trim();
  if (name.length < NAME_MIN || name.length > NAME_MAX) {
    errors.name = `Name must be ${NAME_MIN} to ${NAME_MAX} characters.`;
  }

  const amount = Number(form.amount);
  if (form.amount === "") {
    errors.amount = "Enter the amount needed.";
  } else if (!Number.isInteger(amount) || amount <= 0) {
    errors.amount = "Amount must be a positive whole number.";
  }

  if (!form.deadline) {
    errors.deadline = "Pick a deadline.";
  } else if (form.deadline <= todayUtc()) {
    errors.deadline = "Deadline must be a future date.";
  }

  if (!isValidUrl(form.imageUrl.trim())) {
    errors.imageUrl = "Enter a valid link starting with http:// or https://";
  }

  const descLength = form.description.trim().length;
  if (descLength < DESC_MIN) {
    errors.description = `Description needs at least ${DESC_MIN} characters (you have ${descLength}).`;
  } else if (descLength > DESC_MAX) {
    errors.description = `Description can be at most ${DESC_MAX} characters.`;
  }

  return errors;
}

// Shows a red message under a field, or nothing if there is no message.
function FieldError({ message }) {
  return message ? <p className="form-error text-sm">{message}</p> : null;
}

function CreateProjectForm({ onCreated }) {
  const [form, setForm] = useState(EMPTY);
  // touched = fields the user has already typed in or left. We only show an error for those,
  // so a brand new empty form doesn't start full of red messages.
  const [touched, setTouched] = useState({});
  const { submit, submitting, error } = useCreateProject();

  // Runs on every render, so the messages update live while the user types.
  const errors = validate(form);
  const showError = (field) => touched[field] && errors[field];

  // Updates the form AND marks the field as touched.
  const set = (field) => (e) => {
    setForm({ ...form, [field]: e.target.value });
    setTouched({ ...touched, [field]: true });
  };

  // Marks a field as touched when the user clicks away from it.
  const markTouched = (field) => () => setTouched({ ...touched, [field]: true });

  async function handleSubmit(e) {
    e.preventDefault();

    // If anything is invalid: show every message and stop. Nothing is sent to the backend.
    if (Object.keys(errors).length > 0) {
      setTouched({ name: true, amount: true, deadline: true, imageUrl: true, description: true });
      return;
    }

    const created = await submit(form);
    if (created) {
      setForm(EMPTY);
      setTouched({});
      onCreated?.(created);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="profile-card max-w-xl space-y-4 p-6">
      <h2 className="text-2xl font-bold">Start a project</h2>

      {/* Errors that come back from the backend */}
      {error && <p className="form-error">{error}</p>}

      <div>
        <label className="form-label" htmlFor="cp-name">Project name</label>
        <input id="cp-name" className="form-input" maxLength={NAME_MAX} value={form.name}
          onChange={set("name")} onBlur={markTouched("name")}
          placeholder="e.g. Community Library Van" />
        <FieldError message={showError("name")} />
      </div>

      <div>
        <label className="form-label" htmlFor="cp-amount">Amount needed (KES)</label>
        <input id="cp-amount" className="form-input" type="number" min="1" step="1"
          value={form.amount} onChange={set("amount")} onBlur={markTouched("amount")}
          onKeyDown={(e) => BLOCKED_KEYS.includes(e.key) && e.preventDefault()}
          placeholder="100000" />
        <FieldError message={showError("amount")} />
      </div>

      <div>
        <label className="form-label" htmlFor="cp-deadline">Support deadline</label>
        {/* min greys out today and past dates in the date picker */}
        <input id="cp-deadline" className="form-input" type="date" min={tomorrow()}
          value={form.deadline} onChange={set("deadline")} onBlur={markTouched("deadline")} />
        <FieldError message={showError("deadline")} />
      </div>

      <div>
        <label className="form-label" htmlFor="cp-image">Image link (URL)</label>
        <input id="cp-image" className="form-input" type="url" value={form.imageUrl}
          onChange={set("imageUrl")} onBlur={markTouched("imageUrl")}
          placeholder="https://example.com/my-project.jpg" />
        <p className="form-hint">Paste a link to an image. It is shown as the project cover.</p>
        <FieldError message={showError("imageUrl")} />
      </div>

      <div>
        <label className="form-label" htmlFor="cp-desc">Small project description</label>
        <textarea id="cp-desc" className="form-input h-28 resize-y" maxLength={DESC_MAX}
          value={form.description} onChange={set("description")} onBlur={markTouched("description")}
          placeholder="What are you building and why?" />
        {/* Live counter */}
        <p className="form-hint">
          {form.description.trim().length} / {DESC_MAX} characters (minimum {DESC_MIN})
        </p>
        <FieldError message={showError("description")} />
      </div>

      <button type="submit" className="btn-primary" disabled={submitting}>
        {submitting ? "Creating..." : "Create project"}
      </button>
    </form>
  );
}

export default CreateProjectForm;
