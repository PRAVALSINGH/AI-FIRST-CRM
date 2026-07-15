# AI-FIRST CRM

An AI-powered CRM application built for Pharmaceutical Field Representatives to manage Healthcare Professional (HCP) interactions efficiently.

This project uses LangGraph tools with FastAPI backend and React frontend. The AI Assistant can automatically understand user messages, log interactions, extract important medical entities, provide summaries, suggest follow-up actions, and retrieve previous interaction history.

---

# Project Overview

AI-FIRST CRM helps pharmaceutical representatives manage their daily doctor interactions.

Instead of manually filling every detail, users can simply describe the interaction in natural language. The AI Assistant understands the conversation and automatically performs CRM-related tasks.

Example:

> I met Dr Shivangi today. Discussed diabetes medicine and follow up next Monday.

The AI Assistant will automatically:

- Extract doctor details.
- Save the interaction.
- Extract disease and medicine names.
- Fill the interaction form.
- Suggest follow-up actions.
- Retrieve previous interaction history when required.

---

# Features

- AI Assisted Interaction Logging
- Automatic Form Filling
- Entity Extraction
- Edit Existing Interactions
- Suggest Follow-up Recommendations
- Fetch Previous HCP History
- Professional CRM Summaries
- Interaction History Management
- Responsive User Interface

---

# Technologies Used

### Frontend

- React.js
- Redux Toolkit
- Tailwind CSS
- Axios
- Vite

### Backend

- FastAPI
- SQLAlchemy
- SQLite
- LangGraph
- LangChain
- Python

### AI Integration

- LangGraph ReAct Agent
- Large Language Model (LLM)

---

# LangGraph Tools Used

This project uses six LangGraph tools.

### 1. log_interaction()

Used to save doctor interactions into the CRM database.

Example:

```
I met Dr Shivangi today.
Discussed diabetes medicine.
```

The interaction is automatically stored in the database.

---

### 2. edit_interaction()

Used to update existing interaction records.

Users can:

- Edit doctor details
- Update discussion notes
- Change follow-up dates
- Modify interaction type

---

### 3. summarize_interaction()

Creates professional CRM summaries based on interaction details.

Example:

```
Dr Shivangi discussed diabetes medication and requested a follow-up meeting next week.
```

---

### 4. extract_entities()

Automatically extracts:

- Doctor Name
- Disease Name
- Medicine Name

Example:

```
Doctor:
Dr Shivangi

Disease:
Diabetes

Medicine:
Diabetes Medicine
```

---

### 5. suggest_followup()

Provides:

- Recommended next action
- Suggested timeline
- Important discussion points

Example:

```
Recommended Action:
Schedule a follow-up meeting.

Timeline:
Next Monday.

Discussion Points:
- Patient feedback
- Medicine effectiveness
```

---

### 6. get_hcp_history()

Fetches previous interaction records of doctors.

Example:

```
Doctor:
Dr Shivangi

Mode:
Meeting

Discussion:
Diabetes medication discussion.

Follow Up:
21 July 2026
```

---

# Project Workflow

```

                User
                  |
                  |
                  ▼
            AI Assistant
                  |
                  ▼
          LangGraph ReAct Agent
                  |
        ----------------------------
        |       |       |           |
        ▼       ▼       ▼           ▼
      Log     Edit    Summary    Entities
       |                            |
       ------------------------------
                      |
                      ▼
                SQLite Database
                      |
                      ▼
               Interaction History
                      |
                      ▼
                Follow Up Suggestion
                      |
                      ▼
                    User

```

---

# Screenshots

### Home Page

![Home](./screenshots/home.png)

---

### AI Assistant

![AI Response](./screenshots/ai-response.png)

---

### Auto Filled Interaction Form

![Auto Fill](./screenshots/auto-fill-form.png)

---



### Interaction History

![History](./screenshots/interaction-history.png)

---







# Project Structure

```

AI-FIRST-CRM

│

├── backend

│     ├── app
│     │      ├── ai
│     │      ├── api
│     │      ├── config
│     │      ├── database
│     │      ├── models
│     │      └── schemas
│
│     └── requirements.txt


├── frontend

│     ├── public
│     └── src
│            ├── assets
│            ├── components
│            ├── redux
│            └── services


├── screenshots

├── README.md

└── .gitignore

```

---

# Installation

### Backend Setup

```
cd backend
```

Install dependencies:

```
pip install -r requirements.txt
```

Run the server:

```
uvicorn app.main:app --reload
```

Backend runs on:

```
http://127.0.0.1:8000
```

---

### Frontend Setup

```
cd frontend
```

Install dependencies:

```
npm install
```

Run the project:

```
npm run dev
```

Frontend runs on:

```
http://localhost:5173
```

---

# Environment Variables

Create a `.env` file inside the backend directory.

Example:

```
GROQ_API_KEY=YOUR_API_KEY
DATABASE_URL=sqlite:///./crm.db
```

---

# What I Learned

Through this project, I learned:

- How LangGraph agents work.
- Building AI-assisted CRM workflows.
- Integrating FastAPI with React applications.
- Using SQLAlchemy with SQLite databases.
- Managing application state using Redux Toolkit.
- Extracting entities using LLMs.
- Designing tool-based AI systems.
- Creating professional interaction management systems.

---

# Future Improvements

Some possible future enhancements include:

- Authentication System
- Role Based Access Control
- Doctor Dashboard
- Appointment Management
- Email Notifications
- Analytics Dashboard
- Cloud Database Integration
- Multi-user Support

---

# Author

### Praval Singh

- B.Tech Computer Science Engineering
- Full Stack Developer (MERN Stack)
- AI Enthusiast

---

# Thank You

Thank you for reviewing this project.

This project was developed as part of an AI-powered CRM assignment to demonstrate the practical use of LangGraph tools, FastAPI, and React in Healthcare Professional interaction management.
