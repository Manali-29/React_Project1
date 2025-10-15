import React, { useEffect } from "react";
import { useAuth } from "../Context/AuthContext";
import { useNavigate } from "react-router-dom";

function Logout() {
  const { signout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {

    signout();
    navigate("../Home");
  }, [signout, navigate]);

  return null;
}

export default Logout;
