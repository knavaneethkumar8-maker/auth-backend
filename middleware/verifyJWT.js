const jwt = require('jsonwebtoken');


const verifyJWT = async (req, res, next) => {
  const authHeader = req.headers['authorization'];
  if(!authHeader) {
    return res.sendStatus(403);
  }

  const token = authHeader.split(' ')[1];
  jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, (err, decoded) => {
    if(err) return res.sendStatus(403);
    req.username = decoded.UserInfo.username;
    req.email = decoded.UserInfo.email;
    req.roles = Object.values(decoded.UserInfo.roles);
    //console.log(Array.isArray(req.roles));
    next();
  });
}


module.exports = verifyJWT;