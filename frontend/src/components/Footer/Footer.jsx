import React from "react";
import "./Footer.css";
import { assets } from "../../assets/assets";
const Footer = () => {
  return (
    <div className="footer" id="footer">
      <div className="footer-content">
        <div className="left-footer">
          <img src={assets.logo} alt="" />
          <p>
            Welcome to your favorite food destination! Whether you're craving a
            quick snack, a hearty meal, or a sweet treat, we bring a wide
            variety of delicious dishes straight to your doorstep. fresh
            ingredients, great taste, and fast delivery with every order.
          </p>
          <div className="footer-social-icons">
            <img src={assets.facebook_icon} alt="" />
            <img src={assets.twitter_icon} alt="" />
            <img src={assets.linkedin_icon} alt="" />
          </div>
        </div>
        <div className="center-footer">
          <h2>COMPANY</h2>
          <ul>
            <li>HOME</li>
            <li>About Us</li>
            <li>Delivery</li>
            <li>Privacy Policy</li>
          </ul>
        </div>
        <div className="right-footer">
          <h2>GET IN TOUCH</h2>
          <ul>
            <li>+1-212-345-6790</li>
            <li>Chill&Grill@gmail.com</li>
          </ul>
        </div>
      </div>
      <hr />
      <p className="footer-copyright">
        CopyRight 2026 © Chill&Grill.com - All Rights Reserved.
      </p>
    </div>
  );
};

export default Footer;
