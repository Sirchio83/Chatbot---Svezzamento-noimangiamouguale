
import React from 'react';
import ChatInterface from './components/ChatInterface';
import { BotIcon } from './components/Icons';

const App: React.FC = () => {
  return (
    <div className="flex flex-col h-screen font-sans">
      <header className="bg-white shadow-md p-4 flex items-center space-x-4">
        <div className="p-2 bg-emerald-100 rounded-full">
          <BotIcon className="h-8 w-8 text-emerald-600" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-emerald-800">Svezzamento Sereno Chatbot</h1>
          <p className="text-sm text-gray-600">Il tuo assistente digitale per un'alimentazione sicura e felice.</p>
        </div>
      </header>
      <main className="flex-1 overflow-hidden">
        <ChatInterface />
      </main>
    </div>
  );
};

export default App;
