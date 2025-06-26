import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Doctorlayout = () => {
  const navigate = useNavigate();
  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");
    if (!token && role !== "doctor") {
      navigate("/");
    }
  }, []);
  return <div>Doctorlayout</div>;
};

export default Doctorlayout;
