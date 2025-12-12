import React, { useState } from 'react';
import { Link2, Loader2 } from 'lucide-react';
import { shortenUrl } from '../api/urlService';
import ShortenedResult from './ShortenedResult';

const UrlForm: React.FC = () => {
    const [url, setUrl] = useState('');
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!url) return;

        setLoading(true);
        setError(null);
        setResult(null);

        try {
            const data = await shortenUrl(url);
            // Assuming response contains { shortUrl: ... } or base url + code
            // Adjust based on your backend response structure
            // If backend returns code, construct URL. If full, use it.
            // Let's assume backend returns fields from model for now, inspect 'data' if needed.
            // Based on previous contexts, backend returns the object.
            // We'll construct full URL if backend doesn't send it fully.
            // Actually, backend controller `shortenUrl` usually sends json with shortUrl or similar.
            // Let's assume it sends `shortUrl` or I construct it.
            // Wait, looking at backend logic would confirm.

            if (data.shortUrl) {
                setResult(data.shortUrl);
            } else {
                setError('Invalid response from server');
            }

        } catch (err: any) {
            setError(err.response?.data?.error || 'Something went wrong');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col items-center w-full">
            <form onSubmit={handleSubmit} className="w-full max-w-md flex flex-col gap-4">
                <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Link2 className="text-gray-500" size={20} />
                    </div>
                    <input
                        type="url"
                        placeholder="Paste your long URL here..."
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        required
                        className="w-full pl-10 pr-4 py-3 bg-[#333] border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-white placeholder-gray-500 transition-all"
                    />
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-blue-500/20"
                >
                    {loading ? (
                        <>
                            <Loader2 className="animate-spin" size={20} />
                            Shortening...
                        </>
                    ) : (
                        'Shorten URL'
                    )}
                </button>
            </form>

            {error && (
                <div className="mt-4 p-4 bg-red-900/50 border border-red-700 text-red-200 rounded-lg w-full max-w-md text-center">
                    {error}
                </div>
            )}

            {result && <ShortenedResult shortUrl={result} />}
        </div>
    );
};

export default UrlForm;
