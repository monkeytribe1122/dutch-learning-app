export interface Word {
    id: string;
    english: string;
    lithuanian: string;
    exampleSentence: string;
    category?: string;
    level?: 'A1' | 'A2' | 'B1';
    audioUrl: string | null;
    userRecording: string | null;
    pronunciationScore: number | null;
    srsLevel: number; // Spaced Repetition System Level
    lastReviewed: Date | null;
}

export type AppRoute = 'home' | 'vocabulary' | 'chat' | 'listening' | 'grammar' | 'progress';
