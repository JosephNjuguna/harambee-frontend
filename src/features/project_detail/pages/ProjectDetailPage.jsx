import { useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";

import ProjectHeader from "../components/ProjectHeader";
import ProjectTabs from "../components/ProjectTabs";
import ProjectAbout from "../components/ProjectAbout";
import CommentsSection from "../components/CommentsSection";
import PledgersList from "../components/PledgersList";
import FundingPanel from "../components/FundingPanel";
import PledgeSuccessToast from "../components/PledgeSuccessToast";

import useProject from "../hooks/useProject";
import useComments from "../hooks/useComments";
import usePledgers from "../hooks/usePledgers";
import useAuthStatus from "../hooks/useAuthStatus";

import Navbar from "../../../components/Navbar";

export default function ProjectDetailPage() {
  const { projectId } = useParams();
  const id = projectId;

  const location = useLocation();
  const navigate = useNavigate();
  const [showPledgeToast, setShowPledgeToast] = useState(
    Boolean(location.state?.pledgeSuccess),
  );

  const [activeTab, setActiveTab] = useState("about");
  const [newComment, setNewComment] = useState("");

  const { isSignedIn } = useAuthStatus();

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
    pledgers,
    loading: pledgersLoading,
    error: pledgersError,
  } = usePledgers(id);

  const handleCommentSubmit = async (event) => {
    event.preventDefault();

    if (!isSignedIn || !newComment.trim()) return;

    try {
      await addComment(newComment); // token is read by apiClient itself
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
      <PledgeSuccessToast
        show={showPledgeToast}
        onDone={() => {
          setShowPledgeToast(false);
          navigate(location.pathname, { replace: true, state: {} });
        }}
      />
      <Navbar />
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <nav className="mb-6 text-sm text-gray-500">
          <Link to="/projects" className="hover:text-primary">
            Projects
          </Link>
          <span className="mx-2">/</span>
          <span className="font-medium text-gray-800">{project.name}</span>
        </nav>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-3">
          <section className="min-w-0 space-y-6 lg:col-span-2">
            <ProjectHeader project={project} />

            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
              <ProjectTabs
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                commentsCount={comments.length}
                pledgersCount={pledgers.length}
              />

              <div className="p-6 sm:p-8">
                {activeTab === "about" && <ProjectAbout project={project} />}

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

                {activeTab === "pledgers" && (
                  <>
                    {pledgersLoading ? (
                      <p className="text-sm text-gray-500">
                        Loading pledgers...
                      </p>
                    ) : (
                      <PledgersList pledgers={pledgers} />
                    )}

                    {pledgersError && (
                      <p className="mt-4 text-sm text-red-600">
                        {pledgersError}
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