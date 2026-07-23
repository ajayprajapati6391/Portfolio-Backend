import express from "express";
import User from "../models/User.js";
import nodemailer from "nodemailer";
const router = express.Router();

router.post("/", async (req, res) => {
  const { name, email, message } = req.body;
  try {
    const user = await User.create(req.body);

    const transport =await nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 587,
      secure: false, // when ssl certificate STARTTLS
      auth: {
        user: process.env.EMAIL,
        pass: process.env.PASSWORD,
      },
    });

    const info = await transport.sendMail({
      from: `"Ajay Prajapati" <${process.env.EMAIL}>`,
      to: email,
      subject: "Thank You for Visiting My Portfolio",
      html: `
    <h2>Thank You for Visiting My Portfolio!</h2>

    <p>Hi,</p>

    <p>Thank you for visiting my portfolio and reaching out.</p>

    <p>I truly appreciate your interest in my work. I have received your message and will get back to you as soon as possible.</p>

    <p>Meanwhile, feel free to explore my work and connect with me.</p>

    <hr>

    <p><strong>Best Regards,</strong></p>
    <p>
      Ajay Prajapati<br>
      MERN Stack Developer
    </p>

    <p>
      <a href="https://github.com/ajayprajapati6391">GitHub</a> |
      <a href="https://linkedin.com/in/ajay-code66/">LinkedIn</a>
    </p>
  `,
    });
    res.status(200).json({
      success: true,
      message: "Email sent successfully",
      info,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});

export default router;
