import { Link } from "react-router-dom"; // NEW
import ProjectImage from "./ProjectImage";
import { daysLeftLabel, formatKES } from "../utils";

function PledgedProjectCard({ project }) {
  return (
    // NEW: the whole card is now a link to the detail page
    <Link to={`/project-detail/${project.id}`} className="block text-inherit no-underline">
      <div className="project-card">
        <ProjectImage project={project} />
        <div className="project-card__body !gap-0">
          <h3 className="project-card__title">{project.title}</h3>
          <p className="profile-muted">by {project.creator}</p>
          <p className="profile-muted">
            {formatKES(project.raised)} of {formatKES(project.goal)} ·{" "}
            {daysLeftLabel(project.deadline)}
          </p>
        </div>
      </div>
    </Link>
  );
}

export default PledgedProjectCard;