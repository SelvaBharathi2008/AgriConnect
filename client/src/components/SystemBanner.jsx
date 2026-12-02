
function SystemBanner() {
  const today = new Date();

  const date = today.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <div className="system-banner">
      <span>🌱 AgriConnect System</span>
      <span>Today: {date}</span>
      <span>🟢 System Online</span>
    </div>
  );
}

export default SystemBanner;
