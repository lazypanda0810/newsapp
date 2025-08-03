import React, { useState } from 'react';
import FakeNewsDetectionForm from './FakeNewsDetectionForm';
import ResultPage from './ResultPage';
import './App.css';

function App() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [showLoadingPage, setShowLoadingPage] = useState(false);

  const handleFormSubmit = async (formData) => {
    setLoading(true);
    setError(null);
    setResult(null);
    setShowResult(false);
    setShowLoadingPage(true);
    try {
      const response = await fetch('http://localhost:5000/api/check-news', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: formData.content })
      });
      let data = await response.json();
      setShowLoadingPage(false);
      if (!response.ok) throw new Error(data.error || 'Unknown error');

      // Normalize keys for consistent frontend usage
      if (data["headline or title"]) {
        data.headline = data["headline or title"];
        delete data["headline or title"];
      }
      if (typeof data.key_information === 'string') {
        try {
          data.key_information = JSON.parse(data.key_information);
        } catch {}
      }
      setResult(data);
      setShowResult(true);
    } catch (err) {
      setShowLoadingPage(false);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    setShowResult(false);
    setResult(null);
    setError(null);
  };

  if (showLoadingPage) {
    return (
      <div className="App min-h-screen flex flex-col justify-center items-center bg-gray-100">
        <div className="bg-white p-8 rounded shadow-lg flex flex-col items-center">
          <div className="loader mb-4" style={{ width: 48, height: 48, border: '6px solid #2563eb', borderTop: '6px solid #e0e7ef', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div>
          <h2 className="text-xl font-semibold text-blue-700">Analyzing your news...</h2>
          <p className="text-gray-600 mt-2">Please wait, your result will be shown soon.</p>
        </div>
        <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  if (showResult && result) {
    return <ResultPage result={result} onBack={handleBack} />;
  }

  return (
    <div className="App min-h-screen bg-gray-100">
      <header className="App-header">
        <h1 className="text-2xl font-bold mb-4">AI-Powered Fake News Detection</h1>
      </header>
      <main className="p-4">
        <FakeNewsDetectionForm onSubmit={handleFormSubmit} />
        {loading && <p className="mt-4 text-blue-600">Analyzing...</p>}
        {error && <p className="mt-4 text-red-600">{error}</p>}
      </main>
    </div>
  );
}

export default App;
