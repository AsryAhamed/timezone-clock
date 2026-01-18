import React, { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import moment from 'moment-timezone';
import { FaPlus, FaClock, FaGithub } from 'react-icons/fa';

import ClockCard from './components/ClockCard';
import AddClockModal from './components/AddClockModal';

const App = () => {
  // 1. State for current time (Heartbeat)
  const [currentTime, setCurrentTime] = useState(moment());
  
  // 2. State for User Preferences
  const [is24Hour, setIs24Hour] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // 3. State for Clocks (Load from localStorage or default)
  const [clocks, setClocks] = useState(() => {
    const saved = localStorage.getItem('world_clocks');
    if (saved) return JSON.parse(saved);
    // Default clocks if new user
    return [
      { id: '1', city: 'Local Time', timezone: moment.tz.guess() },
      { id: '2', city: 'New York', timezone: 'America/New_York' },
      { id: '3', city: 'Tokyo', timezone: 'Asia/Tokyo' }
    ];
  });

  // Effect: The Heartbeat (Update time every second)
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(moment());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Effect: Save clocks to LocalStorage whenever they change
  useEffect(() => {
    localStorage.setItem('world_clocks', JSON.stringify(clocks));
  }, [clocks]);

  const addClock = (city, timezone) => {
    const newClock = {
      id: uuidv4(),
      city,
      timezone
    };
    setClocks([...clocks, newClock]);
  };

  const removeClock = (id) => {
    setClocks(clocks.filter(clock => clock.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 p-6 md:p-12 font-sans selection:bg-blue-500/30">
      
      {/* Header */}
      <header className="max-w-7xl mx-auto mb-12 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-blue-600 rounded-xl shadow-lg shadow-blue-900/20">
            <FaClock className="text-2xl text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-500">
              World Clock
            </h1>
            <p className="text-gray-500 text-sm">Manage timezones efficiently</p>
          </div>
        </div>

        <div className="flex items-center bg-gray-900 p-1 rounded-lg border border-gray-800">
          <button
            onClick={() => setIs24Hour(false)}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${!is24Hour ? 'bg-gray-800 text-white shadow-sm' : 'text-gray-500 hover:text-gray-300'}`}
          >
            12H
          </button>
          <button
            onClick={() => setIs24Hour(true)}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${is24Hour ? 'bg-gray-800 text-white shadow-sm' : 'text-gray-500 hover:text-gray-300'}`}
          >
            24H
          </button>
        </div>
      </header>

      {/* Main Grid */}
      <main className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {/* Render Clock Cards */}
          {clocks.map(clock => (
            <ClockCard 
              key={clock.id} 
              clock={clock} 
              currentTime={currentTime}
              is24Hour={is24Hour}
              onDelete={removeClock}
            />
          ))}

          {/* Add New Button (Card Style) */}
          <button 
            onClick={() => setIsModalOpen(true)}
            className="group flex flex-col items-center justify-center min-h-[200px] border-2 border-dashed border-gray-800 rounded-2xl text-gray-600 hover:border-blue-500/50 hover:bg-gray-900/50 hover:text-blue-500 transition-all duration-300"
          >
            <div className="p-4 rounded-full bg-gray-900 group-hover:bg-blue-500/10 mb-4 transition-colors">
              <FaPlus className="text-xl" />
            </div>
            <span className="font-medium">Add Time Zone</span>
          </button>
        </div>
      </main>

      {/* Modal */}
      <AddClockModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onAdd={addClock} 
      />

    </div>
  );
};

export default App;