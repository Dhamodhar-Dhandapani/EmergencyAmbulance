// screens/NavigationScreen.js
import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import MapView, { Marker, Polyline } from 'react-native-maps';
import { requestLocationPermissions, watchLocation } from '../services/LocationService';
import { updateEmergencyStatus } from '../services/api';

const NavigationScreen = ({ route, navigation }) => {
    const { request } = route.params;
    const [currentLocation, setCurrentLocation] = useState(null);
    const [status, setStatus] = useState('En Route'); // En Route -> Arrived -> Transporting -> Completed
    const mapRef = useRef(null);

    useEffect(() => {
        (async () => {
            try {
                await requestLocationPermissions();
                await watchLocation((coords) => {
                    setCurrentLocation(coords);
                    // Here you would also call sendLiveLocation(coords) to backend
                });
            } catch (error) {
                console.error(error);
            }
        })();
    }, []);

    const handleStatusUpdate = () => {
        let nextStatus = status;
        switch (status) {
            case 'En Route':
                nextStatus = 'Arrived';
                break;
            case 'Arrived':
                nextStatus = 'Transporting';
                break;
            case 'Transporting':
                nextStatus = 'Completed';
                break;
            case 'Completed':
                navigation.goBack();
                return;
        }
        setStatus(nextStatus);
        updateEmergencyStatus(request.id, nextStatus);
    };

    const getButtonLabel = () => {
        switch (status) {
            case 'En Route': return 'Arrived at Patient';
            case 'Arrived': return 'Start Transport to Hospital';
            case 'Transporting': return 'Arrived at Hospital';
            case 'Completed': return 'Finish';
            default: return 'Update Status';
        }
    };

    return (
        <View style={styles.container}>
            <MapView
                ref={mapRef}
                style={styles.map}
                initialRegion={{
                    latitude: request.location.latitude,
                    longitude: request.location.longitude,
                    latitudeDelta: 0.0922,
                    longitudeDelta: 0.0421,
                }}
                showsUserLocation={true}
            >
                {currentLocation && (
                    <Marker coordinate={currentLocation} title="Ambulance" pinColor="blue" />
                )}
                <Marker coordinate={request.location} title="Patient" pinColor="red" />
                <Marker coordinate={request.hospital} title="Hospital" pinColor="green" />

                {currentLocation && (
                    <Polyline
                        coordinates={[
                            currentLocation,
                            request.location
                        ]}
                        strokeColor="#000" // fallback for routing
                        strokeWidth={3}
                    />
                )}
            </MapView>

            <View style={styles.overlay}>
                <View style={styles.statusCard}>
                    <Text style={styles.statusTitle}>Current Status: {status}</Text>
                    <Text style={styles.destination}>Target: {status === 'Transporting' ? request.hospital.name : request.location.address}</Text>

                    <TouchableOpacity style={styles.actionButton} onPress={handleStatusUpdate}>
                        <Text style={styles.actionText}>{getButtonLabel()}</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    map: {
        width: Dimensions.get('window').width,
        height: Dimensions.get('window').height,
    },
    overlay: {
        position: 'absolute',
        bottom: 30,
        left: 0,
        right: 0,
        padding: 16,
    },
    statusCard: {
        backgroundColor: 'white',
        padding: 16,
        borderRadius: 12,
        elevation: 5,
        shadowColor: '#000',
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
    },
    statusTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 8,
        color: '#FF3B30',
    },
    destination: {
        fontSize: 14,
        color: '#666',
        marginBottom: 16,
    },
    actionButton: {
        backgroundColor: '#007AFF',
        padding: 16,
        borderRadius: 8,
        alignItems: 'center',
    },
    actionText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
    },
});

export default NavigationScreen;
