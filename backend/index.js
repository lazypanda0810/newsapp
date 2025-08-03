// Basic Express server for Fake News Detection App
const express = require('express');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Health check endpoint
app.get('/', (req, res) => {
  res.send('Fake News Detection API is running');
});

// Placeholder for Gemini API endpoint
app.post('/api/check-news', async (req, res) => {
  const { content } = req.body;
  if (!content || typeof content !== 'string') {
    return res.status(400).json({ error: 'Content is required.' });
  }

  const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
  if (!GEMINI_API_KEY) {
    return res.status(500).json({ error: 'Gemini API key not configured.' });
  }

  // Craft the prompt for Gemini
  const prompt = `Analyze the following news content and provide a structured JSON response with these fields:
  - verdict: Say clearly if it is Real or Fake (do not use Uncertain unless absolutely necessary)
  - confidence
  - reasoning
  - references (if any)
  - headline or title (if available)
  - summary (if possible)
  - key_information (such as people, places, events, sources, etc.)
  - impact (if any)
  - keywords (if possible)
  - disclaimer (if needed)
Content: """
${content}
"""`;

  try {
    const response = await axios.post(
      'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent',
      {
        contents: [{ parts: [{ text: prompt }] }]
      },
      {
        headers: {
          'Content-Type': 'application/json',
          'X-goog-api-key': GEMINI_API_KEY
        }
      }
    );

    // Parse Gemini's response
    let geminiText = response.data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    console.log('Gemini raw response:', geminiText);
    // Remove Markdown code block markers if present
    geminiText = geminiText.replace(/^```json\s*/i, '').replace(/^```/i, '').replace(/```\s*$/i, '');
    let result;
    try {
      result = JSON.parse(geminiText);
      // Always return a consistent format
      res.json({
        verdict: result.verdict || '',
        reasoning: result.reasoning || '',
        confidence: result.confidence || '',
        references: result.references || '',
        headline: result["headline or title"] || result.headline || result.title || '',
        summary: result.summary || '',
        key_information: result.key_information || '',
        impact: result.impact || '',
        keywords: result.keywords || '',
        disclaimer: result.disclaimer || ''
      });
    } catch (e) {
      console.error('Error parsing Gemini response as JSON:', e.message);
      // Try to extract a verdict, reasoning, and confidence from the text using regex
      const verdictMatch = geminiText.match(/verdict\s*[:\-]?\s*(Real|Fake|Uncertain)/i);
      const reasoningMatch = geminiText.match(/reasoning\s*[:\-]?\s*([\s\S]*?)(?:\n|$)/i);
      const confidenceMatch = geminiText.match(/confidence\s*[:\-]?\s*([\d.]+%?)/i);
      if (verdictMatch) {
        res.json({
          verdict: verdictMatch[1],
          reasoning: reasoningMatch ? reasoningMatch[1].trim() : '',
          confidence: confidenceMatch ? confidenceMatch[1] : '',
          references: '',
          headline: '',
          summary: '',
          key_information: '',
          impact: '',
          keywords: '',
          disclaimer: ''
        });
      } else {
        res.status(500).json({ error: 'The AI could not provide a structured result. Please try again or rephrase your input.' });
      }
    }
  } catch (error) {
    if (error.response) {
      // Handle Gemini API overload (503) gracefully
      if (error.response.status === 503 || (error.response.data && error.response.data.error && error.response.data.error.status === 'UNAVAILABLE')) {
        res.status(503).json({ error: 'The AI model is currently overloaded or your usage limit is reached. Please try again later.' });
      } else {
        console.error('Gemini API error:', error.response.status, error.response.data);
        res.status(500).json({ error: error.response.data || 'Failed to analyze content.' });
      }
    } else {
      console.error('Gemini API error:', error.message);
      res.status(500).json({ error: error.message || 'Failed to analyze content.' });
    }
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
