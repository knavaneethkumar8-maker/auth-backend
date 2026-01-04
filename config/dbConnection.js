const mongoose = require('mongoose');


const connectDB = async () => {
  try {
    await mongoose.connect(process.env.AUTH_DB_URI);
  } catch(error) {
    console.error(error);
  }
  console.log(process.env.AUTH_DB_URI);
}


module.exports = connectDB;