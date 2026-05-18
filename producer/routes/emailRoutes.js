const express = require("express");
const router = express.Router();

const generateJob = require("../../shared/utils/generatorJob");
const addToQueue = require("../services/queueService");

router.post("/send-email", async (req, res) => {
    try{
        const {to, subject, message} = req.body;

        if (!to || !subject || !message) {
            return res.status(400).json({
                success:false,
                message: "Missing required fields"
            });
        }

        const job = generateJob("send-email", {
            to,
            subject,
            message
        });
        await addToQueue(job);

        return res.status(200).json({
            success: true,
            message: "Email queued successfully",
            jobId: job.id
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

module.exports = router;