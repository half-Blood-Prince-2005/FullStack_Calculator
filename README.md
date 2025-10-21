## 🧮 Calculator Web App

A simple yet dynamic calculator built using **HTML, CSS, and JavaScript** on the frontend, and **Node.js, Express, and MongoDB** on the backend.
This app not only performs calculations but also **stores and displays your calculation history** using a database.

---

### 🚀 Features

* Basic calculator operations (+, −, ×, ÷)
* Real-time calculation display
* Stores each calculation and result in MongoDB
* Separate **history page** to view past calculations
* Responsive and lightweight UI built with EJS templates
* Organized backend using MVC structure

---

### 🧩 Tech Stack

| Layer                      | Technology                 |
| -------------------------- | -------------------------- |
| **Frontend**               | HTML, CSS, JavaScript, EJS |
| **Backend**                | Node.js, Express           |
| **Database**               | MongoDB with Mongoose      |
| **Version Control**        | Git & GitHub               |
| **Environment Management** | dotenv                     |

---

### ⚙️ Installation & Setup

1. **Clone the repo**

   ```bash
   git clone https://github.com/<your-username>/1_calculator.git
   cd 1_calculator
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the project root:

   ```
   PORT=3000
   MONGO_URI=mongodb://127.0.0.1:27017/calculatorDB
   ```

4. **Run the app**

   ```bash
   npm start
   ```

   or (if using nodemon)

   ```bash
   nodemon index.js
   ```

5. **Open in browser**

   ```
   http://localhost:3000
   ```

---

### 🗃️ Project Structure

```
1_calculator/
├── config/
│   └── database.js
├── models/
│   └── historyModel.js
├── views/
│   ├── index.ejs
│   └── history.ejs
├── public/
│   ├── style.css
│   └── script.js
├── .env
├── .gitignore
├── index.js
└── package.json
```

---

### 💡 Future Enhancements

* Add scientific calculator features (sin, cos, log, etc.)
* Include user authentication
* Export history to CSV/JSON
* Add dark/light mode toggle

---

### 🧑‍💻 Author

**Aranya**
📍 B.Tech CSE Student
💬 Passionate about software development, Express, and full-stack projects


---

Would you like me to make it **aesthetic with emojis and GitHub badges** (like Node.js version, license, etc.) or keep it **minimal & professional**?
