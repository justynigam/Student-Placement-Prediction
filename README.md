# 🎓 Student Placement Prediction System

An end-to-end Machine Learning web application that predicts whether a student is likely to get placed based on academic performance, skills, and extracurricular activities.

The application consists of a **React frontend**, **Flask REST API backend**, **Random Forest Machine Learning model**, and is fully **Dockerized** for easy deployment.
Name : Nigam Prasad Lenka
Email id : nigam.23bce11432@vitbhopal.ac.in
MPOnline batch : 1(A)
---

# 📌 Features

- Predicts student placement using Machine Learning
- Interactive React user interface
- Flask REST API
- Random Forest Classification Model
- Confidence Score for predictions
- Docker support
- Responsive UI using Material UI
- REST API integration using Axios
- Ready for cloud deployment (Render)

---

# 🛠 Tech Stack

## Frontend
- React.js
- Vite
- Material UI
- Axios

## Backend
- Python
- Flask
- Flask-CORS
- NumPy
- Pandas
- Scikit-learn
- Joblib

## Machine Learning
- Random Forest Classifier
- StandardScaler

## Deployment
- Docker
- Docker Compose
- Render

---

# 📂 Project Structure

```
Student-Placement-Prediction
│
├── Backend
│   │
│   ├── models
│   │     ├── placement.csv
│   │     ├── model.pkl
│   │     └── scaler.pkl
│   │
│   ├── app.py
│   ├── train_model.py
│   ├── requirements.txt
│   ├── Dockerfile
│   └── .dockerignore
│
├── Frontend
│   │
│   ├── public
│   │
│   ├── src
│   │     ├── components
│   │     │      ├── Navbar.jsx
│   │     │      ├── PlacementForm.jsx
│   │     │      ├── ResultCard.jsx
│   │     │      └── Footer.jsx
│   │     │
│   │     ├── services
│   │     │      └── api.js
│   │     │
│   │     ├── App.jsx
│   │     ├── main.jsx
│   │     └── index.css
│   │
│   ├── package.json
│   ├── Dockerfile
│   └── .dockerignore
│
├── docker-compose.yml
├── README.md
└── LICENSE
```

---

# 🧠 Machine Learning Workflow

```
Placement Dataset
        │
        ▼
Data Cleaning
        │
        ▼
Feature Selection
        │
        ▼
Train/Test Split
        │
        ▼
StandardScaler
        │
        ▼
Random Forest Classifier
        │
        ▼
Model Evaluation
        │
        ▼
model.pkl
scaler.pkl
```

---

# 📊 Dataset Features

| Feature | Description |
|----------|-------------|
| IQ | Student IQ Score |
| Prev_Sem_Result | Previous Semester GPA |
| CGPA | Overall CGPA |
| Academic_Performance | Academic Rating |
| Internship_Experience | Internship Completed (Yes/No) |
| Extra_Curricular_Score | Extracurricular Score |
| Communication_Skills | Communication Skill Rating |
| Projects_Completed | Number of Projects |
| Placement | Target Variable |

---

# 🚀 Application Workflow

```
Student

     │

     ▼

React Frontend

     │

Axios Request

     │

Flask REST API

     │

StandardScaler

     │

Random Forest Model

     │

Prediction

     │

JSON Response

     │

React UI

     ▼

Prediction Result
```

---

# 📷 User Interface

The application contains:

- Student Placement Prediction Form
- Material UI Components
- Responsive Design
- Prediction Result Card
- Confidence Score
- Reset Functionality

---

# ⚙ Installation

## Clone Repository

```bash
git clone https://github.com/yourusername/Student-Placement-Prediction.git

cd Student-Placement-Prediction
```

---

# Backend Setup

```bash
cd Backend

python -m venv .venv

# Windows
.venv\Scripts\activate

# Linux / Mac
source .venv/bin/activate

pip install -r requirements.txt

python app.py
```

Backend runs on

```
http://localhost:5000
```

---

# Frontend Setup

```bash
cd Frontend

npm install

npm run dev
```

Frontend runs on

```
http://localhost:5173
```

---

# Docker Deployment

## Build

```bash
docker compose build
```

## Run

```bash
docker compose up
```

Application

Frontend

```
http://localhost:5173
```

Backend

```
http://localhost:5000
```

---

# REST API

## Home

### GET

```
/
```

Response

```json
{
    "message":"Student Placement Prediction API is Running"
}
```

---

## Predict Placement

### POST

```
/predict
```

Request

```json
{
    "IQ":120,
    "Prev_Sem_Result":8.9,
    "CGPA":9.1,
    "Academic_Performance":9,
    "Internship_Experience":1,
    "Extra_Curricular_Score":8,
    "Communication_Skills":9,
    "Projects_Completed":4
}
```

Response

```json
{
    "prediction":"Placed",
    "confidence":96.48
}
```

---

# Model Information

| Algorithm | Random Forest Classifier |
|------------|-------------------------|
| Scaling | StandardScaler |
| Problem Type | Binary Classification |
| Output | Placed / Not Placed |

---

# Technologies Used

- Python
- Flask
- React
- Material UI
- Axios
- NumPy
- Pandas
- Scikit-learn
- Joblib
- Docker
- Docker Compose
- Git
- GitHub
- Render

---

# Future Improvements

- Authentication System
- Admin Dashboard
- Student Database
- Prediction History
- Explainable AI (Feature Importance)
- Charts and Analytics
- Export Prediction Report (PDF)
- PostgreSQL Integration
- CI/CD Pipeline
- Kubernetes Deployment

---

# Screenshots

Add screenshots inside

```
screenshots/
```

Example

```
screenshots/
    home.png
    prediction.png
    docker.png
```

Then include them like:

```md
## Home Page

![Home](screenshots/home.png)

## Prediction

![Prediction](screenshots/prediction.png)
```

---

# Author

**Nigam Prasad Lenka**

B.Tech Computer Science Engineering

VIT Bhopal University

GitHub: https://github.com/yourusername

LinkedIn: https://linkedin.com/in/yourprofile

---

# License

This project is licensed under the MIT License.

---

# ⭐ Support

If you found this project useful, consider giving it a ⭐ on GitHub.
