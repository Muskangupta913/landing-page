const sendEmail = require("../utils/sendEmail");

const handleContactForm = async (req, res) => {
  const { email, phone, firstName, lastName, message } = req.body;

  if (!email || !phone || !firstName || !lastName) {
    return res.status(400).json({ error: "All required fields must be filled." });
  }

  try {
    // Email to User
    await sendEmail(
      email,
      "Thank You for Contacting Us",
      `
        <h3>Hi ${firstName},</h3>
        <p>Thank you for reaching out! We have received your message and will respond soon.</p>
        <p><strong>Your message:</strong></p>
        <blockquote>${message}</blockquote>
        <p>Best Regards,<br>Your Company Name</p>
      `
    );

    // Email to Admin
    await sendEmail(
      process.env.ADMIN_EMAIL,
      "New Contact Form Submission",
      `
        <h3>New Contact Form Submission</h3>
        <p><strong>Name:</strong> ${firstName} ${lastName}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Message:</strong> ${message}</p>
      `
    );

    res.status(200).json({ success: true, message: "Emails sent successfully!" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to send emails" });
  }
};

module.exports = { handleContactForm };
