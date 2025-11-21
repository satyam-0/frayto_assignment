const mongoose = require('mongoose');
const { Schema } = mongoose;

const SessionSchema = new Schema({
  title: { type: String, required: true, minlength: 5, maxlength: 100 },
  date: { type: Date, required: true },
  durationMinutes: { type: Number, required: true, min: 10, max: 240 },
  intensity: { type: String, enum: ['low','medium','high'], default: 'medium' },
  players: [{ type: String }],
  createdAt: { type: Date, default: () => new Date() },
  createdBy: { type: String, required: true }
}, { timestamps: true });

SessionSchema.index({ title: 'text' });
SessionSchema.index({ date: 1 });
SessionSchema.index({ intensity: 1 });

module.exports = mongoose.model('Session', SessionSchema);