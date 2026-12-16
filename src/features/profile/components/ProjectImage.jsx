import { pastelFor } from "../utils";

function ProjectImage({ project }) {
  return (
    <div
      className="project-card__image"
      style={
        project.imageUrl
          ? { backgroundImage: `url(${project.imageUrl})` }
          : { backgroundColor: pastelFor(project.id) }
      }
    >
      {!project.imageUrl && "Project image"}
    </div>
  );
}

export default ProjectImage;
