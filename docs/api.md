# API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
Most API endpoints require authentication using JWT tokens. Include the token in the Authorization header:
```
Authorization: Bearer <token>
```

## User Management

### Register User
```
POST /users/register
```

**Request Body**:
```json
{
  "name": "string",
  "email": "string",
  "password": "string",
  "phone": "string (optional)",
  "address": "string (optional)"
}
```

**Response**:
```json
{
  "token": "string",
  "user": {
    "id": "string",
    "name": "string",
    "email": "string",
    "points": "number",
    "level": "number"
  }
}
```

### Login User
```
POST /users/login
```

**Request Body**:
```json
{
  "email": "string",
  "password": "string"
}
```

**Response**:
```json
{
  "token": "string",
  "user": {
    "id": "string",
    "name": "string",
    "email": "string",
    "points": "number",
    "level": "number"
  }
}
```

## Bin Management

### Get All Bins
```
GET /bins
```

**Response**:
```json
[
  {
    "_id": "string",
    "binId": "string",
    "location": {
      "coordinates": [number, number],
      "address": "string"
    },
    "capacity": "number",
    "currentLevel": "number",
    "wasteType": "string",
    "lastEmptied": "date",
    "status": "string"
  }
]
```

### Get Bin by ID
```
GET /bins/:id
```

**Response**:
```json
{
  "_id": "string",
  "binId": "string",
  "location": {
    "coordinates": [number, number],
    "address": "string"
  },
  "capacity": "number",
  "currentLevel": "number",
  "wasteType": "string",
  "lastEmptied": "date",
  "status": "string"
}
```

### Create New Bin
```
POST /bins
```

**Request Body**:
```json
{
  "binId": "string",
  "location": {
    "coordinates": [number, number],
    "address": "string"
  },
  "capacity": "number",
  "wasteType": "string"
}
```

**Response**:
```json
{
  "_id": "string",
  "binId": "string",
  "location": {
    "coordinates": [number, number],
    "address": "string"
  },
  "capacity": "number",
  "currentLevel": "number",
  "wasteType": "string",
  "lastEmptied": "date",
  "status": "string"
}
```

### Update Bin Level
```
PATCH /bins/:id/level
```

**Request Body**:
```json
{
  "level": "number"
}
```

**Response**:
```json
{
  "_id": "string",
  "binId": "string",
  "location": {
    "coordinates": [number, number],
    "address": "string"
  },
  "capacity": "number",
  "currentLevel": "number",
  "wasteType": "string",
  "lastEmptied": "date",
  "status": "string"
}
```

### Mark Bin as Emptied
```
PATCH /bins/:id/empty
```

**Response**:
```json
{
  "_id": "string",
  "binId": "string",
  "location": {
    "coordinates": [number, number],
    "address": "string"
  },
  "capacity": "number",
  "currentLevel": 0,
  "wasteType": "string",
  "lastEmptied": "date",
  "status": "string"
}
```

## Waste Classification

### Classify Waste
```
POST /waste/classify
```

**Request Body**:
```json
{
  "userId": "string",
  "binId": "string (optional)",
  "wasteType": "string",
  "imageUrl": "string (optional)",
  "confidence": "number (optional)",
  "weight": "number (optional)"
}
```

**Response**:
```json
{
  "_id": "string",
  "userId": "string",
  "binId": "string",
  "wasteType": "string",
  "imageUrl": "string",
  "confidence": "number",
  "weight": "number",
  "pointsEarned": "number",
  "verified": "boolean",
  "createdAt": "date",
  "updatedAt": "date"
}
```

### Get Waste History
```
GET /waste/history/:userId
```

**Response**:
```json
[
  {
    "_id": "string",
    "userId": "string",
    "binId": "string",
    "wasteType": "string",
    "imageUrl": "string",
    "confidence": "number",
    "weight": "number",
    "pointsEarned": "number",
    "verified": "boolean",
    "createdAt": "date",
    "updatedAt": "date"
  }
]
```

## Gamification

### Get Leaderboard
```
GET /gamification/leaderboard
```

**Response**:
```json
[
  {
    "rank": "number",
    "id": "string",
    "name": "string",
    "points": "number",
    "level": "number",
    "badges": "number"
  }
]
```

### Get User Rank
```
GET /gamification/rank/:userId
```

**Response**:
```json
{
  "rank": "number",
  "points": "number"
}
```

### Get All Badges
```
GET /gamification/badges
```

**Response**:
```json
[
  {
    "id": "string",
    "name": "string",
    "description": "string",
    "criteria": "object",
    "points": "number"
  }
]
```

### Get User Badges
```
GET /gamification/badges/:userId
```

**Response**:
```json
[
  {
    "id": "string",
    "name": "string",
    "description": "string",
    "criteria": "object",
    "points": "number",
    "earned": "boolean"
  }
]
```

### Check and Award Badges
```
POST /gamification/checkBadges/:userId
```

**Response**:
```json
{
  "newBadges": [
    {
      "id": "string",
      "name": "string",
      "description": "string",
      "criteria": "object",
      "points": "number"
    }
  ]
}
```