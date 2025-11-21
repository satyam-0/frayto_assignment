const mongoose = require('mongoose');
require('dotenv').config();
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/sessions_db';
const Session = require('../src/models/session.model');

mongoose.connect(MONGO_URI).then(async ()=>{
  console.log('Connected, creating indexes...');
  await Session.syncIndexes();
  console.log('Indexes created');
  mongoose.disconnect();
}).catch(err => {
  console.error(err);
  process.exit(1);
});