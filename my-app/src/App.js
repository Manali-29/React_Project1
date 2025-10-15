import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./Context/AuthContext";
import Signup from "./Signup/Signup";
import Signin from "./Signin/Signin";
import UpdateProfile from "./Pages/UpdateProfile";
import Logout from "./Pages/Logout";
import Home from "./Home/Home";

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Home" element={<Home />} /> {/* ✅ Added for /Home */}
          <Route path="/signup" element={<Signup />} />
          <Route path="/signin" element={<Signin />} />
          <Route path="/updateProfile" element={<UpdateProfile />} />
           <Route path="/logout" element={<Logout />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
