const request = require('supertest');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
let mongod;
let app;

beforeAll(async () => {
  mongod = await MongoMemoryServer.create();
  const uri = mongod.getUri();
  process.env.MONGO_URI = uri;
  app = require('../src/app');
  await mongoose.connect(uri);
});

afterAll(async () => {
  await mongoose.disconnect();
  if (mongod) await mongod.stop();
});

test('POST /api/v1/sessions returns 401 when x-user-id missing', async () => {
  const res = await request(app)
    .post('/api/v1/sessions')
    .send({
      title: 'Test Session',
      date: new Date().toISOString(),
      durationMinutes: 30
    });
  expect(res.status).toBe(401);
  expect(res.body.success).toBe(false);
});

test('POST /api/v1/sessions creates session with valid header and payload', async () => {
  const res = await request(app)
    .post('/api/v1/sessions')
    .set('x-user-id', 'user-1')
    .send({
      title: 'Morning Training',
      date: new Date().toISOString(),
      durationMinutes: 45
    });
  expect(res.status).toBe(201);
  expect(res.body.success).toBe(true);
  expect(res.body.data.title).toBe('Morning Training');
});