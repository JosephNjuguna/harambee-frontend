import { Link, useParams } from "react-router-dom";

export default function FundingPanel({ project }) {
  const { projectId } = useParams();
  const id = project.id ?? projectId;

  const amountRaised = Number(project.amountRaised || 0);
  const goalAmount = Number(project.goalAmount || 0);

  const progress =
    goalAmount > 0
      ? Math.min((amountRaised / goalAmount) * 100, 100)
      : 0;

  return (
    <aside className="space-y-5 lg:sticky lg:top-6">
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="text-3xl font-bold text-gray-900">
          KES {amountRaised.toLocaleString("en-KE")}
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          pledged of KES {goalAmount.toLocaleString("en-KE")}
        </p>

        <div className="mt-5 h-2.5 overflow-hidden rounded-full bg-gray-100">
          <div
            className="h-full rounded-full bg-green-700 transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>

        <p className="mt-2 text-right text-xs font-semibold text-green-700">
          {progress.toFixed(0)}% funded
        </p>

        <div className="mt-6 grid grid-cols-2 gap-4 border-t border-gray-100 pt-6">
          <div>
            <p className="text-2xl font-bold text-gray-900">
              {project.backers || 0}
            </p>
            <p className="mt-1 text-xs text-gray-500">Backers</p>
          </div>

          <div>
            <p className="text-2xl font-bold text-gray-900">
              {project.daysLeft ?? "—"}
            </p>
            <p className="mt-1 text-xs text-gray-500">Days left</p>
          </div>
        </div>

        <div className="mt-6 rounded-xl border border-green-100 bg-green-50 p-5">
          <h3 className="font-semibold text-gray-900">
            Support this project
          </h3>

          <p className="mt-2 text-sm leading-6 text-gray-600">
            Pledge securely with M-Pesa. You will be asked to sign in if you
            haven't already.
          </p>

         <Link
            to={`/payments/${encodeURIComponent(id)}`}
            state={{ projectTitle: project.name, projectImage: project.imageUrl }}
            className="mt-5 inline-flex w-full items-center justify-center rounded-lg bg-green-700 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-green-800"
          >
            Back this project
          </Link>
        </div>
      </div>

      <div className="rounded-2xl border border-green-100 bg-green-50 p-5">
        <h3 className="font-semibold text-gray-900">
          Every contribution matters
        </h3>
        <p className="mt-2 text-sm leading-6 text-gray-600">
          Your support helps bring resources closer to communities that
          need them.
        </p>
      </div>
    </aside>
  );
}