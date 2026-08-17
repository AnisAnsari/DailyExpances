# Daily Expenses Tracker

A full-stack web application to track your daily expenses with visual analytics and data export capabilities.

## Tech Stack

- **Backend:** Django + Django REST Framework
- **Frontend:** React + Vite + Tailwind CSS
- **Charts:** Chart.js
- **3D Elements:** Three.js

## Features

- Add, edit, and delete expenses
- Visual expense analytics with charts
- Export data to Excel (XLSX)
- Export reports to PDF
- Date range filtering
- Responsive design

## Setup

### Backend

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate      # Windows
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## Project Structure

```
DailyExpances/
├── backend/
│   ├── api/
│   ├── expenseflow/
│   ├── manage.py
│   └── requirements.txt
└── frontend/
    ├── src/
    ├── package.json
    └── vite.config.js
```
