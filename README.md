
Pro-Auth: Secure MERN Authentication System

A production-grade authentication engine designed for scalability and security. This project demonstrates a complete implementation of the MERN stack (MongoDB, Express, React, Node.js) with a focus on protected routing and cryptographic security.

 Project Architecture & Structure

The project is split into two main directories to maintain a clean **Separation of Concerns**.



 Directory Breakdown

1. Backend (The Logic Layer)
`index.js`**: The entry point of the server. It initializes Express, connects to the database, and mounts middleware.
`models/`**: Defines the "Blueprints" for your data. The **User Schema** lives here, dictating exactly what information is stored in MongoDB.
`routes/`**: Acts as the "Traffic Controller." It maps specific URLs (endpoints) to the correct controller logic.
`controllers/`**: Contains the actual business logic—the code that handles password hashing and generates tokens.
`middleware/`**: Functions that run "in the middle." This is where you verify the user's identity before allowing them to see protected data.

2. Frontend (The Presentation Layer)**
`src/components/`**: Reusable UI elements like the Login and Signup forms.
`src/pages/`**: Higher-level views that combine components into full pages.
`src/context/` (or similar state management)**: This is the "Memory" of your app. It remembers if the user is logged in as they move between pages.



Features & Security Implementation
Bcrypt.js Hashing: Instead of storing actual passwords, the system stores a "salted" hash, making it virtually impossible for hackers to retrieve original credentials from the database.
JWT Session Handling: Uses JSON Web Tokens for stateless authentication. This allows the server to verify a user's identity without storing session data in memory.
Protected Routes: Uses logic on the frontend to redirect unauthenticated users away from private areas of the site.



 Local Deployment Guide

To run this project locally, follow these steps:

 Prerequisites
 Node.js installed on your machine.
 A MongoDB Atlas account for database hosting.

 1. Project Installation
Clone the repository and install the dependencies for both layers:
```bash
git clone https://github.com/VanshikaSI/signin-auth-mern.git
cd signin-auth-mern

# Install backend dependencies
cd backend && npm install

# Install frontend dependencies
cd ../frontend && npm install
```

 2. Environment Configuration
Create a `.env` file in the **backend** folder to store your secrets.
```env
MONGO_URI=your_mongodb_uri_here
JWT_SECRET=choose_a_strong_random_string
PORT=5000
```
 3. Running the Application
You will need two terminal windows open:

Terminal 1 (Backend):**
```bash
cd backend
npm run dev
```
Runs the server using Nodemon for real-time updates.

Terminal 2 (Frontend):
```bash
cd frontend
npm start
```
Launches the React development server at `http://localhost:3000`.*

---
Output-
1.Login successfully-
<img width="1917" height="1020" alt="image" src="https://github.com/user-attachments/assets/93f516b5-61f4-486b-9dc4-80cf161b1d91" />
2.Login fail-
<img width="1917" height="1022" alt="image" src="https://github.com/user-attachments/assets/a020875d-07e3-4fd5-b713-e63ec7cb43f6" />
3.Output on Thunder-
a.Adding new member-
<img width="1639" height="697" alt="image" src="https://github.com/user-attachments/assets/93422ace-f9cc-4951-8273-387ef5e0027b" />
b.Already avaliable member-
<img width="1642" height="576" alt="image" src="https://github.com/user-attachments/assets/321ed405-aac3-44d8-8905-e7ebc49b9201" />
4.MongoDB-
<img width="1919" height="1011" alt="image" src="https://github.com/user-attachments/assets/951cf469-2c04-43ea-b3f1-d6971de2a49b" />

