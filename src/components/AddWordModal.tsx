'use client';

import { useState } from 'react';
import { Word } from '@/types';
import { X, Plus, Mic } from 'lucide-react';
import { saveWord } from '@/lib/storage';

interface AddWordModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: () => void;
}

export default function AddWordModal({ isOpen, onClose, onSave }: AddWordModalProps) {
    const [english, setEnglish] = useState('');
    const [lithuanian, setLithuanian] = useState('');
    const [example, setExample] = useState('');
    const [category, setCategory] = useState('General');

    if (!isOpen) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const newWord: Word = {
            id: Date.now().toString(),
            english,
            lithuanian,
            exampleSentence: example,
            category,
            level: 'A1', // Default to A1 for user added words
            audioUrl: null,
            userRecording: null,
            pronunciationScore: null,
            srsLevel: 0,
            lastReviewed: null,
        };

        saveWord(newWord);
        onSave();
        onClose();

        // Reset form
        setEnglish('');
        setLithuanian('');
        setExample('');
    };

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl w-full max-w-md p-6 animate-fade-in">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold">Add New Word</h2>
                    <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full">
                        <X size={24} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">English</label>
                        <input
                            required
                            type="text"
                            value={english}
                            onChange={(e) => setEnglish(e.target.value)}
                            className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
                            placeholder="e.g. Apple"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Lithuanian</label>
                        <input
                            required
                            type="text"
                            value={lithuanian}
                            onChange={(e) => setLithuanian(e.target.value)}
                            className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
                            placeholder="e.g. Obuolys"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Example Sentence</label>
                        <input
                            type="text"
                            value={example}
                            onChange={(e) => setExample(e.target.value)}
                            className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
                            placeholder="e.g. I eat an apple."
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                        <select
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 bg-white"
                        >
                            <option value="General">General</option>
                            <option value="Greetings">Greetings</option>
                            <option value="Food & Shopping">Food & Shopping</option>
                            <option value="Travel">Travel</option>
                            <option value="Health">Health</option>
                            <option value="Family">Family</option>
                            <option value="Work & Hobbies">Work & Hobbies</option>
                        </select>
                    </div>

                    <div className="pt-2">
                        <button
                            type="button"
                            className="w-full p-3 border-2 border-dashed border-gray-300 rounded-xl text-gray-500 flex items-center justify-center gap-2 hover:border-green-500 hover:text-green-500 transition-colors"
                        >
                            <Mic size={20} />
                            <span>Record Pronunciation (Coming Soon)</span>
                        </button>
                    </div>

                    <button
                        type="submit"
                        className="w-full py-4 bg-green-500 text-white rounded-xl font-bold text-lg hover:bg-green-600 transition-colors shadow-lg shadow-green-200 mt-4"
                    >
                        Save Word
                    </button>
                </form>
            </div>
        </div>
    );
}
