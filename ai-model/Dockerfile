# Use Node.js 18 as the base image
FROM node:18-alpine

# Set the working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production

# Install canvas dependencies
RUN apk add --no-cache build-base g++ cairo-dev pango-dev giflib-dev

# Copy the application code
COPY . .

# Expose port
EXPOSE 3001

# Start the application
CMD ["node", "server.js"]