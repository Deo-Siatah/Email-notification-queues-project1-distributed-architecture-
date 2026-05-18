require("dotenv").config();
const express = require("express");

const emailRoutes = require("./routes/emailRoutes");
const logger = require("../shared/logger");

const app = express();
app.use(express.json());

app.use("/api",emailRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () =>{
    logger.info(`Producer server running on port ${PORT}`);
})