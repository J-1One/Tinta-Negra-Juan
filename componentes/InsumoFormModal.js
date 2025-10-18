import React, { useState, useEffect } from 'react';
import { View, Text, Modal, TextInput, Button, StyleSheet } from 'react-native';

export default function InsumoFormModal({ visible, onClose, onSave, insumoActual }) {
  // Asumiré que tus insumos tienen 'nombre' y 'cantidad'
  // ¡Ajusta estos campos a tu modelo de datos!
    const [nombre, setNombre] = useState('');
    const [cantidad, setCantidad] = useState('');
    
    // Este useEffect vigila si 'insumoActual' cambia
    useEffect(() => {
        if (insumoActual) {
        // Si estamos editando, rellenamos el formulario
        setNombre(insumoActual.nombre || '');
        setCantidad(String(insumoActual.cantidad || ''));
        } else {
        // Si estamos creando, limpiamos el formulario
        setNombre('');
        setCantidad('');
        }
    }, [insumoActual]); // Se ejecuta cada vez que 'insumoActual' cambia

    const handleSaveClick = () => {
        // Validaciones básicas (opcional)
        if (!nombre || !cantidad) {
        Alert.alert('Campos vacíos', 'Por favor, completa todos los campos.');
        return;
        }

        // Preparamos el objeto con los datos
        const insumoData = {
        nombre: nombre,
        cantidad: parseInt(cantidad, 10), // Convertimos cantidad a número
        // ...agrega aquí otros campos que tengas (precio, unidad, etc.)
        };

        onSave(insumoData); // Enviamos los datos a la pantalla principal
        
        // Limpiamos el formulario y cerramos (la pantalla principal se encarga de cerrar)
        setNombre('');
        setCantidad('');
    };

    const handleClose = () => {
        // Limpiamos el formulario antes de cerrar
        setNombre('');
        setCantidad('');
        onClose();
    };

    return (
        <Modal
        animationType="slide"
        transparent={true}
        visible={visible}
        onRequestClose={handleClose}
        >
        <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>
                {insumoActual ? 'Editar Insumo' : 'Nuevo Insumo'}
            </Text>
            
            <TextInput
                placeholder="Nombre del Insumo"
                value={nombre}
                onChangeText={setNombre}
                style={styles.input}
            />
            <TextInput
                placeholder="Cantidad"
                value={cantidad}
                onChangeText={setCantidad}
                style={styles.input}
                keyboardType="numeric" // Teclado numérico para la cantidad
            />

            <View style={styles.buttonContainer}>
                <Button title="Cancelar" onPress={handleClose} color="#6c757d" />
                <Button title="Guardar" onPress={handleSaveClick} />
            </View>
            </View>
        </View>
        </Modal>
    );
    }

    // --- ESTILOS ---
    const styles = StyleSheet.create({
    modalOverlay: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.5)', // Fondo semitransparente
    },
    modalContent: {
        width: '90%',
        backgroundColor: 'white',
        borderRadius: 10,
        padding: 20,
        elevation: 5,
    },
    modalTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 20,
        textAlign: 'center',
    },
    input: {
        borderWidth: 1,
        borderColor: '#ddd',
        padding: 10,
        borderRadius: 5,
        marginBottom: 15,
        fontSize: 16,
    },
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginTop: 10,
    },
});