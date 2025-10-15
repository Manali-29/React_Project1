import React, { createContext, useContext, useState, useEffect } from "react";

// Create context
export const AuthContext = createContext();

// Auth Provider
export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    const token = localStorage.getItem("token");

    if (storedUser && token) {
      setCurrentUser(storedUser);
    }
  }, []);

  // Signup
  const signup = (name, email, password) => {
  const user = {
    name,
    email,
    mobile: "",
    gender: "",
    address: "",
    dob: "",
  };

  const mockToken = "demo-auth-token";

  // Save full profile to localStorage
  localStorage.setItem("registeredUser", JSON.stringify({ ...user, password }));

  // Simulate login
  localStorage.setItem("user", JSON.stringify(user));
  localStorage.setItem("token", mockToken);
  setCurrentUser(user);
  alert("Signup successful!");
};


  // Signin
 const signin = (email, password) => {
  const registeredUser = JSON.parse(localStorage.getItem("registeredUser"));
  if (!registeredUser) {
    alert("No user found. Please sign up first.");
    return false;
  }

  if (email === registeredUser.email && password === registeredUser.password) {
    const { password, ...userWithoutPassword } = registeredUser;

    const mockToken = "demo-auth-token";
    localStorage.setItem("user", JSON.stringify(userWithoutPassword));
    localStorage.setItem("token", mockToken);
    setCurrentUser(userWithoutPassword);
    alert("Login successful!");
    return true;
  } else {
    alert("Invalid email or password.");
    return false;
  }
};

  // Signout
  const signout = () => {
    setCurrentUser(null);
    localStorage.removeItem("user");
    localStorage.removeItem("token");
  };

  // Update user profile
  const updateUser = (updatedInfo) => {
  const updatedUser = { ...currentUser, ...updatedInfo };

  const registeredUser = JSON.parse(localStorage.getItem("registeredUser")) || {};
  const updatedRegisteredUser = {
    ...registeredUser,
    ...updatedUser,
    password: registeredUser.password, // Preserve the password
  };

  localStorage.setItem("user", JSON.stringify(updatedUser));
  localStorage.setItem("registeredUser", JSON.stringify(updatedRegisteredUser));
  setCurrentUser(updatedUser);
  alert("Profile updated successfully!");
};

// In AuthContext.js
const updatePassword = (currentPassword, newPassword, confirmPassword) => {
  const registeredUser = JSON.parse(localStorage.getItem("registeredUser"));

  if (!registeredUser || currentPassword !== registeredUser.password) {
    alert("Current password is incorrect.");
    return false;
  }

  if (newPassword !== confirmPassword) {
    alert("New passwords do not match.");
    return false;
  }

  registeredUser.password = newPassword;
  localStorage.setItem("registeredUser", JSON.stringify(registeredUser));
  alert("Password updated successfully!");
  return true;
};



  return (
    <AuthContext.Provider
      value={{ currentUser, signup, signin, signout, updateUser ,updatePassword }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
