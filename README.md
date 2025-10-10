# Smart Waste Management & Recycling Awareness System

## Overview
This project addresses India's waste management challenges by providing a tech-driven solution that helps citizens segregate waste properly, tracks dustbin fill levels in real-time, and uses gamification to create awareness and reward responsible waste disposal.

## Features
1. Waste Segregation Guidance using AI/ML
2. Real-time Dustbin Monitoring
3. Gamification and Rewards System
4. Municipal Authority Dashboard

## Tech Stack
- Frontend: React.js with Vite
- Backend: Node.js with Express
- Database: MongoDB
- AI/ML: TensorFlow.js for waste classification
- IoT Simulation: WebSocket for real-time communication
- Mobile App: React Native (optional extension)

## Project Structure
```
smart-waste-management/
├── client/                 # Citizen web application frontend
├── server/                 # Backend API and services
├── ai-model/               # Machine learning model for waste classification
├── iot-simulator/          # IoT device simulator for bin monitoring
├── dashboard/              # Municipal authority dashboard
├── docs/                   # Documentation and reports
└── README.md
```

## Components

### 1. Citizen Web Application (client/)
- Waste classification using AI camera
- Real-time bin status monitoring
- Gamification and rewards system
- User profile and leaderboard

### 2. Backend Server (server/)
- RESTful API for all services
- User authentication and management
- Waste classification and tracking
- Gamification logic
- Database integration with MongoDB

### 3. AI Waste Classification Model (ai-model/)
- TensorFlow.js model for waste type identification
- API endpoint for image classification

### 4. IoT Bin Monitoring Simulator (iot-simulator/)
- Simulates real-time bin fill level data
- WebSocket communication with backend

### 5. Municipal Dashboard (dashboard/)
- Bin management and monitoring
- Analytics and reporting
- User management
- System alerts and notifications

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB
- npm or yarn

### Installation

1. **Backend Server**
```bash
cd server
npm install
# Create a .env file with your MongoDB URI and JWT secret
npm start
```

2. **Citizen Web Application**
```bash
cd client
npm install
npm run dev
```

3. **AI Model Service**
```bash
cd ai-model
npm install
npm start
```

4. **IoT Simulator**
```bash
cd iot-simulator
npm install
npm start
```

5. **Municipal Dashboard**
```bash
cd dashboard
npm install
npm run dev
```

## API Endpoints

### User Management
- `POST /api/users/register` - Register new user
- `POST /api/users/login` - User login
- `GET /api/users/profile` - Get user profile

### Bin Management
- `GET /api/bins` - Get all bins
- `GET /api/bins/:id` - Get specific bin
- `POST /api/bins` - Create new bin
- `PATCH /api/bins/:id/level` - Update bin fill level
- `PATCH /api/bins/:id/empty` - Mark bin as emptied

### Waste Classification
- `POST /api/waste/classify` - Classify waste from image
- `GET /api/waste/history/:userId` - Get user's waste classification history

### Gamification
- `GET /api/gamification/leaderboard` - Get user leaderboard
- `GET /api/gamification/rank/:userId` - Get user rank
- `GET /api/gamification/badges` - Get all badges
- `GET /api/gamification/badges/:userId` - Get user's badges
- `POST /api/gamification/checkBadges/:userId` - Check and award badges

## Real-time Communication
The system uses Socket.IO for real-time updates:
- Bin status updates
- System alerts
- User notifications

## Deployment
For production deployment:
1. Set up MongoDB database
2. Configure environment variables
3. Deploy backend server
4. Deploy frontend applications
5. Set up reverse proxy (nginx, Apache)
6. Configure SSL certificates

## Future Enhancements
1. Mobile app development with React Native
2. Integration with actual IoT sensors
3. Advanced AI models for better classification
4. Route optimization for garbage trucks
5. Community features and social sharing
6. Multilingual support

## Contributing
1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a pull request

## License
This project is licensed under the MIT License.

## Contact
For questions or support, please open an issue on the repository.