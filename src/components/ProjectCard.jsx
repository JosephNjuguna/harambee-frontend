import { useState } from "react";
import { Link } from "react-router-dom";

import { formatCurrency } from "../features/projects/utils/formatCurrency";
import { getDaysLeft } from "../features/projects/utils/projectUtils";

function ProjectCard({ project }) {
    const [imageError, setImageError] = useState(false);

    const daysLeft = getDaysLeft(project.deadline);

    return (
        <Link
            to={`/project-detail/${project.id}`}
            className="block overflow-hidden rounded-xl border border-gray-200 bg-white transition hover:shadow-md"
        >
            <div
                className="flex h-44 items-center justify-center overflow-hidden"
                style={{
                    backgroundColor:project.placeholderColor || "#CFE5DD",
                }}
            >
                {project.imageUrl && !imageError ? (
                    <img
                        src={project.imageUrl}
                        alt={project.name}
                        loading="lazy"
                        onError={() => setImageError(true)}
                        className="h-full w-full object-cover"
                    />
                ) : (
                    <span className="text-sm text-gray-500">
                        Project image
                    </span>
                )}
            </div>

            <div className="p-4">
                <h3 className="font-semibold text-[#202622]">
                    {project.name}
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                    by {project.creatorName}
                </p>

                <p className="mt-4 text-sm">
                    <span className="font-semibold text-[#10765D]">
                        KES {formatCurrency(project.amountRaised)}
                    </span>

                    <span className="text-gray-500">
                        {" "}of KES {formatCurrency(project.goalAmount)}
                    </span>
                </p>

                <p className="mt-2 text-sm text-gray-500">
                    {daysLeft > 0
                        ? `${daysLeft} ${daysLeft === 1 ? "day" : "days"} left`
                        : "Deadline reached"}
                </p>
            </div>
        </Link>
    );
}

export default ProjectCard;