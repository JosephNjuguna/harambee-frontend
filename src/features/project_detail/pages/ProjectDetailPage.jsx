
import { useState } from "react";
import { Link } from "react-router-dom";

const project = {
  id: 1,
  name: "Community Library Van",
  creator: "Amina W.",
  createdAt: "2 December 2026",
  category: "Education",
  location: "Kiambu County, Kenya",
  deadline: "27 December 2026",
  status: "Active",
  amountRaised: 62000,
  goalAmount: 100000,
  backers: 48,
  daysLeft: 12,
  description:
    "We want to convert a second-hand van into a mobile library that visits primary schools in Kiambu every week. Funds raised will cover the vehicle, shelving and the first 500 books. Our goal is to make reading resources accessible to children who otherwise have limited access to libraries.",
};

const initialComments = [
  {
    id: 1,
    name: "Mary W.",
    date: "2 days ago",
    message: "Great idea. The schools in my area really need this.",
  },
  {
    id: 2,
    name: "Peter K.",
    date: "4 days ago",
    message: "Pledged. Good luck with the project!",
  },
  {
    id: 3,
    name: "James M.",
    date: "1 week ago",
    message: "Looking forward to seeing this project come to life.",
  },
];

const updates = [
  {
    id: 1,
    date: "5 December 2026",
    title: "Thank you for supporting our idea!",
    message:
      "We are excited by the support so far. We are currently identifying suitable vehicles for the mobile library.",
  },
  {
    id: 2,
    date: "3 December 2026",
    title: "Our journey begins",
    message:
      "We have officially launched our campaign. Thank you to everyone who has shared and supported our vision.",
  },
];

