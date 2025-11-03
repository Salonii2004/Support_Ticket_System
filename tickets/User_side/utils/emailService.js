const nodemailer = require("nodemailer");
const fs = require("fs");
const path = require("path");

const transporter = nodemailer.createTransport({
  service: "gmail", 
  secure: true,
  port: 465,
  auth: {
    user: "",
    pass: "",
  }
});

exports.sendTicketEmail = async (email, fullName, ticketId, pdfPath) => {
  try {
    // Check if PDF file exists
    if (!fs.existsSync(pdfPath)) {
      console.error(`PDF file not found at: ${pdfPath}`);
      throw new Error('PDF file not found');
    }

    const mailOptions = {
      from: "",
      to: email,
      subject: `Your ticket ${ticketId}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #2c3e50;">Ticket Created Successfully</h2>
          <p>Dear ${fullName},</p>
          <p>Your ticket (ID: ${ticketId}) has been successfully created.</p>
          <p>Please find your ticket details attached as PDF.</p>
          <p>You can also view your ticket status by visiting our support portal.</p>
          <p>Best regards,<br>Support Team</p>
        </div>
      `,
      attachments: [
        {
          filename: `ticket_${ticketId}.pdf`,
          path: pdfPath,
          contentType: 'application/pdf'
        }
      ]
    };

    // Send the email
    const info = await transporter.sendMail(mailOptions);
    console.log('Email sent:', info.messageId);
    return info;
  } catch (error) {
    console.error('Error sending email:', error);
    throw error;
  }
};
