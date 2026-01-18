import React from 'react';
import moment from 'moment-timezone';
import { FaTrash, FaGlobe } from 'react-icons/fa';

const ClockCard = ({ clock, onDelete, is24Hour, currentTime }) => {
  // Convert the centralized time to this specific timezone
  const timeInZone = moment(currentTime).tz(clock.timezone);
  
  const timeString = is24Hour 
    ? timeInZone.format('HH:mm') 
    : timeInZone.format('h:mm');
    
  const amPm = is24Hour ? '' : timeInZone.format('A');
  const dateString = timeInZone.format('ddd, MMM D');
  const zoneAbbr = timeInZone.format('z'); // e.g., EST, PST

  // Calculate offset relative to user's local time for context
  const localOffset = moment().utcOffset();
  const zoneOffset = timeInZone.utcOffset();
  const diffHours = (zoneOffset - localOffset) / 60;
  const diffString = diffHours === 0 
    ? 'Local Time' 
    : `${diffHours > 0 ? '+' : ''}${diffHours} HRS`;

  return (
    <div className="group relative bg-gray-900 border border-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-2xl hover:border-gray-700 transition-all duration-300 animate-slide-up">
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-2 text-blue-400">
          <FaGlobe className="text-sm" />
          <span className="text-xs font-bold tracking-wider uppercase text-blue-400/80">
            {zoneAbbr}
          </span>
        </div>
        <button 
          onClick={() => onDelete(clock.id)}
          className="text-gray-600 hover:text-red-500 transition-colors p-1 opacity-0 group-hover:opacity-100"
          aria-label="Delete clock"
        >
          <FaTrash size={14} />
        </button>
      </div>

      <div className="flex items-baseline gap-2 mt-2">
        <h2 className="text-5xl font-light tracking-tighter text-white">
          {timeString}
        </h2>
        {!is24Hour && (
          <span className="text-lg text-gray-500 font-medium">{amPm}</span>
        )}
      </div>

      <div className="mt-1 flex items-center justify-between">
         <h3 className="text-xl font-semibold text-gray-200 truncate pr-4">
          {clock.city}
        </h3>
        <span className="text-xs font-mono text-gray-500 bg-gray-800 px-2 py-1 rounded">
          {timeInZone.format(':ss')}
        </span>
      </div>

      <div className="mt-4 pt-4 border-t border-gray-800 flex justify-between items-center text-sm text-gray-400">
        <span>{dateString}</span>
        <span className={`text-xs px-2 py-0.5 rounded-full ${diffHours === 0 ? 'bg-green-900/30 text-green-400' : 'bg-gray-800 text-gray-400'}`}>
          {diffString}
        </span>
      </div>
    </div>
  );
};

export default ClockCard;