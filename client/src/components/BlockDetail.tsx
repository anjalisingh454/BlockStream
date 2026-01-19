import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getBlock } from '../api';
import { ArrowLeft, Box } from 'lucide-react';

const BlockDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const [block, setBlock] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!id) return;
        setLoading(true);
        getBlock(id).then(setBlock).catch(console.error).finally(() => setLoading(false));
    }, [id]);

    if (loading) return <div className="p-8 text-center text-gray-400">Loading Block...</div>;
    if (!block) return <div className="p-8 text-center text-red-400">Block not found</div>;

    return (
        <div className="py-6 animate-fade-in">
            <Link to="/" className="inline-flex items-center text-gray-400 hover:text-neon-cyan mb-6 transition-colors">
                <ArrowLeft className="h-4 w-4 mr-2" /> Back to Explorer
            </Link>

            <div className="bg-card-glass/50 backdrop-blur-md shadow-2xl rounded-2xl overflow-hidden border border-white/10 mb-8 relative">
                <div className="absolute top-0 right-0 p-24 bg-neon-blue/10 blur-[80px] -z-10"></div>

                <div className="px-6 py-5 border-b border-white/5 bg-gradient-to-r from-neon-blue/10 to-transparent">
                    <h3 className="text-xl font-bold text-white flex items-center">
                        <Box className="mr-3 h-6 w-6 text-neon-blue" />
                        Block #{block.height}
                    </h3>
                    <p className="mt-2 text-sm text-gray-400 font-mono break-all">{block.hash}</p>
                </div>
                <div className="px-6 py-6">
                    <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                        <div className="bg-main-bg/50 rounded-xl p-4 border border-white/5 hover:border-neon-blue/30 transition-colors">
                            <dt className="text-xs font-medium text-gray-500 uppercase tracking-wider">Chain</dt>
                            <dd className={`mt-1 text-lg font-bold ${block.chain === 'ETH' ? 'text-eth' : 'text-btc'
                                }`}>{block.chain}</dd>
                        </div>
                        <div className="bg-main-bg/50 rounded-xl p-4 border border-white/5 hover:border-neon-blue/30 transition-colors">
                            <dt className="text-xs font-medium text-gray-500 uppercase tracking-wider">Timestamp</dt>
                            <dd className="mt-1 text-lg font-mono text-gray-200">{new Date(block.timestamp * 1000).toLocaleString()}</dd>
                        </div>
                        <div className="bg-main-bg/50 rounded-xl p-4 border border-white/5 md:col-span-2 hover:border-neon-blue/30 transition-colors">
                            <dt className="text-xs font-medium text-gray-500 uppercase tracking-wider">Miner</dt>
                            <dd className="mt-1 text-sm font-mono text-neon-blue/80 break-all">{block.miner}</dd>
                        </div>
                        <div className="bg-main-bg/50 rounded-xl p-4 border border-white/5 md:col-span-2 hover:border-neon-blue/30 transition-colors">
                            <dt className="text-xs font-medium text-gray-500 uppercase tracking-wider">Parent Hash</dt>
                            <dd className="mt-1 text-sm text-gray-400 font-mono break-all hover:text-neon-cyan cursor-pointer transition-colors">
                                <Link to={`/block/${block.parentHash}`}>{block.parentHash}</Link>
                            </dd>
                        </div>
                        <div className="bg-main-bg/50 rounded-xl p-4 border border-white/5 hover:border-neon-blue/30 transition-colors">
                            <dt className="text-xs font-medium text-gray-500 uppercase tracking-wider">Transactions</dt>
                            <dd className="mt-1 text-lg font-bold text-white">{block.txCount}</dd>
                        </div>
                    </dl>
                </div>
            </div>

            <h3 className="text-xl font-bold text-white mb-6 flex items-center">
                <span className="w-2 h-8 bg-neon-purple rounded-full mr-3 shadow-[0_0_10px_rgba(176,38,255,0.5)]"></span>
                Transactions (First 50)
            </h3>
            <div className="bg-card-glass/50 backdrop-blur-md shadow-2xl rounded-2xl overflow-hidden border border-white/10">
                <ul role="list" className="divide-y divide-white/5">
                    {block.transactions && block.transactions.map((tx: any) => (
                        <li key={tx.hash}>
                            <Link to={`/tx/${tx.hash}`} className="block hover:bg-white/5 transition duration-150 group">
                                <div className="px-6 py-4">
                                    <div className="flex items-center justify-between mb-2">
                                        <div className="text-sm font-mono text-neon-blue group-hover:text-neon-cyan transition-colors truncate w-1/3">
                                            {tx.hash.substring(0, 20)}...
                                        </div>
                                        <div className="text-sm text-gray-400 font-mono">
                                            {parseFloat(tx.value).toFixed(6)} {block.chain}
                                        </div>
                                    </div>
                                    <div className="flex justify-between text-xs text-gray-500 font-mono">
                                        <div>From: <span className="text-gray-300">{tx.from.substring(0, 10)}...</span></div>
                                        <div>To: <span className="text-gray-300">{tx.to ? tx.to.substring(0, 10) + '...' : 'Contract Creation'}</span></div>
                                    </div>
                                </div>
                            </Link>
                        </li>
                    ))}
                    {(!block.transactions || block.transactions.length === 0) && (
                        <li className="px-6 py-8 text-center text-gray-500">No transactions indexed for this block.</li>
                    )}
                </ul>
            </div>
        </div>
    );
};

export default BlockDetail;
