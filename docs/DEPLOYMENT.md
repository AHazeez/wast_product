# Deployment Guide

## Prerequisites
- Docker and Docker Compose installed
- Node.js (v14 or higher) for local development
- MongoDB for database (if not using Docker)

## Quick Start with Docker Compose

The easiest way to deploy the entire system is using Docker Compose:

```bash
# Clone the repository
git clone <repository-url>
cd smart-waste-management

# Start all services
docker-compose up -d

# Initialize the database with sample data (optional)
docker-compose exec server npm run init-db
```

This will start all services:
- MongoDB database on port 27017
- Backend API server on port 5000
- AI model service on port 3001
- IoT simulator (background service)
- Citizen web application on port 3000
- Municipal dashboard on port 3002

## Individual Service Deployment

### Backend Server
```bash
cd server
npm install
npm start
```

Environment variables:
- `MONGODB_URI`: MongoDB connection string
- `JWT_SECRET`: Secret for JWT token generation
- `PORT`: Port to run the server on (default: 5000)

### Citizen Web Application
```bash
cd client
npm install
npm run build
# Serve the build folder with any static server
```

For development:
```bash
npm run dev
```

### Municipal Dashboard
```bash
cd dashboard
npm install
npm run build
# Serve the build folder with any static server
```

For development:
```bash
npm run dev
```

### AI Model Service
```bash
cd ai-model
npm install
npm start
```

### IoT Simulator
```bash
cd iot-simulator
npm install
npm start
```

Environment variables:
- `BACKEND_URL`: URL of the backend server
- `UPDATE_INTERVAL`: Interval between sensor readings (ms)
- `BIN_COUNT`: Number of bins to simulate

## Production Deployment

### Using Docker Swarm
```bash
# Initialize Docker Swarm
docker swarm init

# Deploy the stack
docker stack deploy -c docker-compose.yml smartwaste
```

### Using Kubernetes
Create Kubernetes manifests for each service and deploy using:
```bash
kubectl apply -f kubernetes/
```

### Cloud Deployment

#### AWS Deployment
1. Create an ECS cluster
2. Create task definitions for each service
3. Create services for each component
4. Configure load balancers and networking

#### Google Cloud Deployment
1. Create a GKE cluster
2. Deploy using Kubernetes manifests
3. Configure Cloud Load Balancing

#### Azure Deployment
1. Create an AKS cluster
2. Deploy using Kubernetes manifests
3. Configure Azure Load Balancer

## Environment Configuration

### Development Environment
Create a `.env` file in the server directory:
```
MONGODB_URI=mongodb://localhost:27017/smartwaste
JWT_SECRET=development_secret
PORT=5000
```

### Production Environment
Use secure environment variables:
```
MONGODB_URI=mongodb://user:password@host:port/database
JWT_SECRET=your_secure_jwt_secret
NODE_ENV=production
```

## Database Setup

### MongoDB Configuration
1. Install MongoDB or use a cloud service (MongoDB Atlas)
2. Create a database named `smartwaste`
3. Create a user with read/write permissions

### Initial Data
Initialize the database with sample data:
```bash
cd server
npm run init-db
```

## SSL Configuration

For production deployment, configure SSL certificates:

### Using Let's Encrypt
1. Install Certbot
2. Obtain certificates for your domains
3. Configure your reverse proxy (nginx, Apache) to use SSL

### Using Cloud Provider SSL
Most cloud providers offer managed SSL certificates that can be easily configured.

## Monitoring and Logging

### Docker Logs
View logs for individual services:
```bash
docker-compose logs <service-name>
```

### Application Monitoring
Implement application monitoring using:
- Prometheus for metrics
- Grafana for dashboards
- ELK stack for log aggregation

## Backup and Recovery

### Database Backup
Regularly backup your MongoDB database:
```bash
mongodump --uri=<mongodb-uri> --out=/backup/location
```

### Disaster Recovery
1. Maintain regular backups
2. Test restore procedures
3. Implement replication for high availability

## Scaling

### Horizontal Scaling
- Use load balancers to distribute traffic
- Scale stateless services (API, frontend) horizontally
- Use database replication for MongoDB

### Vertical Scaling
- Increase resources (CPU, memory) for individual services
- Monitor performance and scale as needed

## Security Considerations

1. Use strong passwords and secrets
2. Implement proper authentication and authorization
3. Regularly update dependencies
4. Use HTTPS for all communications
5. Implement rate limiting and DDoS protection
6. Regularly audit logs for suspicious activity

## Troubleshooting

### Common Issues

1. **Services not starting**:
   - Check Docker logs: `docker-compose logs <service>`
   - Verify environment variables
   - Ensure ports are not already in use

2. **Database connection issues**:
   - Verify MongoDB is running
   - Check connection string in environment variables
   - Ensure network connectivity between services

3. **Frontend not loading**:
   - Check API server is running
   - Verify CORS configuration
   - Check browser console for errors

### Getting Help
If you encounter issues:
1. Check the logs for error messages
2. Verify all environment variables are set correctly
3. Ensure all services are running
4. Check network connectivity between services