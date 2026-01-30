import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { RFPercentage } from "react-native-responsive-fontsize";
import { Feather } from "@expo/vector-icons"; // ✅ Aquí reemplazamos lucide-react-native

const { width, height } = Dimensions.get("window");

const HomeScreen = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Selecciona tu Opción</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('LlegadaEscuela')}
      >
        <Text style={styles.buttonText}>Llegada a la Escuela</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('SalidaEscuela')}
      >
        <Text style={styles.buttonText}>Salida de la Escuela</Text>
      </TouchableOpacity>

      <View style={styles.navBar}>
        <TouchableOpacity onPress={() => navigation.navigate('Perfil')} style={styles.navButton}>
          <Feather name="user" size={28} color="#007AFF" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('Menu')} style={styles.navButton}>
          <Feather name="menu" size={28} color="#007AFF" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: "center", 
    alignItems: "center", 
    backgroundColor: "#F5F5F5" 
  },
  title: { 
    color: "#333", 
    fontSize: RFPercentage(3.5), 
    textAlign: "center", 
    marginBottom: 30, 
    fontWeight: "bold" 
  },
  button: {
    backgroundColor: "#007AFF",
    paddingVertical: 15,
    width: width * 0.8,
    borderRadius: 15,
    marginBottom: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,
  },
  buttonText: { 
    color: "#FFF", 
    fontWeight: "bold", 
    fontSize: RFPercentage(2.5) 
  },
  navBar: {
    position: "absolute",
    bottom: 30,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: "#FFFFFF",
    paddingVertical: 15,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 10,
  },
  navButton: {
    alignItems: "center",
  },
});

export default HomeScreen;
