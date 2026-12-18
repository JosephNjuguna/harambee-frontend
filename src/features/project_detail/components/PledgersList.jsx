const formatDate = (value) => {
  if (!value) return "Recently";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "Recently";
  return d.toLocaleDateString("en-KE", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

export default function PledgersList({ pledgers }) {
  const total = pledgers.reduce((sum, p) => sum + (Number(p.amount) || 0), 0);

  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-xl font-bold text-gray-900">Pledgers</h2>
        {pledgers.length > 0 && (
          <p className="text-sm text-gray-500">
            {pledgers.length} {pledgers.length === 1 ? "backer" : "backers"} ·
            KES {total.toLocaleString("en-KE")} pledged
          </p>
        )}
      </div>

      {pledgers.length > 0 ? (
        <ul className="mt-6 divide-y divide-gray-100">
          {pledgers.map((pledger, index) => (
            <li
              key={`${pledger.pledgedAt || "x"}-${index}`}
              className="flex items-center justify-between gap-4 py-4"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-100 font-bold text-green-700">
                  {(pledger.name || "A").charAt(0).toUpperCase()}
                </div>
                <div className="min-w-0">
                  <h3 className="truncate text-sm font-semibold text-gray-900">
                    {pledger.name || "Anonymous"}
                  </h3>
                  <p className="text-xs text-gray-400">
                    {formatDate(pledger.pledgedAt)}
                  </p>
                </div>
              </div>

              <span className="shrink-0 text-sm font-bold text-green-700">
                KES {Number(pledger.amount || 0).toLocaleString("en-KE")}
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-6 text-sm text-gray-500">
          No pledges yet. Be the first to back this project.
        </p>
      )}
    </div>
  );
}
