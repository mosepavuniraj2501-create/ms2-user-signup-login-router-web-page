import React, { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Login from "./Pages/Login";
import Signup from "./Pages/Signup";
import Home from "./Pages/Home"
import UserDetail from "./Pages/UserDetail";



export default function App() {
  const [users, setUsers] = useState([
    { username: "Mose", email: "mose@example.com", password: "11052" },
  ]);
  const [currentUser, setCurrentUser] = useState(null);

  const handleLogin = (username, password) => {
    const found = users.find(
      (u) => u.username === username && u.password === password
    );
    if (found) {
      setCurrentUser(found.username);
      return true;
    }
    alert("Invalid credentials!");
    return false;
  };

  const handleSignup = (username, email, password) => {
    const exists = users.find((u) => u.username === username);
    if (exists) {
      alert("User already exists!");
      return false;
    }
    setUsers([...users, { username, email, password }]);
    setCurrentUser(username);
    return true;
  };

  const deleteUser = (index) => {
    const updated = [...users];
    updated.splice(index, 1);
    setUsers(updated);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar currentUser={currentUser} onLogout={() => setCurrentUser(null)} />
      <Routes>
        <Route
          path="/"
          element={
            currentUser ? <Navigate to="/home" /> : <Navigate to="/login" />
          }
        />
        <Route
          path="/login"
          element={<Login onLogin={handleLogin} />}
        />
        <Route
          path="/signup"
          element={<Signup onSignup={handleSignup} />}
        />
        <Route
          path="/home"
          element={
            currentUser ? <Home user={currentUser} /> : <Navigate to="/login" />
          }
        />
        <Route
          path="/user-detail"
          element={
            currentUser ? (
              <UserDetail users={users} onDelete={deleteUser} />
            ) : (
              <Navigate to="/login" />
            )
          }
        />
      </Routes>
    </div>
  );
}
