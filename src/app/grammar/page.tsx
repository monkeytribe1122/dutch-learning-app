import { ChevronRight } from 'lucide-react';

export default function GrammarPage() {
    const topics = [
        { title: 'Present Simple', level: 'A1', description: 'Daily habits and facts' },
        { title: 'Past Simple', level: 'A1', description: 'Completed actions in the past' },
        { title: 'Future with Will', level: 'A2', description: 'Predictions and promises' },
        { title: 'Present Continuous', level: 'A2', description: 'Actions happening now' },
        { title: 'Comparatives', level: 'B1', description: 'Comparing two things' },
    ];

    return (
        <main className="animate-fade-in pt-6">
            <h1 className="title mb-6">Grammar Guide</h1>

            <div className="space-y-4">
                {topics.map((topic, index) => (
                    <div key={index} className="card hover:border-red-400 transition-colors cursor-pointer group">
                        <div className="flex items-center justify-between">
                            <div>
                                <div className="flex items-center gap-2 mb-1">
                                    <span className={`text-xs font-bold px-2 py-0.5 rounded text-white ${topic.level === 'A1' ? 'bg-green-500' :
                                            topic.level === 'A2' ? 'bg-yellow-500' : 'bg-red-500'
                                        }`}>
                                        {topic.level}
                                    </span>
                                    <h3 className="font-bold text-lg">{topic.title}</h3>
                                </div>
                                <p className="text-gray-500 text-sm">{topic.description}</p>
                            </div>
                            <ChevronRight className="text-gray-300 group-hover:text-red-500 transition-colors" />
                        </div>
                    </div>
                ))}
            </div>
        </main>
    );
}
