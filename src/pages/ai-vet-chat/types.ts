export type ChatSender = 'user' | 'ai' | 'vet' | 'system';
export type ChatMessageType = 'text' | 'image' | 'diagnosis';

export interface DiagnosisData {
  animalType: string;
  condition: string;
  confidence: number;
  severity: 'Low' | 'Medium' | 'High';
  explanation: string;
  recommendation: string;
}

export interface ChatMessage {
  id: string;
  sender: ChatSender;
  type: ChatMessageType;
  text?: string;
  imageUrl?: string;
  diagnosis?: DiagnosisData;
}
