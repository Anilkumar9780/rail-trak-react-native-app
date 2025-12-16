// types.ts

export interface Station {
  code: string;
  name: string;
}

export interface Train {
  trainNo: string;
  trainName: string;
  source?: string;
  destination?: string;
  departureTime?: string;
  arrivalTime?: string;
}

export interface PNRStatus {
  pnr: string;
  trainNo: string;
  trainName: string;
  doj: string;
  passengers: Array<{
    passengerIndex: number;
    currentStatus: string;
    bookingStatus: string;
  }>;
  chartPrepared: boolean;
}

export interface LiveStatusStation {
  stationCode: string;
  stationName: string;
  scheduledArrival: string;
  actualArrival: string;
  scheduledDeparture: string;
  actualDeparture: string;
  status: 'Passed' | 'Upcoming' | 'Current';
  delay: number; // in minutes
}

export interface LiveTrainStatusResponse {
  trainNo: string;
  currentStation: string;
  stations: LiveStatusStation[];
  lastUpdated: string;
}

export interface RouteParams {
  fromStationCode: string;
  toStationCode: string;
  dateOfJourney: string;
}

export interface AvailabilityParams {
  trainNo: string;
  fromStationCode: string;
  toStationCode: string;
  classCode: string;
  quota: string;
  date: string;
}

export interface SeatAvailability {
  date: string;
  status: string; // e.g., "AVAILABLE 102", "WL 45"
  fare: number;
}
