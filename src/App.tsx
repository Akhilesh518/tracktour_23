/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LeftSidebar from './components/LeftSidebar';
import Home from './pages/Home';
import Explore from './pages/Explore';
import Guides from './pages/Guides';
import TrackCoins from './pages/TrackCoins';
import Emergency from './pages/Emergency';

export default function App() {
  return (
    <Router>
      <div className="flex min-h-screen bg-[#080f1a] text-[#f0f4f8]">
        <LeftSidebar />
        <main className="ml-[72px] flex-1 min-h-screen">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/explore" element={<Explore />} />
            <Route path="/guides" element={<Guides />} />
            <Route path="/coins" element={<TrackCoins />} />
            <Route path="/safety" element={<Emergency />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}
