import React, { useState, useEffect } from "react";
import { View, TextInput, Image, TouchableOpacity, Text , StyleSheet,ScrollView} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { uploadToCloudinary } from "../src/cloudinaryUpload";
import { db, auth } from "../src/config/firebaseConfig";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { MaterialIcons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';


export default function EditarPerfilScreen({ navigation }) {
    const [userData, setUserData] = useState({});
    const [image, setImage] = useState(null);
    const [date, setDate] = useState(new Date(userData.fechaNacimiento || Date.now()));
    // Estado para mostrar u ocultar el selector de fecha
    const [showPicker, setShowPicker] = useState(false);
    useEffect(() => {
        // Verificamos que userData y la fecha de nacimiento existan
        if (userData && userData.fechaNacimiento) {
            let fechaGuardada;
            
            // --- CASO A: Si usas Firestore Timestamp ---
            if (typeof userData.fechaNacimiento.toDate === 'function') {
                fechaGuardada = userData.fechaNacimiento.toDate();
            } 
            // --- CASO B: Si es un string (ej: "2023-10-26T18:00:00.000Z") ---
            else {
                fechaGuardada = new Date(userData.fechaNacimiento);
            }
            
            // Actualizamos el estado solo si la fecha es válida
            if (!isNaN(fechaGuardada)) {
                setDate(fechaGuardada);
            }
        }
    }, [userData]);
    const toggleDatePicker = () => {
        setShowPicker(!showPicker);
    };
const onChangeDate = (event, selectedDate) => {
    // 1. Ocultamos el selector de fecha
    setShowPicker(false);

    // 2. Verificamos si el usuario seleccionó una fecha (y no canceló)
    if (selectedDate) {
        // 3. Actualizamos el estado 'date' que controla el TextInput.
        //    ¡Este es el paso que hace que el cambio sea visible!
        setDate(selectedDate);

        // 4. Actualizamos el estado principal 'userData' con la nueva fecha.
        //    Este es el paso que prepara el dato para guardarlo en la DB.
        setUserData({ ...userData, fechaNacimiento: selectedDate });
    }
};
    useEffect(() => {
        const fetchUser = async () => {
        const userRef = doc(db, "users", auth.currentUser.uid);
        const snap = await getDoc(userRef);
        if (snap.exists()) {
            setUserData(snap.data());
            setImage(snap.data().photoURL);
        }
        };
        fetchUser();
    }, []);

    const pickImageAndUpload = async () => {
        const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
        });

        if (!result.canceled) {
        const imageUri = result.assets[0].uri;
        const photoURL = await uploadToCloudinary(imageUri);
        setImage(photoURL);
        }
    };

    const handleSave = async () => {
        const userRef = doc(db, "users", auth.currentUser.uid);
        await updateDoc(userRef, {
        ...userData,
        photoURL: image,
        });
        navigation.goBack();
    };

return (
        <ScrollView contentContainerStyle={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={pickImageAndUpload} style={styles.profileImageContainer}>
                    <Image
                        source={{
                            uri: image || "https://cdn-icons-png.flaticon.com/512/149/149071.png",
                        }}
                        style={styles.profileImage}
                    />
                    <View style={styles.iconContainer}>
                        <MaterialIcons name="camera-alt" size={24} color="white" />
                    </View>
                </TouchableOpacity>
                <Text style={styles.editPrompt}>Toca la imagen para cambiarla</Text>
            </View>

            {/* 2. Campos de entrada de datos */}
            {/* Campo Nombre */}
            <View style={styles.inputContainer}>
                <Text style={styles.label}>Nombre</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Escribe tu nombre"
                    value={userData.firstname}
                    onChangeText={(text) => setUserData({ ...userData, firstname: text })}
                />
            </View>

            {/* Campo Apellido */}
            <View style={styles.inputContainer}>
                <Text style={styles.label}>Apellido</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Escribe tu apellido"
                    value={userData.lastname}
                    onChangeText={(text) => setUserData({ ...userData, lastname: text })}
                />
            </View>
            <View style={styles.inputContainer}>
                <Text style={styles.label}>Mail</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Escribe tu mail"
                    value={userData.mail}
                    onChangeText={(text) => setUserData({ ...userData, mail: text })}
                />
            </View>
            <View style={styles.inputContainer}>
                <Text style={styles.label}>Ciudad</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Escribe tu ciudad"
                    value={userData.ciudad}
                    onChangeText={(text) => setUserData({ ...userData, ciudad: text })}
                />
            </View>
            <View style={styles.inputContainer}>
                        <Text style={styles.label}>Fecha de nacimiento</Text>
                        {/* Este TextInput no es editable. Lo usamos solo para mostrar la fecha.
                            Al presionarlo (gracias al TouchableOpacity), abrimos el selector.
                        */}
                        <TouchableOpacity onPress={toggleDatePicker}>
                            <TextInput
                                style={styles.input}
                                // Mostramos la fecha formateada
                                value={date.toLocaleDateString()}
                                editable={false} // Importante: el usuario no puede escribir aquí
                                placeholder="Selecciona tu fecha de nacimiento"
                            />
                        </TouchableOpacity>

                        {/* El componente Date Picker */}
                        {showPicker && (
                            <DateTimePicker
                                mode="date"
                                display="spinner"
                                value={date}
                                onChange={onChangeDate}
                            />
                        )}
                    </View>
            {/* Campo Teléfono */}
            <View style={styles.inputContainer}>
                <Text style={styles.label}>Teléfono</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Escribe tu número de teléfono"
                    value={userData.telefono}
                    onChangeText={(text) => setUserData({ ...userData, telefono: text })}
                    keyboardType="phone-pad" // Teclado numérico para el teléfono
                />
            </View>

            {/* 3. Botón de acción */}
            <TouchableOpacity style={styles.acceptButton} onPress={handleSave}>
                <Text style={styles.acceptButtonText}>Guardar Cambios</Text>
            </TouchableOpacity>
        </ScrollView>
    );
};

// Estilos mejorados y adaptados para esta pantalla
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
    profileImageContainer: {
        position: 'relative', // Necesario para posicionar el ícono encima
    },
    profileImage: {
        width: 120, // Ajustado a tu estilo en línea original
        height: 120,
        borderRadius: 60,
    },
    iconContainer: {
        position: 'absolute',
        bottom: 5,
        right: 5,
        backgroundColor: 'rgba(0, 0, 0, 0.5)', // Fondo semitransparente
        padding: 8,
        borderRadius: 20,
    },
    editPrompt: {
        fontSize: 14,
        fontWeight: '400',
        color: '#555',
        marginTop: 10,
    },
    inputContainer: {
        width: '100%',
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
        padding: 12,
        color: '#333',
        backgroundColor: '#f9f9f9',
        fontSize: 16,
    },
    acceptButton: {
        backgroundColor: '#000',
        borderRadius: 10,
        paddingVertical: 15,
        alignItems: 'center',
        marginTop: 25,
        width: '100%',
    },
    acceptButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
});