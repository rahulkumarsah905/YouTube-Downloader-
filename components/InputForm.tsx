
import React from 'react';

interface InputFormProps {
  url: string;
  setUrl: (url: string) => void;
  handleSubmit: () => void;
  isLoading: boolean;
}

const InputForm: React.FC<InputFormProps> = ({ url, setUrl, handleSubmit, isLoading }) => {
  const onFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    handleSubmit();
  };

  return (
    <form onSubmit={onFormSubmit} className="flex flex-col sm:flex-row gap-3">
      <input
        type="text"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="Paste YouTube Video URL here..."
        className="flex-grow bg-gray-800 border border-gray-600 text-gray-200 rounded-lg px-4 py-3 focus:ring-2 focus:ring-red-500 focus:outline-none transition duration-200"
        disabled={isLoading}
      />
      <button
        type="submit"
        className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 rounded-lg flex items-center justify-center transition duration-200 disabled:bg-red-800 disabled:cursor-not-allowed"
        disabled={isLoading}
      >
        {isLoading ? 'Analyzing...' : 'Analyze'}
      </button>
    </form>
  );
};

export default InputForm;
