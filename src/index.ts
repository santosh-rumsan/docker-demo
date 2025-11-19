import express, { Request, Response } from 'express';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const FILE_PATH = process.env.FILE_PATH || '/data/message.txt';

// API endpoint to serve text from file
app.get('/', async (req: Request, res: Response) => {
  try {
    // Check if file exists
    if (!fs.existsSync(FILE_PATH)) {
      return res.status(404).json({
        error: 'File not found',
        path: FILE_PATH
      });
    }

    // Read file content
    const content = await fs.promises.readFile(FILE_PATH, 'utf-8');
    
    res.json({
      message: content,
      source: FILE_PATH
    });
  } catch (error) {
    console.error('Error reading file:', error);
    res.status(500).json({
      error: 'Failed to read file',
      details: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// Health check endpoint
app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'ok' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Reading file from: ${FILE_PATH}`);
});
