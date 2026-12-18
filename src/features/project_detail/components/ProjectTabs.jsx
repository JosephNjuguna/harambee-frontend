
const tabs = ["about", "comments", "pledgers"];

export default function ProjectTabs({
  activeTab,
  setActiveTab,
  commentsCount,
  pledgersCount = 0,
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
          {tab === "pledgers" && ` (${pledgersCount})`}
        </button>
      ))}
    </div>
  );
}
