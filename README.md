# 📄 Resume Job Matcher

A full-stack MERN application that intelligently matches resumes with job descriptions using Natural Language Processing (NLP).  
This project helps recruiters and job seekers by analyzing resume content against job requirements to provide a compatibility score and insights.

🔗 **Live Demo:** [Resume Job Matcher](https://resumematch-mgwsyhzd.manus.space/)

---

## 🚀 Features

- **Resume Upload & Parsing**  
  Upload resumes in text/PDF format and extract key skills, experience, and education.

- **Job Description Input**  
  Enter or upload job descriptions to compare against resumes.

- **Matching Algorithm**  
  NLP-based scoring system that calculates how well a resume fits a job description.

- **Detailed Insights**  
  Highlights missing skills, strengths, and areas of improvement for candidates.

- **User-Friendly Interface**  
  Clean and responsive UI built with React for seamless interaction.

---

## 🛠️ Tech Stack

- **Frontend:** React, TailwindCSS  
- **Backend:** Node.js, Express.js  
- **Database:** MongoDB Atlas  
- **NLP/Matching:** Python/JavaScript libraries for text similarity (e.g., TF-IDF, cosine similarity)  
- **Deployment:** Vercel (Frontend), Render/Manus.space (Backend)
- Resume-Job-Matcher/
│── client/          # React frontend
│── server/          # Node.js backend
│── models/          # MongoDB schemas
│── routes/          # API endpoints
│── utils/           # Matching logic & helpers
│── README.md

  <video src="RESUME-JOB MATCHER.mp4" controls width="600"></video>


## ⚙️ Installation & Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/UradiSrilekha/Resume-Job-Matcher.git
   cd Resume-Job-Matcher
Install dependencies
npm install
cd client && npm install
cd ../server && npm install


Set environment variables  
Create a .env file in /server:

env
MONGO_URI=your_mongodb_connection_string
PORT=5000

---

## 📂 Project Structure
Run the project locally

bash
# Start backend
cd server
npm start

# Start frontend
cd client
npm start
Open http://localhost:3000 in your browser.

📊 How It Works
User uploads a resume.

Recruiter inputs a job description.

Backend processes both texts using NLP.

Matching score + insights are returned to the frontend.

Candidate sees how well their resume fits the job.

🌟 Future Improvements
Support for multiple resume formats (Word, LinkedIn import).

Advanced ML models (BERT, GPT embeddings) for better matching.

Recruiter dashboard with analytics.

Candidate suggestions for skill improvement.

🤝 Contributing
Contributions are welcome!

Fork the repo

Create a new branch (feature-xyz)

Commit changes

Submit a pull request


