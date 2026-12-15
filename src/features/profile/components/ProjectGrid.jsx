function ProjectGrid({ projects, loading, error, emptyText, renderCard }) {
  if (loading) return <p className="profile-muted">Loading...</p>;
  if (error) return <p className="form-error">{error}</p>;
  if (!projects.length) return <p className="profile-muted">{emptyText}</p>;

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((p) => (
        <div key={p.id}>{renderCard(p)}</div>
      ))}
    </div>
  );
}

export default ProjectGrid;
