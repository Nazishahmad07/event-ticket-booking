const service = require('../services/bookingService'); const asyncHandler = require('../utils/asyncHandler');
exports.book = asyncHandler(async (req,res) => res.status(201).json({ success:true, data: await service.book(req.params.id,req.user._id,Number(req.body.tickets)) }));
exports.mine = asyncHandler(async (req,res) => res.json({ success:true, data: await service.listMine(req.user._id) }));
exports.cancel = asyncHandler(async (req,res) => res.json({ success:true, data: await service.cancel(req.params.id,req.user._id) }));
