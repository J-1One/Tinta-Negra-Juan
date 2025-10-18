import React from 'react';
import { View, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { ImageBackground } from 'react-native';

export default function Fondo({ children }) {
    return (
        <LinearGradient
        colors={['#ffffffff', '#e6e6eb']}
        style={styles.gradient}
        >
        <ImageBackground
            source={require('../assets/pattern.jpg')} 
            style={styles.background}
            imageStyle={{ opacity: 0.70 }}
        >
            {children}
        </ImageBackground>
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    gradient: {
        flex: 1,
    },
    background: {
        flex: 1,
    },
});