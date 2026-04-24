import { Platform } from 'react-native';

// Dynamically determine the correct API URL based on environment and platform
export const getApiUrl = () => {
  // If we are on web, localhost always perfectly resolves to the host machine.
  if (Platform.OS === 'web') return 'http://localhost:5000';

  // For mobile devices, use the computer's IP address
  return 'http://192.168.100.38:5000';
};

export const API_URL = getApiUrl();
