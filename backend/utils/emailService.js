const nodemailer = require('nodemailer');

const sendOrderNotification = async ({ to, subject, message }) => {
  const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: Number(process.env.EMAIL_PORT) || 587,
    secure: false,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASSWORD,
    },
  });

  await transporter.sendMail({
    from: `Codec E-Commerce <${process.env.EMAIL_USER}>`,
    to,
    subject,
    html: `<div>${message}</div>`,
  });
};

module.exports = { sendOrderNotification };
