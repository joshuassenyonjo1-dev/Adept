export type GameState = 'LOBBY' | 'MODE_SELECT' | 'COUNTDOWN' | 'ACTIVE_ROUND' | 'ROUND_OVER' | 'GAME_OVER' | 'LOADING_NEXT_ROUND';

export type GameMode = 
  | 'TRIVIA'
  | 'EMOJI_GUESS'
  | 'FILL_IN_THE_BLANKS'
  | 'WORD_COUNT'
  | 'TRUE_FALSE'
  | 'ORDER'
  | 'AUTOCOMPLETE'
  | 'ODD_ONE_OUT'
  | 'UNSCRAMBLE'
  | 'MIXED';

export type Category = 
  | 'ALL'
  | 'Old Testament' 
  | 'New Testament' 
  | 'Miracles' 
  | 'Prophets' 
  | 'Parables' 
  | 'Wisdom & Psalms'
  | 'People of the Bible';

export type Difficulty = 'easy' | 'medium' | 'hard';

export interface WordFlashEvent {
  id: string;
  word: string;
  x: number; // percentage 0 - 100
  y: number; // percentage 0 - 100
  startMs: number;
  durationMs: number;
  color?: string;
  size?: number;
}

export interface WordFlashData {
  targetWord: string;
  distractorWord: string;
  targetCount: number;
  distractorCount: number;
  events: WordFlashEvent[];
  durationSeconds: number;
}

export interface TriviaQuestion {
  id: string;
  question: string;
  acceptedAnswers: string[]; // List of valid answer strings (normalized)
  displayAnswer: string;     // Clean primary answer to display on screen
  category: Category;
  difficulty: Difficulty;
  verse?: string;            // Scripture reference (e.g. "Genesis 1:1")
  explanation?: string;      // Short interesting background fact
  mode?: GameMode;           // Game mode tag
  emojis?: string;           // Emojis for Emoji Guess mode
  wordFlashData?: WordFlashData; // Dynamic flash details for Word Count mode
  orderItems?: [string, string, string]; // 3 jumbled items for Order mode
  oddOneOutItems?: [string, string, string, string]; // 4 items for Odd One Out mode
  autocompleteCategory?: string; // Category clue displayed in Autocomplete and Unscramble modes
}

export interface RoundResult {
  question: TriviaQuestion;
  winner: {
    id: string;
    deviceName: string;
    timeTakenMs: number;
    answerText: string;
    score?: number;
    wins?: number;
  } | null;
  submissionsCount: number;
  timeElapsedMs: number;
}

export interface PlayerInfo {
  id: string;
  deviceName: string;
  score?: number;
  wins?: number;
  rank?: number;
  joinedAt?: number;
  lastActive?: number;
}

export interface RoomData {
  code: string;
  gamePin?: string;
  state: GameState;
  hostReady: boolean;
  gameMode?: GameMode;
  currentQuestion: TriviaQuestion | null;
  currentQuestionIndex: number;
  totalQuestions: number;
  questionStartTime: number | null;
  roundDurationSeconds: number;
  activePlayerCount: number;
  players: PlayerInfo[];
  leaderboard?: PlayerInfo[];
  scores?: Record<string, { deviceName: string; score: number; wins: number; lastWinAt?: number }>;
  lastResult: RoundResult | null;
  category: Category;
  difficulty: Difficulty;
  useAiQuestions: boolean;
  usedQuestionIds?: string[];
  currentSessionId?: string;
  countdown?: number | string | null;
  countdownEndsAt?: number | null;
  countdownDurationSeconds?: number;
  winnerNotice?: {
    winner: { id: string; deviceName: string; timeTakenMs: number; answerText: string; score?: number; wins?: number };
    question: TriviaQuestion;
  } | null;
}

// WebSocket Message Types
export type WSMessageType =
  | 'JOIN_ROOM'
  | 'HOST_READY'
  | 'START_COUNTDOWN'
  | 'START_ROUND'
  | 'SUBMIT_ANSWER'
  | 'ANSWER_RESULT'
  | 'ROUND_WINNER'
  | 'NEXT_ROUND'
  | 'RESET_GAME'
  | 'SET_GAME_MODE'
  | 'SKIP_TO_MODES'
  | 'UPDATE_DEVICE_NAME'
  | 'DISCONNECT'
  | 'ROOM_STATE'
  | 'PING'
  | 'PONG'
  | 'ERROR';

export interface WSMessage {
  type: WSMessageType;
  payload?: any;
  senderId?: string;
  roomId?: string;
}
