const express = require("express");
const Razorpay = require("razorpay");

const router = express.Router();

const razorpay = new Razorpay({

    key_id: process.env.RAZORPAY_KEY_ID,

    key_secret: process.env.RAZORPAY_KEY_SECRET

});


router.get("/test", (req, res) => {

    res.json({

        success: true,

        message: "Payment Route Working"

    });

});

// ===============================
// Create Razorpay Order
// ===============================

router.post("/create-order", async (req, res) => {

    try {

        const { amount } = req.body;

        if (!amount || amount <= 0) {

            return res.status(400).json({

                success: false,

                message: "Invalid amount."

            });

        }

        const options = {

            amount: Math.round(amount * 100),

            currency: "INR",

            receipt: `100M-${Date.now()}`

        };

        const order = await razorpay.orders.create(options);

        res.json({

            success: true,

            order

        });

    }

    catch (err) {

        console.error(err);

        res.status(500).json({

            success: false,

            message: err.message

        });

    }

});

module.exports = router;