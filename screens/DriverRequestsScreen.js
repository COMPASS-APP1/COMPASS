import React, { useEffect, useState } from "react";
import {
  SafeAreaView, View, Text, FlatList, TouchableOpacity,
  StyleSheet, ActivityIndicator, Alert,
} from "react-native";
import { collection, getDocs, updateDoc, doc } from "firebase/firestore";
import { db } from "../firebaseConfig";
import { useNavigation } from "@react-navigation/native";
import { Feather } from "@expo/vector-icons"; // ✅ Sustituye a lucide-react-native

const DriverRequestsScreen = () => {
  const [rides, setRides] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigation = useNavigation();

  useEffect(() => {
    const fetchRides = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "trips"));
        const fetchedRides = [];

        querySnapshot.forEach((docSnap) => {
          const data = docSnap.data();
          if (data.status === "pendiente") {
            fetchedRides.push({ id: docSnap.id, ...data });
          }
        });

        setRides(fetchedRides);
        setLoading(false);
      } catch (error) {
        console.error("❌ Error al cargar viajes:", error.message);
        setLoading(false);
      }
    };

    fetchRides();
  }, []);

  const acceptRide = async (rideId) => {
    try {
      const rideRef = doc(db, "trips", rideId);
      await updateDoc(rideRef, { status: "aceptado" });

      Alert.alert("✅ Viaje aceptado", "Has aceptado este viaje.");
      setRides((prevRides) => prevRides.filter((r) => r.id !== rideId));
    } catch (error) {
      console.error("❌ Error al aceptar el viaje:", error.message);
      Alert.alert("Error", "No se pudo aceptar el viaje.");
    }
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>
        🚗 <Text style={{ fontWeight: "bold" }}>Viaje solicitado</Text>
      </Text>
      <Text>📍 Desde: {item.from}</Text>
      <Text>🏁 Hacia: {item.to}</Text>
      <Text>👥 Pasajeros: {item.passengers}</Text>

      <View style={styles.cardButtons}>
        <TouchableOpacity
          style={styles.acceptButton}
          onPress={() => acceptRide(item.id)}
        >
          <Text style={styles.acceptButtonText}>Aceptar</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.detailButton}
          onPress={() => navigation.navigate("RideDetail", { ride: item })}
        >
          <Text style={styles.detailButtonText}>Detalles</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  if (loading) {
    return <ActivityIndicator size="large" color="#007AFF" style={{ marginTop: 50 }} />;
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.title}>🚕 Viajes disponibles</Text>
        <FlatList
          data={rides}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          ListEmptyComponent={<Text style={styles.emptyText}>No hay viajes pendientes</Text>}
        />

        {/* 🚀 Barra de navegación inferior */}
        <View style={styles.navBar}>
          <TouchableOpacity onPress={() => navigation.navigate("Perfil2")} style={styles.navButton}>
            <Feather name="user" size={28} color="#007AFF" />
          </TouchableOpacity>

          <TouchableOpacity onPress={() => navigation.navigate("DriverRequests")} style={styles.navButton}>
            <Feather name="menu" size={28} color="#007AFF" />
          </TouchableOpacity>

          <TouchableOpacity onPress={() => navigation.navigate("CurrentRide")} style={styles.navButton}>
            <Feather name="car" size={28} color="#007AFF" />
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F8F8F8",
  },
  container: {
    flex: 1,
    padding: 20,
    paddingBottom: 70,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
  },
  card: {
    backgroundColor: "#FFF",
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  cardTitle: {
    marginBottom: 5,
  },
  cardButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },
  acceptButton: {
    backgroundColor: "#34C759",
    padding: 10,
    borderRadius: 8,
    flex: 1,
    marginRight: 5,
    alignItems: "center",
  },
  acceptButtonText: {
    color: "#FFF",
    fontWeight: "bold",
  },
  detailButton: {
    backgroundColor: "#007AFF",
    padding: 10,
    borderRadius: 8,
    flex: 1,
    marginLeft: 5,
    alignItems: "center",
  },
  detailButtonText: {
    color: "#FFF",
    fontWeight: "bold",
  },
  emptyText: {
    textAlign: "center",
    marginTop: 50,
    color: "#888",
  },
  navBar: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    height: 60,
    borderTopWidth: 1,
    borderColor: "#DDD",
    backgroundColor: "#FFF",
    position: "absolute",
    bottom: 0,
    width: "100%",
  },
  navButton: {
    padding: 10,
  },
});

export default DriverRequestsScreen;
