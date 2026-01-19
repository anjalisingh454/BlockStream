import React, { useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface GraphComponentProps {
    data: any[];
    type: 'ETH' | 'BTC' | 'ALL';
}

const GraphComponent: React.FC<GraphComponentProps> = ({ data, type }) => {
    const chartData = useMemo(() => {
        return data.slice(0, 50).reverse().map(block => ({
            height: block.height,
            txCount: block.txCount,
            hash: block.hash.substring(0, 8),
            chain: block.chain
        }));
    }, [data]);

    const colorStart = type === 'ETH' ? '#4D5BCE' : type === 'BTC' ? '#f7931a' : '#B026FF';
    const colorEnd = type === 'ETH' ? '#00E0FF' : type === 'BTC' ? '#ffd700' : '#4D5BCE';

    return (
        <div className="w-full h-80 bg-card-glass/30 backdrop-blur-md rounded-2xl p-6 border border-white/5 shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-32 bg-neon-purple/20 blur-[100px] -z-10 group-hover:bg-neon-purple/30 transition-all duration-1000"></div>

            <div className="flex justify-between items-center mb-6">
                <div>
                    <h3 className="text-xl font-bold text-white tracking-wide">
                        Network Activity
                    </h3>
                    <p className="text-sm text-gray-400">Transaction volume over last 50 blocks</p>
                </div>
                <div className="flex gap-2 items-center bg-black/20 px-3 py-1 rounded-full border border-white/5">
                    <span className="w-2 h-2 rounded-full bg-neon-cyan animate-pulse"></span>
                    <span className="text-xs font-bold text-neon-cyan uppercase">Live Mainnet</span>
                </div>
            </div>
            <ResponsiveContainer width="100%" height="80%">
                <AreaChart data={chartData}>
                    <defs>
                        <linearGradient id="colorTx" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor={colorStart} stopOpacity={0.6} />
                            <stop offset="95%" stopColor={colorEnd} stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                    <XAxis
                        dataKey="height"
                        stroke="#6b7280"
                        fontSize={10}
                        tickFormatter={(value) => value.toString().slice(-4)}
                        tickLine={false}
                        axisLine={false}
                    />
                    <YAxis stroke="#6b7280" fontSize={10} tickLine={false} axisLine={false} />
                    <Tooltip
                        contentStyle={{
                            backgroundColor: '#050511',
                            borderColor: '#ffffff10',
                            borderRadius: '8px',
                            color: '#f1f5f9',
                            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)'
                        }}
                        itemStyle={{ color: '#E2E8FF' }}
                    />
                    <Area
                        type="monotone"
                        dataKey="txCount"
                        stroke={colorStart}
                        strokeWidth={2}
                        fillOpacity={1}
                        fill="url(#colorTx)"
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
};

export default GraphComponent;
