import React, { useState, useRef, useEffect, useCallback } from 'react';
import { ChatMessage } from '../types';
import Message from './Message';
import { SendIcon } from './Icons';
import { getChatbotResponse } from '../services/geminiService';

const quickStartPrompts = [
  '🍼 Come faccio a capire se il mio bambino è pronto per iniziare lo svezzamento?',
  '🔪 Come devo tagliare gli alimenti per evitare rischi di soffocamento?',
  '🍝 Cosa posso cucinare per tutta la famiglia con la filosofia #NoiMangiamoUguale?',
  '😬 Cosa fare se rifiuta il cibo o sputa tutto?',
];

const ChatInterface: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'initial',
      role: 'model',
      text: '👋 Ciao! Sono qui per accompagnarti nel viaggio dello svezzamento — passo dopo passo, con serenità e fiducia.\nChiedimi pure consigli su tagli sicuri, consistenze, ricette o piccoli dubbi quotidiani: insieme renderemo ogni pasto un momento felice. 🌿',
    },
  ]);
  const [userInput, setUserInput] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [hasChatStarted, setHasChatStarted] = useState<boolean>(false);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages]);

  const sendAndGetResponse = useCallback(async (messageText: string) => {
    if (!messageText || isLoading) return;

    setHasChatStarted(true);
    setIsLoading(true);

    const newUserMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: messageText,
    };
    setMessages((prev) => [...prev, newUserMessage]);

    try {
      const responseText = await getChatbotResponse(messageText);
      const newModelMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: responseText,
      };
      setMessages((prev) => [...prev, newModelMessage]);
    } catch (error) {
      const errorMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'error',
        text: 'Oops! Qualcosa è andato storto. Riprova.',
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  }, [isLoading]);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedInput = userInput.trim();
    if (trimmedInput) {
      sendAndGetResponse(trimmedInput);
      setUserInput('');
    }
  };

  const handlePromptClick = (prompt: string) => {
    sendAndGetResponse(prompt);
  };


  return (
    <div className="flex flex-col h-full bg-emerald-50">
      <div
        ref={chatContainerRef}
        className="flex-1 overflow-y-auto p-4 space-y-4"
      >
        {messages.map((msg) => (
          <Message key={msg.id} message={msg} />
        ))}
        {isLoading && (
          <div className="flex items-start space-x-3 p-3">
            <div className="flex-shrink-0 p-2 bg-emerald-100 rounded-full">
              <div className="h-6 w-6 text-emerald-600 animate-pulse">...</div>
            </div>
            <div className="bg-white rounded-lg p-4 max-w-lg shadow-sm">
                <div className="flex items-center space-x-2">
                    <div className="h-2 w-2 bg-emerald-300 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                    <div className="h-2 w-2 bg-emerald-300 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                    <div className="h-2 w-2 bg-emerald-300 rounded-full animate-bounce"></div>
                </div>
            </div>
          </div>
        )}
      </div>
      
      {!hasChatStarted && (
        <div className="px-4 pb-2 grid grid-cols-1 md:grid-cols-2 gap-2">
            {quickStartPrompts.map((prompt, index) => (
                <button
                    key={index}
                    onClick={() => handlePromptClick(prompt)}
                    disabled={isLoading}
                    className="bg-white border border-emerald-200 rounded-lg p-3 text-left text-sm text-emerald-800 hover:bg-emerald-100/70 transition-colors disabled:opacity-50"
                >
                    {prompt}
                </button>
            ))}
        </div>
      )}

      <div className="p-4 bg-white border-t border-gray-200">
        <form onSubmit={handleFormSubmit} className="flex items-center space-x-3">
          <input
            type="text"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            placeholder="Scrivi la tua domanda..."
            className="flex-1 p-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-emerald-500 transition"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !userInput.trim()}
            className="p-3 bg-emerald-600 text-white rounded-full hover:bg-emerald-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
          >
            <SendIcon className="h-6 w-6" />
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatInterface;
