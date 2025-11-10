
export interface ChatMessage {
  id: string;
  role: 'user' | 'model' | 'error';
  text: string;
}
