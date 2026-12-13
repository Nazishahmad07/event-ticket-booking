const mongoose = require('mongoose');
const Event = require('../models/Event');
const Booking = require('../models/Booking');
const AppError = require('../utils/AppError');
exports.book = async (eventId, userId, tickets) => {
  if (!Number.isInteger(tickets) || tickets < 1) throw new AppError('Tickets must be a whole number of at least 1');
  const session = await mongoose.startSession();
  let booking;
  try {
    await session.withTransaction(async () => {
      const event = await Event.findOneAndUpdate(
        { _id: eventId, dateTime: { $gt: new Date() }, seatsAvailable: { $gte: tickets } },
        { $inc: { seatsAvailable: -tickets } }, { new: true, session }
      );
      if (!event) {
        const exists = await Event.findById(eventId).session(session);
        if (!exists) throw new AppError('Event not found', 404);
        if (exists.dateTime <= new Date()) throw new AppError('Past events cannot be booked', 400);
        throw new AppError('Not enough seats available', 409);
      }
      [booking] = await Booking.create([{ user: userId, event: event._id, tickets, totalPrice: event.ticketPrice * tickets }], { session });
    });
  } finally { await session.endSession(); }
  return booking;
};
exports.listMine = (userId) => Booking.find({ user: userId }).populate('event').sort({ bookedAt: -1 });
exports.cancel = async (bookingId, userId) => {
  const session = await mongoose.startSession(); let cancelled;
  try {
    await session.withTransaction(async () => {
      const booking = await Booking.findOne({ _id: bookingId, user: userId }).session(session);
      if (!booking) throw new AppError('Booking not found', 404);
      if (booking.status === 'cancelled') throw new AppError('Booking has already been cancelled', 409);
      const event = await Event.findById(booking.event).session(session);
      if (!event || event.dateTime <= new Date()) throw new AppError('Bookings can only be cancelled before the event starts', 400);
      booking.status = 'cancelled'; await booking.save({ session });
      await Event.updateOne({ _id: event._id }, { $inc: { seatsAvailable: booking.tickets } }, { session });
      cancelled = booking;
    });
  } finally { await session.endSession(); }
  return cancelled;
};
