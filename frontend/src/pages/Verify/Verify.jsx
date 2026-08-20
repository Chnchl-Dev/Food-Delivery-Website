import React from "react";
import "./Verify.css";
import { useNavigate } from "react-router-dom";
import { StoreContext } from "../../context/StoreContext";
import { useEffect } from "react";
const Verify = () => {
  
  const navigate = useNavigate()
  useEffect(()=>{
    const timer = setTimeout(()=>{
      navigate("/myorders")
    },2000)
    return ()=> clearTimeout(timer)
  },[navigate])
  return (
  <div className="verify">
      <div className="spinner"></div>
  </div>
  );
};

export default Verify;
