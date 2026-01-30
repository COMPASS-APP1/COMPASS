import React, { useState } from "react";
import {
  View, Text, TextInput, TouchableOpacity, Image,
  StyleSheet, Dimensions, Modal
} from "react-native";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebaseConfig";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebaseConfig";
import { RFPercentage } from "react-native-responsive-fontsize";

const { width } = Dimensions.get("window");

const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [modalVisible, setModalVisible] = useState(false);

  // Iniciar sesión con email y contraseña
  const handleLogin = async () => {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      const driverRef = doc(db, "drivers", user.uid);
      const driverSnap = await getDoc(driverRef);

      if (driverSnap.exists()) {
        console.log("✅ Usuario es conductor");
        navigation.navigate("DriverRequests");
      } else {
        console.log("✅ Usuario es cliente normal");
        navigation.navigate("Menu");
      }

    } catch (error) {
      console.error("❌ Error en el login:", error.message);
      alert("Correo o contraseña incorrectos.");
    }
  };

  return (
    <View style={styles.container}>
      <Image source={require("../assets/login-illustration.png")} style={styles.image} />
      <Text style={styles.title}>Bienvenido</Text>

      <View style={styles.inputContainer}>
        <TextInput
          placeholder="example@gmail.com"
          value={email}
          onChangeText={setEmail}
          style={styles.input}
        />
      </View>
      <View style={styles.inputContainer}>
        <TextInput
          placeholder="********"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          style={styles.input}
        />
      </View>

      <TouchableOpacity onPress={handleLogin} style={styles.button}>
        <Text style={styles.buttonText}>Iniciar Sesión</Text>
      </TouchableOpacity>

      <Text style={styles.orText}>O</Text>

      <TouchableOpacity onPress={() => setModalVisible(true)} style={styles.button}>
        <Text style={styles.buttonText}>Regístrate</Text>
      </TouchableOpacity>

      {/* Modal de selección */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalBackground}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>¿Cómo deseas registrarte?</Text>

            <TouchableOpacity
              style={styles.modalButton}
              onPress={() => {
                setModalVisible(false);
                navigation.navigate("Register");
              }}
            >
              <Text style={styles.modalButtonText}>Como Usuario</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.modalButton}
              onPress={() => {
                setModalVisible(false);
                navigation.navigate("DriverRegister");
              }}
            >
              <Text style={styles.modalButtonText}>Como Conductor</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => setModalVisible(false)}>
              <Text style={{ marginTop: 15, color: "#007AFF", fontWeight: "bold" }}>Cancelar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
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
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EDEDED",
    paddingHorizontal: 10,
    borderRadius: 10,
    width: "80%",
    marginBottom: 15,
  },
  input: {
    flex: 1,
    paddingVertical: 10,
    fontSize: RFPercentage(2.2),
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
  orText: {
    fontSize: RFPercentage(2),
    marginVertical: 10,
    fontWeight: "bold",
    color: "#333",
  },
  image: {
    width: width * 0.8,
    height: 200,
    resizeMode: "contain",
    marginBottom: 20,
    borderRadius: 80
  },
  modalBackground: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  modalContainer: {
    width: "80%",
    backgroundColor: "#FFF",
    padding: 20,
    borderRadius: 20,
    alignItems: "center",
    elevation: 5,
  },
  modalTitle: {
    fontSize: RFPercentage(2.5),
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  modalButton: {
    backgroundColor: "#007AFF",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 10,
    marginVertical: 10,
    width: "100%",
    alignItems: "center",
  },
  modalButtonText: {
    color: "#FFF",
    fontWeight: "bold",
    fontSize: RFPercentage(2.2),
  },
});

export default LoginScreen;
