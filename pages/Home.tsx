import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, TrainFront, Ticket, MapPin, CalendarClock, CreditCard } from 'lucide-react';

const QuickActionCard = ({ icon: Icon, label, color, onClick }: any) => (
  <button 
    onClick={onClick}
    className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center justify-center hover:shadow-md transition-shadow aspect-square"
  >
    <div className={`p-3 rounded-full ${color} mb-3`}>
      <Icon size={24} className="text-white" />
    </div>
    <span className="text-xs font-semibold text-gray-700 text-center">{label}</span>
  </button>
);

const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="p-4 space-y-6">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-blue-700 to-indigo-800 rounded-2xl p-6 text-white shadow-lg">
        <h2 className="text-2xl font-bold mb-1">Hello, Welcome to RailTrack..</h2>
        <p className="text-blue-100 text-sm mb-4">Where would you like to go today?</p>
        <div 
            onClick={() => navigate('/search')}
            className="bg-white/10 backdrop-blur-md p-3 rounded-lg flex items-center text-blue-50 cursor-pointer hover:bg-white/20 transition"
        >
          <Search size={18} className="mr-3" />
          <span className="text-sm">Search trains, stations...</span>
        </div>
      </div>

      {/* Grid Menu */}
      <div>
        <h3 className="text-sm font-bold text-gray-800 mb-3 uppercase tracking-wider">Services</h3>
        <div className="grid grid-cols-3 gap-4">
            <QuickActionCard 
                icon={TrainFront} 
                label="Live Status" 
                color="bg-emerald-500" 
                onClick={() => navigate('/status')} 
            />
            <QuickActionCard 
                icon={Ticket} 
                label="PNR Status" 
                color="bg-amber-500" 
                onClick={() => navigate('/pnr')} 
            />
            <QuickActionCard 
                icon={Search} 
                label="Search Train" 
                color="bg-blue-600" 
                onClick={() => navigate('/search')} 
            />
            <QuickActionCard 
                icon={CalendarClock} 
                label="Schedule" 
                color="bg-purple-500" 
                onClick={() => navigate('/search?tab=schedule')} 
            />
            <QuickActionCard 
                icon={MapPin} 
                label="Live Station" 
                color="bg-rose-500" 
                onClick={() => navigate('/status?tab=station')} 
            />
            <QuickActionCard 
                icon={CreditCard} 
                label="Fare Check" 
                color="bg-cyan-600" 
                onClick={() => navigate('/search')} 
            />
        </div>
      </div>

      {/* Recent or Featured (Placeholder) */}
      <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
        <div className="flex justify-between items-center mb-3">
             <h3 className="font-bold text-gray-800">Popular Routes</h3>
             <span className="text-xs text-blue-600 font-medium">View All</span>
        </div>
        <div className="space-y-3">
            {[1, 2].map((i) => (
                <div key={i} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg cursor-pointer">
                    <div className="flex items-center">
                        <div className="h-10 w-10 bg-gray-100 rounded-full flex items-center justify-center mr-3">
                            <TrainFront size={20} className="text-gray-500"/>
                        </div>
                        <div>
                            <p className="font-semibold text-sm text-gray-800">Mumbai to Delhi</p>
                            <p className="text-xs text-gray-400">Daily • 12 Trains</p>
                        </div>
                    </div>
                    <div className="text-right">
                         <p className="text-xs font-bold text-gray-700">From ₹850</p>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
