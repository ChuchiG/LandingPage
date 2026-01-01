import React, { useState } from 'react';
import { Search } from 'lucide-react';

const SearchBar = () => {
    const [query, setQuery] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!query.trim()) return;
        window.location.href = `https://www.google.com/search?q=${encodeURIComponent(query)}`;
    };

    return (
        <form onSubmit={handleSubmit} className="w-full max-w-2xl relative group">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400 group-hover:text-white transition-colors" />
            </div>
            <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar en Google..."
                className="w-full py-4 pl-12 pr-6 bg-white/10 backdrop-blur-md border border-white/10 rounded-full 
                   text-white placeholder-gray-400 focus:outline-none focus:bg-white/20 focus:border-white/30 
                   shadow-lg transition-all duration-300 text-lg"
            />
        </form>
    );
};

export default SearchBar;
