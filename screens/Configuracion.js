import React, { useEffect, useState } from "react";
import { View, Text, Image, Button, ActivityIndicator, StyleSheet ,TouchableOpacity,ScrollView} from "react-native";
import { doc, getDoc } from "firebase/firestore";
import { db, auth } from "../src/config/firebaseConfig";
import { useFocusEffect } from "@react-navigation/native";
import { useCallback } from "react";

export default function Configuracion({ navigation }) {
    const [userData, setUserData] = useState(null);
    const [loading, setLoading] = useState(true);

    // 🔹 Cargar datos del usuario
    useFocusEffect(
    useCallback(() => {
        const fetchUser = async () => {
        try {
            const userRef = doc(db, "users", auth.currentUser.uid);
            const snap = await getDoc(userRef);
            if (snap.exists()) {
            setUserData(snap.data());
            }
        } catch (error) {
            console.error("Error al obtener datos del usuario:", error);
        } finally {
            setLoading(false);
        }
        };

        fetchUser();
    }, [])
    );

    if (loading) {
        return (
        <View style={styles.center}>
            <ActivityIndicator size="large" color="#007AFF" />
        </View>
        );
    }
    
    if (!userData) {
        return (
        <View style={styles.center}>
            <Text>No se encontraron datos del usuario.</Text>
        </View>
        );
    }
    const fechaNacimiento =
    userData.fechaNacimiento?.seconds
    ? new Date(userData.fechaNacimiento.seconds * 1000).toLocaleDateString()
    : "Sin fecha de nacimiento";

return (
        // Usamos ScrollView para que el contenido se adapte a pantallas pequeñas
        <ScrollView contentContainerStyle={styles.container}>
            {/* 1. Cabecera con foto y nombre */}
            <View style={styles.header}>
                <Image
                    source={{
                        uri:
                            userData.photoURL ||
                            "https://cdn-icons-png.flaticon.com/512/149/149071.png",
                    }}
                    style={styles.profileImage}
                />
                <Text style={styles.nombreUsuario}>
                    {userData.firstname} {userData.lastname}
                </Text>
            </View>

            <View style={styles.inputContainer}>
                <Text style={styles.label}>Nombre</Text>
                <Text style={styles.input}>{userData.firstname || "No especificado"}</Text>
            </View>
            <View style={styles.inputContainer}>
                <Text style={styles.label}>Apellido</Text>
                <Text style={styles.input}>{userData.lastname || "No especificado"}</Text>
            </View>
            <View style={styles.inputContainer}>
                <Text style={styles.label}>Mail</Text>
                <Text style={styles.input}>{userData.mail || "No especificado"}</Text>
            </View>
            <View style={styles.inputContainer}>
                <Text style={styles.label}>Teléfono</Text>
                <Text style={styles.input}>{userData.telefono || "No especificado"}</Text>
            </View>

            {/* Campo Ciudad */}
            <View style={styles.inputContainer}>
                <Text style={styles.label}>Ciudad</Text>
                <Text style={styles.input}>{userData.ciudad || "No especificada"}</Text>
            </View>

            {/* Campo Fecha de Nacimiento */}
            <View style={styles.inputContainer}>
                <Text style={styles.label}>Fecha de Nacimiento</Text>
                <Text style={styles.input}>{fechaNacimiento}</Text>
            </View>

            {/* 3. Botón de acción personalizado */}
            <TouchableOpacity
                style={styles.editButton}
                onPress={() => navigation.navigate("EditarPerfil")}
            >
                <Text style={styles.editButtonText}>Editar Perfil</Text>
            </TouchableOpacity>
        </ScrollView>
    );
};

// Tus estilos (no se necesitan cambios aquí, ya están bien definidos)
const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        backgroundColor: '#fff',
        paddingHorizontal: 25,
        paddingTop: 20,
        paddingBottom: 40,
        alignItems: 'center',
    },
    header: {
        alignItems: 'center',
        marginBottom: 25,
    },
    profileImage: {
        width: 110,
        height: 110,
        borderRadius: 55,
        marginBottom: 10, // Agregamos un margen inferior
    },
    nombreUsuario: {
        fontSize: 22, // Un poco más grande para destacar
        fontWeight: 'bold',
        marginTop: 10,
        color: '#000',
    },
    subtitulo: {
        fontSize: 16, // Un poco más grande
        fontWeight: '400',
        color: '#555',
    },
    inputContainer: {
        width: '100%', // Usamos 100% para que se ajuste al padding del contenedor
        marginBottom: 20,
    },
    label: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 8,
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 10,
        paddingVertical: 12,
        paddingHorizontal: 15,
        fontSize: 16,
        color: '#333',
        backgroundColor: '#f9f9f9',
    },
    editButton: {
        backgroundColor: '#000',
        borderRadius: 10,
        paddingVertical: 15,
        alignItems: 'center',
        marginTop: 25,
        width: '100%', // Usamos 100%
    },
    editButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
});