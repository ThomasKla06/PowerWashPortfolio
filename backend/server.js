import express from 'express';
import fs from 'fs/promises';
import path from 'path';
import cors from 'cors';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const app = express();
app.use(cors());

app.get('/api/text', async (req, res) => {
  try {
    const filePath = path.join(__dirname, 'ProjectDesc.txt');
    const content = await fs.readFile(filePath, 'utf-8');
    
    res.json({ text: content });
  } catch (error) {
    console.error('Error reading file:', error);
    res.status(500).json({ error: 'Failed to read the text file.' });
  }
});

app.listen(3001, () => {
  console.log('Server listening on 3001');
});
