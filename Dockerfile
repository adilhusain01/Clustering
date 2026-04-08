FROM node:18-alpine

WORKDIR /app

# Install PM2 globally
RUN npm install pm2 -g

# Copy dependencies
COPY package*.json ./
RUN npm install

# Copy application files
COPY . .

# Expose the API port
EXPOSE 8000

# Use pm2-runtime for Docker containers (keeps process in foreground)
# -i max runs it in cluster mode across all available container CPU cores
CMD ["pm2-runtime", "01-single-node/index.js", "-i", "max"]
