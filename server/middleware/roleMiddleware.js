
const farmerOnly = (req, res, next) => {
  if (req.user && req.user.role === 'farmer') {
    return next();
  }

  return res.status(403).json({
    message: 'Access denied. Farmers only.'
  });
};

module.exports = { farmerOnly };
