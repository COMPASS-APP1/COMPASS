import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

const TripSummaryScreen = () => {
  const navigation = useNavigation();

  const handleComplete = () => {
    // Puedes cambiar 'Home' por la pantalla a la que quieras redirigir
    navigation.navigate('DriverRequests');
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>🎉 Viaje finalizado</Text>
      <Text style={styles.text}>Gracias por completar el viaje.</Text>

      <TouchableOpacity style={styles.button} onPress={handleComplete}>
        <Text style={styles.buttonText}>Completado</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  text: {
    fontSize: 16,
    color: '#555',
    marginBottom: 40,
  },
  button: {
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 10,
  },
  buttonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default TripSummaryScreen;
