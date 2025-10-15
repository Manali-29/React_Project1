
import { useState, useContext } from "react";
import { AuthContext } from "../Context/AuthContext";
import { useNavigate } from "react-router-dom";
import './Signin.css';

function Signin() {
  const [email, setEmail] = useState('');
  const [Password, setPassword] = useState('');
  const { signin } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSignin = (e) => {
    e.preventDefault();
    const success = signin(email, Password);
    if (success) navigate("/");
  };

  return (
    <div className="d-flex justify-content-center align-items-center " style={{ minHeight: "100vh", padding: "1rem" }}>
      <div
        className="card shadow-lg p-4 rounded-4 text-white"
        style={{
          width: "100%",
          maxWidth: "400px",
          minHeight: "420px",
          backgroundImage: "url('https://cdn.pixabay.com/photo/2023/10/12/17/56/after-the-rain-8311416_1280.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div style={{ backgroundColor: "rgba(0,0,0,0.6)", borderRadius: "12px", padding: "20px" }}>
          <h3 className="mb-4 text-center text-white">Sign In</h3>

          <form onSubmit={handleSignin}>
            <div className="mb-3">
              <label htmlFor="inputEmail" className="form-label text-white">Email address</label>
              <input
                type="email"
                value={email}
                className="form-control"
                id="inputEmail"
                placeholder="name@example.com"
                required
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="mb-3">
              <label htmlFor="inputPassword" className="form-label text-white">Password</label>
              <input
                type="password"
                value={Password}
                className="form-control"
                id="inputPassword"
                placeholder="Enter password"
                required
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <div className="mb-3 d-flex justify-content-between align-items-center">
              <div className="form-check">
                <input className="form-check-input" type="checkbox" id="rememberMe" />
                <label className="form-check-label text-white" htmlFor="rememberMe">Remember me</label>
              </div>
              <a href="/" className="text-decoration-none text-light">Forgot password?</a>
            </div>

            <div className="d-grid">
              <button type="submit" className="btn btn-primary">Sign In</button>
            </div>
          </form>

          <p className="mt-3 text-center">
            Don't have an account? <a href="/signup" className="text-decoration-none text-light">Sign Up</a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Signin;

