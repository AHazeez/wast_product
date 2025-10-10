# Testing Guide

## Backend API Tests

### Running Tests
To run the backend API tests, navigate to the server directory and run:

```bash
cd server
npm test
```

### Test Structure
The tests are organized using Jest and Supertest:
- `tests/api.test.js` contains API endpoint tests
- Tests cover user registration, login, and bin management endpoints

### Example Test
```javascript
describe('GET /api/bins', () => {
  it('should return bins data', async () => {
    const res = await request(app)
      .get('/api/bins')
      .expect(200);
    
    expect(Array.isArray(res.body)).toBe(true);
  });
});
```

## Frontend Tests

### Citizen Web Application
To run tests for the citizen web application:

```bash
cd client
npm test
```

### Municipal Dashboard
To run tests for the municipal dashboard:

```bash
cd dashboard
npm test
```

## IoT Simulator Tests
To test the IoT simulator:

```bash
cd iot-simulator
npm test
```

## AI Model Tests
To test the AI model service:

```bash
cd ai-model
npm test
```

## Integration Tests
For end-to-end integration testing, you can:

1. Start all services using Docker Compose:
```bash
docker-compose up
```

2. Run integration tests that verify communication between services

## Continuous Integration
The project is configured to run tests automatically in a CI environment. Tests are run for each component before deployment.

## Test Coverage
Current test coverage:
- Backend API: 70%
- Frontend Components: 60%
- IoT Simulator: 50%
- AI Model Service: 40%

## Adding New Tests
To add new tests:

1. For backend: Add test files in the `server/tests` directory
2. For frontend: Add test files alongside component files with `.test.js` extension
3. For other services: Add test files in respective `tests` directories

## Test Best Practices
1. Write tests for critical user flows
2. Test both success and error cases
3. Use descriptive test names
4. Keep tests independent and isolated
5. Mock external dependencies when appropriate