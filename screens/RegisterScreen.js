import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebaseConfig";
import { RFPercentage } from "react-native-responsive-fontsize";

const RegisterScreen = ({ navigation }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleRegister = async () => {
    if (password !== confirmPassword) {
      alert("Las contraseñas no coinciden");
      return;
    }
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      alert("Registro exitoso");
      navigation.navigate("Login");
    } catch (error) {
      console.error("Error en el registro:", error.message);
      alert(error.message);
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
        <Text style={styles.backButtonText}>← Volver</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Regístrate</Text>
      <Text style={styles.subtitle}>Los compas nunca faltarán...</Text>

      <View style={styles.formContainer}>
        <Text style={styles.label}>Nombre Completo</Text>
        <TextInput
          style={styles.input}
          placeholder="Ej: Juan Pérez"
          value={name}
          onChangeText={setName}
        />

        <Text style={styles.label}>Correo Electrónico</Text>
        <TextInput
          style={styles.input}
          placeholder="example@gmail.com"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />

        <Text style={styles.label}>Contraseña</Text>
        <TextInput
          style={styles.input}
          placeholder="8-Caracteres"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <Text style={styles.label}>Confirmar Contraseña</Text>
        <TextInput
          style={styles.input}
          placeholder="8-Caracteres"
          secureTextEntry
          value={confirmPassword}
          onChangeText={setConfirmPassword}
        />

        <TouchableOpacity onPress={handleRegister} style={styles.button}>
          <Text style={styles.buttonText}>Registrarme</Text>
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
    backgroundColor: "#F5F5F5",
  },
  backButton: {
    position: "absolute",
    top: 50,
    left: 20,
    padding: 10,
  },
  backButtonText: {
    fontSize: RFPercentage(2.5),
    color: "#333",
    fontWeight: "bold",
  },
  title: {
    fontSize: RFPercentage(3.5),
    fontWeight: "bold",
    color: "#333",
    textAlign: "center",
    marginBottom: 20,
  },
  subtitle: {
    fontSize: RFPercentage(2.5),
    color: "#666",
    marginBottom: 20,
    textAlign: "center",
  },
  formContainer: {
    backgroundColor: "#FFF",
    width: "90%",
    padding: 20,
    borderRadius: 15,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 5,
  },
  label: {
    fontSize: RFPercentage(2),
    marginTop: 15,
    width: "100%",
    fontWeight: "bold",
    textAlign: "left",
  },
  input: {
    backgroundColor: "#EDEDED",
    paddingHorizontal: 10,
    paddingVertical: 10,
    borderRadius: 10,
    width: "100%",
    marginBottom: 10,
    fontSize: RFPercentage(2),
  },
  button: {
    backgroundColor: "#007AFF",
    paddingVertical: 15,
    width: "80%",
    borderRadius: 15,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,
    marginTop: 20,
  },
  buttonText: {
    fontWeight: "bold",
    fontSize: RFPercentage(2.5),
    color: "#FFF",
  },
});

export default RegisterScreen;
