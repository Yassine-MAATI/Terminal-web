FROM node:20-alpine

WORKDIR /app

# Install dependencies first for caching
COPY package*.json ./
RUN npm install

# Copy the rest of the code
COPY . .

# Expose the port your dev server uses
EXPOSE 3000

CMD ["npm", "run", "dev"]
