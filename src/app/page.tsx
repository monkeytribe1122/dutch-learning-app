import Image from "next/image";
import Link from "next/link";
import { Book, MessageCircle, Headphones, GraduationCap, ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <main className="animate-fade-in">
      <header className="header">
        <div>
          <h1 className="title">Sveiki! 👋</h1>
          <p className="subtitle">Ready to learn English?</p>
        </div>
        <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-xl">
          👤
        </div>
      </header>

      <div className="card mb-6 bg-gradient-to-r from-green-500 to-green-600 text-white border-none">
        <h2 className="text-xl font-bold mb-2">Daily Goal</h2>
        <div className="flex justify-between items-end">
          <div>
            <p className="opacity-90">15 / 20 mins</p>
            <div className="w-32 h-2 bg-white/30 rounded-full mt-2">
              <div className="w-3/4 h-full bg-white rounded-full"></div>
            </div>
          </div>
          <button className="bg-white text-green-600 px-4 py-2 rounded-lg font-bold text-sm">
            Continue
          </button>
        </div>
      </div>

      <h2 className="text-lg font-bold mb-4">Start Learning</h2>

      <div className="grid gap-4">
        <Link href="/vocabulary" className="card hover:border-green-500 transition-colors group">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-100 text-blue-600 rounded-xl">
                <Book size={24} />
              </div>
              <div>
                <h3 className="font-bold">Vocabulary</h3>
                <p className="text-sm text-gray-500">Learn new words</p>
              </div>
            </div>
            <ArrowRight className="text-gray-300 group-hover:text-green-500 transition-colors" />
          </div>
        </Link>

        <Link href="/chat" className="card hover:border-green-500 transition-colors group">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-purple-100 text-purple-600 rounded-xl">
                <MessageCircle size={24} />
              </div>
              <div>
                <h3 className="font-bold">AI Chat</h3>
                <p className="text-sm text-gray-500">Practice conversation</p>
              </div>
            </div>
            <ArrowRight className="text-gray-300 group-hover:text-green-500 transition-colors" />
          </div>
        </Link>

        <Link href="/listening" className="card hover:border-green-500 transition-colors group">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-yellow-100 text-yellow-600 rounded-xl">
                <Headphones size={24} />
              </div>
              <div>
                <h3 className="font-bold">Listening</h3>
                <p className="text-sm text-gray-500">Improve comprehension</p>
              </div>
            </div>
            <ArrowRight className="text-gray-300 group-hover:text-green-500 transition-colors" />
          </div>
        </Link>

        <Link href="/grammar" className="card hover:border-green-500 transition-colors group">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-red-100 text-red-600 rounded-xl">
                <GraduationCap size={24} />
              </div>
              <div>
                <h3 className="font-bold">Grammar</h3>
                <p className="text-sm text-gray-500">Master the rules</p>
              </div>
            </div>
            <ArrowRight className="text-gray-300 group-hover:text-green-500 transition-colors" />
          </div>
        </Link>
      </div>
    </main>
  );
}
