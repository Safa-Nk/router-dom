import React from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';

// --- Registration Page ---
const Register = () => {
  const navigate = useNavigate();
  const handleRegister = (e) => {
    e.preventDefault();
    navigate('/login'); // Redirect to Login
  };

  return (
    <div className="container mt-5">
      <h2>Register</h2>
      <form onSubmit={handleRegister}>
        <input type="text" placeholder="Username" className="form-control mb-2" />
        <input type="email" placeholder="Email" className="form-control mb-2" />
        <button type="submit" className="btn btn-primary">Submit Registration</button>
      </form>
    </div>
  );
};

// --- Login Page ---
const Login = () => {
  const navigate = useNavigate();
  const handleLogin = (e) => {
    e.preventDefault();
    navigate('/home'); // Redirect to Home
  };

  return (
    <div className="container mt-5">
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <input type="text" placeholder="Username" className="form-control mb-2" />
        <input type="password" placeholder="Password" className="form-control mb-2" />
        <button type="submit" className="btn btn-success">Login</button>
      </form>
    </div>
  );
};

// --- Home Page ---
const Home = () => (
  <div className="container mt-5">
    <h1>Welcome Home!</h1>
    <p>You have successfully logged in.</p>
  </div>
);

// --- Main App Component ---
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/home" element={<Home />} />
      </Routes>
    </Router>
  );
}

export default App;