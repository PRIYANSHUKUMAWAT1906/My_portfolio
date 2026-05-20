// 1. Load Modules
const express = require('express');
const nodemailer = require('nodemailer');
require("dotenv").config();
const app = express(); // <--- THIS DEFINES THE "APP"

// 2. Setup Middlewares
app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
app.use(express.static('Public'));

// 3. Define Routes
app.get('/', (req, res) => {
    res.render('index', { status: null });
});

app.post('/send-email', (req, res) => {
    const { name, email,Point, message} = req.body;
    
    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: 'er.priyanshu1906@gmail.com', // Your Gmail
            pass: process.env.Pass  // Your 16-digit App Password
        }
    });

    const mailOptions = {
        to: `${email},er.priyanshu1906@gmail.com`,
        from: 'er.priyanshu1906@gmail.com',
        subject: `You have submitted new contact form`,
        text: `You have submitted a new contact form submission:

Name: ${name}
Subject:${Point}

---------------------------------------
MESSAGE:
${message}
---------------------------------------
Email: ${email}

Your form will be submitted, we will contact u soon about message
Thank you
Priyanshu Kumawat
`
    };

    transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
            console.log(error);
            res.render('index', { status: "Error sending message." });
        } else {
            console.log('Email sent: ' + info.response);
            res.render('index', { status: `Success! Thanks ${name}.` });
        }
    });
});
const Port=3000;
// 4. Start the Server
app.listen(Port, () => {
    console.log("Server is running on http://localhost:3000");
});
