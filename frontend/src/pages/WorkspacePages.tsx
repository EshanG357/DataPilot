
import PageHeader from "../components/ui/PageHeader";
import Card from "../components/ui/Card";

interface WorkspacePageProps {
  title: string;
  description: string;
}

function WorkspacePage(props: WorkspacePageProps) {
  return (
    <div class="dashboard">
      <PageHeader
        eyebrow="WORKSPACE"
        title={props.title}
        description={props.description}
      />

      <Card>
        <h3>Coming soon</h3>
        <p class="muted">
          This section will be implemented in its
          respective development stage.
        </p>
      </Card>
    </div>
  );
}

export const DatasetsPage = () => (
  <WorkspacePage
    title="Datasets"
    description="Upload, organise and manage your datasets."
  />
);

export const ProfilingPage = () => (
  <WorkspacePage
    title="Data Profiling"
    description="Understand the structure and quality of your data."
  />
);

export const EdaPage = () => (
  <WorkspacePage
    title="Exploratory Data Analysis"
    description="Explore relationships, patterns and distributions."
  />
);

export const AutoMLPage = () => (
  <WorkspacePage
    title="AutoML"
    description="Configure and train machine learning models."
  />
);

export const ExplainabilityPage = () => (
  <WorkspacePage
    title="Explainability"
    description="Understand model predictions and feature importance."
  />
);

export const ReportsPage = () => (
  <WorkspacePage
    title="Reports"
    description="View and export analysis reports."
  />
);

export const NotFoundPage = () => (
  <WorkspacePage
    title="Page not found"
    description="The requested page does not exist."
  />
);
