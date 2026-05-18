const redis = require("../../shared/redis");
const logger = require("../../shared/logger");

const queueName = process.env.QUEUE_NAME;

const addToQueue = async(job) => {
    try {
        await redis.lpush(queueName, JSON.stringify(job));
        logger.info(`Job added to queue: ${job.id}`);
    } catch (error) {
        logger.error(`Failed to add job to queue: ${error.message}`);
    }
};
module.exports = addToQueue;