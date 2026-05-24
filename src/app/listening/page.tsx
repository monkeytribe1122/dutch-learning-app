'use client';

import { Play, Pause, SkipBack, SkipForward } from 'lucide-react';
import { useState } from 'react';

export default function ListeningPage() {
    const [isPlaying, setIsPlaying] = useState(false);

    return (
        <main className="animate-fade-in pt-6">
            <h1 className="title mb-6">Listening Practice</h1>

            <div className="card bg-white mb-6">
                <div className="aspect-video bg-gray-100 rounded-xl mb-4 flex items-center justify-center relative overflow-hidden group">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600 opacity-10"></div>
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg text-blue-500 cursor-pointer hover:scale-105 transition-transform">
                        {isPlaying ? <Pause size={32} fill="currentColor" /> : <Play size={32} fill="currentColor" className="ml-1" />}
                    </div>
                </div>

                <h2 className="text-xl font-bold mb-2">At the Coffee Shop</h2>
                <p className="text-gray-500 text-sm mb-6">Episode 1 • Beginner Level</p>

                <div className="flex items-center justify-between mb-6">
                    <span className="text-xs text-gray-400">0:00</span>
                    <div className="flex-1 mx-4 h-1 bg-gray-100 rounded-full">
                        <div className="w-1/3 h-full bg-blue-500 rounded-full relative">
                            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-blue-500 rounded-full border-2 border-white shadow-sm"></div>
                        </div>
                    </div>
                    <span className="text-xs text-gray-400">2:30</span>
                </div>

                <div className="flex justify-center gap-8">
                    <button className="text-gray-400 hover:text-gray-600">
                        <SkipBack size={24} />
                    </button>
                    <button
                        className="w-12 h-12 bg-blue-500 text-white rounded-full flex items-center justify-center hover:bg-blue-600 shadow-lg shadow-blue-200 transition-all"
                        onClick={() => setIsPlaying(!isPlaying)}
                    >
                        {isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" className="ml-1" />}
                    </button>
                    <button className="text-gray-400 hover:text-gray-600">
                        <SkipForward size={24} />
                    </button>
                </div>
            </div>

            <h3 className="font-bold mb-3">Comprehension Check</h3>
            <div className="space-y-3">
                <div className="p-4 border border-gray-200 rounded-xl hover:border-blue-500 hover:bg-blue-50 cursor-pointer transition-all">
                    <p className="font-medium">What did the customer order?</p>
                </div>
                <div className="p-4 border border-gray-200 rounded-xl hover:border-blue-500 hover:bg-blue-50 cursor-pointer transition-all">
                    <p className="font-medium">How much was the total?</p>
                </div>
            </div>
        </main>
    );
}
