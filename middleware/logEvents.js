const fs = require('fs');
const fsPromises = require('fs').promises;
const path = require('path');

const dayjs = require('dayjs');

const logEvents = async (message, fileName) => {
  const now = dayjs();
  const date = now.format(' HH:mm dddd MMMM YYYY');
  logItem = `${date}\t${message}\n`;
  try {
    if(!fs.existsSync(path.join(__dirname, "..", "logs"))) {
      await fsPromises.mkdir(path.join(__dirname, "..", "logs"));
    }

    await fsPromises.appendFile(path.join(__dirname, "..", "logs", fileName), logItem);
  }
  catch(err) {
    console.error(err);
  }
}


const logger = async (req, res, next) => {
  logEvents(`${req.headers.origin}\t${req.url}\t${req.method}`, 'reqLog.txt');
  next();
}

module.exports = logger;


