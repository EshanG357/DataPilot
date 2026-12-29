import { createEffect, createSignal } from "solid-js";
import PageHeader from "../../../components/ui/PageHeader";
import { datasetStore } from "../../datasets/store/datasetStore";

import ProfilingOverview from "../components/ProfilingOverview";
import ColumnStatistics from "../components/ColumnStatistics";

import {
  readFullDataset,
  profileDataset,
} from "../services/profilingService";

import type { DatasetProfile } from "../types/profiling";

export default function ProfilingPage() {
  const [profile, setProfile] = createSignal<DatasetProfile | null>(null);
  const [isLoading, setIsLoading] = createSignal(false);
  const [error, setError] = createSignal("");

  let requestId = 0;

createEffect(
  () => datasetStore.selectedFile(),
  (file) => {
    const currentRequest = ++requestId;

    setProfile(null);
    setError("");

    if (!file) {
      setIsLoading(false);
      return;
    }

    setIsLoading(true);

    void (async () => {
      try {
        const fullDataset = await readFullDataset(file);
        const result = profileDataset(fullDataset, file);

        if (currentRequest === requestId) {
          setProfile(result);
        }
      } catch (err) {
        if (currentRequest === requestId) {
          setError(
            err instanceof Error
              ? err.message
              : "Could not profile this dataset."
          );
        }
      } finally {
        if (currentRequest === requestId) {
          setIsLoading(false);
        }
      }
    })();
  }
);

  return (
    <div class="dashboard">
      <PageHeader
        eyebrow="ANALYSIS"
        title="Data Profiling"
        description="Understand your dataset's structure, quality and statistical characteristics."
      />

      <div class="profiling-workspace">
        {!datasetStore.selectedFile() ? (
          <div class="profiling-empty-state">
            <h3>No dataset selected</h3>
            <p>
              Upload or select a dataset from the Datasets section
              to begin analysing its structure and quality.
            </p>
          </div>
        ) : (
          <>
            <div class="profiling-file-heading">
              <h3>{datasetStore.selectedFile()!.name}</h3>
              <span>
                {isLoading() ? "Analysing dataset..." : "Profiling"}
              </span>
            </div>

            {isLoading() && (
              <div class="profiling-feedback">
                Reading and analysing the complete dataset...
              </div>
            )}

            {error() && (
              <div class="profiling-error" role="alert">
                {error()}
              </div>
            )}

            {profile() && (
              <>
                <ProfilingOverview profile={profile()!} />

                <div class="profiling-section-heading">
                  <h3>Column statistics</h3>
                  <p>
                    Data types, missing values and unique values
                    for each column.
                  </p>
                </div>

                <ColumnStatistics columns={profile()!.columns} />
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}
