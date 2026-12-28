
import { createSignal } from "solid-js";

import PageHeader from "../../../components/ui/PageHeader";
import DatasetUpload from "../components/DatasetUpload";
import DatasetList from "../components/DatasetList";

export default function DatasetsPage() {
  const [selectedFile, setSelectedFile] = createSignal<File | null>(null);

  return (
    <div class="dashboard">
      <PageHeader
        eyebrow="WORKSPACE"
        title="Datasets"
        description="Upload, organise and manage your datasets."
      />

      <div class="dataset-workspace">
        <DatasetUpload
          onFileSelected={setSelectedFile}
        />

        <DatasetList
          file={selectedFile()}
          onRemove={() => setSelectedFile(null)}
        />
      </div>
    </div>
  );
}
