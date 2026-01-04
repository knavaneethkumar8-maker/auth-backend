const jwt = require('jsonwebtoken');
const User = require('../model/User');



const refreshTokenHandler = async (req, res) => {
  const cookies = req.cookies;
  if(!cookies?.jwt) {
    return res.status(403).json({"message" : "bad request/forbidden"});
  }

  const refreshToken = cookies.jwt;
  const foundUser = await User.findOne({refreshToken});

  jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET, (err, decoded) => {
    if(err) return res.status(403).json({"message" : "foribidden"});
    const accessToken = jwt.sign(
      {
        "UserInfo" : {
          "username" : foundUser.username,
          "email" : foundUser.email,
          "roles" : foundUser.roles
        }
      }, 
      process.env.ACCESS_TOKEN_SECRET,
      {expiresIn : "2m"}
    );

    res.status(200).json({ "message" : "refresh successful", accessToken});

  });
}



module.exports = {refreshTokenHandler};