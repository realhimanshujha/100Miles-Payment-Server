require("dotenv").config();

const express = require("express");
const cors = require("cors");

const paymentRoutes = require("./routes/payment");

const app = express();

app.use(cors({

    origin: [

        "http://127.0.0.1:5500",

        "http://localhost:5500",

        "https://realhimanshujha.github.io"

    ],

    methods: ["GET","POST"],

    credentials: false

}));
app.use(express.json());

app.use("/api/payment", paymentRoutes);

app.get("/", (req, res) => {

    res.json({
        success: true,
        message: "100Miles Payment Server Running 🚀"
    });

});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {

    console.log(`Server running on port ${PORT}`);

});