export default function ProjectDetailPage() {
  const [activeTab, setActiveTab] = useState("about");
  const [comments, setComments] = useState(initialComments);
  const [newComment, setNewComment] = useState("");

  // Temporary until the team's AuthContext is integrated.
  const isSignedIn = false;

  const progress = Math.min(
    (project.amountRaised / project.goalAmount) * 100,
    100
  );

  const handleCommentSubmit = (event) => {
    event.preventDefault();

    if (!newComment.trim()) return;

    setComments((previousComments) => [
      {
        id: Date.now(),
        name: "You",
        date: "Just now",
        message: newComment.trim(),
      },
      ...previousComments,
    ]);

    setNewComment("");
  };

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

        {/* Breadcrumb */}
        <nav className="mb-6 text-sm text-gray-500">
          <Link to="/projects" className="hover:text-primary">
            Projects
          </Link>
          <span className="mx-2">/</span>
          <span className="font-medium text-gray-800">
            {project.name}
          </span>
        </nav>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-3">

          {/* Main project content */}
          <section className="min-w-0 space-y-6 lg:col-span-2">

            {/* Project header */}
            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
              <div className="h-64 overflow-hidden bg-gray-100 sm:h-80">
                <img
                  src="https://images.unsplash.com/photo-1507842217343-583bb7270b66"
                  alt="Library shelves filled with books"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-primary">
                    {project.category}
                  </span>

                  <span className="inline-flex rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
                    {project.status}
                  </span>
                </div>

                <h1 className="mt-4 text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
                  {project.name}
                </h1>

                <p className="mt-3 text-sm text-gray-500">
                  By{" "}
                  <span className="font-semibold text-gray-800">
                    {project.creator}
                  </span>
                  <span className="mx-2">·</span>
                  Created {project.createdAt}
                </p>

                {/* Additional project information */}
                <div className="mt-6 grid grid-cols-1 gap-4 border-t border-gray-100 pt-5 sm:grid-cols-2">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">📍</span>
                    <div>
                      <p className="text-xs text-gray-400">Location</p>
                      <p className="text-sm font-semibold text-gray-800">
                        {project.location}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-xl">📅</span>
                    <div>
                      <p className="text-xs text-gray-400">
                        Campaign deadline
                      </p>
                      <p className="text-sm font-semibold text-gray-800">
                        {project.deadline}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
              <div className="flex border-b border-gray-200">
                {["about", "comments", "updates"].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`flex-1 border-b-2 px-3 py-4 text-sm font-semibold capitalize transition ${
                      activeTab === tab
                        ? "border-primary text-primary"
                        : "border-transparent text-gray-500 hover:text-gray-800"
                    }`}
                  >
                    {tab}
                    {tab === "comments" && ` (${comments.length})`}
                    {tab === "updates" && ` (${updates.length})`}
                  </button>
                ))}
              </div>

              <div className="p-6 sm:p-8">

                {/* About */}
                {activeTab === "about" && (
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">
                      About this project
                    </h2>

                    <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
                      {project.description}
                    </p>

                    <div className="mt-8 border-t border-gray-100 pt-6">
                      <h3 className="font-semibold text-gray-900">
                        Our mission
                      </h3>
                      <p className="mt-3 text-sm leading-7 text-gray-600">
                        We believe every child deserves access to books and
                        learning opportunities. Through this mobile library,
                        we hope to reach more schools and communities.
                      </p>
                    </div>
                  </div>
                )}

                {/* Comments */}
                {activeTab === "comments" && (
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">
                      Community discussion
                    </h2>

                    {comments.length > 0 ? (
                      <div className="mt-6 space-y-6">
                        {comments.map((comment) => (
                          <article
                            key={comment.id}
                            className="border-b border-gray-100 pb-5 last:border-0"
                          >
                            <div className="flex items-center gap-3">
                              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 font-bold text-primary">
                                {comment.name.charAt(0)}
                              </div>

                              <div>
                                <h3 className="text-sm font-semibold text-gray-900">
                                  {comment.name}
                                </h3>
                                <p className="text-xs text-gray-400">
                                  {comment.date}
                                </p>
                              </div>
                            </div>

                            <p className="mt-3 text-sm leading-6 text-gray-600">
                              {comment.message}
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
                        onSubmit={handleCommentSubmit}
                        className="mt-8 border-t border-gray-100 pt-6"
                      >
                        <label className="mb-2 block text-sm font-semibold text-gray-800">
                          Leave a comment
                        </label>

                        <textarea
                          value={newComment}
                          onChange={(event) =>
                            setNewComment(event.target.value)
                          }
                          placeholder="Share your thoughts..."
                          rows={4}
                          className="w-full rounded-xl border border-gray-300 p-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-green-100"
                        />

                        <button
                          type="submit"
                          disabled={!newComment.trim()}
                          className="mt-4 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          Post comment
                        </button>
                      </form>
                    ) : (
                      <div className="mt-8 rounded-xl border border-green-100 bg-green-50 p-6 text-center">
                        <h3 className="font-bold text-gray-900">
                          Sign in to join the conversation
                        </h3>

                        <p className="mt-2 text-sm text-gray-600">
                          Create an account or sign in to share your thoughts
                          and engage with this project.
                        </p>

                        <Link
                          to="/auth"
                          className="mt-4 inline-block rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-green-800"
                        >
                          Sign in
                        </Link>
                      </div>
                    )}
                  </div>
                )}

                {/* Updates */}
                {activeTab === "updates" && (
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
                              {update.date}
                            </p>

                            <h3 className="mt-2 font-semibold text-gray-900">
                              {update.title}
                            </h3>

                            <p className="mt-2 text-sm leading-6 text-gray-600">
                              {update.message}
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
                )}
              </div>
            </div>
          </section>

          {/* Funding panel */}
          <aside className="space-y-5 lg:sticky lg:top-6">
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <h2 className="text-3xl font-bold text-gray-900">
                KES {project.amountRaised.toLocaleString("en-KE")}
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                pledged of KES {project.goalAmount.toLocaleString("en-KE")}
              </p>

              <div className="mt-5 h-2.5 overflow-hidden rounded-full bg-gray-100">
                <div
                  className="h-full rounded-full bg-primary transition-all"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <p className="mt-2 text-right text-xs font-semibold text-primary">
                {progress.toFixed(0)}% funded
              </p>

              <div className="mt-6 grid grid-cols-2 gap-4 border-t border-gray-100 pt-6">
                <div>
                  <p className="text-2xl font-bold text-gray-900">
                    {project.backers}
                  </p>
                  <p className="mt-1 text-xs text-gray-500">Backers</p>
                </div>

                <div>
                  <p className="text-2xl font-bold text-gray-900">
                    {project.daysLeft}
                  </p>
                  <p className="mt-1 text-xs text-gray-500">Days left</p>
                </div>
              </div>

              <div className="mt-6 rounded-xl border border-dashed border-gray-300 bg-gray-50 p-5">
                <h3 className="font-semibold text-gray-900">
                  Support this project
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-500">
                  The pledge form and M-Pesa payment process will be
                  integrated with Eugene's payments feature.
                </p>

                <button
                  type="button"
                  disabled
                  className="mt-5 w-full cursor-not-allowed rounded-lg bg-gray-300 px-5 py-3 text-sm font-semibold text-gray-600"
                >
                  Pledge integration pending
                </button>
              </div>
            </div>

            <div className="rounded-2xl border border-green-100 bg-green-50 p-5">
              <h3 className="font-semibold text-gray-900">
                Every contribution matters
              </h3>
              <p className="mt-2 text-sm leading-6 text-gray-600">
                Your support helps bring learning resources closer to
                communities that need them.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
