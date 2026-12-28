
import PageHeader from "../../../components/ui/PageHeader";

import DatasetUpload from "../components/DatasetUpload";
import DatasetList from "../components/DatasetList";
import DatasetPreviewTable from "../components/DatasetPreviewTable";

import { datasetStore } from "../store/datasetStore";

export default function DatasetsPage() {
  return (
    <div class="dashboard">
      <PageHeader
        eyebrow="WORKSPACE"
        title="Datasets"
        description="Upload, organise and manage your datasets."
      />

      <div class="dataset-workspace">
        <DatasetUpload
          onFileSelected={datasetStore.selectDataset}
        />

        
<DatasetList
  file={datasetStore.selectedFile()}
  preview={datasetStore.preview()}
  isParsing={datasetStore.isParsing()}
  parseError={datasetStore.parseError()}
  onRemove={() => {
    void datasetStore.selectDataset(null);
  }}
/>


        {datasetStore.isParsing() && (
          <div class="dataset-feedback">
            Reading dataset...
          </div>
        )}

        {datasetStore.parseError() && (
          <div class="dataset-parse-error" role="alert">
            {datasetStore.parseError()}
          </div>
        )}

        {datasetStore.preview() && (
          <DatasetPreviewTable
            preview={datasetStore.preview()!}
          />
        )}
      </div>
    </div>
  );
}
