// components/EmergencyCard.js
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const EmergencyCard = ({ request, onAccept, onReject }) => {
    return (
        <View style={styles.card}>
            <View style={styles.header}>
                <Text style={styles.title}>EMERGENCY ALERT</Text>
            </View>
            <View style={styles.content}>
                <Text style={styles.label}>Patient Name:</Text>
                <Text style={styles.value}>{request.patientName}</Text>

                <Text style={styles.label}>Emergency Type:</Text>
                <Text style={styles.value}>{request.emergencyType}</Text>

                <Text style={styles.label}>Location:</Text>
                <Text style={styles.value}>{request.location.address}</Text>

                <Text style={styles.label}>Distance:</Text>
                <Text style={styles.value}>2.5 km away (Estimated)</Text>
            </View>
            <View style={styles.actions}>
                <TouchableOpacity style={[styles.button, styles.rejectButton]} onPress={onReject}>
                    <Text style={styles.buttonText}>Reject</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.button, styles.acceptButton]} onPress={onAccept}>
                    <Text style={styles.buttonText}>Accept</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: 'white',
        borderRadius: 12,
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        margin: 16,
        overflow: 'hidden',
    },
    header: {
        backgroundColor: '#FF3B30', // Red for emergency
        padding: 12,
        alignItems: 'center',
    },
    title: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
    },
    content: {
        padding: 16,
    },
    label: {
        fontSize: 14,
        color: '#666',
        marginTop: 8,
    },
    value: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
    },
    actions: {
        flexDirection: 'row',
        borderTopWidth: 1,
        borderTopColor: '#eee',
    },
    button: {
        flex: 1,
        padding: 16,
        alignItems: 'center',
    },
    rejectButton: {
        backgroundColor: '#f8f9fa',
    },
    acceptButton: {
        backgroundColor: '#28a745', // Green for accept
    },
    buttonText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333', // Default for reject
    },
});

export default EmergencyCard;
