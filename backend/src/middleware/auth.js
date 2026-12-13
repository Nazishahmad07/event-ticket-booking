const jwt = require('jsonwebtoken');
const User = require('../models/User');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');
exports.protect = asyncHandler(async (req, res, next) => {
  const header = req.headers.authorization || '';
  if (!header.startsWith('Bearer ')) throw new AppError('Authentication required', 401);
  let payload;
  try { payload = jwt.verify(header.slice(7), process.env.JWT_SECRET); } catch { throw new AppError('Invalid or expired token', 401); }
  const user = await User.findById(payload.sub);
  if (!user) throw new AppError('User no longer exists', 401);
  req.user = user; next();
});
exports.adminOnly = (req, res, next) => {
  if (req.user?.role !== 'admin') return next(new AppError('Administrator access required', 403));
  next();
};
