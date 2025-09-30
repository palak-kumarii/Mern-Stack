const Contact = require("./contactModel");
const sendMail = require("../../config/nodemailer");
require("dotenv").config();

const createContact = async(req, res) => {
    try {
        const { name, email, message } = req.body;

        // ✅ Basic validation
        const validation = [];
        if (!name || typeof name !== "string") validation.push("Name is required");
        if (!email || typeof email !== "string") validation.push("Email is required");
        if (!message || typeof message !== "string") validation.push("Message is required");

        if (validation.length > 0) {
            return res.status(400).json({
                success: false,
                message: "Validation error",
                errors: validation,
            });
        }

        // ✅ Check for existing email to avoid duplicate key error
        const existing = await Contact.findOne({ email });
        if (existing) {
            return res.status(400).json({
                success: false,
                message: "This email has already submitted a contact form.",
            });
        }

        // ✅ Save to DB
        const user = new Contact({ name, email, message });
        await user.save();

        // ✅ Email to Admin
        const adminMsg = `📩 New Contact Submission:

Name: ${name}
Email: ${email}
Message: ${message}
`;

        await sendMail(process.env.EMAIL, `New Contact from ${name}`, adminMsg);

        // ✅ Email to User
        const userMsg = `Hello ${name},

✅ Thank you for contacting Baby Care!  
We have received your message and will get back to you soon.  

Best regards,  
Baby Care Team
`;

        await sendMail(email, "Thank you for contacting Baby Care", userMsg);

        return res.status(201).json({
            success: true,
            message: "Contact created Successfully. Emails sent to admin & user.",
            data: user,
        });
    } catch (err) {
        console.error("❌ Error in createContact:", err.message);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
            error: err.message,
        });
    }
};

module.exports = { createContact };