import ProjectImage from "./ProjectImage";
import { daysLeftLabel, formatKES, progressPercent } from "../utils";

function MyProjectCard({ project, onEdit, onPostUpdate }) {
  const completed = project.status === "Completed";

  return (
    <div className="project-card">
      <ProjectImage project={project} />
      <div className="project-card__body">
        <div className="flex items-start justify-between gap-3">
          <h3 className="project-card__title">{project.title}</h3>
          <span className="badge">{project.status}</span>
        </div>

        <div className="progress-track">
          <div
            className="progress-fill"
            style={{ width: `${progressPercent(project.raised, project.goal)}%` }}
          />
        </div>

        <p className="profile-muted">
          {formatKES(project.raised)} of {formatKES(project.goal)} ·{" "}
          {project.backers} backers
          <br />
          {completed ? "Goal reached" : daysLeftLabel(project.deadline)}
        </p>

        <div className="mt-auto flex gap-3 pt-2">
          <button type="button" className="btn-outline" onClick={() => onEdit?.(project)}>
            Edit
          </button>
          <button type="button" className="btn-outline" onClick={() => onPostUpdate?.(project)}>
            Post update
          </button>
        </div>
      </div>
    </div>
  );
}

export default MyProjectCard;
