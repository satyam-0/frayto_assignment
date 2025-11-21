const Session = require('../models/session.model');

exports.create = async (payload) => {
  return await Session.create(payload);
};

exports.list = async (query, options) => {
  const { page = 1, limit = 20 } = options;
  const skip = (page - 1) * limit;
  const [total, data] = await Promise.all([
    Session.countDocuments(query),
    Session.find(query).sort({ date: -1 }).skip(skip).limit(limit)
  ]);
  return { total, data };
};