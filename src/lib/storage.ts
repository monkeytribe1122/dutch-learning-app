import { Word } from '@/types';

const STORAGE_KEY = 'language-app-words-v4';

const INITIAL_WORDS: Word[] = [
    // Greetings & Basics
    { id: '1', english: 'Hello', lithuanian: 'Labas', exampleSentence: 'Hello, how are you?', category: 'Greetings', level: 'A1', audioUrl: null, userRecording: null, pronunciationScore: null, srsLevel: 0, lastReviewed: null },
    { id: '2', english: 'Good morning', lithuanian: 'Labas rytas', exampleSentence: 'Good morning, everyone!', category: 'Greetings', level: 'A1', audioUrl: null, userRecording: null, pronunciationScore: null, srsLevel: 0, lastReviewed: null },
    { id: '3', english: 'Good evening', lithuanian: 'Labas vakaras', exampleSentence: 'Good evening, nice to see you.', category: 'Greetings', level: 'A1', audioUrl: null, userRecording: null, pronunciationScore: null, srsLevel: 0, lastReviewed: null },
    { id: '4', english: 'Goodbye', lithuanian: 'Viso gero', exampleSentence: 'Goodbye, see you tomorrow!', category: 'Greetings', level: 'A1', audioUrl: null, userRecording: null, pronunciationScore: null, srsLevel: 0, lastReviewed: null },
    { id: '5', english: 'Thank you', lithuanian: 'Ačiū', exampleSentence: 'Thank you very much.', category: 'Greetings', level: 'A1', audioUrl: null, userRecording: null, pronunciationScore: null, srsLevel: 0, lastReviewed: null },
    { id: '6', english: 'Please', lithuanian: 'Prašau', exampleSentence: 'Please help me.', category: 'Greetings', level: 'A1', audioUrl: null, userRecording: null, pronunciationScore: null, srsLevel: 0, lastReviewed: null },
    { id: '7', english: 'Yes', lithuanian: 'Taip', exampleSentence: 'Yes, I understand.', category: 'Greetings', level: 'A1', audioUrl: null, userRecording: null, pronunciationScore: null, srsLevel: 0, lastReviewed: null },
    { id: '8', english: 'No', lithuanian: 'Ne', exampleSentence: 'No, thank you.', category: 'Greetings', level: 'A1', audioUrl: null, userRecording: null, pronunciationScore: null, srsLevel: 0, lastReviewed: null },
    { id: '9', english: 'Excuse me', lithuanian: 'Atsiprašau', exampleSentence: 'Excuse me, where is the bathroom?', category: 'Greetings', level: 'A1', audioUrl: null, userRecording: null, pronunciationScore: null, srsLevel: 0, lastReviewed: null },
    { id: '10', english: 'I don\'t understand', lithuanian: 'Aš nesuprantu', exampleSentence: 'Sorry, I don\'t understand.', category: 'Greetings', level: 'A1', audioUrl: null, userRecording: null, pronunciationScore: null, srsLevel: 0, lastReviewed: null },

    // Family & People
    { id: '11', english: 'Family', lithuanian: 'Šeima', exampleSentence: 'I have a big family.', category: 'Family', level: 'A1', audioUrl: null, userRecording: null, pronunciationScore: null, srsLevel: 0, lastReviewed: null },
    { id: '12', english: 'Mother', lithuanian: 'Mama', exampleSentence: 'My mother is kind.', category: 'Family', level: 'A1', audioUrl: null, userRecording: null, pronunciationScore: null, srsLevel: 0, lastReviewed: null },
    { id: '13', english: 'Father', lithuanian: 'Tėtis', exampleSentence: 'My father works hard.', category: 'Family', level: 'A1', audioUrl: null, userRecording: null, pronunciationScore: null, srsLevel: 0, lastReviewed: null },
    { id: '14', english: 'Brother', lithuanian: 'Brolis', exampleSentence: 'I have one brother.', category: 'Family', level: 'A1', audioUrl: null, userRecording: null, pronunciationScore: null, srsLevel: 0, lastReviewed: null },
    { id: '15', english: 'Sister', lithuanian: 'Sesė', exampleSentence: 'My sister is younger than me.', category: 'Family', level: 'A1', audioUrl: null, userRecording: null, pronunciationScore: null, srsLevel: 0, lastReviewed: null },
    { id: '16', english: 'Friend', lithuanian: 'Draugas', exampleSentence: 'He is my best friend.', category: 'Family', level: 'A1', audioUrl: null, userRecording: null, pronunciationScore: null, srsLevel: 0, lastReviewed: null },
    { id: '17', english: 'Man', lithuanian: 'Vyras', exampleSentence: 'The man is tall.', category: 'Family', level: 'A1', audioUrl: null, userRecording: null, pronunciationScore: null, srsLevel: 0, lastReviewed: null },
    { id: '18', english: 'Woman', lithuanian: 'Moteris', exampleSentence: 'The woman is reading.', category: 'Family', level: 'A1', audioUrl: null, userRecording: null, pronunciationScore: null, srsLevel: 0, lastReviewed: null },
    { id: '19', english: 'Child', lithuanian: 'Vaikas', exampleSentence: 'The child is playing.', category: 'Family', level: 'A1', audioUrl: null, userRecording: null, pronunciationScore: null, srsLevel: 0, lastReviewed: null },
    { id: '20', english: 'Name', lithuanian: 'Vardas', exampleSentence: 'My name is John.', category: 'Family', level: 'A1', audioUrl: null, userRecording: null, pronunciationScore: null, srsLevel: 0, lastReviewed: null },

    // Food & Drinks
    { id: '21', english: 'Water', lithuanian: 'Vanduo', exampleSentence: 'Can I have some water?', category: 'Food & Shopping', level: 'A1', audioUrl: null, userRecording: null, pronunciationScore: null, srsLevel: 0, lastReviewed: null },
    { id: '22', english: 'Food', lithuanian: 'Maistas', exampleSentence: 'The food is delicious.', category: 'Food & Shopping', level: 'A1', audioUrl: null, userRecording: null, pronunciationScore: null, srsLevel: 0, lastReviewed: null },
    { id: '23', english: 'Bread', lithuanian: 'Duona', exampleSentence: 'I eat bread for breakfast.', category: 'Food & Shopping', level: 'A1', audioUrl: null, userRecording: null, pronunciationScore: null, srsLevel: 0, lastReviewed: null },
    { id: '24', english: 'Coffee', lithuanian: 'Kava', exampleSentence: 'I drink coffee every morning.', category: 'Food & Shopping', level: 'A1', audioUrl: null, userRecording: null, pronunciationScore: null, srsLevel: 0, lastReviewed: null },
    { id: '25', english: 'Tea', lithuanian: 'Arbata', exampleSentence: 'Do you like tea?', category: 'Food & Shopping', level: 'A1', audioUrl: null, userRecording: null, pronunciationScore: null, srsLevel: 0, lastReviewed: null },
    { id: '26', english: 'Apple', lithuanian: 'Obuolys', exampleSentence: 'An apple a day keeps the doctor away.', category: 'Food & Shopping', level: 'A1', audioUrl: null, userRecording: null, pronunciationScore: null, srsLevel: 0, lastReviewed: null },
    { id: '27', english: 'Milk', lithuanian: 'Pienas', exampleSentence: 'I put milk in my coffee.', category: 'Food & Shopping', level: 'A1', audioUrl: null, userRecording: null, pronunciationScore: null, srsLevel: 0, lastReviewed: null },
    { id: '28', english: 'Restaurant', lithuanian: 'Restoranas', exampleSentence: 'Let\'s go to a restaurant.', category: 'Food & Shopping', level: 'A1', audioUrl: null, userRecording: null, pronunciationScore: null, srsLevel: 0, lastReviewed: null },
    { id: '29', english: 'Breakfast', lithuanian: 'Pusryčiai', exampleSentence: 'What do you want for breakfast?', category: 'Food & Shopping', level: 'A1', audioUrl: null, userRecording: null, pronunciationScore: null, srsLevel: 0, lastReviewed: null },
    { id: '30', english: 'Lunch', lithuanian: 'Pietūs', exampleSentence: 'I have lunch at 1 PM.', category: 'Food & Shopping', level: 'A1', audioUrl: null, userRecording: null, pronunciationScore: null, srsLevel: 0, lastReviewed: null },

    // Travel & Places
    { id: '31', english: 'Where', lithuanian: 'Kur', exampleSentence: 'Where is the hotel?', category: 'Travel', level: 'A1', audioUrl: null, userRecording: null, pronunciationScore: null, srsLevel: 0, lastReviewed: null },
    { id: '32', english: 'Street', lithuanian: 'Gatvė', exampleSentence: 'I live on this street.', category: 'Travel', level: 'A1', audioUrl: null, userRecording: null, pronunciationScore: null, srsLevel: 0, lastReviewed: null },
    { id: '33', english: 'Bus', lithuanian: 'Autobusas', exampleSentence: 'The bus is late.', category: 'Travel', level: 'A1', audioUrl: null, userRecording: null, pronunciationScore: null, srsLevel: 0, lastReviewed: null },
    { id: '34', english: 'Train', lithuanian: 'Traukinys', exampleSentence: 'I take the train to work.', category: 'Travel', level: 'A1', audioUrl: null, userRecording: null, pronunciationScore: null, srsLevel: 0, lastReviewed: null },
    { id: '35', english: 'Airport', lithuanian: 'Oro uostas', exampleSentence: 'We are going to the airport.', category: 'Travel', level: 'A1', audioUrl: null, userRecording: null, pronunciationScore: null, srsLevel: 0, lastReviewed: null },
    { id: '36', english: 'Ticket', lithuanian: 'Bilietas', exampleSentence: 'One ticket, please.', category: 'Travel', level: 'A1', audioUrl: null, userRecording: null, pronunciationScore: null, srsLevel: 0, lastReviewed: null },
    { id: '37', english: 'Hotel', lithuanian: 'Viešbutis', exampleSentence: 'The hotel is very nice.', category: 'Travel', level: 'A1', audioUrl: null, userRecording: null, pronunciationScore: null, srsLevel: 0, lastReviewed: null },
    { id: '38', english: 'City', lithuanian: 'Miestas', exampleSentence: 'Vilnius is a beautiful city.', category: 'Travel', level: 'A1', audioUrl: null, userRecording: null, pronunciationScore: null, srsLevel: 0, lastReviewed: null },
    { id: '39', english: 'Map', lithuanian: 'Žemėlapis', exampleSentence: 'Do you have a map?', category: 'Travel', level: 'A1', audioUrl: null, userRecording: null, pronunciationScore: null, srsLevel: 0, lastReviewed: null },
    { id: '40', english: 'Left/Right', lithuanian: 'Kairė/Dešinė', exampleSentence: 'Turn left, then right.', category: 'Travel', level: 'A1', audioUrl: null, userRecording: null, pronunciationScore: null, srsLevel: 0, lastReviewed: null },

    // Work & Hobbies
    { id: '41', english: 'Work', lithuanian: 'Darbas', exampleSentence: 'I go to work every day.', category: 'Work & Hobbies', level: 'A1', audioUrl: null, userRecording: null, pronunciationScore: null, srsLevel: 0, lastReviewed: null },
    { id: '42', english: 'Student', lithuanian: 'Studentas', exampleSentence: 'I am a student.', category: 'Work & Hobbies', level: 'A1', audioUrl: null, userRecording: null, pronunciationScore: null, srsLevel: 0, lastReviewed: null },
    { id: '43', english: 'Book', lithuanian: 'Knyga', exampleSentence: 'I am reading a book.', category: 'Work & Hobbies', level: 'A1', audioUrl: null, userRecording: null, pronunciationScore: null, srsLevel: 0, lastReviewed: null },
    { id: '44', english: 'Music', lithuanian: 'Muzika', exampleSentence: 'I like listening to music.', category: 'Work & Hobbies', level: 'A1', audioUrl: null, userRecording: null, pronunciationScore: null, srsLevel: 0, lastReviewed: null },
    { id: '45', english: 'Sport', lithuanian: 'Sportas', exampleSentence: 'Do you play any sport?', category: 'Work & Hobbies', level: 'A1', audioUrl: null, userRecording: null, pronunciationScore: null, srsLevel: 0, lastReviewed: null },
    { id: '46', english: 'Computer', lithuanian: 'Kompiuteris', exampleSentence: 'My computer is new.', category: 'Work & Hobbies', level: 'A1', audioUrl: null, userRecording: null, pronunciationScore: null, srsLevel: 0, lastReviewed: null },
    { id: '47', english: 'Pen', lithuanian: 'Rašiklis', exampleSentence: 'Can I borrow a pen?', category: 'Work & Hobbies', level: 'A1', audioUrl: null, userRecording: null, pronunciationScore: null, srsLevel: 0, lastReviewed: null },
    { id: '48', english: 'Time', lithuanian: 'Laikas', exampleSentence: 'What time is it?', category: 'Work & Hobbies', level: 'A1', audioUrl: null, userRecording: null, pronunciationScore: null, srsLevel: 0, lastReviewed: null },
    { id: '49', english: 'Day', lithuanian: 'Diena', exampleSentence: 'Have a nice day!', category: 'Work & Hobbies', level: 'A1', audioUrl: null, userRecording: null, pronunciationScore: null, srsLevel: 0, lastReviewed: null },
    { id: '50', english: 'Money', lithuanian: 'Pinigai', exampleSentence: 'I need some money.', category: 'Work & Hobbies', level: 'A1', audioUrl: null, userRecording: null, pronunciationScore: null, srsLevel: 0, lastReviewed: null },

    // Health & Feelings
    { id: '51', english: 'Happy', lithuanian: 'Laimingas', exampleSentence: 'I am very happy.', category: 'Health', level: 'A1', audioUrl: null, userRecording: null, pronunciationScore: null, srsLevel: 0, lastReviewed: null },
    { id: '52', english: 'Sad', lithuanian: 'Liūdnas', exampleSentence: 'Why are you sad?', category: 'Health', level: 'A1', audioUrl: null, userRecording: null, pronunciationScore: null, srsLevel: 0, lastReviewed: null },
    { id: '53', english: 'Tired', lithuanian: 'Pavargęs', exampleSentence: 'I am tired after work.', category: 'Health', level: 'A1', audioUrl: null, userRecording: null, pronunciationScore: null, srsLevel: 0, lastReviewed: null },
    { id: '54', english: 'Sick', lithuanian: 'Sergantis', exampleSentence: 'I feel sick today.', category: 'Health', level: 'A1', audioUrl: null, userRecording: null, pronunciationScore: null, srsLevel: 0, lastReviewed: null },
    { id: '55', english: 'Doctor', lithuanian: 'Gydytojas', exampleSentence: 'I need to see a doctor.', category: 'Health', level: 'A1', audioUrl: null, userRecording: null, pronunciationScore: null, srsLevel: 0, lastReviewed: null },
    { id: '56', english: 'Hospital', lithuanian: 'Ligoninė', exampleSentence: 'The hospital is near here.', category: 'Health', level: 'A1', audioUrl: null, userRecording: null, pronunciationScore: null, srsLevel: 0, lastReviewed: null },
    { id: '57', english: 'Help', lithuanian: 'Pagalba', exampleSentence: 'I need help!', category: 'Health', level: 'A1', audioUrl: null, userRecording: null, pronunciationScore: null, srsLevel: 0, lastReviewed: null },
    { id: '58', english: 'Good', lithuanian: 'Geras', exampleSentence: 'This is very good.', category: 'Health', level: 'A1', audioUrl: null, userRecording: null, pronunciationScore: null, srsLevel: 0, lastReviewed: null },
    { id: '59', english: 'Bad', lithuanian: 'Blogas', exampleSentence: 'The weather is bad.', category: 'Health', level: 'A1', audioUrl: null, userRecording: null, pronunciationScore: null, srsLevel: 0, lastReviewed: null },
    { id: '60', english: 'Hot/Cold', lithuanian: 'Karšta/Šalta', exampleSentence: 'It is cold outside.', category: 'Health', level: 'A1', audioUrl: null, userRecording: null, pronunciationScore: null, srsLevel: 0, lastReviewed: null },
];

