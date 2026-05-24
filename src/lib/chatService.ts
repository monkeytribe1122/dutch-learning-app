// import { Message } from '@/types';

const CHAT_STORAGE_KEY = 'language-app-chat-history';

export interface Message {
    id: number;
    role: 'user' | 'assistant' | 'system';
    text: string;
    type?: 'text' | 'story' | 'correction';
}

const MOCK_STORIES = [
    {
        text: "Here is a short story for you:\n\nAnna wakes up at 7 AM. She eats breakfast with her brother. They like to eat eggs and toast. After breakfast, Anna goes to school.\n\nQuestions:\n1. What time does Anna wake up?\n2. Who does she eat with?\n3. What do they like to eat?",
    },
    {
        text: "Here is a story about a dog:\n\nMax is a brown dog. He loves to run in the park. One day, he finds a big stick. He is very happy.\n\nQuestions:\n1. What color is Max?\n2. Where does he like to run?\n3. What does he find?",
    }
];

export const getChatHistory = (): Message[] => {
    if (typeof window === 'undefined') return [];
    const stored = localStorage.getItem(CHAT_STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
};

export const saveChatHistory = (messages: Message[]) => {
    if (typeof window === 'undefined') return;
    localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(messages));
};

export const clearChatHistory = () => {
    if (typeof window === 'undefined') return;
    localStorage.removeItem(CHAT_STORAGE_KEY);
};

export const generateAIResponse = async (userMessage: string, context: Message[]): Promise<Message> => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Simple keyword matching for demo purposes
    const lowerMsg = userMessage.toLowerCase();

    if (lowerMsg.includes('story')) {
        const story = MOCK_STORIES[Math.floor(Math.random() * MOCK_STORIES.length)];
        return {
            id: Date.now(),
            role: 'assistant',
            text: story.text,
            type: 'story'
        };
    }

    if (lowerMsg.includes('mistake') || lowerMsg.includes('correct')) {
        return {
            id: Date.now(),
            role: 'assistant',
            text: "I noticed a small mistake in your previous message. \n\nYou said: '" + userMessage + "'\nBetter: 'I would like to go...'\n\nExplanation: In English, we use 'would like' for polite requests.",
            type: 'correction'
        };
    }

    // Default conversational filler for A1/A2
    const responses = [
        "That is very interesting! What else do you do?",
        "I understand. Can you tell me more about that?",
        "Good job! How do you say that in Lithuanian?",
        "Nice! What are your plans for tomorrow?",
        "Do you like learning English? Why or why not?"
    ];

    return {
        id: Date.now(),
        role: 'assistant',
        text: responses[Math.floor(Math.random() * responses.length)],
        type: 'text'
    };
};
