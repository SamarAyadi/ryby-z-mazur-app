import express from "express";
import Contact from "../models/Contact.js";
import sendEmail from "../utils/sendEmail.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { name, email, message, language } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: language === "pl" 
          ? "Proszę wypełnić wszystkie pola" 
          : "Please fill in all fields"
      });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: language === "pl" 
          ? "Proszę podać prawidłowy adres email" 
          : "Please provide a valid email address"
      });
    }

    const contact = new Contact({ name, email, message });
    await contact.save();

    if (process.env.EMAIL_HOST && process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      await sendEmail({
        subject: `New Contact Form Submission from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\nMessage: ${message}`,
        html: `
          <h2>New Contact Form Submission</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Message:</strong></p>
          <p>${message}</p>
        `
      });
    }

    res.status(201).json({
      success: true,
      message: language === "pl" 
        ? "Wiadomość wysłana pomyślnie" 
        : "Message sent successfully",
      data: { id: contact._id }
    });
  } catch (error) {
    console.error("Contact error:", error);
    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
});

router.get("/", async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.json({ success: true, data: contacts });
  } catch (error) {
    console.error("Get contacts error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

export default router;
