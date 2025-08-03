# AI-Powered Fake News Detection App

A full-stack web application that uses Google's Gemini AI to detect fake news articles. The app provides detailed analysis including verdict, confidence level, reasoning, and additional insights.

## Features

- **AI-Powered Analysis**: Uses Google Gemini API for advanced fake news detection
- **Structured Results**: Provides verdict, confidence, reasoning, and detailed analysis
- **Clean UI**: Modern, responsive design with loading states
- **Error Handling**: Robust error handling for API failures and edge cases
- **Real-time Analysis**: Fast processing with user-friendly feedback

## Tech Stack

### Backend
- Node.js with Express
- Google Gemini API integration
- CORS enabled for cross-origin requests
- Environment variable configuration

### Frontend
- React.js
- Modern CSS with responsive design
- Component-based architecture
- State management for UI flows

## Project Structure

```
newsapp/
├── backend/
│   ├── index.js          # Express server and API endpoints
│   ├── package.json      # Backend dependencies
│   └── .env             # Environment variables (not tracked)
├── frontend/
│   ├── src/
│   │   ├── App.js       # Main React component
│   │   ├── FakeNewsDetectionForm.js
│   │   ├── ResultPage.js
│   │   └── App.css      # Styling
│   ├── public/
│   └── package.json     # Frontend dependencies
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Google Gemini API key

### Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file and add your Gemini API key:
   ```
   GEMINI_API_KEY=your_api_key_here
   ```

4. Start the backend server:
   ```bash
   npm start
   ```
   The server will run on `http://localhost:5000`

### Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```
   The app will run on `http://localhost:3000`

## API Endpoints

### POST /api/check-news
Analyzes news content for authenticity.

**Request Body:**
```json
{
  "content": "Your news content here..."
}
```

**Response:**
```json
{
  "verdict": "Real|Fake",
  "confidence": "0.0-1.0",
  "reasoning": "Detailed explanation...",
  "references": "Supporting references",
  "headline": "Extracted or provided headline",
  "summary": "Content summary",
  "key_information": "Key people, places, events",
  "impact": "Potential impact analysis",
  "keywords": "Relevant keywords",
  "disclaimer": "Analysis disclaimer"
}
```

## Usage

1. Enter or paste news content into the text area
2. Click "Analyze News" to submit for analysis
3. Wait for the AI analysis (loading screen will appear)
4. Review the detailed results including verdict and reasoning
5. Use the "Analyze Another" button to check more content

## Features in Detail

- **Verdict Classification**: Clear Real/Fake determination
- **Confidence Scoring**: Numerical confidence in the analysis
- **Detailed Reasoning**: Explanation of why the content was classified
- **Metadata Extraction**: Headlines, summaries, and key information
- **Impact Assessment**: Potential consequences of the news
- **Keyword Analysis**: Relevant terms and topics identified

## Error Handling

The app handles various error scenarios:
- API rate limiting and overload
- Invalid or malformed responses
- Network connectivity issues
- Missing or invalid API keys
- Malformed user input

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the MIT License.

## Support

For issues, questions, or contributions, please open an issue on GitHub.
