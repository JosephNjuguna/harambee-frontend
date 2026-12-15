import { Link } from "react-router-dom";
import { formatCurrency } from "../features/projects/utils/formatCurrency.js";
import { getDaysLeft } from "../features/projects/utils/projectUtils.js";

function ProjectCard({ project }) {
    const daysLeft = getDaysLeft(project.deadline);

    return (
        <Link
            to={`/project-detail/${project.id}`}
            className="block bg-white border border-gray-200
                rounded-lg overflow-hidden
                hover:shadow-md transition-shadow duration-200
                focus-visible:outline-2 focus-visible:outline-[#10765D]"
        >
            {/* Project image */}
            <div
                className="aspect-[2.25/1] flex items-center
                    justify-center overflow-hidden"
                style={{
                    backgroundColor: project.placeholderColor || "#E5E7EB",
                }}
            >
                {project.imageUrl ? (
                    <img
                        src={project.imageUrl}
                        alt={project.name}
                        className="w-full h-full object-over"
                        loading="lazy"
                    />
                ) : (
                    <span className="text-xs text-gray-600">
                        Project image
                    </span>
                )}
            </div>

            {/* Project information */}
            <div className="p-3">
                <h3 className="text-sm font-semibold text-[#202622]">
                    {project.name}
                </h3>

                <p className="mt-1 text-xs text-gray-600">
                    by {project.creatorName}
                </p>

                <p className="mt-1 text-xs text-gray-600">
                    KES {formatCurrency(project.amountRaised)} of {" "}
                    {formatCurrency(project.goalAmount)} ·{" "}
                    {daysLeft} {daysLeft === 1 ? "day" : "days"} left
                </p>
            </div>
        </Link>
    );
}

export default ProjectCard;