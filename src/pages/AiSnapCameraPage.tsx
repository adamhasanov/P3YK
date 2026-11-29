import { useEffect, useRef, useState } from 'react';
import type { ChangeEvent, KeyboardEvent } from 'react';
import { Paperclip, Send, X } from 'lucide-react';
import PageShell from '../components/PageShell';
import BackHeader from '../components/BackHeader';
import { vets } from '../data/mockData';
import type { Vet } from '../types';
import ChatBubble from './ai-vet-chat/ChatBubble';
import DiagnosisMessage from './ai-vet-chat/DiagnosisMessage';
import VetHandoffBanner from './ai-vet-chat/VetHandoffBanner';
import { AI_TEXT_REPLIES, DIAGNOSIS_POOL, VET_ACK_REPLIES } from './ai-vet-chat/mockChat';
import type { ChatMessage } from './ai-vet-chat/types';

let idCounter = 0;
const nextId = () => `msg-${++idCounter}`;

const HANDOFF_VET: Vet = vets.find((v) => v.available) ?? vets[0];

export default function AiSnapCameraPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: nextId(),
      sender: 'ai',
      type: 'text',
      text:
        "Hi, I'm your AI Vet Assistant. Send me a photo or describe your animal's symptoms and I'll help diagnose the issue.",
    },
  ]);
  const [input, setInput] = useState('');
  const [pendingImage, setPendingImage] = useState<string | null>(null);
  const [aiTyping, setAiTyping] = useState(false);
  const [activeVet, setActiveVet] = useState<Vet | null>(null);
  const [imageCount, setImageCount] = useState(0);
  const [aiReplyCount, setAiReplyCount] = useState(0);
  const [vetReplyCount, setVetReplyCount] = useState(0);

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
  }, [messages, aiTyping]);

  const pushMessage = (msg: Omit<ChatMessage, 'id'>) => {
    setMessages((prev) => [...prev, { ...msg, id: nextId() }]);
  };

  const startVetHandoff = (urgent: boolean) => {
    setTimeout(
      () => {
        pushMessage({ sender: 'system', type: 'text', text: `${HANDOFF_VET.name} has joined the chat` });
        setActiveVet(HANDOFF_VET);
        setTimeout(() => {
          pushMessage({
            sender: 'vet',
            type: 'text',
            text: urgent
              ? `Hi, I'm ${HANDOFF_VET.name}. I've reviewed the flagged case and I'm looking into it right now — please keep the animal isolated and away from the rest of the herd.`
              : `Hi, I'm ${HANDOFF_VET.name}. I saw the case you flagged — go ahead and tell me more about what you're seeing.`,
          });
        }, 900);
      },
      urgent ? 600 : 900
    );
  };

  const handleTalkToVet = () => {
    pushMessage({ sender: 'system', type: 'text', text: 'Connecting you to an available vet…' });
    startVetHandoff(false);
  };

  const runDiagnosis = () => {
    const diagnosis = DIAGNOSIS_POOL[imageCount % DIAGNOSIS_POOL.length];
    setImageCount((c) => c + 1);
    setAiTyping(true);
    setTimeout(() => {
      setAiTyping(false);
      pushMessage({ sender: 'ai', type: 'diagnosis', diagnosis });

      if (diagnosis.severity === 'High') {
        setTimeout(() => {
          pushMessage({
            sender: 'ai',
            type: 'text',
            text:
              "⚠️ This looks serious and may be life-threatening. I'm connecting you with an available veterinarian now.",
          });
          startVetHandoff(true);
        }, 700);
      }
    }, 1600);
  };

  const runAiTextReply = () => {
    setAiTyping(true);
    setTimeout(() => {
      setAiTyping(false);
      pushMessage({ sender: 'ai', type: 'text', text: AI_TEXT_REPLIES[aiReplyCount % AI_TEXT_REPLIES.length] });
      setAiReplyCount((c) => c + 1);
    }, 1100);
  };

  const runVetReply = () => {
    setTimeout(() => {
      pushMessage({ sender: 'vet', type: 'text', text: VET_ACK_REPLIES[vetReplyCount % VET_ACK_REPLIES.length] });
      setVetReplyCount((c) => c + 1);
    }, 1100);
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPendingImage(URL.createObjectURL(file));
    e.target.value = '';
  };

  const handleSend = () => {
    const text = input.trim();
    if (!text && !pendingImage) return;

    const hadImage = !!pendingImage;
    pushMessage({
      sender: 'user',
      type: hadImage ? 'image' : 'text',
      text: text || undefined,
      imageUrl: pendingImage || undefined,
    });
    setInput('');
    setPendingImage(null);

    if (activeVet) {
      runVetReply();
    } else if (hadImage) {
      runDiagnosis();
    } else {
      runAiTextReply();
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') handleSend();
  };

  return (
    <PageShell>
      <BackHeader title="AI Vet Chat" />
      <VetHandoffBanner vet={activeVet} />

      <div className="px-4 flex flex-col gap-3 pb-44">
        {messages.map((msg) =>
          msg.type === 'diagnosis' && msg.diagnosis ? (
            <DiagnosisMessage
              key={msg.id}
              diagnosis={msg.diagnosis}
              showTalkToVet={msg.diagnosis.severity !== 'High' && !activeVet}
              onTalkToVet={handleTalkToVet}
            />
          ) : (
            <ChatBubble key={msg.id} message={msg} />
          )
        )}

        {aiTyping && (
          <div className="flex items-end gap-2 justify-start">
            <div className="w-7 h-7 rounded-full bg-[#1a1a1a] border border-[#2a2a2a] flex items-center justify-center shrink-0">
              <span className="w-2 h-2 rounded-full bg-[#FFD400] animate-pulse" />
            </div>
            <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl px-4 py-3 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#9ca3af] animate-bounce [animation-delay:-0.2s]" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#9ca3af] animate-bounce [animation-delay:-0.1s]" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#9ca3af] animate-bounce" />
            </div>
          </div>
        )}
      </div>

      <div className="fixed left-1/2 -translate-x-1/2 bottom-16 w-full max-w-[430px] px-4 z-30">
        {pendingImage && (
          <div className="mb-2 flex items-center gap-2 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-2 w-fit">
            <img src={pendingImage} alt="Attachment preview" className="w-10 h-10 rounded-lg object-cover" />
            <button
              onClick={() => setPendingImage(null)}
              className="text-[#9ca3af]"
              aria-label="Remove attached photo"
            >
              <X size={14} />
            </button>
          </div>
        )}
        <div className="flex items-center gap-2 bg-[#1a1a1a] border border-[#2a2a2a] rounded-full px-2 py-2">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#9ca3af] shrink-0"
            aria-label="Attach photo"
          >
            <Paperclip size={18} />
          </button>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={
              activeVet ? `Message ${activeVet.name.split(' ')[1]}…` : 'Describe symptoms or attach a photo…'
            }
            className="flex-1 bg-transparent text-white text-sm placeholder:text-[#6b7280] outline-none min-w-0"
          />
          <button
            onClick={handleSend}
            className="w-9 h-9 rounded-full bg-[#FFD400] flex items-center justify-center shrink-0"
            aria-label="Send message"
          >
            <Send size={16} className="text-black" />
          </button>
        </div>
      </div>
    </PageShell>
  );
}
