import { Bot, Stethoscope } from 'lucide-react';
import type { ChatMessage } from './types';

export default function ChatBubble({ message }: { message: ChatMessage }) {
  if (message.sender === 'system') {
    return (
      <div className="flex justify-center my-1">
        <span className="text-[10px] font-semibold uppercase tracking-wide text-[#9ca3af] bg-[#1a1a1a] border border-[#2a2a2a] rounded-full px-3 py-1 text-center">
          {message.text}
        </span>
      </div>
    );
  }

  const isUser = message.sender === 'user';
  const isVet = message.sender === 'vet';

  return (
    <div className={`flex items-end gap-2 ${isUser ? 'justify-end' : 'justify-start'}`}>
      {!isUser && (
        <div className="w-7 h-7 rounded-full bg-[#1a1a1a] border border-[#2a2a2a] flex items-center justify-center shrink-0">
          {isVet ? (
            <Stethoscope size={14} className="text-[#FFD400]" />
          ) : (
            <Bot size={14} className="text-[#FFD400]" />
          )}
        </div>
      )}
      <div
        className={`max-w-[76%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
          isUser
            ? 'bg-[#FFD400]/15 border border-[#FFD400]/30 text-white'
            : 'bg-[#1a1a1a] border border-[#2a2a2a] text-white'
        }`}
      >
        {message.imageUrl && (
          <img
            src={message.imageUrl}
            alt="Attached animal"
            className="w-full max-w-[220px] max-h-[220px] rounded-xl mb-2 object-cover"
          />
        )}
        {message.text && <p className="whitespace-pre-wrap">{message.text}</p>}
      </div>
    </div>
  );
}
