import React, { useState } from "react";
import "./ContactSection.css";
import whychoose from "../images/14.jpg";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    email: "",
    phone: "",
    firstName: "",
    lastName: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Send data to backend API that sends email
    try {
      const res = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        alert("Your message has been sent successfully!");
        setFormData({
          email: "",
          phone: "",
          firstName: "",
          lastName: "",
          message: "",
        });
      } else {
        alert("Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error(error);
      alert("Error sending message.");
    }
  };

  return (
    <section className="contact-section" id="contact-section">
      {/* Left side */}
      <div className="contact-info">
        <h2 className="contact-heading">Why Choose US?</h2>
        <p className="contact-description">
         At RamaCare Polyclinic, our certified and experienced doctors combine artistry with safety to deliver exceptional results. Our state-of-the-art clinic in Jumeirah 1 is equipped with advanced technology, ensuring every treatment is carried out in a modern and comfortable environment. We focus on personalized care, tailoring each procedure to your unique goals and lifestyle. Using only trusted, FDA-approved filler brands, we provide natural, youthful enhancements that highlight your beauty without looking overdone. From the initial consultation to detailed aftercare support, our team is dedicated to guiding you through every step of your journey.
        </p>

        <img
        src={whychoose}  
        alt="Why Choose Us"
        className="why-choose-us-img"
      />
      </div>

      {/* Right side */}
      <div className="contact-form-wrapper">
        <h3 className="form-heading">Get in Touch with Our Experts</h3>
        <form onSubmit={handleSubmit} className="contact-form">
          <label>Email<span>*</span></label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label>Phone number<span>*</span></label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
          />

          <label>First Name<span>*</span></label>
          <input
            type="text"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            required
          />

          <label>Last Name<span>*</span></label>
          <input
            type="text"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            required
          />

          <label>Message</label>
          <textarea
            name="message"
            rows="4"
            value={formData.message}
            onChange={handleChange}
          />

          <button type="submit" className="submit-btn">
            Submit
          </button>
        </form>
      </div>
    </section>
  );
};

export default ContactSection;
