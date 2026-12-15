import { useState } from "react";
import "../css/profilepage.tail.css";
import ProfileHeader from "../components/ProfileHeader";
import ProfileTabs from "../components/ProfileTabs";
import ProjectGrid from "../components/ProjectGrid";
import PledgedProjectCard from "../components/PledgedProjectCard";
import MyProjectCard from "../components/MyProjectCard";
import CreateProjectForm from "../components/CreateProjectForm";
import useProfileProjects from "../hooks/useProfileProjects";

function ProfilePage({ user, onLogout, onEditProject, onPostUpdate }) {
  const [tab, setTab] = useState("pledged");
  const { projects, loading, error } = useProfileProjects(tab);

  return (
    <div className="profile">
      <div className="profile-container space-y-8 pt-8">
        <ProfileHeader user={user} onLogout={onLogout} />
        <ProfileTabs active={tab} onChange={setTab} />

        {tab === "pledged" && (
          <ProjectGrid
            projects={projects}
            loading={loading}
            error={error}
            emptyText="You haven't pledged to any project yet."
            renderCard={(p) => <PledgedProjectCard project={p} />}
          />
        )}

        {tab === "mine" && (
          <ProjectGrid
            projects={projects}
            loading={loading}
            error={error}
            emptyText="You haven't created a project yet."
            renderCard={(p) => (
              <MyProjectCard project={p} onEdit={onEditProject} onPostUpdate={onPostUpdate} />
            )}
          />
        )}

        {tab === "create" && <CreateProjectForm onCreated={() => setTab("mine")} />}
      </div>
    </div>
  );
}

export default ProfilePage;
