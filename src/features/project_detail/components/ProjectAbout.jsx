
export default function ProjectAbout({ project }) {
  return (
    <div>
      <h2 className="text-xl font-bold text-gray-900">
        About this project
      </h2>

      <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
        {project.description || "No project description available."}
      </p>

      {project.mission && (
        <div className="mt-8 border-t border-gray-100 pt-6">
          <h3 className="font-semibold text-gray-900">Our mission</h3>
          <p className="mt-3 text-sm leading-7 text-gray-600">
            {project.mission}
          </p>
        </div>
      )}
    </div>
  );
}
