import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Switch,
} from "react-native";
import { getAuth, signOut } from "firebase/auth";
import { useNavigation } from "@react-navigation/native";
import { Feather } from "@expo/vector-icons"; // ✅ Reemplazo

const ProfileScreen = () => {
  const [user, setUser] = useState(null);
  const [isDriverMode, setIsDriverMode] = useState(false);
  const navigation = useNavigation();

  useEffect(() => {
    const auth = getAuth();
    const currentUser = auth.currentUser;
    if (currentUser) {
      setUser(currentUser);
    }
  }, []);

  const toggleSwitch = (value) => {
    setIsDriverMode(value);
    if (value) {
      navigation.navigate("Menu"); // Conductor
    } else {
      navigation.navigate("Home"); // Usuario
    }
  };

  const handleLogout = async () => {
    const auth = getAuth();
    try {
      await signOut(auth);
      navigation.replace("Login"); // Redirige al login
    } catch (error) {
      console.error("Error al cerrar sesión:", error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Perfil</Text>

      {user ? (
        <View style={styles.card}>
          {user.photoURL ? (
            <Image source={{ uri: user.photoURL }} style={styles.avatar} />
          ) : (
            <Image
              source={require("../assets/user-icon.png")}
              style={styles.avatar}
            />
          )}
          <Text style={styles.label}>Nombre:</Text>
          <Text style={styles.info}>{user.displayName || "Sin nombre"}</Text>

          <Text style={styles.label}>Correo:</Text>
          <Text style={styles.info}>{user.email}</Text>

          <View style={{ marginTop: 30, alignItems: "center" }}>
            <Text
              style={{ fontSize: 16, fontWeight: "bold", marginBottom: 10 }}
            >
              Modo Usuario
            </Text>
            <Switch
              trackColor={{ false: "#767577", true: "#81b0ff" }}
              thumbColor={isDriverMode ? "#007AFF" : "#f4f3f4"}
              ios_backgroundColor="#3e3e3e"
              onValueChange={toggleSwitch}
              value={isDriverMode}
            />

            <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
              <Text style={styles.logoutText}>Cerrar sesión</Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        <Text style={styles.info}>Cargando información...</Text>
      )}

      <View style={styles.navBar}>
        <TouchableOpacity
          onPress={() => navigation.navigate("Perfil2")}
          style={styles.navButton}
        >
          <Feather name="user" size={28} color="#007AFF" />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => navigation.navigate("DriverRequests")}
          style={styles.navButton}
        >
          <Feather name="menu" size={28} color="#007AFF" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 30,
  },
  card: {
    backgroundColor: "#FFF",
    width: "90%",
    borderRadius: 20,
    padding: 20,
    alignItems: "center",
    elevation: 5,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 20,
  },
  label: {
    fontWeight: "bold",
    fontSize: 16,
    marginTop: 10,
    color: "#555",
  },
  info: {
    fontSize: 16,
    color: "#333",
  },
  logoutButton: {
    marginTop: 30,
    backgroundColor: "#FF3B30",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
  },
  logoutText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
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

export default ProfileScreen;
