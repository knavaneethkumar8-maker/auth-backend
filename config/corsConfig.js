const allowedOrigins = [
  'https://knavaneethkumar8-maker.github.io',
  'http://127.0.0.1:5501',
  'http://localhost:3500',
  'https://sign-up-system-jkc712hvk-navaneeths-projects-94e282a3.vercel.app',
  'https://sign-up-system-backup.vercel.app'
];

const cors = require('cors');

const corsOptions = {
  origin : (origin, callback) => {
    if(allowedOrigins.indexOf(origin) !== -1 || !origin) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  methods : ["GET", "POST", "DELETE"],
  credentials : true
}


module.exports = corsOptions;