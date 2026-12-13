const Event = require('../models/Event');
const AppError = require('../utils/AppError');
exports.listUpcoming = (query = {}) => Event.find({ dateTime: { $gt: new Date() }, ...query }).sort({ dateTime: 1 });
exports.search = (params) => {
  const filter = { dateTime: { $gt: new Date() } };
  if (params.name) filter.name = { $regex: params.name, $options: 'i' };
  if (params.venue) filter.venue = { $regex: params.venue, $options: 'i' };
  if (params.category) filter.category = params.category;
  if (params.from || params.to) filter.dateTime = { $gt: new Date(), ...(params.from ? { $gte: new Date(params.from) } : {}), ...(params.to ? { $lte: new Date(params.to) } : {}) };
  if (params.minPrice !== undefined || params.maxPrice !== undefined) filter.ticketPrice = { ...(params.minPrice !== undefined ? { $gte: Number(params.minPrice) } : {}), ...(params.maxPrice !== undefined ? { $lte: Number(params.maxPrice) } : {}) };
  return Event.find(filter).sort({ dateTime: 1 });
};
exports.create = (data) => Event.create(data);
exports.update = async (id, data) => { const event = await Event.findByIdAndUpdate(id, data, { new: true, runValidators: true }); if (!event) throw new AppError('Event not found', 404); return event; };
exports.remove = async (id) => { const event = await Event.findByIdAndDelete(id); if (!event) throw new AppError('Event not found', 404); return event; };
exports.addSeats = async (id, seats) => {
  if (!Number.isInteger(seats) || seats < 1) throw new AppError('Seats must be a whole number of at least 1');
  const event = await Event.findByIdAndUpdate(id, { $inc: { seatsAvailable: seats } }, { new: true });
  if (!event) throw new AppError('Event not found', 404); return event;
};
