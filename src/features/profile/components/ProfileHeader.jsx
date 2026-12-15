function ProfileHeader({ user, onLogout }) {
  return (
    <div className="profile-card flex items-center justify-between p-5">
      <div className="flex items-center gap-4">
        <div className="profile-avatar" />
        <div>
          <p className="font-bold leading-tight">{user?.name}</p>
          <p className="profile-muted text-sm">{user?.email}</p>
        </div>
      </div>
      <button type="button" className="btn-outline" onClick={onLogout}>
        Log out
      </button>
    </div>
  );
}

export default ProfileHeader;
