const User = require('../model/User');


const logoutHandler = async (req , res) => {
  const cookies = req.cookies;
  if(!cookies?.jwt) return res.sendStatus(403);

  const refreshToken = cookies.jwt;
  const foundUser = await User.findOne({refreshToken});

  if(!foundUser) {
    res.clearCookie('jwt', {httpOnly : true, sameSite : 'None'});
    res.status(200).json({"message" : "no user present, still logged out"});
  }

  foundUser.refreshToken = '';
  await foundUser.save();

  res.clearCookie('jwt', {httpOnly : true, sameSite : 'None'});
  res.status(200).json({"message" : "successfully logged out"});

}


module.exports = {logoutHandler};