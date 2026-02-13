// services/LocationService.js
import * as Location from 'expo-location';

export const requestLocationPermissions = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
        throw new Error('Permission to access location was denied');
    }
    return true;
};

export const getCurrentLocation = async () => {
    return await Location.getCurrentPositionAsync({});
};

export const watchLocation = async (callback) => {
    return await Location.watchPositionAsync(
        {
            accuracy: Location.Accuracy.High,
            timeInterval: 5000,
            distanceInterval: 10,
        },
        (location) => {
            callback(location.coords);
        }
    );
};
