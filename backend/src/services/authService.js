const bcrypt = require('bcryptjs');
const User = require('../models/User');
const AppError = require('../utils/AppError');
const { signToken } = require('../utils/token');
exports.register = async ({ name, email, password }) => {
  if (!name || !email || !password) throw new AppError('Name, email and password are required');
  if (password.length < 8) throw new AppError('Password must contain at least 8 characters');
  const normalizedEmail = email.toLowerCase().trim();
  if (await User.findOne({ email: normalizedEmail })) throw new AppError('Email is already registered', 409);
  const user = await User.create({ name, email: normalizedEmail, password: await bcrypt.hash(password, 12) });
  return { user: { id: user._id, name: user.name, email: user.email, role: user.role }, token: signToken(user) };
};
exports.login = async ({ email, password }) => {
  if (!email || !password) throw new AppError('Email and password are required');
  const user = await User.findOne({ email: email.toLowerCase().trim() }).select('+password');
  if (!user || !(await bcrypt.compare(password, user.password))) throw new AppError('Invalid email or password', 401);
  return { user: { id: user._id, name: user.name, email: user.email, role: user.role }, token: signToken(user) };
};
