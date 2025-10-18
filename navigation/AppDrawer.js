import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import {
    createDrawerNavigator,
    DrawerContentScrollView, // Componente para hacer scroll en el menú
    DrawerItemList,          // Renderiza tus <Drawer.Screen> automáticamente
    } from '@react-navigation/drawer';

    // --- Tus pantallas ---
    import Insumos from '../screens/Insumos';
    import AppTabs from './AppTabs';

    // --- Lógica de Firebase Auth ---
    import { auth } from '../src/config/firebaseConfig'; 
    import { signOut } from 'firebase/auth';

    // --- (Opcional) Icono para el botón ---
    import Ionicons from 'react-native-vector-icons/Ionicons';

    const Drawer = createDrawerNavigator();

    // -----------------------------------------------------------------
    // 1. CREA EL COMPONENTE DE CONTENIDO DEL MENÚ PERSONALIZADO
    // -----------------------------------------------------------------
    function CustomDrawerContent(props) {
    
            const handleLogOut = async () => {
                try {
                    await signOut(auth);  
                    showToast({ type: "success", text: "Se cerro sesión correctamente" });
                    // Navega a la pantalla de Login
                    navigation.replace('Login');  
                } catch (error) {
                    showToast({ type: "error", text: "No se pudo cerrar sesión" });
                }
            };

    return (
        <View style={{ flex: 1 }}>
        {/* Parte 1: El contenido normal del menú (Insumos, Productos, etc.) */}
        <DrawerContentScrollView {...props}>
            <DrawerItemList {...props} />
        </DrawerContentScrollView>

        {/* Parte 2: Tu botón de "Cerrar Sesión" personalizado */}
        <View style={styles.logoutSection}>
            <TouchableOpacity onPress={handleLogOut} style={styles.logoutButton}>
            <Ionicons name="log-out-outline" size={22} color="#dc3545" />
            <Text style={styles.logoutText}>Cerrar Sesión</Text>
            </TouchableOpacity>
        </View>
        </View>
    );
    }

    export default function AppDrawer() {
    return (
        <Drawer.Navigator
        initialRouteName="Insumos"
        screenOptions={{
            headerShown: true,
            headerTitleAlign: 'center',
        }}
        // 👇 ¡AQUÍ ESTÁ LA MAGIA! 👇
        // Le decimos al navegador que use nuestro componente
        // personalizado para renderizar su contenido.
        drawerContent={(props) => <CustomDrawerContent {...props} />}
        >
        {/* Estas pantallas se renderizarán automáticamente por 'DrawerItemList' */}
        <Drawer.Screen name="Insumos" component={Insumos} />
        <Drawer.Screen name="Productos" component={'productos'} /> 
        <Drawer.Screen name="Proveedores" component={'proveedores'} />
        <Drawer.Screen name="Pedidos" component={'pedidos'} />
        <Drawer.Screen 
            name="Inicio" 
            component={AppTabs} 
            options={{ headerShown: false }} 
        />
        </Drawer.Navigator>
    );
    }

    // --- (Opcional) Estilos para el botón de logout ---
    const styles = StyleSheet.create({
    logoutSection: {
        padding: 20,
        borderTopWidth: 1,
        borderTopColor: '#e0e0e0'
    },
    logoutButton: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 10,
    },
    logoutText: {
        marginLeft: 15,
        fontSize: 16,
        fontWeight: '600',
        color: '#dc3545',
    }
});