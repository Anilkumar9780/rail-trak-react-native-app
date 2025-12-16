import { API_BASE_URL, USE_MOCK_DATA, MOCK_PNR_DATA, MOCK_LIVE_STATUS, MOCK_TRAIN_SEARCH } from '../constants';
import { PNRStatus, LiveTrainStatusResponse, Train, Station, SeatAvailability } from '../types';

const handleResponse = async (response: Response) => {
  if (!response.ok) {
    const error = await response.text();
    throw new Error(error || response.statusText);
  }
  return response.json();
};

export const IRCTCService = {
  getLiveTrainStatus: async (trainNo: string, startDay: number = 1): Promise<LiveTrainStatusResponse> => {
    if (USE_MOCK_DATA) return new Promise(resolve => setTimeout(() => resolve(MOCK_LIVE_STATUS as unknown as LiveTrainStatusResponse), 1000));
    
    const response = await fetch(`${API_BASE_URL}/live-train-status?trainNo=${trainNo}&startDay=${startDay}`);
    return handleResponse(response);
  },

  getPNRStatus: async (pnrNumber: string): Promise<PNRStatus> => {
    if (USE_MOCK_DATA) return new Promise(resolve => setTimeout(() => resolve(MOCK_PNR_DATA), 1000));

    const response = await fetch(`${API_BASE_URL}/pnr-status?pnrNumber=${pnrNumber}`);
    return handleResponse(response);
  },

  searchTrain: async (query: string): Promise<Train[]> => {
    if (USE_MOCK_DATA) return new Promise(resolve => setTimeout(() => resolve(MOCK_TRAIN_SEARCH), 800));

    const response = await fetch(`${API_BASE_URL}/search-train?query=${query}`);
    return handleResponse(response);
  },

  getTrainsBetweenStations: async (from: string, to: string, date: string): Promise<Train[]> => {
    if (USE_MOCK_DATA) return new Promise(resolve => setTimeout(() => resolve(MOCK_TRAIN_SEARCH), 800));
    
    const response = await fetch(`${API_BASE_URL}/train-between-stations?fromStationCode=${from}&toStationCode=${to}&dateOfJourney=${date}`);
    return handleResponse(response);
  },

  getSeatAvailability: async (params: Record<string, string>): Promise<SeatAvailability[]> => {
    // Mocking seat availability
    if (USE_MOCK_DATA) {
        return new Promise(resolve => setTimeout(() => resolve([
            { date: '20-12-2025', status: 'AVAILABLE 45', fare: 450 },
            { date: '21-12-2025', status: 'RAC 12', fare: 450 },
            { date: '22-12-2025', status: 'WL 10', fare: 450 },
        ]), 1000));
    }
    const queryString = new URLSearchParams(params).toString();
    const response = await fetch(`${API_BASE_URL}/seat-availability?${queryString}`);
    return handleResponse(response);
  }
};
