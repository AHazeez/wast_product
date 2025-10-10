const request = require('supertest');
const app = require('../server').app;

describe('API Tests', () => {
  describe('GET /', () => {
    it('should return welcome message', async () => {
      const res = await request(app)
        .get('/')
        .expect(200);
      
      expect(res.body.message).toBe('Smart Waste Management API');
    });
  });

  describe('GET /api/bins', () => {
    it('should return bins data', async () => {
      const res = await request(app)
        .get('/api/bins')
        .expect(200);
      
      expect(Array.isArray(res.body)).toBe(true);
    });
  });

  describe('POST /api/users/register', () => {
    it('should register a new user', async () => {
      const userData = {
        name: 'Test User',
        email: 'test@example.com',
        password: 'testpassword'
      };

      const res = await request(app)
        .post('/api/users/register')
        .send(userData)
        .expect(201);
      
      expect(res.body.user.name).toBe(userData.name);
      expect(res.body.user.email).toBe(userData.email);
      expect(res.body.token).toBeDefined();
    });
  });
});