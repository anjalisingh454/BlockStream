import React from 'react';
import { ArrowRight, Globe } from 'lucide-react';

const Hero: React.FC = () => {
    return (
        <div className="relative py-20 lg:py-32 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-6 backdrop-blur-sm animate-fade-in-up">
                    <span className="w-2 h-2 rounded-full bg-neon-cyan animate-pulse"></span>
                    <span className="text-xs font-medium text-neon-cyan uppercase tracking-wider">Live Mainnet Indexer</span>
                </div>

                <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight leading-tight">
                    <span className="bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
                        Secure Multi-Chain
                    </span>
                    <br />
                    <span className="bg-gradient-to-r from-neon-purple to-neon-blue bg-clip-text text-transparent relative">
                        Explorer Information
                        <span className="absolute -top-2 -right-8 text-4xl animate-bounce">💥</span>
                    </span>
                </h1>

                <p className="max-w-2xl mx-auto text-lg text-gray-400 mb-10 leading-relaxed">
                    BlockStream is the most widely used, scalable, secure cross-chain
                    communications network. Build truly Cross-chain applications
                    using the Synapse Protocol.
                </p>

                <div className="flex justify-center gap-4">
                    <button className="px-8 py-3 rounded-full bg-white text-main-bg font-bold hover:bg-gray-200 transition-all flex items-center gap-2">
                        Start Exploring <ArrowRight className="w-4 h-4" />
                    </button>
                    <button className="px-8 py-3 rounded-full bg-neon-purple/10 border border-neon-purple/50 text-neon-purple font-bold hover:bg-neon-purple/20 transition-all backdrop-blur-md">
                        View Nodes
                    </button>
                </div>
            </div>

            {/* Background Glows */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-neon-purple/20 blur-[120px] rounded-full -z-10 pointer-events-none"></div>
            <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-neon-blue/10 blur-[100px] rounded-full -z-10 pointer-events-none"></div>
        </div>
    );
};

export default Hero;
