const User = require('../model/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');


const userLoginHandler = async (req, res) => {
  const {email, username, pwd} = req.body;
  if(!email || !username || !pwd) {
    return res.status(400).json({"message" : " Missing Fields : email/username and password required"});
  }
  const foundUser = await User.findOne({email}).exec();

  if(!foundUser) {
    return res.status(404).json({"message" : "Not found matching user with this mail"});
  }

  const match = await bcrypt.compare(pwd, foundUser.password);

  if(!match) {
    return res.status(401).json({"message" : "Password and email do not match"});
  }

  const roles = Object.values(foundUser.roles);
  //create tokens
  const accessToken = jwt.sign(
    {
      "UserInfo" : {
        "username" : foundUser.username,
        "email" : foundUser.email,
        "roles" : roles
      }
    }, 
    process.env.ACCESS_TOKEN_SECRET,
    {expiresIn : "2m"}
  );

  const refreshToken = jwt.sign(
    {
      "userInfo" : {
        "username" : foundUser.username,
        "email" : foundUser.email
      }
    }, 
    process.env.REFRESH_TOKEN_SECRET,
    {expiresIn : "1d"}
  );

  foundUser.refreshToken = refreshToken;
  await foundUser.save();

  //create and send cookie
  res.cookie(
    'jwt', refreshToken, {
      httpOnly : true,
      sameSite : 'None',
      secure :  'false',
      maxAge : 24*60*60*1000
    }
  );

  res.status(200).json({"message" : "successfully logged in",accessToken});

}


module.exports = {userLoginHandler};