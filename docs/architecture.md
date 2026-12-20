
# DataPilot Architecture

## 1. Overview

DataPilot is a modular web application for structured
data exploration, cleaning, analytics and machine learning.

The application follows a frontend-backend architecture
with clear separation of responsibilities.

## 2. Technology Stack

### Frontend
- SolidJS 2
- Vite
- TypeScript
- Tailwind CSS
- Kobalte
- Apache ECharts

### Backend
- Python 3.12
- FastAPI
- Pandas
- NumPy
- Scikit-learn
- SHAP

### Storage
- SQLite
- Local filesystem

## 3. High-Level Architecture

```text
User
 |
 v
SolidJS Frontend
 |
 | HTTP / REST API
 v
FastAPI Backend
 |
 +-- Dataset Management
 |
 +-- Data Exploration
 |
 +-- Data Cleaning
 |
 +-- Machine Learning
 |
 +-- Explainability
 |
 +-- Report Generation
 |
 +-- Database Services
 |
 v
SQLite + Local Filesystem
```

## 4. Backend Organization

- api/: HTTP routes and API endpoints
- core/: Application configuration
- schemas/: Request and response validation
- services/: Business logic (introduced with features)
- repositories/: Data access (introduced with persistence)
- tests/: Automated tests

## 5. Design Principles

- Separation of concerns
- Single Responsibility Principle
- Modular architecture
- Reusable components
- Dependency management
- Clear API contracts

## 6. Storage Strategy

- Uploaded datasets are stored locally.
- SQLite stores dataset metadata and application records.
- Processed files and generated reports use local storage.

## 7. Development Strategy

Features are developed independently in modules.
Interfaces and API contracts are agreed upon before
integrating modules.
