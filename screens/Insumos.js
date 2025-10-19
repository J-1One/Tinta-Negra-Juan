import React, { useState, useCallback } from 'react';
import { View, Text, FlatList, Button, StyleSheet, Alert, TouchableOpacity } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import {
    obtenerInsumos,
    eliminarInsumo,
    crearInsumo,
    actualizarInsumo,
    } from '../src/servicios/InsumosService'
    import InsumoFormModal from '../componentes/InsumoFormModal'; // <-- Crearemos este componente a continuación
    import DetalleInsumoModal from '../componentes/DetalleInsumoModal';

    // Función de validación regex
const validateInsumo = (insumo) => {
    const nombreRegex = /^[A-Za-z0-9\s]{3,50}$/; // Letras, números y espacios, 3-50 chars
    const stockRegex = /^\d{1,5}$/; // Solo números enteros hasta 5 dígitos

    if (!nombreRegex.test(insumo.nombre)) {
        Alert.alert('Error', 'Nombre inválido. Solo letras, números y espacios, 3-50 caracteres.');
        return false;
    }
    if (!stockRegex.test(insumo.stock)) {
        Alert.alert('Error', 'Stock inválido. Debe ser un número entero hasta 5 dígitos.');
        return false;
    }
    return true;
};
    
    export default function Insumos() {
    const [insumos, setInsumos] = useState([]);
    const [modalVisible, setModalVisible] = useState(false);
    const [selectedInsumo, setSelectedInsumo] = useState(null);

    // Función para cargar los datos
    const fetchInsumos = async () => {
        const data = await obtenerInsumos();
        setInsumos(data);
    };

    // useFocusEffect se ejecuta cada vez que la pantalla vuelve a estar en foco
    useFocusEffect(
        useCallback(() => {
        fetchInsumos();
        }, [])
    );

    // --- MANEJADORES DE ACCIONES ---

    // 1. Abrir modal para CREAR
    const handleCreate = () => {
        setSelectedInsumo(null); // No hay ningún insumo seleccionado
        setModalVisible(true);
    };

    // 2. Abrir modal para ACTUALIZAR
    const handleEdit = (insumo) => {
        setSelectedInsumo(insumo); // Guarda el insumo que queremos editar
        setModalVisible(true);
    };

    // 3. Manejador para ELIMINAR
    const handleDelete = (id) => {
        Alert.alert(
        'Confirmar Eliminación',
        '¿Estás seguro de que quieres eliminar este insumo?',
        [
            { text: 'Cancelar', style: 'cancel' },
            {
            text: 'Eliminar',
            style: 'destructive',
            onPress: async () => {
                await eliminarInsumo(id);
                await fetchInsumos(); // Refresca la lista
            },
            },
        ]
        );
    };

    // 4. Manejador para GUARDAR (Crea o Actualiza)
    const handleSave = async (insumoData) => {
    // Validación antes de guardar
    if (!validateInsumo(insumoData)) return;

    // Confirmación antes de guardar
    Alert.alert(
        'Confirmar Guardado',
        selectedInsumo
            ? '¿Deseas guardar los cambios en este insumo?'
            : '¿Deseas crear este nuevo insumo?',
        [
            { text: 'Cancelar', style: 'cancel' },
            {
                text: 'Confirmar',
                onPress: async () => {
                    try {
                        if (selectedInsumo) {
                            await actualizarInsumo(selectedInsumo.id, insumoData);
                        } else {
                            await crearInsumo(insumoData);
                        }
                        await fetchInsumos(); // Refresca la lista
                        setModalVisible(false); // Cierra el modal
                    } catch (error) {
                        console.error('Error al guardar:', error);
                        Alert.alert('Error', 'No se pudo guardar el insumo.');
                    }
                },
            },
        ]
    );
};

    // 5. Estado para manejar el modal de detalle
    const [detalleModalVisible, setDetalleModalVisible] = useState(false);
    const [insumoDetalle, setInsumoDetalle] = useState(null);


    // --- RENDERIZADO ---

    const renderInsumo = ({ item }) => (
        <TouchableOpacity
            style={styles.itemContainer}
            onPress={() => {
                setInsumoDetalle(item);
            setDetalleModalVisible(true);
            }}
        >
            <View style={styles.itemInfo}>
                <Text style={styles.itemTitle}>{item.nombre}</Text>
                <Text style={styles.itemSubtitle}>Cantidad: {item.stock}</Text>
            </View>
            <View style={styles.itemActions}>
                <Button title="Editar" onPress={() => handleEdit(item)} color="#000000ff" />
                <Button title="Borrar" onPress={() => handleDelete(item.id)} color="#000000ff" />
            </View>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <Button title="Agregar Nuevo Insumo" onPress={handleCreate} color="#000000ff" />
            <FlatList
                data={insumos}
                renderItem={renderInsumo}
                keyExtractor={(item) => item.id}
                style={styles.list}
            />
            <InsumoFormModal
                visible={modalVisible}
                onClose={() => setModalVisible(false)}
                onSave={handleSave}
                insumoActual={selectedInsumo}
            />
            <DetalleInsumoModal
                visible={detalleModalVisible}
                onClose={() => setDetalleModalVisible(false)}
                insumo={insumoDetalle}
/>
        </View>
    );
}

    // --- ESTILOS ---
    const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 10,
        backgroundColor: '#ffffffff',

    },
    list: {
        marginTop: 10,
    },
    itemContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: 'white',
        padding: 15,
        marginVertical: 5,
        borderRadius: 8,
        elevation: 2,
    },
    itemInfo: {
        flex: 1,
    },
    itemTitle: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    itemSubtitle: {
        fontSize: 14,
        color: '#666',
    },
    itemActions: {
        flexDirection: 'row',
        gap: 5,
    },
});