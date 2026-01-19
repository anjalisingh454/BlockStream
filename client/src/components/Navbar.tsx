import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Search as SearchIcon, Hexagon } from 'lucide-react';
import { search } from '../api';

const Navbar: React.FC = () => {
    const [query, setQuery] = useState('');
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const currentChain = searchParams.get('chain');

    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        const searchTerm = query.trim();
        if (!searchTerm) return;

        try {
            const result = await search(searchTerm);
            if (result) {
                if (result.type === 'block') {
                    navigate(`/block/${result.data.hash}`);
                } else if (result.type === 'transaction') {
                    navigate(`/tx/${result.data.hash}`);
                }
                setQuery(''); // Clear search after successful navigation
            } else {
                alert('No results found. Please check the hash or height and try again.');
            }
        } catch (error) {
            console.error('Search failed:', error);
            alert('An error occurred during search.');
        }
    };

    return (
        <nav className="sticky top-0 z-50 bg-main-bg/5 backdrop-blur-md border-b border-white/5 transition-all duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">

                    {/* Brand */}
                    <Link to="/" className="flex-shrink-0 flex items-center gap-3 group cursor-pointer">
                        <div className="relative">
                            <div className="absolute inset-0 bg-neon-purple blur-lg opacity-50 group-hover:opacity-100 transition-opacity"></div>
                            <Hexagon className="h-8 w-8 text-neon-cyan relative z-10" />
                        </div>
                        <span className="text-2xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent tracking-tight">
                            BlockStream
                        </span>
                    </Link>

                    {/* Navigation - Centered */}
                    <div className="hidden md:flex items-center space-x-8">
                        <Link
                            to="/?chain=ETH"
                            className={`text-sm font-medium transition-colors hover:text-neon-cyan ${currentChain === 'ETH' ? 'text-neon-cyan' : 'text-gray-400'
                                }`}
                        >
                            Ethereum
                        </Link>
                        <Link
                            to="/?chain=BTC"
                            className={`text-sm font-medium transition-colors hover:text-btc ${currentChain === 'BTC' ? 'text-btc' : 'text-gray-400'
                                }`}
                        >
                            Bitcoin
                        </Link>
                    </div>

                    {/* Search & Actions */}
                    <div className="flex items-center gap-4">
                        <form onSubmit={handleSearch} className="relative hidden lg:block group">
                            <input
                                type="text"
                                className="block w-64 pl-4 pr-10 py-2 bg-card-glass/30 border border-white/5 rounded-full text-sm text-gray-200 placeholder-gray-500 focus:outline-none focus:border-neon-purple/50 focus:ring-1 focus:ring-neon-purple transition-all"
                                placeholder="Search Hash / Height"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                            />
                            <button type="submit" className="absolute right-0 top-0 mt-2 mr-3 text-gray-500 group-focus-within:text-neon-purple">
                                <SearchIcon className="h-4 w-4" />
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
