
import React from 'react';
import { ChatMessage } from '../types';
import { BotIcon } from './Icons';

interface MessageProps {
  message: ChatMessage;
}

// Simple markdown to HTML converter for bold text
const formatText = (text: string) => {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    }
    return part.split('\n').map((line, lineIndex) => (
        <React.Fragment key={`${index}-${lineIndex}`}>
            {line}
            {lineIndex < part.split('\n').length - 1 && <br />}
        </React.Fragment>
    ));
  });
};

const Message: React.FC<MessageProps> = ({ message }) => {
  const isModel = message.role === 'model';
  const isError = message.role === 'error';

  if (isModel) {
    return (
      <div className="flex items-start space-x-3 p-3">
        <div className="flex-shrink-0 p-2 bg-emerald-100 rounded-full">
          <BotIcon className="h-6 w-6 text-emerald-600" />
        </div>
        <div className="bg-white rounded-lg p-4 max-w-lg shadow-sm">
          <p className="text-gray-800 whitespace-pre-wrap">{formatText(message.text)}</p>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
        <div className="flex items-start space-x-3 p-3">
            <div className="flex-shrink-0 p-2 bg-red-100 rounded-full">
                <BotIcon className="h-6 w-6 text-red-600" />
            </div>
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 max-w-lg shadow-sm">
                <p className="text-red-800 whitespace-pre-wrap">{message.text}</p>
            </div>
        </div>
    );
  }

  return (
    <div className="flex justify-end p-3">
      <div className="bg-emerald-600 text-white rounded-lg p-4 max-w-lg shadow-sm">
        <p className="whitespace-pre-wrap">{message.text}</p>
      </div>
    </div>
  );
};

export default Message;
