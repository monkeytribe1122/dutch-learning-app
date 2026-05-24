'use client';

import { useState, useEffect, useRef } from 'react';
import { getWords, updateWordProgress, getDueWordsCount } from '@/lib/storage';
import { Word } from '@/types';
import { Volume2, ChevronLeft, ChevronRight, Plus, Settings, Check, X, Mic, Clock } from 'lucide-react';
import AddWordModal from '@/components/AddWordModal';

type PracticeMode = 'flashcard' | 'write' | 'voice' | 'quiz';

export default function VocabularyPage() {
    const [words, setWords] = useState<Word[]>([]);
    const [filteredWords, setFilteredWords] = useState<Word[]>([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isFlipped, setIsFlipped] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [mode, setMode] = useState<PracticeMode>('flashcard');
    const [dueCount, setDueCount] = useState(0);

    // Filter states
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [selectedLevel, setSelectedLevel] = useState('All');

    // Practice states
    const [userAnswer, setUserAnswer] = useState('');
    const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);

    // Voice Mode State
    const [isRecording, setIsRecording] = useState(false);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [pronunciationResult, setPronunciationResult] = useState<{
        score: number;
        feedback: string;
        tips: string[];
    } | null>(null);
    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const chunksRef = useRef<Blob[]>([]);

    // ... (keep recording functions same as before) ...
    const startRecording = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            const mediaRecorder = new MediaRecorder(stream);
            mediaRecorderRef.current = mediaRecorder;
            chunksRef.current = [];

            mediaRecorder.ondataavailable = (e) => {
                if (e.data.size > 0) {
                    chunksRef.current.push(e.data);
                }
            };

            mediaRecorder.onstop = async () => {
                const audioBlob = new Blob(chunksRef.current, { type: 'audio/webm' });
                await analyzeAudio(audioBlob);
                stream.getTracks().forEach(track => track.stop());
            };

            mediaRecorder.start();
            setIsRecording(true);
            setFeedback(null);
            setPronunciationResult(null);
        } catch (err) {
            console.error('Error accessing microphone:', err);
            alert('Could not access microphone. Please ensure permissions are granted.');
        }
    };

    const stopRecording = () => {
        if (mediaRecorderRef.current && isRecording) {
            mediaRecorderRef.current.stop();
            setIsRecording(false);
            setIsAnalyzing(true);
        }
    };

    const analyzeAudio = async (audioBlob: Blob) => {
        try {
            // Convert blob to base64
            const reader = new FileReader();
            reader.readAsDataURL(audioBlob);
            reader.onloadend = async () => {
                const base64Audio = (reader.result as string).split(',')[1];

                const response = await fetch('/api/analyze-pronunciation', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        audio: base64Audio,
                        target: currentWord.english // Analyzing English pronunciation
                    }),
                });

                const result = await response.json();
                setPronunciationResult(result);
                setFeedback('correct'); // Show overlay
                setIsAnalyzing(false);

                // Update SRS if score is good
                if (result.score > 80) {
                    updateWordProgress(currentWord.id, true);
                    refreshData();
                } else {
                    updateWordProgress(currentWord.id, false);
                    refreshData();
                }
            };
        } catch (error) {
            console.error('Analysis failed:', error);
            setIsAnalyzing(false);
            alert('Failed to analyze audio. Please try again.');
        }
    };

    const loadWords = () => {
        const allWords = getWords();
        console.log('Loaded words:', allWords.length, allWords);
        setWords(allWords);
        filterWords(allWords, selectedCategory, selectedLevel);
        setDueCount(getDueWordsCount());
    };

    const refreshData = () => {
        // Just update counts without resetting view
        setDueCount(getDueWordsCount());
    };

    useEffect(() => {
        loadWords();
    }, []);

    const filterWords = (allWords: Word[], category: string, level: string) => {
        let filtered = allWords;
        if (category !== 'All') {
            filtered = filtered.filter(w => w.category === category);
        }
        if (level !== 'All') {
            filtered = filtered.filter(w => w.level === level);
        }
        setFilteredWords(filtered);
        setCurrentIndex(0);
        setIsFlipped(false);
        setFeedback(null);
        setUserAnswer('');
    };

    useEffect(() => {
        filterWords(words, selectedCategory, selectedLevel);
    }, [selectedCategory, selectedLevel]);

    const currentWord = filteredWords[currentIndex];

    const handleNext = () => {
        setIsFlipped(false);
        setFeedback(null);
        setUserAnswer('');
        setCurrentIndex((prev) => (prev + 1) % filteredWords.length);
    };

    const handlePrev = () => {
        setIsFlipped(false);
        setFeedback(null);
        setUserAnswer('');
        setCurrentIndex((prev) => (prev - 1 + filteredWords.length) % filteredWords.length);
    };

    const checkAnswer = () => {
        if (!currentWord) return;

        const isCorrect = userAnswer.toLowerCase().trim() === currentWord.lithuanian.toLowerCase().trim();
        setFeedback(isCorrect ? 'correct' : 'incorrect');

        updateWordProgress(currentWord.id, isCorrect);
        refreshData();
    };

    if (filteredWords.length === 0) {
        return (
            <main className="animate-fade-in pt-6">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="title">Vocabulary</h1>
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="p-2 bg-green-500 text-white rounded-full hover:bg-green-600 transition-colors"
                    >
                        <Plus size={24} />
                    </button>
                </div>
                <div className="text-center py-12 text-gray-500">
                    <p>No words found for this category/level.</p>
                    <button
                        onClick={() => { setSelectedCategory('All'); setSelectedLevel('All'); }}
                        className="mt-4 text-blue-500 underline"
                    >
                        Clear filters
                    </button>
                </div>
                <AddWordModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onSave={loadWords} />
            </main>
        );
    }

    return (
        <main className="animate-fade-in pt-6 pb-20">
            <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-3">
                    <h1 className="title">Vocabulary</h1>
                    {dueCount > 0 && (
                        <div className="flex items-center gap-1 px-3 py-1 bg-orange-100 text-orange-600 rounded-full text-xs font-bold animate-pulse">
                            <Clock size={14} />
                            <span>{dueCount} Due</span>
                        </div>
                    )}
                </div>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="p-2 bg-green-500 text-white rounded-full hover:bg-green-600 transition-colors shadow-lg shadow-green-200"
                >
                    <Plus size={24} />
                </button>
            </div>

            {/* Filters */}
            <div className="flex gap-2 overflow-x-auto pb-4 mb-2 no-scrollbar">
                <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm whitespace-nowrap"
                >
                    <option value="All">All Categories</option>
                    <option value="Greetings">Greetings</option>
                    <option value="Food & Shopping">Food & Shopping</option>
                    <option value="Travel">Travel</option>
                    <option value="Health">Health</option>
                    <option value="Family">Family</option>
                    <option value="Work & Hobbies">Work & Hobbies</option>
                </select>

                <select
                    value={selectedLevel}
                    onChange={(e) => setSelectedLevel(e.target.value)}
                    className="bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm whitespace-nowrap"
                >
                    <option value="All">All Levels</option>
                    <option value="A1">A1</option>
                    <option value="A2">A2</option>
                    <option value="B1">B1</option>
                </select>
            </div>

            {/* Mode Selector */}
            <div className="flex bg-gray-100 p-1 rounded-xl mb-6">
                {(['flashcard', 'write', 'voice', 'quiz'] as const).map((m) => (
                    <button
                        key={m}
                        onClick={() => setMode(m)}
                        className={`flex-1 py-2 text-sm font-medium rounded-lg capitalize transition-all ${mode === m ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'
                            }`}
                    >
                        {m}
                    </button>
                ))}
            </div>

            {/* Practice Area */}
            <div className="relative h-96">
                {mode === 'flashcard' && (
                    <div className="h-full perspective-1000">
                        <div
                            className={`relative w-full h-full transition-transform duration-500 transform-style-3d cursor-pointer ${isFlipped ? 'rotate-y-180' : ''}`}
                            onClick={() => setIsFlipped(!isFlipped)}
                            style={{ transformStyle: 'preserve-3d', transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
                        >
                            {/* Front */}
                            <div className="absolute w-full h-full backface-hidden bg-white border-2 border-gray-200 rounded-2xl flex flex-col items-center justify-center p-8 shadow-sm">
                                <span className="text-sm text-gray-400 uppercase tracking-wider mb-4">English</span>
                                <h2 className="text-4xl font-bold text-gray-800 mb-6 text-center">{currentWord.english}</h2>
                                <button
                                    className="p-3 rounded-full bg-blue-50 text-blue-500 hover:bg-blue-100 transition-colors"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                    }}
                                >
                                    <Volume2 size={24} />
                                </button>
                                <p className="mt-8 text-gray-400 text-sm">Tap to flip</p>
                            </div>

                            {/* Back */}
                            <div
                                className="absolute w-full h-full backface-hidden bg-blue-50 border-2 border-blue-200 rounded-2xl flex flex-col items-center justify-center p-8 shadow-sm"
                                style={{ transform: 'rotateY(180deg)', backfaceVisibility: 'hidden' }}
                            >
                                <span className="text-sm text-blue-400 uppercase tracking-wider mb-4">Lithuanian</span>
                                <h2 className="text-4xl font-bold text-blue-800 mb-4 text-center">{currentWord.lithuanian}</h2>
                                <div className="w-full h-px bg-blue-200 my-4"></div>
                                <p className="text-center text-blue-600 italic">"{currentWord.exampleSentence}"</p>
                            </div>
                        </div>
                    </div>
                )}

                {mode === 'write' && (
                    <div className="h-full bg-white border-2 border-gray-200 rounded-2xl p-8 flex flex-col items-center justify-center shadow-sm">
                        <span className="text-sm text-gray-400 uppercase tracking-wider mb-4">Translate to Lithuanian</span>
                        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">{currentWord.english}</h2>

                        <input
                            type="text"
                            value={userAnswer}
                            onChange={(e) => setUserAnswer(e.target.value)}
                            placeholder="Type translation..."
                            className={`w-full p-4 text-lg text-center border-2 rounded-xl mb-4 outline-none transition-colors ${feedback === 'correct' ? 'border-green-500 bg-green-50' :
                                feedback === 'incorrect' ? 'border-red-500 bg-red-50' :
                                    'border-gray-200 focus:border-blue-500'
                                }`}
                            disabled={feedback === 'correct'}
                        />

                        {!feedback ? (
                            <button
                                onClick={checkAnswer}
                                className="w-full py-3 bg-blue-500 text-white rounded-xl font-bold hover:bg-blue-600 transition-colors"
                            >
                                Check Answer
                            </button>
                        ) : (
                            <div className={`text-center animate-fade-in ${feedback === 'correct' ? 'text-green-600' : 'text-red-500'}`}>
                                {feedback === 'correct' ? (
                                    <div className="flex items-center justify-center gap-2 font-bold">
                                        <Check size={20} /> Correct!
                                    </div>
                                ) : (
                                    <div>
                                        <div className="flex items-center justify-center gap-2 font-bold mb-1">
                                            <X size={20} /> Incorrect
                                        </div>
                                        <p className="text-sm text-gray-600">Answer: {currentWord.lithuanian}</p>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                )}

                {mode === 'voice' && (
                    <div className="h-full bg-white border-2 border-gray-200 rounded-2xl p-8 flex flex-col items-center justify-center shadow-sm relative overflow-hidden">
                        <span className="text-sm text-gray-400 uppercase tracking-wider mb-4">Listen & Repeat</span>
                        <h2 className="text-3xl font-bold text-gray-800 mb-4 text-center">{currentWord.english}</h2>
                        <p className="text-xl text-blue-600 mb-8">{currentWord.lithuanian}</p>

                        {/* Analysis Result Overlay */}
                        {feedback && (
                            <div className="absolute inset-0 bg-white/95 z-10 flex flex-col items-center justify-center p-6 animate-fade-in">
                                <div className={`text-4xl font-bold mb-2 ${(pronunciationResult?.score || 0) > 80 ? 'text-green-500' :
                                    (pronunciationResult?.score || 0) > 50 ? 'text-yellow-500' : 'text-red-500'
                                    }`}>
                                    {pronunciationResult?.score}%
                                </div>
                                <p className="text-gray-600 text-center mb-4">{pronunciationResult?.feedback}</p>

                                {pronunciationResult?.tips && pronunciationResult.tips.length > 0 && (
                                    <div className="bg-blue-50 p-4 rounded-xl mb-6 w-full">
                                        <p className="text-xs font-bold text-blue-600 uppercase mb-2">Tips:</p>
                                        <ul className="text-sm text-blue-800 list-disc list-inside">
                                            {pronunciationResult.tips.map((tip, i) => (
                                                <li key={i}>{tip}</li>
                                            ))}
                                        </ul>
                                    </div>
                                )}

                                <button
                                    onClick={() => {
                                        setFeedback(null);
                                        setPronunciationResult(null);
                                    }}
                                    className="px-6 py-2 bg-gray-100 rounded-full font-bold hover:bg-gray-200"
                                >
                                    Try Again
                                </button>
                            </div>
                        )}

                        <div className="flex gap-6 items-center">
                            <button
                                onClick={() => {
                                    const utterance = new SpeechSynthesisUtterance(currentWord.english);
                                    utterance.lang = 'en-US';
                                    window.speechSynthesis.speak(utterance);
                                }}
                                className="p-6 rounded-full bg-blue-100 text-blue-600 hover:bg-blue-200 transition-colors shadow-sm"
                                title="Listen"
                            >
                                <Volume2 size={32} />
                            </button>

                            <button
                                onClick={isRecording ? stopRecording : startRecording}
                                className={`p-8 rounded-full transition-all shadow-lg ${isRecording
                                    ? 'bg-red-500 text-white animate-pulse scale-110'
                                    : isAnalyzing
                                        ? 'bg-gray-100 text-gray-400 cursor-wait'
                                        : 'bg-green-500 text-white hover:bg-green-600 hover:scale-105'
                                    }`}
                                disabled={isAnalyzing}
                                title={isRecording ? "Stop Recording" : "Start Recording"}
                            >
                                {isRecording ? <div className="w-8 h-8 bg-white rounded-sm" /> : <Mic size={32} />}
                            </button>
                        </div>

                        <p className="mt-8 text-gray-400 text-sm font-medium">
                            {isRecording ? "Listening..." : isAnalyzing ? "Analyzing..." : "Tap mic to speak"}
                        </p>
                    </div>
                )}

                {mode === 'quiz' && (
                    <div className="h-full bg-white border-2 border-gray-200 rounded-2xl p-6 flex flex-col justify-center shadow-sm">
                        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">{currentWord.english}</h2>
                        <div className="grid grid-cols-1 gap-3">
                            {[currentWord.lithuanian, 'Neteisingai', 'Kitas žodis', 'Nežinau']
                                .sort(() => Math.random() - 0.5)
                                .map((option, i) => (
                                    <button
                                        key={i}
                                        onClick={() => {
                                            if (option === currentWord.lithuanian) {
                                                setFeedback('correct');
                                            } else {
                                                setFeedback('incorrect');
                                            }
                                        }}
                                        className={`p-3 rounded-xl border-2 font-medium transition-all ${feedback === 'correct' && option === currentWord.lithuanian ? 'bg-green-100 border-green-500 text-green-700' :
                                            feedback === 'incorrect' && option !== currentWord.lithuanian ? 'opacity-50' :
                                                'border-gray-100 hover:border-blue-500 hover:bg-blue-50'
                                            }`}
                                    >
                                        {option}
                                    </button>
                                ))}
                        </div>
                    </div>
                )}
            </div>

            {/* Navigation Controls */}
            <div className="flex justify-between items-center mt-8 px-4">
                <button
                    onClick={handlePrev}
                    className="p-4 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors"
                >
                    <ChevronLeft size={24} />
                </button>

                <div className="text-gray-400 font-medium">
                    {currentIndex + 1} / {filteredWords.length}
                </div>

                <button
                    onClick={handleNext}
                    className="p-4 rounded-full bg-green-500 text-white hover:bg-green-600 transition-colors shadow-lg shadow-green-200"
                >
                    <ChevronRight size={24} />
                </button>
            </div>

            <AddWordModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onSave={loadWords} />
        </main>
    );
}
