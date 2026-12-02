# AI Crowd Density Dashboard

An AI-powered crowd monitoring system that uses computer vision to detect people, analyze crowd density, and identify potential crowd-related anomalies through an interactive dashboard.

## Overview

Crowd monitoring is important for public safety in crowded places such as railway stations, shopping malls, public events, and transportation hubs.

This project aims to make crowd monitoring easier by combining AI-based people detection with a web dashboard. It processes visual input, estimates the crowd level, and presents the results in a clear and interactive interface.

## Features

- AI-based people detection using YOLOv8
- Crowd counting and density analysis
- Crowd anomaly detection
- Video and image processing
- Annotated output with detection results
- Crowd density heatmap generation
- Interactive web dashboard
- Separate frontend and backend architecture

## Tech Stack

### AI & Computer Vision
- Python
- YOLOv8
- OpenCV

### Frontend
- React
- JavaScript
- HTML
- CSS

### Tools
- Git
- GitHub
- Cursor IDE

## Project Structure

```text
AI-Crowd-Density-Dashboard/
│
├── backend/
│   ├── uploads/
│   ├── outputs/
│   │   ├── annotated/
│   │   └── heatmaps/
│   ├── yolov8n.pt
│   └── ...
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── ...
│
├── .gitignore
└── README.md
```

## How It Works

1. The user provides an image or video for analysis.
2. The AI model processes the input and detects people.
3. The system estimates the crowd count and density.
4. Crowd-related anomalies are analyzed.
5. Annotated results and heatmaps are generated.
6. The dashboard displays the analysis results.

## Installation

### 1. Clone the Repository

```bash
git clone https://github.com/barathkumar812/Ai-Crowd-Density-dashboard.git
cd Ai-Crowd-Density-Dashboard
```

### 2. Setup the Backend

```bash
cd backend
python -m venv venv
```

Activate the virtual environment on Windows:

```bash
venv\Scripts\activate
```

Install the required Python packages:

```bash
pip install -r requirements.txt
```

Start the backend using the project's Python entry file.

### 3. Setup the Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL shown in the terminal to access the dashboard.

## Output

The system generates:

- Person
