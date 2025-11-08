import React, { useState } from 'react';
import { Upload, FileText, CheckCircle, AlertCircle, Loader } from 'lucide-react';
import { apiService } from '../../services/api';

export default function UploadStep({ onNext }) {
  const [file, setFile] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState(null);

  const handleFileChange = async (e) => {
    const uploadedFile = e.target.files[0];
    if (!uploadedFile) return;

    setFile(uploadedFile);
    setError(null);
    setIsProcessing(true);

    try {
      const result = await apiService.uploadFile(uploadedFile);
      
      // Pass real extracted data to next step
      onNext({
        projectId: result.project_id,
        fileName: result.filename,
        extractedData: result.extracted_data,
        strategy: result.strategy,
        processedAt: result.processed_at
      });
      
    } catch (err) {
      setError(err.message);
      setIsProcessing(false);
      setFile(null);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) {
      handleFileChange({ target: { files: [droppedFile] } });
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-2">Upload Your Project Brief</h1>
      <p className="text-gray-600 mb-8">
        Share your project requirements and our AI will analyze them in real-time
      </p>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6 flex items-center gap-3">
          <AlertCircle className="w-5 h-5 text-red-500" />
          <div>
            <p className="text-red-800 font-semibold">Upload Error</p>
            <p className="text-red-600 text-sm">{error}</p>
          </div>
        </div>
      )}

      <div
        className={`border-2 border-dashed rounded-lg p-12 text-center transition-all
          ${isProcessing ? 'border-blue-300 bg-blue-50' : 
            error ? 'border-red-300 bg-red-50' : 'border-gray-300 hover:border-gray-400'}`}
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDrop}
      >
        {isProcessing ? (
          <>
            <Loader className="w-16 h-16 mx-auto mb-4 text-blue-500 animate-spin" />
            <p className="text-lg font-semibold">{file?.name}</p>
            <p className="text-sm text-gray-600 mt-2">Processing with AI agents...</p>
            <div className="flex items-center justify-center gap-2 mt-4">
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse delay-75"></div>
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse delay-150"></div>
            </div>
          </>
        ) : (
          <>
            <Upload className="w-16 h-16 mx-auto mb-4 text-gray-400" />
            <p className="text-lg mb-2">Drag & drop your brief here</p>
            <p className="text-sm text-gray-500 mb-4">or</p>
            <label className="px-6 py-3 bg-blue-600 text-white rounded-lg cursor-pointer hover:bg-blue-700">
              Browse Files
              <input 
                type="file" 
                className="hidden" 
                onChange={handleFileChange} 
                accept=".pdf,.docx,.txt"
                disabled={isProcessing}
              />
            </label>
            <p className="text-xs text-gray-400 mt-4">Supports PDF, DOCX, TXT (max 10MB)</p>
          </>
        )}
      </div>
    </div>
  );
}