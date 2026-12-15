
import { useState } from "react";
import { Link, useParams } from "react-router-dom";

import ProjectHeader from "../components/ProjectHeader";
import ProjectTabs from "../components/ProjectTabs";
import ProjectAbout from "../components/ProjectAbout";
import CommentsSection from "../components/CommentsSection";
import ProjectUpdates from "../components/ProjectUpdates";
import FundingPanel from "../components/FundingPanel";

import useProject from "../hooks/useProject";
import useComments from "../hooks/useComments";
import useProjectUpdates from "../hooks/useProjectUpdates";

export default function ProjectDetailPage() {
  const { projectId } = useParams();
  const id = projectId || "1";

  const [activeTab, setActiveTab] = useState("about");
  const [newComment, setNewComment] = useState("");

  // Temporary until Brovince's AuthContext is integrated.
  const isSignedIn = false;
  const authToken = null;

  const {
    project,
    loading: projectLoading,
    error: projectError,
  } = useProject(id);

  const {
    comments,
    loading: commentsLoading,
    error: commentsError,
    submitting,
    addComment,
  } = useComments(id);

  const {
    updates,
    loading: updatesLoading,
    error: updatesError,
  } = useProjectUpdates(id);

  const handleCommentSubmit = async (event) => {
    event.preventDefault();

    if (!newComment.trim()) return;

    try {
      await addComment(newComment, authToken);
      setNewComment("");
    } catch {
      // The hook exposes the error for display.
    }
  };

  if (projectLoading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gray-50">
        <p className="text-sm font-medium text-gray-500">
          Loading project details...
        </p>
      </main>
    );
  }

  if (projectError || !project) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-4">
        <h1 className="text-xl font-bold text-gray-900">
          Unable to load project
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          {projectError || "This project could not be found."}
        </p>
        <Link
          to="/projects"
          className="mt-5 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-white"
        >
          Back to projects
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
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
          <section className="min-w-0 space-y-6 lg:col-span-2">
            <ProjectHeader project={project} />

            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
              <ProjectTabs
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                commentsCount={comments.length}
                updatesCount={updates.length}
              />

              <div className="p-6 sm:p-8">
                {activeTab === "about" && (
                  <ProjectAbout project={project} />
                )}

                {activeTab === "comments" && (
                  <>
                    {commentsLoading ? (
                      <p className="text-sm text-gray-500">
                        Loading comments...
                      </p>
                    ) : (
                      <CommentsSection
                        comments={comments}
                        isSignedIn={isSignedIn}
                        newComment={newComment}
                        setNewComment={setNewComment}
                        onSubmit={handleCommentSubmit}
                        submitting={submitting}
                      />
                    )}

                    {commentsError && (
                      <p className="mt-4 text-sm text-red-600">
                        {commentsError}
                      </p>
                    )}
                  </>
                )}

                {activeTab === "updates" && (
                  <>
                    {updatesLoading ? (
                      <p className="text-sm text-gray-500">
                        Loading project updates...
                      </p>
                    ) : (
                      <ProjectUpdates updates={updates} />
                    )}

                    {updatesError && (
                      <p className="mt-4 text-sm text-red-600">
                        {updatesError}
                      </p>
                    )}
                  </>
                )}
              </div>
            </div>
          </section>

          <FundingPanel project={project} />
        </div>
      </div>
    </main>
  );
}
