const logRequestDetails = (req, res, next) => {
  const origin = req.headers.origin;
  const method = req.method;
  console.log(origin, method, req.url);
  next();
}


module.exports = logRequestDetails;