import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import { Loader2 } from 'lucide-react';

const BlockList = lazy(() => import('./components/BlockList'));
const BlockDetail = lazy(() => import('./components/BlockDetail'));
const TxDetail = lazy(() => import('./components/TxDetail'));

function App() {
    return (
        <div className="min-h-screen flex flex-col font-sans selection:bg-neon-purple/30">
            <Navbar />
            <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
                <Suspense fallback={
                    <div className="flex justify-center items-center h-64">
                        <Loader2 className="h-10 w-10 text-accent-blue animate-spin" />
                    </div>
                }>
                    <Routes>
                        <Route path="/" element={<BlockList />} />
                        <Route path="/block/:id" element={<BlockDetail />} />
                        <Route path="/tx/:hash" element={<TxDetail />} />
                    </Routes>
                </Suspense>
            </main>
            <footer className="bg-card-bg/50 backdrop-blur-sm border-t border-white/5 mt-auto">
                <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
                    <p className="text-center text-gray-500 text-sm">
                        Blockchain Indexer &copy; {new Date().getFullYear()}
                    </p>
                </div>
            </footer>
        </div>
    );
}

export default App;