export const getWords = (): Word[] => {
    if (typeof window === 'undefined') return INITIAL_WORDS;

    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_WORDS));
        return INITIAL_WORDS;
    }

    try {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length === 0) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_WORDS));
            return INITIAL_WORDS;
        }
        // Convert date strings back to Date objects
        return parsed.map((w: any) => ({
            ...w,
            lastReviewed: w.lastReviewed ? new Date(w.lastReviewed) : null
        }));
    } catch (e) {
        console.error('Failed to parse words', e);
        return INITIAL_WORDS;
    }
};

export const saveWord = (word: Word) => {
    const words = getWords();
    const index = words.findIndex(w => w.id === word.id);

    if (index >= 0) {
        words[index] = word;
    } else {
        words.push(word);
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(words));
};

// SRS Logic
const getReviewInterval = (level: number): number => {
    switch (level) {
        case 1: return 1;
        case 2: return 3;
        case 3: return 7;
        case 4: return 14;
        default: return 30;
    }
};

export const updateWordProgress = (wordId: string, isCorrect: boolean) => {
    const words = getWords();
    const index = words.findIndex(w => w.id === wordId);

    if (index === -1) return;

    const word = words[index];
    let newLevel = word.srsLevel;

    if (isCorrect) {
        newLevel += 1;
    } else {
        newLevel = Math.max(1, newLevel - 1);
    }

    // Calculate next review date? 
    // Actually we just need to know WHEN it was last reviewed and what the level is.
    // But to sort by "Due", it helps to know.
    // For this simple app, we'll just update level and lastReviewed.

    words[index] = {
        ...word,
        srsLevel: newLevel,
        lastReviewed: new Date()
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(words));
};

