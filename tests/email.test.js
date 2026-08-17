const nodemailer = require("nodemailer");

jest.mock("nodemailer", () => ({
    createTransport: jest.fn(() => ({
        sendMail: jest.fn()
    }))
}));

const sendWelcomeEmail = require("../src/utils/mailer");

describe("Welcome Email Service", () => {

    let sendMail;

    beforeEach(() => {
        const transporter =
            nodemailer.createTransport.mock.results[0].value;

        sendMail = transporter.sendMail;

        sendMail.mockReset();
    });


    // 1. Successful email
    test("should send welcome email successfully", async () => {

        sendMail.mockResolvedValue({
            messageId: "test-message-id"
        });

        await sendWelcomeEmail(
            "test@gmail.com",
            "Yash"
        );

        expect(sendMail).toHaveBeenCalledWith(
            expect.objectContaining({
                from: process.env.EMAIL_USER,
                to: "test@gmail.com",
                subject: "Welcome to Nestly 🏠"
            })
        );

    });


    // 2. Email sending failure
    test("should propagate email sending error", async () => {

        sendMail.mockRejectedValue(
            new Error("Email service failed")
        );

        await expect(
            sendWelcomeEmail(
                "test@gmail.com",
                "Yash"
            )
        ).rejects.toThrow("Email service failed");

    });

});