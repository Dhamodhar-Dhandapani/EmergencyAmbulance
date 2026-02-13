// screens/HomeScreen.js
import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import EmergencyCard from '../components/EmergencyCard';
import { fetchEmergencyRequests } from '../services/api';

const HomeScreen = ({ navigation }) => {
    const [loading, setLoading] = useState(true);
    const [request, setRequest] = useState(null);

    useEffect(() => {
        loadRequests();
    }, []);

    const loadRequests = async () => {
        try {
            const data = await fetchEmergencyRequests();
            if (data && data.length > 0) {
                setRequest(data[0]); // Just pick the first one for demo
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleAccept = () => {
        navigation.navigate('Navigation', { request });
    };

    const handleReject = () => {
        setRequest(null); // Clear request
        // Logic to fetch next request or show empty state
    };

    if (loading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color="#FF3B30" />
            </View>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Ambulance Dashboard</Text>
            </View>
            <View style={styles.content}>
                {request ? (
                    <EmergencyCard
                        request={request}
                        onAccept={handleAccept}
                        onReject={handleReject}
                    />
                ) : (
                    <View style={styles.center}>
                        <Text>No active emergency requests.</Text>
                    </View>
                )}
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    header: {
        padding: 16,
        backgroundColor: 'white',
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333',
    },
    content: {
        flex: 1,
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
});

export default HomeScreen;
