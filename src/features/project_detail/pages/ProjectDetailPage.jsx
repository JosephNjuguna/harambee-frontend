
import { useState } from "react";
import "./ProjectDetailPage.css";

const project = {
  id: 1,
  name: "Community Library Van",
  creator: "Amina W.",
  createdAt: "2 Dec",
  imageUrl: "",
  amountRaised: 62000,
  goalAmount: 100000,
  backers: 48,
  daysLeft: 12,
  description:
    "We want to convert a second-hand van into a mobile library that visits primary schools in Kiambu every week. Funds cover the vehicle, shelving and the first 500 books.",
};

const sampleComments = [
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
    message: "Pledged. Good luck!",
  },
];

export default function ProjectDetailPage() {
  const [activeTab, setActiveTab] = useState("about");

  // Temporary authentication state.
  // This will later come from Brovince's AuthContext.
  const isSignedIn = false;

  const progress =
    (project.amountRaised / project.goalAmount) * 100;

  return (
    <main className="project-detail-page">
      <div className="project-breadcrumb">
        Projects / {project.name}
      </div>

      <div className="project-detail-layout">
        <section className="project-main">
          <div className="project-cover">
            {project.imageUrl ? (
              <img
                src={project.imageUrl}
                alt={project.name}
              />
            ) : (
              <span>Project image</span>
            )}
          </div>

          <h1>{project.name}</h1>

          <p className="project-meta">
            By {project.creator} · Created {project.createdAt}
          </p>

          <div className="project-tabs">
            <button
              className={activeTab === "about" ? "active" : ""}
              onClick={() => setActiveTab("about")}
            >
              About
            </button>

            <button
              className={activeTab === "comments" ? "active" : ""}
              onClick={() => setActiveTab("comments")}
            >
              Comments ({sampleComments.length})
            </button>
          </div>

          {activeTab === "about" && (
            <section className="project-about">
              <p>{project.description}</p>
            </section>
          )}

          {activeTab === "comments" && (
            <section className="project-comments">
              <h3>Comments ({sampleComments.length})</h3>

              {sampleComments.map((comment) => (
                <article key={comment.id} className="comment">
                  <strong>{comment.name}</strong>
                  <small>{comment.date}</small>
                  <p>{comment.message}</p>
                </article>
              ))}

              {isSignedIn ? (
                <div className="comment-form">
                  <textarea placeholder="Add a comment..." />
                  <button type="button">Post comment</button>
                </div>
              ) : (
                <div className="signin-prompt">
                  <h4>Sign in to comment</h4>
                  <p>
                    Create an account or sign in to join the
                    conversation.
                  </p>
                  <button type="button">Sign in</button>
                </div>
              )}
            </section>
          )}
        </section>

        <aside className="project-sidebar">
          <h2>
            KES {project.amountRaised.toLocaleString("en-KE")}
          </h2>

          <p>
            pledged of KES{" "}
            {project.goalAmount.toLocaleString("en-KE")}
          </p>

          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>

          <p>
            {project.backers} backers · {project.daysLeft} days left
          </p>

          <div className="pledge-placeholder">
            <p>Pledge box integration will be added with Eugene's payments feature.</p>
          </div>
        </aside>
      </div>
    </main>
  );
}
