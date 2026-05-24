'use client';

import { useState, useEffect, useRef } from 'react';
import { Send, Mic, RotateCcw, BookOpen, AlertCircle, Trash2 } from 'lucide-react';
import { Message, getChatHistory, saveChatHistory, clearChatHistory, generateAIResponse } from '@/lib/chatService';

export default function ChatPage() {
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const history = getChatHistory();
        if (history.length > 0) {
            setMessages(history);
        } else {
            setMessages([{
                id: Date.now(),
                role: 'assistant',
                text: 'Hello! I am your English tutor. How are you today? (Labas! Aš tavo anglų kalbos mokytojas. Kaip tau sekasi?)'
            }]);
        }
    }, []);

    useEffect(() => {
        if (messages.length > 0) {
            saveChatHistory(messages);
            scrollToBottom();
        }
    }, [messages]);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    const handleSend = async () => {
        if (!input.trim()) return;

        const userMsg: Message = { id: Date.now(), role: 'user', text: input };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setIsTyping(true);

        try {
            const response = await generateAIResponse(input, messages);
            setMessages(prev => [...prev, response]);
        } catch (error) {
            console.error('Error generating response:', error);
        } finally {
            setIsTyping(false);
        }
    };

    const handleQuickAction = async (action: 'story' | 'mistakes') => {
        let prompt = '';
        if (action === 'story') prompt = 'Give me a story';
        if (action === 'mistakes') prompt = 'Explain my mistakes'; // In a real app, we'd send context

        const userMsg: Message = { id: Date.now(), role: 'user', text: prompt };
        setMessages(prev => [...prev, userMsg]);
        setIsTyping(true);

        try {
            const response = await generateAIResponse(prompt, messages);
            setMessages(prev => [...prev, response]);
        } finally {
            setIsTyping(false);
        }
    };

    const handleReset = () => {
        if (confirm('Are you sure you want to clear the chat history?')) {
            clearChatHistory();
            setMessages([{
                id: Date.now(),
                role: 'assistant',
                text: 'Chat cleared. Let\'s start over! How are you?'
            }]);
        }
    };

    return (
        <main className="flex flex-col h-[calc(100vh-100px)] animate-fade-in pt-4">
            <header className="flex items-center justify-between mb-4 px-2">
                <div>
                    <h1 className="title">AI Tutor</h1>
                    <p className="text-xs text-gray-500">Always here to help</p>
                </div>
                <button
                    onClick={handleReset}
                    className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                    title="Reset Chat"
                >
                    <Trash2 size={20} />
                </button>
            </header>

            <div className="flex-1 overflow-y-auto space-y-4 p-2 mb-2">
                {messages.map((msg) => (
                    <div
                        key={msg.id}
                        className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                        <div
                            className={`max-w-[85%] p-4 rounded-2xl shadow-sm ${msg.role === 'user'
                                    ? 'bg-blue-600 text-white rounded-br-none'
                                    : 'bg-white border border-gray-100 text-gray-800 rounded-bl-none'
                                }`}
                        >
                            <p className="whitespace-pre-wrap leading-relaxed">{msg.text}</p>
                            {msg.type === 'correction' && (
                                <div className="mt-2 text-xs bg-yellow-50 text-yellow-800 p-2 rounded border border-yellow-100 flex items-start gap-2">
                                    <AlertCircle size={14} className="mt-0.5 shrink-0" />
                                    <span>Correction available</span>
                                </div>
                            )}
                        </div>
                    </div>
                ))}
                {isTyping && (
                    <div className="flex justify-start">
                        <div className="bg-gray-100 p-4 rounded-2xl rounded-bl-none flex gap-1">
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-75"></div>
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-150"></div>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Quick Actions */}
            <div className="flex gap-2 mb-3 px-2 overflow-x-auto pb-1">
                <button
                    onClick={() => handleQuickAction('story')}
                    className="flex items-center gap-2 px-3 py-1.5 bg-purple-50 text-purple-600 rounded-full text-sm font-medium border border-purple-100 whitespace-nowrap hover:bg-purple-100"
                >
                    <BookOpen size={16} />
                    Give me a story
                </button>
                <button
                    onClick={() => handleQuickAction('mistakes')}
                    className="flex items-center gap-2 px-3 py-1.5 bg-orange-50 text-orange-600 rounded-full text-sm font-medium border border-orange-100 whitespace-nowrap hover:bg-orange-100"
                >
                    <AlertCircle size={16} />
                    Explain my mistakes
                </button>
            </div>

            {/* Input Area */}
            <div className="mt-auto flex gap-2 items-center bg-white p-2 border border-gray-200 rounded-full shadow-lg mx-2 mb-2">
                <button
                    className="p-3 text-gray-400 hover:text-blue-500 transition-colors hover:bg-blue-50 rounded-full"
                    title="Speak instead of typing"
                >
                    <Mic size={20} />
                </button>
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="Type a message..."
                    className="flex-1 bg-transparent border-none outline-none text-gray-700 placeholder-gray-400 text-base"
                />
                <button
                    onClick={handleSend}
                    disabled={!input.trim() || isTyping}
                    className={`p-3 rounded-full transition-all ${input.trim()
                            ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-md transform hover:scale-105'
                            : 'bg-gray-100 text-gray-400'
                        }`}
                >
                    <Send size={20} />
                </button>
            </div>
        </main>
    );
}
