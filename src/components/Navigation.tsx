'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Book, MessageCircle, Headphones, GraduationCap, BarChart2 } from 'lucide-react';

export default function Navigation() {
    const pathname = usePathname();

    const isActive = (path: string) => pathname === path;

    return (
        <nav className="nav-bar">
            <Link href="/" className={`nav-item ${isActive('/') ? 'active' : ''}`}>
                <Home size={24} />
                <span>Home</span>
            </Link>
            <Link href="/vocabulary" className={`nav-item ${isActive('/vocabulary') ? 'active' : ''}`}>
                <Book size={24} />
                <span>Vocab</span>
            </Link>
            <Link href="/chat" className={`nav-item ${isActive('/chat') ? 'active' : ''}`}>
                <MessageCircle size={24} />
                <span>Chat</span>
            </Link>
            <Link href="/listening" className={`nav-item ${isActive('/listening') ? 'active' : ''}`}>
                <Headphones size={24} />
                <span>Listen</span>
            </Link>
            <Link href="/grammar" className={`nav-item ${isActive('/grammar') ? 'active' : ''}`}>
                <GraduationCap size={24} />
                <span>Grammar</span>
            </Link>
            <Link href="/progress" className={`nav-item ${isActive('/progress') ? 'active' : ''}`}>
                <BarChart2 size={24} />
                <span>Progress</span>
            </Link>
        </nav>
    );
}
