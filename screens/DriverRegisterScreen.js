import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, KeyboardAvoidingView, Platform, SafeAreaView } from "react-native";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../firebaseConfig";
import { doc, setDoc } from "firebase/firestore";
import { RFPercentage } from "react-native-responsive-fontsize";

const DriverRegisterScreen = ({ navigation }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [license, setLicense] = useState("");
  const [vehicleModel, setVehicleModel] = useState("");
  const [plate, setPlate] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleRegister = async () => {
    if (
      !name || !email || !phone || !license ||
      !vehicleModel || !plate || !password || !confirmPassword
    ) {
      alert("Por favor completa todos los campos");
      return;
    }

    if (password !== confirmPassword) {
      alert("Las contraseñas no coinciden");
      return;
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // Guardar en Firestore
      await setDoc(doc(db, "drivers", user.uid), {
        name,
        email,
        phone,
        license,
        vehicleModel,
        plate,
        createdAt: new Date(),
      });

      alert("Registro de conductor exitoso");
      navigation.navigate("Login");
    } catch (error) {
      console.error("Error en el registro:", error.message);
      alert(error.message);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Text style={styles.backButtonText}>← Volver</Text>
          </TouchableOpacity>

          <Text style={styles.title}>Regístrate como</Text>
          <Text style={styles.title}>Conductor</Text>

          <View style={styles.formContainer}>
            <Text style={styles.label}>Nombre Completo</Text>
            <TextInput style={styles.input} value={name} onChangeText={setName} placeholder="Ej: Juan Pérez" />

            <Text style={styles.label}>Correo Electrónico</Text>
            <TextInput style={styles.input} value={email} onChangeText={setEmail} placeholder="example@gmail.com" keyboardType="email-address" />

            <Text style={styles.label}>Número de Teléfono</Text>
            <TextInput style={styles.input} value={phone} onChangeText={setPhone} placeholder="Ej: 3111234567" keyboardType="phone-pad" />

            <Text style={styles.label}>Licencia de Conducir</Text>
            <TextInput style={styles.input} value={license} onChangeText={setLicense} placeholder="Ej: ABC123456" />

            <Text style={styles.label}>Marca y Modelo del Vehículo</Text>
            <TextInput style={styles.input} value={vehicleModel} onChangeText={setVehicleModel} placeholder="Ej: Toyota Corolla" />

            <Text style={styles.label}>Matrícula</Text>
            <TextInput style={styles.input} value={plate} onChangeText={setPlate} placeholder="Ej: XYZ123" />

            <Text style={styles.label}>Contraseña</Text>
            <TextInput style={styles.input} value={password} onChangeText={setPassword} placeholder="8-Caracteres" secureTextEntry />

            <Text style={styles.label}>Confirmar Contraseña</Text>
            <TextInput style={styles.input} value={confirmPassword} onChangeText={setConfirmPassword} placeholder="8-Caracteres" secureTextEntry />

            <TouchableOpacity onPress={handleRegister} style={styles.button}>
              <Text style={styles.buttonText}>Registrarme</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingTop: 70,
    paddingBottom: 50,
    alignItems: "center",
    backgroundColor: "#F5F5F5",
  },
  backButton: {
    position: "absolute",
    top: 1,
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
    marginBottom: 10,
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

export default DriverRegisterScreen;
