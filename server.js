require('dotenv').config();
const express = require('express');
const app = express();
const path = require('path');
const cors = require('cors');
const corsOptions = require('./config/corsConfig');
const mongoose = require('mongoose');
const connectDB = require('./config/dbConnection');
const logger = require('./middleware/logEvents');
const logRequestDetails = require('./middleware/logRequest');
const cookieParser = require('cookie-parser');
const verifyJWT = require('./middleware/verifyJWT');


const PORT = process.env.PORT || 3500;
console.log(path.join(__dirname));

//middleware
//config
connectDB();
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({extended : true}));
app.use(express.static(path.join(__dirname, "public")));
app.use(cors(corsOptions));

app.use(logger);
app.use('/', logRequestDetails);


//routes
app.use('/', require('./routes/root'));
app.use('/register', require('./routes/api/register'));
app.use('/auth', require('./routes/api/auth') );
app.use('/refresh', require('./routes/api/refresh'));

app.use('/review',verifyJWT ,require('./routes/api/review'));
app.use('/logout', require('./routes/api/logout'));


mongoose.connection.once('open', () => {
  console.log('connected to database');
  app.listen(PORT, () => {
    console.log(`Server is running in the port ${PORT}`);
  });
});