export const getDueWordsCount = (): number => {
    const words = getWords();
    const now = new Date();

    return words.filter(w => {
        if (!w.lastReviewed) return true; // Never reviewed = Due

        const intervalDays = getReviewInterval(w.srsLevel);
        const nextReview = new Date(w.lastReviewed);
        nextReview.setDate(nextReview.getDate() + intervalDays);

        return now >= nextReview;
    }).length;
};

export interface Statistics {
    totalWords: number;
    learnedWords: number; // srsLevel > 1
    streakDays: number;
    weakestCategory: string;
    pronunciationAvg: number;
}

export const getStatistics = (): Statistics => {
    const words = getWords();

    // Learned words (level > 1 means successfully reviewed at least once)
    const learnedWords = words.filter(w => w.srsLevel > 1).length;

    // Weakest Category
    // Calculate average level per category
    const categoryStats: Record<string, { total: number, sumLevel: number }> = {};

    words.forEach(w => {
        const cat = w.category || 'General';
        if (!categoryStats[cat]) categoryStats[cat] = { total: 0, sumLevel: 0 };
        categoryStats[cat].total++;
        categoryStats[cat].sumLevel += w.srsLevel;
    });

    let weakestCategory = 'None';
    let minAvg = Infinity;

    Object.entries(categoryStats).forEach(([cat, stats]) => {
        const avg = stats.sumLevel / stats.total;
        if (avg < minAvg) {
            minAvg = avg;
            weakestCategory = cat;
        }
    });

    // Mock streak for now (would need daily login tracking)
    const streakDays = 3;

    // Mock pronunciation avg (would need to store history of scores)
    const pronunciationAvg = 72;

    return {
        totalWords: words.length,
        learnedWords,
        streakDays,
        weakestCategory,
        pronunciationAvg
    };
};
