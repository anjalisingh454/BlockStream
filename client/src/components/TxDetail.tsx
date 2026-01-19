import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getTx } from '../api';
import { ArrowLeft, FileText } from 'lucide-react';

const TxDetail: React.FC = () => {
    const { hash } = useParams<{ hash: string }>();
    const [tx, setTx] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [outspends, setOutspends] = useState<any[]>([]);

    useEffect(() => {
        if (!hash) return;
        setLoading(true);
        getTx(hash).then(data => {
            setTx(data);
            if (data && data.chain === 'BTC') {
                fetch(`https://blockstream.info/api/tx/${data.hash}/outspends`)
                    .then(res => res.json())
                    .then(setOutspends)
                    .catch(console.error);
            }
        }).catch(console.error).finally(() => setLoading(false));
    }, [hash]);

    if (loading) return <div className="p-8 text-center text-gray-400">Loading Transaction...</div>;
    if (!tx) return <div className="p-8 text-center text-red-400">Transaction not found</div>;

    return (
        <div className="py-6 animate-fade-in">
            <Link to={`/block/${tx.blockHash}`} className="inline-flex items-center text-gray-400 hover:text-neon-cyan mb-6 transition-colors">
                <ArrowLeft className="h-4 w-4 mr-2" /> Back to Block
            </Link>

            <div className="bg-card-glass/50 backdrop-blur-md shadow-2xl rounded-2xl overflow-hidden border border-white/10 relative">
                <div className="absolute bottom-0 left-0 p-32 bg-neon-purple/10 blur-[90px] -z-10"></div>

                <div className="px-6 py-5 border-b border-white/5 bg-gradient-to-r from-neon-purple/10 to-transparent">
                    <h3 className="text-xl font-bold text-white flex items-center">
                        <FileText className="mr-3 h-6 w-6 text-neon-purple" />
                        Transaction Details
                    </h3>
                    <p className="mt-2 text-sm text-gray-400 font-mono break-all">{tx.hash}</p>
                </div>
                <div className="px-6 py-6">
                    <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                        <div className="bg-main-bg/50 rounded-xl p-4 border border-white/5 hover:border-neon-purple/30 transition-colors">
                            <dt className="text-xs font-medium text-gray-500 uppercase tracking-wider">Chain</dt>
                            <dd className={`mt-1 text-lg font-bold ${tx.chain === 'ETH' ? 'text-eth' : 'text-btc'
                                }`}>{tx.chain}</dd>
                        </div>
                        <div className="bg-main-bg/50 rounded-xl p-4 border border-white/5 hover:border-neon-purple/30 transition-colors">
                            <dt className="text-xs font-medium text-gray-500 uppercase tracking-wider">Block Height</dt>
                            <dd className="mt-1 text-lg font-bold text-white">#{tx.blockHeight}</dd>
                        </div>
                        <div className="bg-main-bg/50 rounded-xl p-4 border border-white/5 md:col-span-2 hover:border-neon-purple/30 transition-colors">
                            <dt className="text-xs font-medium text-gray-500 uppercase tracking-wider">{tx.chain === 'BTC' ? 'Inputs (Summary)' : 'From'}</dt>
                            <dd className="mt-1 text-sm font-mono text-gray-300 break-all">{tx.from}</dd>
                        </div>
                        {tx.chain !== 'BTC' && (
                            <div className="bg-main-bg/50 rounded-xl p-4 border border-white/5 md:col-span-2 hover:border-neon-purple/30 transition-colors">
                                <dt className="text-xs font-medium text-gray-500 uppercase tracking-wider">To</dt>
                                <dd className="mt-1 text-sm font-mono text-gray-300 break-all">{tx.to || 'Contract Creation'}</dd>
                            </div>
                        )}
                        <div className="bg-main-bg/50 rounded-xl p-4 border border-white/5 hover:border-neon-purple/30 transition-colors">
                            <dt className="text-xs font-medium text-gray-500 uppercase tracking-wider">Value</dt>
                            <dd className="mt-1 text-lg font-mono text-neon-cyan">{tx.chain === 'BTC' ? (parseFloat(tx.value) / 100000000).toFixed(8) : tx.value} {tx.chain}</dd>
                        </div>
                        <div className="bg-main-bg/50 rounded-xl p-4 border border-white/5 hover:border-neon-purple/30 transition-colors">
                            <dt className="text-xs font-medium text-gray-500 uppercase tracking-wider">Fee</dt>
                            <dd className="mt-1 text-lg font-mono text-gray-400">{tx.chain === 'BTC' ? (parseFloat(tx.fee) / 100000000).toFixed(8) : tx.fee}</dd>
                        </div>
                    </dl>
                </div>
            </div>

            {tx.chain === 'BTC' && tx.outputs && (
                <div className="mt-8">
                    <h3 className="text-xl font-bold text-white mb-6 flex items-center">
                        <span className="w-2 h-8 bg-neon-cyan rounded-full mr-3 shadow-[0_0_10px_rgba(0,224,255,0.5)]"></span>
                        Outputs (UTXO) {tx.from === 'Coinbase' && <span className="ml-3 text-xs bg-yellow-500/20 text-yellow-500 px-2 py-1 rounded">Coinbase UTXOs</span>}
                    </h3>
                    <div className="bg-card-glass/50 backdrop-blur-md shadow-2xl rounded-2xl overflow-hidden border border-white/10">
                        <table className="min-w-full divide-y divide-white/5">
                            <thead className="bg-white/5">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Index</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Recipient Address</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Value (BTC)</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {tx.outputs.map((out: any, i: number) => {
                                    const isSpent = outspends[i] && outspends[i].spent;
                                    return (
                                        <tr key={out.index} className="hover:bg-white/5 transition-colors">
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-gray-500">#{out.index}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-neon-blue">{out.address}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-gray-200">
                                                {(out.value / 100000000).toFixed(8)} BTC
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm">
                                                {isSpent ? (
                                                    <span className="px-2 py-1 text-xs font-medium rounded-full bg-red-500/10 text-red-500 border border-red-500/20">Spent</span>
                                                ) : (
                                                    <span className="px-2 py-1 text-xs font-medium rounded-full bg-green-500/10 text-green-500 border border-green-500/20">Unspent</span>
                                                )}
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
};

export default TxDetail;
