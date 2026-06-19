const { errorResponse } = require('../utils/response');

const adminMiddleware = (req, res, next) => {
  if (!req.profile || req.profile.role !== 'admin') {
    return errorResponse(res, 'Forbidden: Admin access only', 403);
  }
  next();
};

module.exports = adminMiddleware;
