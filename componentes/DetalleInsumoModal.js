import React from 'react';
import { Modal, View, Text, Button, StyleSheet } from 'react-native';

export default function DetalleInsumoModal({ visible, onClose, insumo }) {
    if (!insumo) return null;

    return (
        <Modal
            visible={visible}
            animationType="slide"
            transparent={true}
            onRequestClose={onClose}
        >
            <View style={styles.overlay}>
                <View style={styles.modalContainer}>
                    <Text style={styles.title}>{insumo.nombre}</Text>
                    <Text style={styles.label}>Cantidad: {insumo.stock}</Text>
                    <Text style={styles.label}>ID: {insumo.id}</Text>

                    <Button title="Cerrar" onPress={onClose} />
                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.5)',
    },
    modalContainer: {
        backgroundColor: 'white',
        padding: 20,
        borderRadius: 10,
        width: '80%',
        alignItems: 'center',
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    label: {
        fontSize: 16,
        marginBottom: 5,
    },
});
