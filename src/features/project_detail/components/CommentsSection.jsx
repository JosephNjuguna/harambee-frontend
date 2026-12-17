import { Link } from "react-router-dom";

export default function CommentsSection({
  comments,
  isSignedIn,
  newComment,
  setNewComment,
  onSubmit,
  submitting,
}) {
  return (
    <div>
      <h2 className="text-xl font-bold text-gray-900">Community discussion</h2>

      {comments.length > 0 ? (
        <div className="mt-6 space-y-6">
          {comments.map((comment) => (
            <article
              key={comment.id}
              className="border-b border-gray-100 pb-5 last:border-0"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 font-bold text-green-700">
                  {(comment.name || "U").charAt(0).toUpperCase()}
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-gray-900">
                    {comment.name || "Community member"}
                  </h3>
                  <p className="text-xs text-gray-400">
                    {comment.date || "Recently"}
                  </p>
                </div>
              </div>

              <p className="mt-3 text-sm leading-6 text-gray-600">
                {comment.message || comment.text}
              </p>
            </article>
          ))}
        </div>
      ) : (
        <p className="mt-6 text-sm text-gray-500">
          No comments yet. Be the first to join the conversation.
        </p>
      )}

      {isSignedIn ? (
        <form
          onSubmit={onSubmit}
          className="mt-8 border-t border-gray-100 pt-6"
        >
          <label className="mb-2 block text-sm font-semibold text-gray-800">
            Leave a comment
          </label>

          <textarea
            value={newComment}
            onChange={(event) => setNewComment(event.target.value)}
            placeholder="Share your thoughts..."
            rows={4}
            className="w-full rounded-xl border border-gray-300 p-4 text-sm outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
          />

          <button
            type="submit"
            disabled={!newComment.trim() || submitting}
            className="mt-4 inline-flex items-center justify-center rounded-lg bg-green-700 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-green-800 disabled:cursor-not-allowed disabled:bg-green-300"
          >
            {submitting ? "Posting..." : "Post comment"}
          </button>
        </form>
      ) : (
        <div className="mt-8 rounded-xl border border-green-100 bg-green-50 p-6 text-center">
          <h3 className="font-bold text-gray-900">
            Sign in to join the conversation
          </h3>

          <p className="mt-2 text-sm text-gray-600">
            Create an account or sign in to share your thoughts and engage with
            this project.
          </p>

          <Link
            to="/auth"
            className="mt-4 inline-flex items-center justify-center rounded-lg bg-green-700 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-green-800"
          >
            Sign in
          </Link>
        </div>
      )}
    </div>
  );
}
