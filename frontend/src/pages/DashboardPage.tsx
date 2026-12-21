
import { useNavigate } from "@solidjs/router";

import Button from "../components/ui/Button";
import PageHeader from "../components/ui/PageHeader";
import StatCard from "../components/ui/StatCard";

export default function DashboardPage() {
  const navigate = useNavigate();

  return (
    <div class="dashboard">

      <PageHeader
        eyebrow="OVERVIEW"
        title="Dashboard"
        description="Your data exploration workspace."
        action={
          <Button onClick={() => navigate("/datasets")}>
            + Import Dataset
          </Button>
        }
      />

      <div class="stats-grid">
        <StatCard
          label="Total Datasets"
          value={0}
          description="No datasets yet"
        />

        <StatCard
          label="Analyses"
          value={0}
          description="Analysis sessions"
        />

        <StatCard
          label="ML Models"
          value={0}
          description="Models trained"
        />

        <StatCard
          label="Reports"
          value={0}
          description="Reports generated"
        />
      </div>

      <section class="welcome-card">
        <div>
          <p class="eyebrow">GET STARTED</p>
          <h3>Welcome to DataPilot</h3>

          <p class="muted">
            Upload a dataset to begin exploring your data,
            discovering patterns and building machine
            learning models.
          </p>

          <Button onClick={() => navigate("/datasets")}>
            Get Started →
          </Button>
        </div>

        <div class="welcome-decoration">DP</div>
      </section>

      <section class="section-block">
        <h3>Quick Access</h3>

        <div class="quick-grid">
          <a href="/datasets" class="quick-card">
            <span>▤</span>
            <strong>Datasets</strong>
            <p>Upload and manage your data.</p>
          </a>

          <a href="/profiling" class="quick-card">
            <span>◉</span>
            <strong>Data Profiling</strong>
            <p>Understand your dataset.</p>
          </a>

          <a href="/eda" class="quick-card">
            <span>▥</span>
            <strong>Exploration</strong>
            <p>Visualise patterns and trends.</p>
          </a>

          <a href="/automl" class="quick-card">
            <span>⚙</span>
            <strong>AutoML</strong>
            <p>Train machine learning models.</p>
          </a>
        </div>
      </section>

    </div>
  );
}
