
# 🎬 **Movie Management App — React + Firebase**

A simple and fully functional movie management application built using **React**, **Firebase Authentication**, and **Firebase Firestore**.
Users can **sign up / log in**, add new movies, update movie titles, delete movies, and view all movies added under their account.

---

## 🚀 **Features**

### 🔐 **Authentication**

* Login & logout using **Firebase Authentication**
* Tracks user session using `onAuthStateChanged`
* Movies are only visible to logged-in users

### 🎥 **Movie Management**

* Add new movies (title, release year, Oscar status)
* Update movie title
* Delete movie
* Display movies in a styled card format
* Uses **Firestore CRUD operations**

### ☁️ **Firebase Integration**

* Secure database with Firestore
* Each movie is connected to the authenticated user
* Real-time updates after any CRUD operation

---

## 📁 **Project Structure**

```
src/
 ├── App.jsx
 ├── App.css
 ├── components/
 │     └── Navbar.jsx
 ├── config/
 │     └── Firebase_config.js
 └── index.js
```

---

## 🛠️ **Tech Stack**

### **Frontend**

* React (useState, useEffect)
* CSS for UI styling

### **Backend / Cloud**

* Firebase Authentication
* Firebase Firestore Database

---

## ⚙️ **How to Run the Project**

### **1️⃣ Clone the Repository**

```bash
git clone https://github.com/your-username/your-repo.git
cd your-repo
```

### **2️⃣ Install Dependencies**

```bash
npm install
```

### **3️⃣ Update Firebase Configuration**

Go to:

`/src/config/Firebase_config.js`

Add your Firebase credentials:

```js
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_BUCKET",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID",
};
```

### **4️⃣ Start the Development Server**

```bash
npm start
```

Your app will be available at:
👉 [http://localhost:3000/](http://localhost:3000/)

---

## 🧪 **Features Preview**

### ➕ Add Movie

Form fields:

* Movie Title
* Release Date
* Oscar Received (checkbox)

### ✏️ Update Title

Type a new title → click **Update**

### ❌ Delete Movie

Instant deletion from Firestore

### 🔐 Auth State Tracking

Logged-out users cannot access movie features.

---

## 📦 **Firestore Collections Used**

### **movies**

Each document contains:

| Field          | Type    | Description                       |
| -------------- | ------- | --------------------------------- |
| title          | string  | Movie title                       |
| releaseDate    | number  | Year of release                   |
| receiveAnOscar | boolean | Whether it received an Oscar      |
| userId         | string  | Firebase user ID (owner of movie) |

---

## 📘 **Example Firestore Document**

```json
{
  "title": "Inception",
  "releaseDate": 2010,
  "receiveAnOscar": true,
  "userId": "92hdh983h2dh9d"
}
```

---

