import React, { useState } from 'react';
import { FaTimes, FaPlus } from 'react-icons/fa';
import moment from 'moment-timezone';

// A curated list of popular timezones for better UX
const POPULAR_ZONES = [
  { city: 'New York', zone: 'America/New_York' },
  { city: 'London', zone: 'Europe/London' },
  { city: 'Tokyo', zone: 'Asia/Tokyo' },
  { city: 'Sydney', zone: 'Australia/Sydney' },
  { city: 'Paris', zone: 'Europe/Paris' },
  { city: 'Dubai', zone: 'Asia/Dubai' },
  { city: 'Singapore', zone: 'Asia/Singapore' },
  { city: 'Los Angeles', zone: 'America/Los_Angeles' },
  { city: 'Toronto', zone: 'America/Toronto' },
  { city: 'Berlin', zone: 'Europe/Berlin' },
  { city: 'Mumbai', zone: 'Asia/Kolkata' }, // Using Kolkata for IST
];

const AddClockModal = ({ isOpen, onClose, onAdd }) => {
  const [selectedZone, setSelectedZone] = useState(POPULAR_ZONES[0].zone);

  if (!isOpen) return null;

  const handleAdd = () => {
    // Find the city name associated with the zone (or extract it)
    const zoneObj = POPULAR_ZONES.find(z => z.zone === selectedZone);
    const cityName = zoneObj ? zoneObj.city : selectedZone.split('/')[1].replace('_', ' ');
    
    onAdd(cityName, selectedZone);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
      <div className="bg-gray-900 border border-gray-800 rounded-2xl w-full max-w-md shadow-2xl overflow-hidden">
        <div className="p-6 border-b border-gray-800 flex justify-between items-center">
          <h2 className="text-xl font-bold text-white">Add New Clock</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
            <FaTimes />
          </button>
        </div>
        
        <div className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">Select City / Time Zone</label>
            <select 
              value={selectedZone}
              onChange={(e) => setSelectedZone(e.target.value)}
              className="w-full bg-gray-950 border border-gray-700 text-white rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none appearance-none"
            >
              {POPULAR_ZONES.map((z) => (
                <option key={z.zone} value={z.zone}>
                  {z.city} (GMT {moment.tz(z.zone).format('Z')})
                </option>
              ))}
              <option disabled>──────────</option>
              {/* Fallback for all zones if needed */}
              {moment.tz.names().filter(n => n.includes('/')).slice(0, 10).map(name => (
                 <option key={name} value={name}>{name}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="p-6 pt-0 flex justify-end gap-3">
          <button 
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-400 hover:text-white transition-colors"
          >
            Cancel
          </button>
          <button 
            onClick={handleAdd}
            className="flex items-center gap-2 px-6 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium rounded-lg transition-all shadow-lg shadow-blue-900/20"
          >
            <FaPlus size={12} /> Add Clock
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddClockModal;