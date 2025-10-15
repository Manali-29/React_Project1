import React, { useState, useEffect  } from "react";
import { useAuth } from "../Context/AuthContext";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import './UpdateProfile.css';
import { useNavigate } from "react-router-dom";

const UpdateProfile = () => {
  const { currentUser, updateUser, updatePassword } = useAuth();
  const navigate=useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    gender: "",
    address: "",
    dob: "",
  });

  const [passwords, setPasswords] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState({
    current: false,
    new: false,
    confirm: false,
  });

  useEffect(() => {
    if (currentUser) {
      setFormData((prev) => ({
        ...prev,
        ...currentUser,
      }));
    }
  }, [currentUser]);


  // --- Profile Update ---
  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleProfileSubmit = (e) => {
    e.preventDefault();
    updateUser(formData);
  };

const handlePasswordSubmit = (e) => {
  e.preventDefault();
  const success = updatePassword(passwords.currentPassword, passwords.newPassword, passwords.confirmPassword);
  if (success) {
    setPasswords({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });
    navigate("/signin");
  }
};

const handlePasswordChange = (e) => {
  const { name, value } = e.target;
  setPasswords((prev) => ({
    ...prev,
    [name]: value,
  }));
};


  const toggleShowPassword = (field) => {
    setShowPassword((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  return (
    <div className="container mt-4 mb-5">
      <h2 className="mb-4">Welcome, {currentUser?.name}</h2>


      {/* -------- Profile Info -------- */}
      <form onSubmit={handleProfileSubmit} className="mb-5">
        <div className="mb-3">
          <label>Name:</label>
          <input
            type="text"
            className="form-control"
            name="name"
            value={formData.name}
            onChange={handleProfileChange}
            required
          />
        </div>

        <div className="mb-3">
          <label>Email:</label>
          <input
            type="email"
            className="form-control"
            name="email"
            value={formData.email}
            onChange={handleProfileChange}
            required
          />
        </div>

        <div className="mb-3">
          <label>Mobile Number:</label>
          <input
            type="tel"
            className="form-control"
            name="mobile"
            value={formData.mobile}
            onChange={handleProfileChange}
            pattern="[0-9]{10}"
            placeholder="10-digit number"
          />
        </div>

        <div className="mb-3">
          <label>Gender:</label>
          <select
            className="form-control"
            name="gender"
            value={formData.gender}
            onChange={handleProfileChange}
          >
            <option value="">Select Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div className="mb-3">
          <label>Address:</label>
          <textarea
            className="form-control"
            name="address"
            value={formData.address}
            onChange={handleProfileChange}
            rows="3"
          />
        </div>

        <div className="mb-3">
          <label>Date of Birth:</label>
          <input
            type="date"
            className="form-control"
            name="dob"
            value={formData.dob}
            onChange={handleProfileChange}
          />
        </div>

        <button type="submit" className="btn btn-primary">
          Save Profile
        </button>
      </form>

      {/* -------- Password Section -------- */}
      <h3 className="mb-4">Update Password</h3>
      <form onSubmit={handlePasswordSubmit}>
        <div className="mb-3 position-relative">
          <label>Current Password:</label>
          <input
            type={showPassword.current ? "text" : "password"}
            className="form-control"
            name="currentPassword"
            value={passwords.currentPassword}
            onChange={handlePasswordChange}
            required
          />
          <span
            className="password-toggle-icon"
            onClick={() => toggleShowPassword("current")}
          >
            {showPassword.current ? <FaEyeSlash /> : <FaEye />}
          </span>
        </div>

        <div className="mb-3 position-relative">
          <label>New Password:</label>
          <input
            type={showPassword.new ? "text" : "password"}
            className="form-control"
            name="newPassword"
            value={passwords.newPassword}
            onChange={handlePasswordChange}
            required
          />
          <span
            className="password-toggle-icon"
            onClick={() => toggleShowPassword("new")}
          >
            {showPassword.new ? <FaEyeSlash /> : <FaEye />}
          </span>
        </div>

        <div className="mb-3 position-relative">
          <label>Confirm New Password:</label>
          <input
            type={showPassword.confirm ? "text" : "password"}
            className="form-control"
            name="confirmPassword"
            value={passwords.confirmPassword}
            onChange={handlePasswordChange}
            required
          />
          <span
            className="password-toggle-icon"
            onClick={() => toggleShowPassword("confirm")}
          >
            {showPassword.confirm ? <FaEyeSlash /> : <FaEye />}
          </span>
        </div>

        <button type="submit" className="btn btn-warning">
          Update Password
        </button>
      </form>
    </div>
  );
};

export default UpdateProfile;
