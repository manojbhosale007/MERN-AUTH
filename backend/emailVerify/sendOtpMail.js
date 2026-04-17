import nodemailer from "nodemailer";
import "dotenv/config";

export const sendOtpMail = async (email, otp) => {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.SMTP_MAIL,
      pass: process.env.SMTP_PASSWORD,
    },
  });
  const mailOptions = {
    from: process.env.SMTP_MAIL,
    to: email,
    subject: "Password reset OTP ",
    html: `<P> Your OTP for Password reset is: <b>${otp}</b>. It is valid for 10 minutes</P>`,
  };

  await transporter.sendMail(mailOptions);
};
