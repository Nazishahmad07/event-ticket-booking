const service = require('../services/eventService'); const asyncHandler = require('../utils/asyncHandler');
exports.list = asyncHandler(async (req,res) => res.json({ success:true, data: await service.listUpcoming() }));
exports.search = asyncHandler(async (req,res) => res.json({ success:true, data: await service.search(req.query) }));
exports.create = asyncHandler(async (req,res) => res.status(201).json({ success:true, data: await service.create(req.body) }));
exports.update = asyncHandler(async (req,res) => res.json({ success:true, data: await service.update(req.params.id,req.body) }));
exports.remove = asyncHandler(async (req,res) => { await service.remove(req.params.id); res.status(204).send(); });
exports.addSeats = asyncHandler(async (req,res) => res.json({ success:true, data: await service.addSeats(req.params.id,Number(req.body.seats)) }));
