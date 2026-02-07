import React from 'react';

import { Stack } from 'expo-router';

export default function Layout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: '#6200ee' },
        headerTintColor: '#fff',
        headerTitleStyle: { fontWeight: 'bold' },
        // headerShown: false
      }}
    >
      <Stack.Screen name="(tabs)" options={{ title: '' }} />
      <Stack.Screen name="index" options={{ title: 'Página Inicial' }} />
      <Stack.Screen name="Sumadora" options={{ title: 'Sumadora' }} />
      <Stack.Screen name="Traductor" options={{ title: 'Traductor de Números' }} />
      <Stack.Screen name="TablaMultiplicar" options={{ title: 'Tabla de Multiplicar' }} />
      <Stack.Screen name="ExperienciaPersonal" options={{ title: 'Experiencia Personal' }} />
    </Stack>
  );
}