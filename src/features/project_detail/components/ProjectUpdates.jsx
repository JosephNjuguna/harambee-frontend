
export default function ProjectUpdates({ updates }) {
  return (
    <div>
      <h2 className="text-xl font-bold text-gray-900">
        Project updates
      </h2>

      {updates.length > 0 ? (
        <div className="mt-6 space-y-6">
          {updates.map((update) => (
            <article
              key={update.id}
              className="border-l-2 border-green-200 pl-5"
            >
              <p className="text-xs font-medium text-primary">
                {update.date || update.createdAt}
              </p>

              <h3 className="mt-2 font-semibold text-gray-900">
                {update.title || "Project update"}
              </h3>

              <p className="mt-2 text-sm leading-6 text-gray-600">
                {update.message || update.text}
              </p>
            </article>
          ))}
        </div>
      ) : (
        <p className="mt-6 text-sm text-gray-500">
          No updates have been posted yet.
        </p>
      )}
    </div>
  );
}
