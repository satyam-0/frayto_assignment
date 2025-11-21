const Joi = require('joi');
const sessionService = require('../services/session.service');
const sessionView = require('../views/session.view');

const createSchema = Joi.object({
  title: Joi.string().min(5).max(100).required(),
  date: Joi.string().isoDate().required(),
  durationMinutes: Joi.number().integer().min(10).max(240).required(),
  intensity: Joi.string().valid('low','medium','high').default('medium'),
  players: Joi.array().items(Joi.string()).default([])
});

function escapeRegex(s){ return s.replace(/[.*+?^${}()|[\\]\\]/g, '\\$&'); }

exports.create = async (req, res, next) => {
  try {
    const { error, value } = createSchema.validate(req.body, { abortEarly: false });
    if (error) return res.status(400).json({ success:false, error: error.details.map(d=>d.message).join(', ') });
    const payload = { ...value, date: new Date(value.date), createdBy: req.userId };
    const session = await sessionService.create(payload);
    return res.status(201).json({ success: true, data: sessionView.render(session) });
  } catch (err) { next(err); }
};

exports.list = async (req, res, next) => {
  try {
    const page = Math.max(1, parseInt(req.query.page || '1', 10));
    const limit = Math.min(100, Math.max(1, parseInt(req.query.limit || '20', 10)));
    const query = {};
    if (req.query.intensity) query.intensity = req.query.intensity;
    if (req.query.playerId) query.players = req.query.playerId;
    if (req.query.dateFrom || req.query.dateTo) {
      query.date = {};
      if (req.query.dateFrom) query.date.$gte = new Date(req.query.dateFrom);
      if (req.query.dateTo) query.date.$lte = new Date(req.query.dateTo);
    }
    if (req.query.q) {
      const q = req.query.q.trim();
      if (q.length) query.$text = { $search: q };
    }
    const result = await sessionService.list(query, { page, limit });
    return res.json({
      success: true,
      data: sessionView.renderCollection(result.data),
      meta: { page, limit, total: result.total, pages: Math.ceil(result.total / limit) }
    });
  } catch (err) { next(err); }
};