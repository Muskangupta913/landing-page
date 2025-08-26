import React from "react";
import "./Footer.css";
import logo from '../images/logooo.png';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Left Section */}
        <div className="footer-left">
          <img src={logo} alt="The RAMACARE Logo" className="footer-logo" />
          <p>
            Take control of your well-being. The RAMACARE PolyClinic empowers you to
            be your best self.
          </p>
        </div>

        {/* Middle Section - Services */}
        {/* <div className="footer-services">
          <h4>Services</h4>
          <ul>
            <li>
              <a href="https://ramacarepolyclinic.ae/services/facial-dubai/" target="_blank" rel="noopener noreferrer">
                Facial Treatment
              </a>
            </li> 
            <li>
              <a href="https://ramacarepolyclinic.ae/services/skin-treatment-dubai/" target="_blank" rel="noopener noreferrer">
                Skin Treatment
              </a>
            </li>
            <li>
              <a href="https://ramacarepolyclinic.ae/services/hair-treatment-dubai/" target="_blank" rel="noopener noreferrer">
                Hair Treatment
              </a>
            </li>
            <li>
              <a href="https://ramacarepolyclinic.ae/services/body-shaping-dubai/" target="_blank" rel="noopener noreferrer">
                Body Treatment
              </a>
            </li>
          </ul>

        </div> */} 

        {/* Right Section - About */}
        <div className="footer-about">
          <h4>Get in touch</h4>
          <p>
            Jumeirah Terrace Building,<br />
            Jumeirah-1 Dubai<br />
            +971 56 659 7878<br />
            query@ramacarepolyclinic.com
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
