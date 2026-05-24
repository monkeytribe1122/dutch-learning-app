import { NextRequest, NextResponse } from 'next/server';
import { analyzePronunciation } from '@/lib/gemini';

export async function POST(req: NextRequest) {
    try {
        const { audio, target } = await req.json();

        if (!audio || !target) {
            return NextResponse.json(
                { error: 'Missing audio or target text' },
                { status: 400 }
            );
        }

        // audio is expected to be a base64 string
        const result = await analyzePronunciation(audio, target);

        return NextResponse.json(result);
    } catch (error) {
        console.error('Error processing pronunciation:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}
