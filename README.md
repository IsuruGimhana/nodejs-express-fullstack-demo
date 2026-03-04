# Simple Frontend + Backend Connection (Node.js + Express)

## 📌 Project Overview

This is a basic full-stack project demonstrating how to connect a simple frontend (HTML) with a backend server using Node.js and Express.

The backend serves:

* Static frontend files (HTML, CSS, JS)
* A simple API endpoint that returns JSON data

This project is ideal for understanding:

* How Express serves static files
* How to create API routes
* How frontend and backend communicate

---

## 📂 Project Structure

```
project/
├── app/                # Frontend folder
│   └── index.html      # Main HTML file
│
└── server/             # Backend folder
    └── index.js        # Express server
```

---

## 🚀 Features

* Serves static frontend files
* Provides a simple API endpoint (`/api/message`)
* Demonstrates frontend–backend communication
* Beginner-friendly project structure

---

## 🛠 Technologies Used

* Node.js
* Express.js
* HTML
* JavaScript

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository

```bash
git clone <your-repository-link>
```

### 2️⃣ Navigate to the server folder

```bash
cd project/server
```

### 3️⃣ Install dependencies

```bash
npm install express
```

### 4️⃣ Start the server

```bash
node index.js
```

You should see:

```
Server is running on http://localhost:3000
```

---

## 🌐 How to Use

### Open the Frontend

Go to your browser:

```
http://localhost:3000
```

This loads the `index.html` file from the `app` folder.

---

### Test the API Endpoint

Visit:

```
http://localhost:3000/api/message
```

You will receive:

```json
{
  "message": "Hello from the server!"
}
```

---

## 🔍 How It Works

* Express serves static files from the `app` folder using `express.static()`.
* When the browser accesses `/`, the server sends `index.html`.
* When the browser accesses `/api/message`, the server returns JSON data.
* The frontend can fetch data from the backend using `fetch()`.

---

## 🎯 Learning Outcomes

By completing this project, you will understand:

* How to set up a basic Express server
* How to serve static frontend files
* How to create API routes
* How frontend and backend communicate using HTTP

---

## 📌 Future Improvements

* Add more API routes
* Connect to a database
* Add form submission handling
* Deploy to a cloud platform
* Convert frontend to React

---

## 👨‍💻 Author

Created as a learning project to understand basic full-stack development concepts.

---

## 📜 License

This project is for educational purposes.
