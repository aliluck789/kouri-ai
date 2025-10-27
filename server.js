// server.js - Simple Express proxy to DeepAI (for personal use)
// WARNING: This file contains your DeepAI API key embedded as requested.
// For production, consider using environment variables instead of hardcoding.
const express = require('express');
const fetch = require('node-fetch');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();
const upload = multer({ dest: 'uploads/' });

const PORT = process.env.PORT || 3000;
const DEEP_AI_KEY = "66ee75ca-89d7-4793-a627-83a272830007";

// Serve static frontend files
app.use(express.static(path.join(__dirname, '/')));

// API endpoint to accept image and forward to DeepAI
app.post('/api/enhance', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No file uploaded' });

    // Read the uploaded file
    const filePath = path.resolve(req.file.path);
    const fileStream = fs.createReadStream(filePath);

    // Build form data for DeepAI
    const FormData = require('form-data');
    const form = new FormData();
    form.append('image', fileStream);

    const response = await fetch('https://api.deepai.org/api/torch-srgan', {
      method: 'POST',
      headers: { 'api-key': DEEP_AI_KEY },
      body: form
    });

    const json = await response.json();

    // clean up uploaded file
    fs.unlink(filePath, (err) => { if (err) console.warn('Failed to delete temp file', err); });

    // Return DeepAI response directly
    return res.status(response.ok ? 200 : 500).json(json);
  } catch (err) {
    console.error('Proxy error', err);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// Fallback - serve index.html for SPA routing
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => console.log(`KOURI AI proxy running on http://localhost:${PORT}`));
