import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  // FIX: Change host to Google's SMTP server
  service: "gmail", 
  auth: {
    user: "shrutilg3101998@gmail.com",
    pass: process.env.GOOGLE_OUATH_PASSWORD

  },
});

const sendEmail = async (toAddress, name) => {
  try {
    console.log("rocess.env.GOOGLE_OUATH_PASSWORD", rocess.env.GOOGLE_OUATH_PASSWORD)
    const info = await transporter.sendMail({
      from: '"Shruti L G" <shrutilg3101998@gmail.com>',
      to: toAddress,
      subject: "Hello",
      text: "Hello world?",
      html: `<b>Hello ${name}</b>`,
    });
    console.log("Message sent: %s", info.messageId);
    return info;
  } catch (error) {
    console.error("Error sending email:", error);
    throw error;
  }
};

export default sendEmail;

