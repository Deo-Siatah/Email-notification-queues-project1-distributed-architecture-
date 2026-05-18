const {v4: uuidv4} = require('uuid');

const generateJob = (type,payload) => {
    return {
        id: uuidv4(),
        type,
        payload,
        createdAt: new Date().toISOString(),
    };
};

module.exports = generateJob;