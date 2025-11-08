import React, { useState } from 'react';
import UploadStep from './components/Upload/UploadStep'; // Imports your component
// We'll import the other steps here later
// import ReviewStep from './components/Review/ReviewStep';

import './App.css'; // Your main app styles

function App() {
  // We'll use state to manage the app's data and current step
  const [appData, setAppData] = useState(null);
  const [currentStep, setCurrentStep] = useState('upload'); // 'upload' or 'review'

  // This function is the "glue"
  // UploadStep will call this function when the API response is successful
  const handleUploadSuccess = (apiResult) => {
    console.log("Upload complete! API data received:", apiResult);
    setAppData(apiResult);    // Save the data from your backend
    setCurrentStep('review'); // Move to the next step
  };

  // This function would be for a "Start Over" button
  const handleReset = () => {
    setAppData(null);
    setCurrentStep('upload');
  };

  return (
    <div className="app-container p-8"> {/* Simple container */}
      {/* This is a simple "router".
        It shows the UploadStep by default.
        When currentStep changes to 'review', it will show something else.
      */}
      {currentStep === 'upload' && (
        <UploadStep onNext={handleUploadSuccess} />
      )}
      
      {currentStep === 'review' && (
        <div>
          {/* This is the placeholder for your NEXT component */}
          <h2 className="text-2xl font-bold mb-4">Review Results</h2>
          <p>Project: {appData.filename}</p>
          <pre className="bg-gray-100 p-4 rounded-lg overflow-auto">
            {JSON.stringify(appData.strategy, null, 2)}
          </pre>
          <button 
            onClick={handleReset} 
            className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Upload Another
          </button>
        </div>
      )}
    </div>
  );
}

export default App;