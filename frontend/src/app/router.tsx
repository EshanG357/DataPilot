
import { createRouter } from "@solidjs/router";

import DashboardPage from "../pages/DashboardPage";
import DatasetsPage from "../features/datasets/pages/DatasetsPage";
import ProfilingPage from "../features/profiling/pages/ProfilingPage";

import {
  EdaPage,
  AutoMLPage,
  ExplainabilityPage,
  ReportsPage,
  NotFoundPage,
} from "../pages/WorkspacePages";

export const Router = createRouter({
  routes: [
    { path: "/", component: DashboardPage },
    { path: "/datasets", component: DatasetsPage },
    { path: "/profiling", component: ProfilingPage },
    { path: "/eda", component: EdaPage },
    { path: "/automl", component: AutoMLPage },
    { path: "/explainability", component: ExplainabilityPage },
    { path: "/reports", component: ReportsPage },
    { path: "*404", component: NotFoundPage },
  ],
});
