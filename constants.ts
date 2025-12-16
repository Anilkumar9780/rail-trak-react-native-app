// constants.ts

// Toggle this to false if you are running the actual backend locally
export const USE_MOCK_DATA = true; 

export const API_BASE_URL = 'http://localhost:5000/api/irctc1/v1';

export const APP_COLORS = {
  primary: '#1e3a8a', // blue-900
  secondary: '#f59e0b', // amber-500
  success: '#10b981', // emerald-500
  danger: '#ef4444', // red-500
};

export const MOCK_PNR_DATA = {
  pnr: '1234567890',
  trainNo: '12936',
  trainName: 'SURAT BANDRA EXP',
  doj: '20-12-2025',
  passengers: [
    { passengerIndex: 1, currentStatus: 'CNF', bookingStatus: 'S5, 12' },
    { passengerIndex: 2, currentStatus: 'CNF', bookingStatus: 'S5, 13' }
  ],
  chartPrepared: true
};

export const MOCK_LIVE_STATUS = {
  trainNo: '15212',
  currentStation: 'BVI',
  lastUpdated: '10:30 AM',
  stations: [
    { stationCode: 'ST', stationName: 'Surat', scheduledArrival: '08:00', actualArrival: '08:00', scheduledDeparture: '08:05', actualDeparture: '08:05', status: 'Passed', delay: 0 },
    { stationCode: 'VAPI', stationName: 'Vapi', scheduledArrival: '09:30', actualArrival: '09:45', scheduledDeparture: '09:35', actualDeparture: '09:50', status: 'Passed', delay: 15 },
    { stationCode: 'BVI', stationName: 'Borivali', scheduledArrival: '11:00', actualArrival: '11:15', scheduledDeparture: '11:05', actualDeparture: '11:20', status: 'Current', delay: 15 },
    { stationCode: 'BDTS', stationName: 'Bandra Terminus', scheduledArrival: '12:00', actualArrival: '12:15', scheduledDeparture: '12:00', actualDeparture: '12:15', status: 'Upcoming', delay: 15 },
  ]
};

export const MOCK_TRAIN_SEARCH = [
  { trainNo: '12936', trainName: 'SURAT BANDRA EXP', source: 'ST', destination: 'BDTS', departureTime: '16:00', arrivalTime: '20:30' },
  { trainNo: '19038', trainName: 'AVADH EXPRESS', source: 'BJU', destination: 'BDTS', departureTime: '10:00', arrivalTime: '04:00' },
];
