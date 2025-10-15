
import { useState, useContext } from "react";
import { AuthContext } from "../Context/AuthContext";
import { useNavigate } from "react-router-dom";

function Signup() {
  const [Name, setName] = useState('');
  const [Email, setEmail] = useState('');
  const [Password, setPassword] = useState(''); 
  const [ConfirmPassword, setConfirmPassword] = useState('');
  const { signup } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();

    if (Password !== ConfirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    signup(Name, Email, Password);
    navigate("/signin");
  };

  return (
    <div className="container mt-5 ">
      <div className="row justify-content-center ">
        <div className="col-md-6 col-lg-5">
          <div
            className="card shadow-lg text-white"
            style={{
              backgroundImage: "url('https://cdn.pixabay.com/photo/2023/10/12/17/56/after-the-rain-8311416_1280.jpg')",
              backgroundSize: "cover",
              backgroundPosition: "center",
              borderRadius: "12px",
              overflow: "hidden",
            }}
          >
            <div style={{ backgroundColor: "rgba(0, 0, 0, 0.6)", padding: "25px" }}>
              <h3 className="card-title text-center mb-4">Create an Account</h3>

              <form onSubmit={handleSignup}>
                <div className="mb-3">
                  <label htmlFor="name" className="form-label text-white">Full Name</label>
                  <input
                    type="text"
                    value={Name}
                    className="form-control"
                    id="name"
                    placeholder="Enter your full name"
                    required
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="email" className="form-label text-white">Email address</label>
                  <input
                    type="email"
                    value={Email}
                    className="form-control"
                    id="email"
                    placeholder="name@example.com"
                    required
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="password" className="form-label text-white">Password</label>
                  <input
                    type="password"
                    value={Password}
                    className="form-control"
                    id="password"
                    placeholder="Enter a strong password"
                    required
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="confirmPassword" className="form-label text-white">Confirm Password</label>
                  <input
                    type="password"
                    value={ConfirmPassword}
                    className="form-control"
                    id="confirmPassword"
                    placeholder="Re-enter your password"
                    required
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />
                </div>

                <div className="d-grid">
                  <button type="submit" className="btn btn-primary">Sign Up</button>
                </div>
              </form>

              <p className="text-center mt-3 mb-0">
                Already have an account? <a href="/signin" className="text-decoration-none text-light">Login here</a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Signup;
