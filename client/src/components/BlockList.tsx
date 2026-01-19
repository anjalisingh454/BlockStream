import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { getBlocks } from '../api';
import { RefreshCw, Box, Activity, Clock, ArrowRight } from 'lucide-react';
import GraphComponent from './GraphComponent';
import Hero from './Hero';

const BlockList: React.FC = () => {
    const [blocks, setBlocks] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [page, setPage] = useState(0);
    const [searchParams] = useSearchParams();
    const chain = searchParams.get('chain');
    const limit = 9; // Grid layout looks better with 9 items

    const fetchBlocks = async (isManual = false) => {
        if (isManual) setLoading(true);
        setError(null);
        try {
            const data = await getBlocks(chain || undefined, limit, page * limit);
            setBlocks(data);
        } catch (e: any) {
            console.error(e);
            setError('Failed to fetch blocks');
        } finally {
            if (isManual) setLoading(false);
        }
    };

    useEffect(() => {
        setPage(0);
    }, [chain]);

    useEffect(() => {
        fetchBlocks(true);
        const interval = setInterval(() => fetchBlocks(false), 10000);
        return () => clearInterval(interval);
    }, [chain, page]);

    return (
        <div className="pb-20">
            {/* Show Hero only on home page (no specific chain selected, or adjust logic as needed) */}
            {!page && !chain && <Hero />}

            {/* Graph Section */}
            {!error && blocks.length > 0 && (
                <div className="mb-16">
                    <GraphComponent data={blocks} type={chain === 'ETH' ? 'ETH' : chain === 'BTC' ? 'BTC' : 'ALL'} />
                </div>
            )}

            {/* Blocks Grid Section */}
            <div>
                <div className="flex justify-between items-end mb-8 px-2">
                    <div>
                        <h2 className="text-3xl font-bold text-white mb-2">Latest Blocks</h2>
                        <p className="text-gray-400">Real-time block production from {chain || 'all chains'}</p>
                    </div>
                    <button
                        onClick={() => fetchBlocks(true)}
                        className={`p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-all ${loading ? 'animate-spin' : ''}`}
                    >
                        <RefreshCw className="h-5 w-5" />
                    </button>
                </div>

                {error && (
                    <div className="p-8 text-center bg-red-500/10 border border-red-500/20 rounded-xl">
                        <p className="text-red-400">{error}</p>
                    </div>
                )}

                {loading && blocks.length === 0 ? (
                    <div className="flex justify-center items-center h-64">
                        <RefreshCw className="h-10 w-10 text-neon-purple animate-spin" />
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {blocks.map((block) => (
                            <Link
                                key={block.hash}
                                to={`/block/${block.hash}`}
                                className="group relative bg-card-glass/40 backdrop-blur-md rounded-2xl p-6 border border-white/5 hover:border-neon-purple/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-neon-purple/10"
                            >
                                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity"></div>

                                <div className="relative z-10">
                                    <div className="flex justify-between items-start mb-4">
                                        <div className={`p-3 rounded-xl ${block.chain === 'ETH' ? 'bg-indigo-500/20 text-indigo-400' : 'bg-orange-500/20 text-orange-400'
                                            }`}>
                                            <Box className="h-6 w-6" />
                                        </div>
                                        <div className="flex items-center text-xs font-medium text-gray-500 bg-black/20 px-2 py-1 rounded-lg">
                                            <Clock className="w-3 h-3 mr-1" />
                                            {new Date(block.timestamp * 1000).toLocaleTimeString()}
                                        </div>
                                    </div>

                                    <div className="mb-4">
                                        <div className="text-sm text-gray-400 mb-1">Block Height</div>
                                        <div className="text-2xl font-bold text-white tracking-tight">#{block.height}</div>
                                    </div>

                                    <div className="space-y-3">
                                        <div className="flex items-center justify-between text-sm">
                                            <span className="text-gray-500">Hash</span>
                                            <span className="font-mono text-gray-300 group-hover:text-neon-cyan transition-colors">
                                                {block.hash.substring(0, 8)}...
                                            </span>
                                        </div>
                                        <div className="flex items-center justify-between text-sm">
                                            <span className="text-gray-500">Transactions</span>
                                            <span className="text-gray-300 flex items-center">
                                                <Activity className="w-3 h-3 mr-1 text-neon-purple" />
                                                {block.txCount}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="mt-6 pt-4 border-t border-white/5 flex justify-between items-center">
                                        <span className={`text-xs font-bold px-2 py-1 rounded border ${block.chain === 'ETH' ? 'border-indigo-500/30 text-indigo-400' : 'border-orange-500/30 text-orange-400'
                                            }`}>
                                            {block.chain}
                                        </span>
                                        <ArrowRight className="w-4 h-4 text-gray-500 group-hover:text-white transform group-hover:translate-x-1 transition-all" />
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}

                {/* Pagination */}
                <div className="mt-12 flex justify-center gap-4">
                    <button
                        disabled={page === 0}
                        onClick={() => setPage(p => p - 1)}
                        className="px-6 py-2 rounded-full border border-white/10 text-gray-400 hover:text-white hover:bg-white/5 disabled:opacity-50 transition-all font-medium"
                    >
                        Previous
                    </button>
                    <button
                        disabled={blocks.length < limit}
                        onClick={() => setPage(p => p + 1)}
                        className="px-6 py-2 rounded-full border border-white/10 text-gray-400 hover:text-white hover:bg-white/5 disabled:opacity-50 transition-all font-medium"
                    >
                        Next
                    </button>
                </div>
            </div>
        </div>
    );
};

export default BlockList;
