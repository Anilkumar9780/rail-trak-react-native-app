import React, { useState } from 'react';
import { Search, MapPin, Clock, AlertCircle } from 'lucide-react';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { IRCTCService } from '../services/api';
import { LiveTrainStatusResponse } from '../types';

const LiveStatus: React.FC = () => {
  const [trainNo, setTrainNo] = useState('');
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<LiveTrainStatusResponse | null>(null);
  const [error, setError] = useState('');

  const handleTrack = async () => {
    if (!trainNo) return;
    setLoading(true);
    setError('');
    try {
      const result = await IRCTCService.getLiveTrainStatus(trainNo);
      setData(result);
    } catch (err) {
      setError('Failed to fetch train status. Is the API running?');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4">
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-6">
            <h2 className="text-lg font-bold text-gray-800 mb-4">Track Your Train</h2>
            <Input 
                placeholder="Enter Train Number (e.g. 12936)" 
                value={trainNo}
                onChange={(e) => setTrainNo(e.target.value)}
                icon={<Search size={18} />}
            />
            <Button fullWidth onClick={handleTrack} disabled={loading}>
                {loading ? 'Tracking...' : 'Get Live Status'}
            </Button>
        </div>

        {error && (
            <div className="bg-red-50 text-red-600 p-4 rounded-lg flex items-center mb-4 text-sm">
                <AlertCircle size={18} className="mr-2" />
                {error}
            </div>
        )}

        {data && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="bg-blue-50 p-4 border-b border-blue-100">
                    <div className="flex justify-between items-start">
                        <div>
                            <h3 className="font-bold text-blue-900 text-lg">{data.trainNo}</h3>
                            <p className="text-xs text-blue-700 font-medium">Last Updated: {data.lastUpdated}</p>
                        </div>
                        <div className="bg-white px-2 py-1 rounded text-xs font-bold text-blue-800 shadow-sm">
                            On Time
                        </div>
                    </div>
                    <div className="mt-2 flex items-center text-sm text-blue-800">
                        <MapPin size={14} className="mr-1" />
                        Current Station: <span className="font-bold ml-1">{data.currentStation}</span>
                    </div>
                </div>

                <div className="p-4 relative">
                    {/* Vertical Line */}
                    <div className="absolute left-8 top-6 bottom-6 w-0.5 bg-gray-200"></div>

                    <div className="space-y-6">
                        {data.stations.map((station, idx) => {
                            let statusColor = 'bg-gray-200 border-gray-300';
                            let textColor = 'text-gray-400';
                            
                            if (station.status === 'Passed') {
                                statusColor = 'bg-emerald-500 border-emerald-600';
                                textColor = 'text-gray-500';
                            } else if (station.status === 'Current') {
                                statusColor = 'bg-amber-500 border-amber-600 ring-4 ring-amber-100';
                                textColor = 'text-gray-800';
                            } else {
                                textColor = 'text-gray-800';
                            }

                            return (
                                <div key={station.stationCode} className="relative flex items-center z-10">
                                    <div className={`w-4 h-4 rounded-full border-2 ${statusColor} mr-4 flex-shrink-0 bg-white`}>
                                        {station.status === 'Passed' && <div className="w-full h-full bg-emerald-500 rounded-full"></div>}
                                        {station.status === 'Current' && <div className="w-full h-full bg-amber-500 rounded-full animate-pulse"></div>}
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex justify-between items-center">
                                            <span className={`font-semibold ${station.status === 'Current' ? 'text-lg text-blue-700' : 'text-sm'}`}>
                                                {station.stationName} <span className="text-gray-400 font-normal">({station.stationCode})</span>
                                            </span>
                                        </div>
                                        <div className="flex justify-between text-xs mt-1 text-gray-500">
                                            <span className="flex items-center">
                                                Arr: {station.actualArrival}
                                                {station.delay > 0 && <span className="text-red-500 ml-1">+{station.delay}m</span>}
                                            </span>
                                            <span>Dep: {station.actualDeparture}</span>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        )}
    </div>
  );
};

export default LiveStatus;
