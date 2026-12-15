
export default function ProjectHeader({ project }) {
  return (
    <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
      <div className="h-64 bg-gray-100 sm:h-80">
        <img
          src={
            project.imageUrl ||
            "https://images.unsplash.com/photo-1507842217343-583bb7270b66"
          }
          alt={project.name}
          className="h-full w-full object-cover"
        />
      </div>

      <div className="p-6 sm:p-8">
        <div className="flex flex-wrap gap-3">
          <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-primary">
            {project.category || "Community"}
          </span>

          <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
            {project.status || "Active"}
          </span>
        </div>

        <h1 className="mt-4 text-2xl font-bold text-gray-900 sm:text-3xl">
          {project.name}
        </h1>

        <p className="mt-3 text-sm text-gray-500">
          By <strong className="text-gray-800">{project.creator}</strong>
          <span className="mx-2">·</span>
          Created {project.createdAt}
        </p>

        <div className="mt-6 grid gap-4 border-t border-gray-100 pt-5 sm:grid-cols-2">
          <div>
            <p className="text-xs text-gray-400">Location</p>
            <p className="mt-1 text-sm font-semibold text-gray-800">
              {project.location || "Location not provided"}
            </p>
          </div>

          <div>
            <p className="text-xs text-gray-400">Campaign deadline</p>
            <p className="mt-1 text-sm font-semibold text-gray-800">
              {project.deadline || "Not specified"}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
