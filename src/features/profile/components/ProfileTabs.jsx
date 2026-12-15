export const TABS = [
  { id: "pledged", label: "Pledged projects" },
  { id: "mine", label: "My projects" },
  { id: "create", label: "Create project" },
];

function ProfileTabs({ active, onChange }) {
  return (
    <div className="profile-tabs" role="tablist">
      {TABS.map((tab) => (
        <button
          key={tab.id}
          type="button"
          role="tab"
          aria-selected={active === tab.id}
          className={`profile-tab ${active === tab.id ? "profile-tab--active" : ""}`}
          onClick={() => onChange(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}

export default ProfileTabs;
