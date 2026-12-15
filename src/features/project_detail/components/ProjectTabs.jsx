
const tabs = ["about", "comments", "updates"];

export default function ProjectTabs({
  activeTab,
  setActiveTab,
  commentsCount,
  updatesCount,
}) {
  return (
    <div className="flex border-b border-gray-200">
      {tabs.map((tab) => (
        <button
          key={tab}
          type="button"
          onClick={() => setActiveTab(tab)}
          className={`flex-1 border-b-2 px-3 py-4 text-sm font-semibold capitalize transition ${
            activeTab === tab
              ? "border-primary text-primary"
              : "border-transparent text-gray-500 hover:text-gray-800"
          }`}
        >
          {tab}
          {tab === "comments" && ` (${commentsCount})`}
          {tab === "updates" && ` (${updatesCount})`}
        </button>
      ))}
    </div>
  );
}
