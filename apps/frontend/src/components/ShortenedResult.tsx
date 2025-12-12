import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';

interface Props {
    shortUrl: string;
}

const ShortenedResult: React.FC<Props> = ({ shortUrl }) => {
    const [copied, setCopied] = useState(false);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(shortUrl);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error('Failed to copy', err);
        }
    };

    return (
        <div className="mt-8 p-6 bg-[#333] rounded-lg shadow-xl border border-gray-700 w-full max-w-md animate-fade-in-up">
            <p className="text-gray-400 mb-2 text-sm">Your shortened URL is ready:</p>
            <div className="flex items-center gap-2 bg-[#222] p-3 rounded border border-gray-600">
                <a
                    href={shortUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-blue-400 hover:text-blue-300 truncate font-mono"
                >
                    {shortUrl}
                </a>
                <button
                    onClick={handleCopy}
                    className="text-gray-400 hover:text-white transition-colors p-2 rounded hover:bg-gray-700"
                    title="Copy to clipboard"
                >
                    {copied ? <Check size={20} className="text-green-500" /> : <Copy size={20} />}
                </button>
            </div>
        </div>
    );
};

export default ShortenedResult;
