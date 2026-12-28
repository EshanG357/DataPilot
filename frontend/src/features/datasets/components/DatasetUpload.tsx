
import { createSignal } from "solid-js";
import Card from "../../../components/ui/Card";

interface DatasetUploadProps {
  onFileSelected: (file: File | null) => void;
}

const MAX_FILE_SIZE = 50 * 1024 * 1024;
const ALLOWED_EXTENSIONS = ["csv", "xlsx", "xls"];

export default function DatasetUpload(props: DatasetUploadProps) {
  const [selectedFile, setSelectedFile] = createSignal<File | null>(null);
  const [error, setError] = createSignal("");
  const [isDragging, setIsDragging] = createSignal(false);

  let fileInput!: HTMLInputElement;

  function formatFileSize(bytes: number): string {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) {
      return `${(bytes / 1024).toFixed(1)} KB`;
    }
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }

  function validateFile(file: File) {
    setError("");

    const extension = file.name.split(".").pop()?.toLowerCase();

    if (!extension || !ALLOWED_EXTENSIONS.includes(extension)) {
      setSelectedFile(null);
      props.onFileSelected(null);
      setError("Unsupported file format. Please select a CSV or Excel file.");
      return;
    }

    if (file.size === 0) {
      setSelectedFile(null);
      props.onFileSelected(null);
      setError("The selected file is empty.");
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setSelectedFile(null);
      props.onFileSelected(null);
      setError("File size exceeds the 50 MB limit.");
      return;
    }

    setSelectedFile(file);
    props.onFileSelected(file);
  }

  function handleFileChange(event: Event) {
    const input = event.currentTarget as HTMLInputElement;
    const file = input.files?.[0];

    if (file) validateFile(file);
  }

  function handleDrop(event: DragEvent) {
    event.preventDefault();
    setIsDragging(false);

    const file = event.dataTransfer?.files[0];

    if (file) validateFile(file);
  }

  function removeFile() {
    setSelectedFile(null);
    setError("");
    props.onFileSelected(null);

    if (fileInput) fileInput.value = "";
  }

  return (
    <Card class="dataset-upload-card">
      <div
        class={`dataset-upload-content ${isDragging() ? "is-dragging" : ""}`}
        onDragOver={(event) => {
          event.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={(event) => {
          event.preventDefault();
          setIsDragging(false);
        }}
        onDrop={handleDrop}
      >
        <div class="upload-icon">↑</div>

        <h3>Upload your dataset</h3>

        <p class="muted">
          Drag and drop your file here, or choose a file
          from your computer.
        </p>

        <div class="upload-formats">
          <span>CSV</span>
          <span>XLSX</span>
          <span>XLS</span>
        </div>

        <label class="upload-select-button">
          Choose file
          <input
            ref={fileInput}
            type="file"
            accept=".csv,.xlsx,.xls"
            onChange={handleFileChange}
          />
        </label>

        <p class="upload-note">Maximum file size: 50 MB</p>

        {error() && (
          <p class="upload-error" role="alert">
            {error()}
          </p>
        )}

        {selectedFile() && (
          <div class="selected-file">
            <div class="selected-file-info">
              <span class="selected-file-icon">▤</span>

              <div>
                <strong>{selectedFile()!.name}</strong>
                <span>{formatFileSize(selectedFile()!.size)}</span>
              </div>
            </div>

            <button
              type="button"
              class="remove-file-button"
              onClick={removeFile}
            >
              Remove
            </button>
          </div>
        )}
      </div>
    </Card>
  );
}
