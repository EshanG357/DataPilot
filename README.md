
# DataPilot

**An intelligent data exploration and machine learning platform.**

DataPilot is a web-based application designed to simplify the process of working with structured datasets. It provides an integrated environment for data uploading, exploration, preprocessing, visualization, machine learning, model explainability, and report generation.

The goal is to make data analysis more accessible by bringing essential data science workflows together in one platform.

---

## Features

### Dataset Management
- Upload CSV and Excel files.
- Preview datasets and inspect their structure.
- Manage datasets through a centralized interface.
- Store dataset files locally with metadata in SQLite.

### Data Profiling
- Identify numerical and categorical columns.
- Calculate descriptive statistics.
- Detect missing values and duplicate records.
- Examine data quality and potential outliers.

### Exploratory Data Analysis
- Visualize numerical and categorical distributions.
- Generate histograms, bar charts, and scatter plots.
- Explore relationships and correlations between variables.
- Interactively examine dataset patterns.

### Automated Machine Learning
- Support classification and regression tasks.
- Apply preprocessing and feature transformation.
- Train and evaluate machine learning models.
- Compare model performance using evaluation metrics.

### Model Explainability
- Examine feature importance.
- Generate SHAP-based explanations.
- Understand individual model predictions.
- Interpret model behaviour.

### Insights and Reports
- Generate automated dataset observations.
- Highlight data quality issues and statistical patterns.
- Summarize machine learning results.
- Export analytical reports.

---

## Technology Stack

| Component | Technologies |
|---|---|
| Frontend | SolidJS, TypeScript, Vite |
| Styling | Tailwind CSS, Kobalte |
| Visualization | Apache ECharts |
| Backend | Python, FastAPI |
| Data Processing | Pandas, NumPy |
| Machine Learning | Scikit-learn |
| Explainability | SHAP |
| Database | SQLite |
| File Storage | Local Filesystem |

---

## Architecture

DataPilot follows a modular frontend-backend architecture.

```text
                DataPilot
                    |
          +---------+---------+
          |                   |
       Frontend             Backend
          |                   |
       SolidJS              FastAPI
          |                   |
          |          +--------+--------+
          |          |        |        |
          |       Dataset  Profiling  ML Engine
          |       Service  Engine     |
          |          |        |        |
          +----------+--------+--------+
                     |
              Storage Layer
                /       \
             SQLite   Local Files
```

---

## Project Structure

```text
DataPilot/
│
├── frontend/
│   └── src/
│       ├── app/
│       ├── components/
│       ├── features/
│       ├── layouts/
│       └── pages/
│
├── backend/
│   ├── app/
│   │   ├── api/
│   │   ├── core/
│   │   ├── models/
│   │   ├── schemas/
│   │   └── services/
│   │
│   └── tests/
│
├── docs/
│
└── storage/
```

---

## Getting Started

### Prerequisites

- Node.js and npm
- Python 3.11+
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/EshanG357/DataPilot.git
cd DataPilot
```

### 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

### 3. Backend Setup

Open another terminal:

```bash
cd backend
python -m venv venv
```

Activate the virtual environment.

**Windows PowerShell:**

```powershell
.\venv\Scripts\Activate.ps1
```

**Linux/macOS:**

```bash
source venv/bin/activate
```

Install dependencies and start the API:

```bash
pip install -r requirements.txt
uvicorn app.main:app --reload
```

The backend API documentation is available at:

`http://127.0.0.1:8000/docs`

---

## Development Roadmap

- [x] Frontend foundation and application routing
- [x] Backend foundation and health endpoint
- [x] Dataset upload interface
- [x] CSV and Excel parsing and preview
- [x] Shared frontend dataset state
- [ ] Backend dataset management and persistence
- [ ] Data profiling engine
- [ ] Exploratory data analysis
- [ ] Automated machine learning
- [ ] Model explainability
- [ ] Automated insights and report generation
- [ ] Integration, testing and deployment

---

## Design Principles

- **Modular Architecture:** Independent components and services for maintainability.
- **Local-First:** Dataset files and application data are stored locally.
- **Reproducibility:** Consistent data-processing and model-evaluation workflows.
- **Transparency:** Explainable results rather than unexplained model predictions.
- **Accessibility:** A unified interface for users with different levels of data science experience.

---

## Project Status

DataPilot is currently under active development.

The initial frontend foundation, dataset selection and preview functionality, and FastAPI backend foundation have been implemented. Backend persistence and the remaining analytical modules are being developed incrementally.

---

## License

No license has been specified yet.
