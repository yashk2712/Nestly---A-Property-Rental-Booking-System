const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    service : "gmail",          //1. email agent
    auth : {                         //2. Sender's Authentication
        user : process.env.EMAIL_USER,
        pass : process.env.EMAIL_PASS
    }
});

async function sendWelcomeEmail(email, name) {
    return transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: email,
        subject: "Welcome to Nestly 🏠",

        text: `Welcome to Nestly, ${name}!

We're excited to have you with us. Discover beautiful stays, book effortlessly, and make yourself at home.

Your next stay starts here.

— Team Nestly`,

        html: `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Welcome to Nestly</title>
</head>

<body style="
    margin: 0;
    padding: 0;
    background-color: #f5f5f5;
    font-family: Arial, Helvetica, sans-serif;
">

<table width="100%" cellpadding="0" cellspacing="0" border="0"
    style="background-color: #f5f5f5; padding: 40px 15px;">

    <tr>
        <td align="center">

            <table width="100%" cellpadding="0" cellspacing="0" border="0"
                style="
                    max-width: 600px;
                    background-color: #ffffff;
                    border-radius: 12px;
                    overflow: hidden;
                ">

                <!-- Header -->
                <tr>
                    <td align="center"
                        style="
                            padding: 32px 20px;
                            background-color: #111827;
                            color: #ffffff;
                        ">

                        <div style="
                            font-size: 28px;
                            font-weight: bold;
                            letter-spacing: 1px;
                        ">
                            🏠 Nestly
                        </div>

                        <div style="
                            margin-top: 8px;
                            font-size: 13px;
                            color: #d1d5db;
                        ">
                            Your stay. Your space.
                        </div>

                    </td>
                </tr>

                <!-- Main Content -->
                <tr>
                    <td style="padding: 45px 40px 35px;">

                        <h1 style="
                            margin: 0 0 18px;
                            color: #111827;
                            font-size: 28px;
                            line-height: 1.3;
                        ">
                            Welcome to Nestly, ${name}! 👋
                        </h1>

                        <p style="
                            margin: 0 0 18px;
                            color: #4b5563;
                            font-size: 16px;
                            line-height: 1.7;
                        ">
                            We're excited to have you with us.
                            Your account is ready, and your next stay
                            is just a few clicks away.
                        </p>

                        <p style="
                            margin: 0 0 30px;
                            color: #4b5563;
                            font-size: 16px;
                            line-height: 1.7;
                        ">
                            Discover beautiful properties, book effortlessly,
                            and find a place that feels like home.
                        </p>

                        <!-- CTA -->
                        <table cellpadding="0" cellspacing="0" border="0">
                            <tr>
                                <td style="
                                    border-radius: 8px;
                                    background-color: #111827;
                                ">
                                    <a href="http://localhost:3000/property"
                                        style="
                                            display: inline-block;
                                            padding: 14px 26px;
                                            color: #ffffff;
                                            text-decoration: none;
                                            font-size: 15px;
                                            font-weight: bold;
                                        ">
                                        Explore Nestly →
                                    </a>
                                </td>
                            </tr>
                        </table>

                        <p style="
                            margin: 35px 0 0;
                            color: #6b7280;
                            font-size: 14px;
                            line-height: 1.6;
                        ">
                            We're looking forward to being part of your
                            next adventure.
                        </p>

                    </td>
                </tr>

                <!-- Footer -->
                <tr>
                    <td style="
                        padding: 25px 40px;
                        background-color: #f9fafb;
                        border-top: 1px solid #eeeeee;
                        text-align: center;
                    ">

                        <p style="
                            margin: 0 0 8px;
                            color: #6b7280;
                            font-size: 13px;
                        ">
                            © 2026 Nestly
                        </p>

                        <p style="
                            margin: 0;
                            color: #9ca3af;
                            font-size: 12px;
                        ">
                            Your stay. Your space.
                        </p>

                    </td>
                </tr>

            </table>

        </td>
    </tr>

</table>

</body>
</html>
`
    });
}

module.exports = sendWelcomeEmail;