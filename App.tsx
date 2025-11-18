
import React, { useState, useCallback } from 'react';
import { VideoMetadata } from './types';
import { fetchVideoMetadata } from './services/geminiService';
import InputForm from './components/InputForm';
import VideoDetails from './components/VideoDetails';
import Loader from './components/Loader';
import ErrorMessage from './components/ErrorMessage';
import { YouTubeIcon } from './components/icons';

const App: React.FC = () => {
  const [url, setUrl] = useState<string>('');
  const [metadata, setMetadata] = useState<VideoMetadata | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = useCallback(async () => {
    if (!url.trim()) {
      setError('Please enter a YouTube video URL.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setMetadata(null);

    try {
      const data = await fetchVideoMetadata(url);
      setMetadata(data);
    } catch (err) {
      console.error(err);
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unknown error occurred while fetching video data.');
      }
    } finally {
      setIsLoading(false);
    }
  }, [url]);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-8">
          <div className="flex items-center justify-center gap-4 mb-2">
            <YouTubeIcon className="w-12 h-12 text-red-500" />
            <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              AI YouTube Metadata Analyzer
            </h1>
          </div>
          <p className="text-gray-400">
            Paste a YouTube link to get AI-powered insights and metadata.
          </p>
        </header>

        <main>
          <InputForm
            url={url}
            setUrl={setUrl}
            handleSubmit={handleSubmit}
            isLoading={isLoading}
          />

          <div className="mt-8">
            {isLoading && <Loader />}
            {error && <ErrorMessage message={error} />}
            {metadata && <VideoDetails metadata={metadata} />}
          </div>
        </main>
        
        <footer className="text-center mt-12 text-gray-500 text-sm">
            <p>Powered by Google Gemini</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
