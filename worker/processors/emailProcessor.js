const logger = require("../../shared/logger");

const processEmailJob = async(job) => {
    logger.info(`Processing email job: ${job.id}`);

    //fake email sending simulation
    await new Promise((resolve) => setTimeout(resolve, 2000));

    logger.info(`
           Email sent to: ${job.payload.to}
            Subject: ${job.payload.subject}
        `);
};

module.exports = processEmailJob;