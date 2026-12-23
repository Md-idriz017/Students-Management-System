const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    service: "gmail",

    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.APP_PASSWORD
    }
});

const sendEmail = async (to, subject, text) => {

    const mailOptions = {
        from: process.env.EMAIL_USER,
        to: to,
        subject: subject,
        html: text
    };

    try {

        const info = await transporter.sendMail(mailOptions);

        console.log("Email Sent:", info.response);

    } catch (error) {

        console.log("Email Error:", error);
    }
};

module.exports = sendEmail;
// console.log("PASSWORD EXISTS:", !!process.env.APP_PASSWORD);
// console.log("PASSWORD LENGTH:", process.env.APP_PASSWORD?.length);

// const transporter = nodemailer.createTransport({
//     service: "gmail",

//     auth: {
//         user: process.env.EMAIL_USER,
//         pass: process.env.APP_PASSWORD
//     }
// });

// transporter.verify((error, success) => {
//     if (error) {
//         console.log("GMAIL CONNECTION FAILED ❌");
//         console.log(error);
//     } else {
//         console.log("GMAIL CONNECTION SUCCESSFUL ✅");
//     }
// });