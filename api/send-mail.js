import { createTransport } from "nodemailer";

const transporter = createTransport({
    service: "gmail",
    auth: {
        user: "somosdoscreadores@gmail.com",
        pass: "qucf dxbm rert blsn",
    },
});

export default async (req, res) => {
    const { name, email, message } = req.body;

    try {
        await transporter.sendMail({
            from: "somosdoscreadores@gmail.com",
            to: "somosdoscreadores@gmail.com",
            subject: `¡Nuevo correo desde el sitio web!`,
            html: `De parte de: ${name}<br>Correo: ${email}<br>Mensaje: ${message}`    
        });

        res.status(200).send("Message sent!");
    } catch (error) {
        console.error(error);
        res.status(500).send("An error occurred while sending the message.");
    }
};
