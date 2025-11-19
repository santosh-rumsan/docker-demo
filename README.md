# Docker Demo API

A simple TypeScript API application that serves text content from a file. The application is containerized with Docker and uses environment variables for configuration.

## Features

- Express.js API server
- TypeScript
- Reads text from a configurable file path
- Docker containerization with multi-stage build
- Docker Compose with volume mounting

## API Endpoints

- `GET /api/message` - Returns the content of the text file
- `GET /health` - Health check endpoint

## Setup

### Local Development

1. Install dependencies:
   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env` and configure:
   ```bash
   cp .env.example .env
   ```

3. Create a text file at the path specified in `.env` (default: `./data/message.txt`)

4. Run in development mode:
   ```bash
   npm run dev
   ```

### Docker

1. Build and run with Docker Compose:
   ```bash
   docker-compose up --build
   ```

2. The API will be available at `http://localhost:3000`

3. Edit the text file in `./data/message.txt` to change the response

## Environment Variables

- `FILE_PATH` - Path to the text file to serve (default: `/data/message.txt`)
- `PORT` - Server port (default: `3000`)

## Volume Mounting

The `./data` directory is mounted to `/data` in the container, allowing you to easily update the text file without rebuilding the image.

## Testing

```bash
# Health check
curl http://localhost:3000/health

# Get message
curl http://localhost:3000/api/message
```

## Project Structure

```
.
├── Dockerfile
├── docker-compose.yml
├── package.json
├── tsconfig.json
├── .env
├── .env.example
├── src/
│   └── index.ts
└── data/
    └── message.txt
```
# docker-demo
