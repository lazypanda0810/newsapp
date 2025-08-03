<main className="p-4 w-full flex flex-col items-center"></main>
import './App.css';

export default function ResultPage({ result, onBack }) {
  // If result is a JSON string, parse it
  let displayResult = result;
  if (typeof result === 'string') {
    try {
      displayResult = JSON.parse(result);
    } catch {
      displayResult = { raw: result };
    }
  }

  // If Gemini returns { raw: ... } or error, show raw output
  if (displayResult.raw) {
    return (
      <div className="App min-h-screen bg-gradient-to-b from-blue-100 to-gray-100 flex flex-col justify-center items-center">
        <header className="App-header" style={{ background: '#1e40af', borderRadius: '0 0 2rem 2rem' }}>
          <h1 className="text-3xl font-bold mb-2 tracking-wide">AI Verdict</h1>
          <p className="text-lg mb-4 font-semibold">Fake News Detection Result</p>
        </header>
        <main className="p-4 w-full flex flex-col items-center">
          <div className="mt-8 p-6 bg-white rounded-2xl shadow-lg max-w-2xl w-full border border-blue-100">
            <div className="mb-2 text-red-600 font-bold">Sorry, the AI could not provide a structured verdict. Here is the raw response:</div>
            <pre className="bg-gray-100 p-2 mt-2 rounded text-xs overflow-x-auto">{displayResult.raw}</pre>
            <button className="mt-8 bg-blue-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-blue-800 transition-all shadow" onClick={onBack}>
              ← Back to Form
            </button>
          </div>
        </main>
      </div>
    );
  }

  // Show structured result
  return (
    <div className="App min-h-screen bg-gradient-to-b from-blue-100 to-gray-100 flex flex-col justify-center items-center">
      <header className="App-header" style={{ background: '#1e40af', borderRadius: '0 0 2rem 2rem' }}>
        <h1 className="text-3xl font-bold mb-2 tracking-wide">AI Verdict</h1>
        <p className="text-lg mb-4 font-semibold">Fake News Detection Result</p>
      </header>
      <main className="p-4 w-full flex flex-col items-center">
        <div className="mt-8 p-6 bg-white rounded-2xl shadow-lg max-w-2xl w-full border border-blue-100">
          {displayResult.verdict && (
            <p className="text-xl mb-2">
              <b>Verdict:</b>{' '}
              <span className={
                displayResult.verdict.toLowerCase().includes('fake') ? 'text-red-600' :
                displayResult.verdict.toLowerCase().includes('real') ? 'text-green-600' :
                'text-yellow-600'
              }>
                {displayResult.verdict.replace(/[^a-zA-Z ]/g, '').replace(/(verdict|:)/gi, '').trim()}
              </span>
            </p>
          )}
          {displayResult.confidence && <p className="mb-2"><b>Confidence:</b> <span className="font-semibold text-blue-700">{displayResult.confidence}</span></p>}
          {displayResult.reasoning && <div className="mb-2"><b>Reasoning:</b>
            <div className="bg-gray-50 border border-gray-200 rounded p-3 mt-1 text-gray-800 text-sm">{displayResult.reasoning}</div>
          </div>}
          {displayResult.references && Array.isArray(displayResult.references) && displayResult.references.length > 0 && (
            <div className="mb-2"><b>References:</b>
              <ul className="list-disc ml-6 text-blue-700">
                {displayResult.references.map((ref, i) => <li key={i}><a href={ref} target="_blank" rel="noopener noreferrer" className="underline hover:text-blue-900">{ref}</a></li>)}
              </ul>
            </div>
          )}
          {displayResult.headline && <div className="mb-2"><b>Headline:</b> {displayResult.headline}</div>}
          {displayResult.summary && <div className="mb-2"><b>Summary:</b> {displayResult.summary}</div>}
          {displayResult.key_information && (
            <div className="mb-2">
              <b>Key Information:</b>
              <pre className="bg-gray-50 border border-gray-200 rounded p-3 mt-1 text-gray-800 text-sm whitespace-pre-wrap">{typeof displayResult.key_information === 'string' ? displayResult.key_information : JSON.stringify(displayResult.key_information, null, 2)}</pre>
            </div>
          )}
          {displayResult.impact && <div className="mb-2"><b>Impact:</b> <span className="text-blue-800">{displayResult.impact}</span></div>}
          {displayResult.keywords && Array.isArray(displayResult.keywords) && (
            <div className="mb-2">
              <b>Keywords:</b> {displayResult.keywords.map((k, i) => <span key={i} className="inline-block bg-blue-100 text-blue-800 rounded px-2 py-1 text-xs mr-1 mb-1">{k}</span>)}
            </div>
          )}
          {displayResult.disclaimer && <div className="mb-2"><b className="text-red-600">Disclaimer:</b> <span className="italic text-gray-600">{displayResult.disclaimer}</span></div>}
          <button className="mt-8 bg-blue-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-blue-800 transition-all shadow" onClick={onBack}>
            ← Back to Form
          </button>
        </div>
      </main>
    </div>
  );
}
