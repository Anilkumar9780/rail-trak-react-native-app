import React, { useState } from 'react';
import { ArrowRightLeft, Calendar, Search } from 'lucide-react';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { IRCTCService } from '../services/api';
import { Train } from '../types';

const SearchTrain: React.FC = () => {
  const [from, setFrom] = useState('ST');
  const [to, setTo] = useState('BVI');
  const [date, setDate] = useState('2025-12-20');
  const [loading, setLoading] = useState(false);
  const [trains, setTrains] = useState<Train[]>([]);

  const handleSwap = () => {
    const temp = from;
    setFrom(to);
    setTo(temp);
  };

  const search = async () => {
    setLoading(true);
    try {
      const results = await IRCTCService.getTrainsBetweenStations(from, to, date);
      setTrains(results);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4">
      <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 mb-6">
        <h2 className="text-lg font-bold text-gray-800 mb-4">Plan Your Journey</h2>
        
        <div className="relative">
            <Input 
                label="From Station" 
                value={from} 
                onChange={e => setFrom(e.target.value.toUpperCase())} 
                placeholder="Ex. SURAT"
            />
            
            <button 
                onClick={handleSwap}
                className="absolute right-4 top-8 bg-blue-100 p-2 rounded-full text-blue-600 hover:bg-blue-200 transition z-10"
            >
                <ArrowRightLeft size={16} />
            </button>

            <Input 
                label="To Station" 
                value={to} 
                onChange={e => setTo(e.target.value.toUpperCase())} 
                placeholder="Ex. MUMBAI"
            />
        </div>

        <Input 
            label="Date of Journey" 
            type="date" 
            value={date}
            onChange={e => setDate(e.target.value)}
            icon={<Calendar size={18} />}
        />

        <Button fullWidth onClick={search} disabled={loading}>
            {loading ? 'Searching Trains...' : 'Find Trains'}
        </Button>
      </div>

      <div className="space-y-4">
        {trains.map((train) => (
            <div key={train.trainNo} className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 hover:border-blue-300 transition-colors cursor-pointer group">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-gray-800 group-hover:text-blue-700 transition-colors">
                        {train.trainName} <span className="text-gray-400 font-normal">({train.trainNo})</span>
                    </h3>
                </div>
                
                <div className="flex justify-between items-center text-sm mb-3">
                    <div className="text-center">
                        <p className="font-bold text-lg text-gray-800">{train.departureTime}</p>
                        <p className="text-xs text-gray-500">{train.source}</p>
                    </div>
                    <div className="flex-1 flex flex-col items-center px-4">
                        <div className="w-full h-0.5 bg-gray-200 relative">
                             <div className="absolute left-1/2 -translate-x-1/2 -top-1.5 w-3 h-3 bg-gray-300 rounded-full"></div>
                        </div>
                        <span className="text-[10px] text-gray-400 mt-1">08h 30m</span>
                    </div>
                    <div className="text-center">
                        <p className="font-bold text-lg text-gray-800">{train.arrivalTime}</p>
                        <p className="text-xs text-gray-500">{train.destination}</p>
                    </div>
                </div>

                <div className="flex space-x-2 overflow-x-auto pb-1 no-scrollbar">
                    {['SL', '3A', '2A', '1A'].map(cls => (
                        <div key={cls} className="border border-gray-200 rounded px-3 py-1 min-w-[60px] text-center bg-gray-50">
                            <p className="text-xs font-bold text-gray-600">{cls}</p>
                            <p className="text-[10px] text-emerald-600 font-medium">Avail</p>
                        </div>
                    ))}
                </div>
            </div>
        ))}
        {trains.length === 0 && !loading && (
            <div className="text-center py-10 text-gray-400">
                <Search size={40} className="mx-auto mb-2 opacity-20" />
                <p>No trains found or search not initiated.</p>
            </div>
        )}
      </div>
    </div>
  );
};

export default SearchTrain;
