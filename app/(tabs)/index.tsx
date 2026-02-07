import { router } from 'expo-router';
import React from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
export default function HomeScreen() {

  const userData = {
    name: 'Smerling',
    lastName: 'Varela',
    email: '20163668@itla.edu.do',
  };

  const menuOptions = [
    {
      id: 1,
      title: 'Sumadora',
      description: 'Suma dos números',
      screen: 'SumadoraScreen',
      icon: '➕',
      color: '#4CAF50',
    },
    {
      id: 2,
      title: 'Traductor de Números',
      description: 'Convierte números a letras',
      screen: 'TraductorScreen',
      icon: '🔤',
      color: '#2196F3',
    },
    {
      id: 3,
      title: 'Tabla de Multiplicar',
      description: 'Muestra tablas hasta el 13',
      screen: 'TablaMultiplicarScreen',
      icon: '✖️',
      color: '#FF9800',
    },
    {
      id: 4,
      title: 'Experiencia Personal',
      description: 'Video explicativo',
      screen: 'ExperienciaScreen',
      icon: '🎥',
      color: '#9C27B0',
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.profileSection}>
        <View style={styles.imageContainer}>
          <View style={styles.imagePlaceholder}>
            <Image style={styles.pic} source={require('../../assets/images/smerling-pic.jpeg')} />
          </View>
        </View>

        <View style={styles.userInfo}>
          <Text style={styles.infoLabel}>Nombre:</Text>
          <Text style={styles.infoValue}>{userData.name}</Text>

          <Text style={styles.infoLabel}>Apellido:</Text>
          <Text style={styles.infoValue}>{userData.lastName}</Text>

          <Text style={styles.infoLabel}>Correo Electrónico:</Text>
          <Text style={styles.infoValue}>{userData.email}</Text>
        </View>
      </View>

      <View style={styles.menuSection}>
        <Text style={styles.menuTitle}>Menú Principal</Text>

        {menuOptions.map((option) => (
          <TouchableOpacity
            key={option.id}
            style={[styles.menuButton, { backgroundColor: option.color }]}
            onPress={() => router.push(option.screen as any)}
            activeOpacity={0.7}
          >
            <Text style={styles.menuIcon}>{option.icon}</Text>
            <View style={styles.menuTextContainer}>
              <Text style={styles.menuButtonTitle}>{option.title}</Text>
              <Text style={styles.menuButtonDescription}>{option.description}</Text>
            </View>
            <Text style={styles.arrowIcon}>›</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  pic: {
    width: 120,
    height: 120,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#6200ee',
  },
  profileSection: {
    backgroundColor: '#fff',
    padding: 20,
    marginBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  imageContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  imagePlaceholder: {
    width: 120,
    height: 120,
    backgroundColor: '#e0e0e0',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#6200ee',
  },
  imagePlaceholderText: {
    fontSize: 50,
  },
  imageSubtext: {
    fontSize: 12,
    color: '#666',
    marginTop: 5,
  },
  userInfo: {
    marginTop: 10,
  },
  infoLabel: {
    fontSize: 14,
    color: '#666',
    marginTop: 10,
  },
  infoValue: {
    fontSize: 18,
    color: '#333',
    fontWeight: 'bold',
    marginTop: 2,
  },
  menuSection: {
    padding: 20,
  },
  menuTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  menuButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  menuIcon: {
    fontSize: 30,
    marginRight: 15,
  },
  menuTextContainer: {
    flex: 1,
  },
  menuButtonTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  menuButtonDescription: {
    fontSize: 14,
    color: '#fff',
    opacity: 0.9,
    marginTop: 2,
  },
  arrowIcon: {
    fontSize: 30,
    color: '#fff',
    fontWeight: 'bold',
  },
});