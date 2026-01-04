const User = require('../model/User');
const bcrypt = require('bcrypt');

const newRegisterHandler = async (req, res) => {
  const {email, pwd, username} = req.body;
  if(!email || !pwd) {
    return res.status(400).json({"message" : "Email and password required"});
  }
  const duplicate = await User.findOne({email : email}).exec();
  if(duplicate) {
    return res.status(409).json({"message" : "An user already exists with this email"});
  }

  try {
    const passwordHash = await bcrypt.hash(pwd, 10);
    const newUser = await User.create({
      username,
      email,
      password : passwordHash
    });
    res.status(200).json({"message" : "created new user successfully", newUser});

  }catch(err) {
    res.status(500).json({"message" : `Unexpected error ${err.message}`});
  }

  
}


module.exports = {newRegisterHandler};