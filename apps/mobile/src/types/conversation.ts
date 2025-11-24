export type EmotionLabel =
  | 'Soothing'
  | 'Romantic'
  | 'Playful'
  | 'Mystic'
  | 'Empowered';

export type RoleplayMode =
  | 'Romantic'
  | 'Story adventure'
  | 'Therapist'
  | 'Roast me'
  | 'Companion'
  | 'Anime partner'
  | 'Fantasy quest'
  | 'Mystery detective'
  | 'Language learning'
  | 'Affirmations';

export interface ConversationTurn {
  id: string;
  userText: string;
  aiText: string;
  aiEmotion: EmotionLabel;
  audioUrl: string;
  timestamp: string;
}
