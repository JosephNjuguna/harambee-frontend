import { Link } from "react-router-dom";
import ProjectImage from "./ProjectImage";
import { daysLeftLabel, formatKES } from "../utils";

// CHANGED: removed the onPostUpdate prop
function MyProjectCard({ project, onEdit }) {
  const completed = project.status === "Completed";

  const handleEdit = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onEdit?.(project);
  };

  return (
    <Link to={`/project-detail/${project.id}`} className="block text-inherit no-underline">
      <div className="project-card">
        <ProjectImage project={project} />
        <div className="project-card__body">
          <div className="flex items-start justify-between gap-3">
            <h3 className="project-card__title">{project.title}</h3>
            <span className="badge">{project.status}</span>
          </div>

          <p className="profile-muted">
            {formatKES(project.raised)} of {formatKES(project.goal)} ·{" "}
            {project.backers} backers
            <br />
            {completed ? "Goal reached" : daysLeftLabel(project.deadline)}
          </p>

          <div className="mt-auto flex gap-3 pt-2">
            <button type="button" className="btn-outline" onClick={handleEdit}>
              Edit
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default MyProjectCard;