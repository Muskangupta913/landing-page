import React, { useState, useEffect } from "react";
import "./PopupModal.css";
import popupImage from "../images/40.jpeg"; // change to your image

const COUNTDOWN_TIME = 2 * 60 * 60; // 2 hours in seconds

const PopupModal = () => {
  const [showPopup, setShowPopup] = useState(false);
  const [timeLeft, setTimeLeft] = useState(COUNTDOWN_TIME);

  useEffect(() => {
    // Load saved countdown time
    const savedEndTime = localStorage.getItem("popupEndTime");

    if (savedEndTime) {
      const remaining = Math.floor((savedEndTime - Date.now()) / 1000);
      if (remaining > 0) {
        setTimeLeft(remaining);
      } else {
        setTimeLeft(COUNTDOWN_TIME);
        localStorage.setItem("popupEndTime", Date.now() + COUNTDOWN_TIME * 1000);
      }
    } else {
      localStorage.setItem("popupEndTime", Date.now() + COUNTDOWN_TIME * 1000);
    }

    // Countdown logic
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          localStorage.setItem("popupEndTime", Date.now() + COUNTDOWN_TIME * 1000);
          return COUNTDOWN_TIME;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Popup logic (show every 1 min + immediately on load)
  useEffect(() => {
    setShowPopup(true); // show once on load

    const interval = setInterval(() => {
      setShowPopup(true);
    }, 60000); // every 1 minute

    return () => clearInterval(interval);
  }, []);

  const handleClose = () => {
    setShowPopup(false);
  };

  const handleAppointment = () => {
    const contactSection = document.getElementById("contact-section");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
    setShowPopup(false);
  };

  const handleWhatsApp = () => {
    window.open("https://wa.me/971566597878", "_blank"); 
    setShowPopup(false);
  };

  // Format countdown
  const formatTime = (seconds) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, "0")}:${m
      .toString()
      .padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  return (
    <>
      {showPopup && (
        <div className="popup-overlay">
          <div className="popup-modal">
            <button className="popup-close" onClick={handleClose}>
              ✖
            </button>
            <img src={popupImage} alt="Offer" className="popup-image" />
            {/* <h2>Special Offer Ends In:</h2> */}
            <div className="countdown">{formatTime(timeLeft)}</div>

            <div className="popup-buttons">
              <button className="appointment-btnpop" onClick={handleAppointment}>
                Book Appointment
              </button>
              <button className="whatsapp-btn" onClick={handleWhatsApp}>
                WhatsApp
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default PopupModal;
