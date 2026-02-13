// services/api.js

const MOCK_REQUESTS = [
  {
    id: '1',
    patientName: 'John Doe',
    phone: '123-456-7890',
    emergencyType: 'Cardiac Arrest',
    location: {
      latitude: 12.9716, // Example coordinates (Bangalore)
      longitude: 77.5946,
      address: 'Cubbon Park, Bangalore',
    },
    hospital: {
      name: 'City General Hospital',
      latitude: 12.9720,
      longitude: 77.6000,
    },
    status: 'pending', // pending, accepted, en_route, arrived, transporting, completed
  },
];

export const fetchEmergencyRequests = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(MOCK_REQUESTS);
    }, 1000);
  });
};

export const updateEmergencyStatus = async (id, status) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(`Updated status for ${id} to ${status}`);
      resolve({ success: true, status });
    }, 500);
  });
};

export const sendLiveLocation = async (coords) => {
  // Simulate sending location to backend
  console.log('Sending location:', coords);
  return Promise.resolve(true);
};
