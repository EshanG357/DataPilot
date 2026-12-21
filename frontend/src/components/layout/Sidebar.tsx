
const navigation = [
  { label: "Dashboard", href: "/", icon: "⌂" },
  { label: "Datasets", href: "/datasets", icon: "▤" },
  { label: "Data Profiling", href: "/profiling", icon: "◉" },
  { label: "Exploratory Analysis", href: "/eda", icon: "▥" },
  { label: "AutoML", href: "/automl", icon: "⚙" },
  { label: "Explainability", href: "/explainability", icon: "✧" },
  { label: "Reports", href: "/reports", icon: "▧" },
];

export default function Sidebar() {
  return (
    <aside class="sidebar">
      <div class="brand">
        <div class="brand-icon">D</div>
        <div>
          <h1>DataPilot</h1>
          <span>Data Intelligence</span>
        </div>
      </div>

      <div class="nav-section">
        <p class="nav-heading">WORKSPACE</p>

        <nav class="nav-links">
          {navigation.map((item) => (
            <a href={item.href} class="nav-link">
              <span class="nav-icon">{item.icon}</span>
              {item.label}
            </a>
          ))}
        </nav>
      </div>

      <div class="sidebar-footer">
        <div class="status-dot" />
        Local workspace
        <span class="version">v0.1.0</span>
      </div>
    </aside>
  );
}
