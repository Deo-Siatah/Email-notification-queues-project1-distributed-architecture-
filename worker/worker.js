require("dotenv").config();

const redis = require("../shared/redis");
const logger = require("../shared/logger");

const processEmailJob = require("./processors/emailProcessor");
const queueName = process.env.QUEUE_NAME;

const startWorker = async () => {
    logger.info("Worker started and waiting for jobs...");
    
    while (true) {
        try {
            // BRPOP blocks until a job exists
            const result = await redis.brpop(queueName,0);
            const jobData = result[1];

            const job = JSON.parse(jobData);
            logger.info(`Job received: ${job.id}`);

            switch (job.type) {
                case "send-email":
                    await processEmailJob(job);
                    break;
                default:
                    logger.error(`Unknown job type: ${job.type}`);
            }
        } catch (error) {
            logger.error(`Worker error: ${error.message}`);
        }
    }
};

startWorker();