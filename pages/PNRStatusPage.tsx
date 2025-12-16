import React, { useState } from 'react';
import { Ticket, User, CheckCircle, AlertTriangle, Clock } from 'lucide-react';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { IRCTCService } from '../services/api';
import { PNRStatus } from '../types';

const PNRStatusPage: React.FC = () => {
  const [pnr, setPnr] = useState('');
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<PNRStatus | null>(null);

  const fetchPNR = async () => {
    if (pnr.length !== 10) return alert('PNR must be 10 digits');
    setLoading(true);
    try {
      const res = await IRCTCService.getPNRStatus(pnr);
      setData(res);
    } catch (e) {
      alert('Failed to fetch PNR');
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    if (status.includes('CNF')) return 'text-emerald-600 bg-emerald-50 border-emerald-200';
    if (status.includes('WL')) return 'text-red-600 bg-red-50 border-red-200';
    if (status.includes('RAC')) return 'text-amber-600 bg-amber-50 border-amber-200';
    return 'text-gray-600 bg-gray-50';
  };

  return (
    <div className="p-4">
      <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 mb-6">
        <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
            <Ticket className="mr-2 text-blue-600" size={20} />
            Check PNR Status
        </h2>
        <Input
            placeholder="Enter 10-digit PNR Number"
            maxLength={10}
            value={pnr}
            onChange={(e) => setPnr(e.target.value.replace(/\D/g, ''))}
            className="text-lg tracking-widest font-mono"
        />
        <Button fullWidth onClick={fetchPNR} disabled={loading}>
            {loading ? 'Checking...' : 'Get Status'}
        </Button>
      </div>

      {data && (
        <div className="space-y-4">
            <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
                <div className="bg-slate-800 text-white p-4">
                    <div className="flex justify-between items-center mb-2">
                        <span className="text-xs font-medium bg-slate-700 px-2 py-1 rounded">PNR: {data.pnr}</span>
                        {data.chartPrepared ? (
                            <span className="text-xs font-bold text-emerald-400 flex items-center">
                                <CheckCircle size={12} className="mr-1" /> Chart Prepared
                            </span>
                        ) : (
                            <span className="text-xs font-bold text-amber-400 flex items-center">
                                <Clock size={12} className="mr-1" /> Chart Not Prepared
                            </span>
                        )}
                    </div>
                    <h3 className="text-xl font-bold">{data.trainNo} &bull; {data.trainName}</h3>
                    <p className="text-sm text-slate-300 mt-1">Journey Date: {data.doj}</p>
                </div>
                
                <div className="p-4">
                    <h4 className="text-xs font-bold text-gray-500 uppercase mb-3">Passenger Details</h4>
                    <div className="space-y-3">
                        {data.passengers.map((p) => (
                            <div key={p.passengerIndex} className="flex justify-between items-center p-3 rounded-lg border border-gray-100 bg-gray-50">
                                <div className="flex items-center">
                                    <div className="bg-white p-2 rounded-full border border-gray-200 mr-3">
                                        <User size={16} className="text-gray-600" />
                                    </div>
                                    <span className="font-medium text-gray-700">Passenger {p.passengerIndex}</span>
                                </div>
                                <div className={`px-3 py-1 rounded-full text-xs font-bold border ${getStatusColor(p.currentStatus)}`}>
                                    {p.currentStatus}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 flex items-start">
                 <AlertTriangle className="text-blue-600 flex-shrink-0 mt-0.5 mr-3" size={18} />
                 <p className="text-xs text-blue-800 leading-relaxed">
                    Predictions are based on historical data. Final chart preparation is usually done 4 hours before departure.
                 </p>
            </div>
        </div>
      )}
    </div>
  );
};

export default PNRStatusPage;
