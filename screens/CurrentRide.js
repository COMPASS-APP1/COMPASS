import React, { useEffect, useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
  Alert,
} from "react-native";
import MapView, { Marker } from "react-native-maps";
import MapViewDirections from "react-native-maps-directions";
import { collection, getDocs, doc, updateDoc } from "firebase/firestore";
import { db } from "../firebaseConfig";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";

const GOOGLE_MAPS_APIKEY = "AIzaSyDTnceEG1orJFcTVKQIEqWN2_N3Rguez2o";

const CurrentRideScreen = () => {
  const [currentRide, setCurrentRide] = useState(null);
  const [originCoords, setOriginCoords] = useState(null);
  const [destinationCoords, setDestinationCoords] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigation = useNavigation();

  const geocodeAddress = async (address) => {
    try {
      const response = await fetch(
        `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(
          address
        )}&key=${GOOGLE_MAPS_APIKEY}`
      );
      const data = await response.json();
      if (data.status === "OK") {
        const location = data.results[0].geometry.location;
        return {
          latitude: location.lat,
          longitude: location.lng,
        };
      } else {
        console.error("❌ Geocoding error:", data.status);
        return null;
      }
    } catch (error) {
      console.error("❌ Error en geocodificación:", error);
      return null;
    }
  };

  useEffect(() => {
    const fetchCurrentRide = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "trips"));
        let activeRide = null;

        querySnapshot.forEach((docSnap) => {
          const data = docSnap.data();
          if (data.status === "aceptado") {
            activeRide = { id: docSnap.id, ...data };
          }
        });

        setCurrentRide(activeRide);

        if (activeRide) {
          const origin = await geocodeAddress(activeRide.from);
          const destination = await geocodeAddress(activeRide.to);

          if (origin && destination) {
            setOriginCoords(origin);
            setDestinationCoords(destination);
          }
        }
      } catch (error) {
        console.error("❌ Error al obtener el viaje en curso:", error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCurrentRide();
  }, []);

  const finalizarViaje = async () => {
    try {
      if (!currentRide?.id) return;

      const rideRef = doc(db, "trips", currentRide.id);
      await updateDoc(rideRef, { status: "finalizado" });

      Alert.alert("✅ Viaje finalizado", "Gracias por usar la app.", [
        {
          text: "OK",
          onPress: () => navigation.navigate("TripSummaryScreen"),
        },
      ]);
    } catch (error) {
      console.error("❌ Error al finalizar viaje:", error.message);
      Alert.alert("Error", "No se pudo finalizar el viaje.");
    }
  };

  if (loading) {
    return <ActivityIndicator size="large" color="#007AFF" style={{ marginTop: 50 }} />;
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={26} color="#007AFF" />
        </TouchableOpacity>
        <Text style={styles.title}>🚘 Viaje en curso</Text>
      </View>

      {originCoords && destinationCoords ? (
        <View style={styles.mapContainer}>
          <MapView
            style={styles.map}
            initialRegion={{
              ...originCoords,
              latitudeDelta: 0.01,
              longitudeDelta: 0.01,
            }}
          >
            <Marker coordinate={originCoords} title="Inicio" />
            <Marker coordinate={destinationCoords} title="Destino" />

            <MapViewDirections
              origin={originCoords}
              destination={destinationCoords}
              apikey={GOOGLE_MAPS_APIKEY}
              strokeWidth={4}
              strokeColor="#007AFF"
            />
          </MapView>
        </View>
      ) : (
        <Text style={styles.emptyText}>No se pudo cargar el mapa.</Text>
      )}

      <View style={styles.container}>
        {currentRide ? (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>🧾 Detalles del viaje</Text>
            <Text>📍 Desde: {currentRide.from}</Text>
            <Text>🏁 Hacia: {currentRide.to}</Text>
            <Text>👥 Pasajeros: {currentRide.passengers}</Text>
            <Text>🆔 ID del viaje: {currentRide.id}</Text>

            <TouchableOpacity style={styles.endButton} onPress={finalizarViaje}>
              <Text style={styles.endButtonText}>Finalizar viaje</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <Text style={styles.emptyText}>No tienes un viaje en curso</Text>
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F8F8F8",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 15,
    paddingBottom: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginLeft: 10,
  },
  mapContainer: {
    flex: 1,
    marginHorizontal: 20,
    marginVertical: 10,
    borderRadius: 15,
    overflow: "hidden",
    elevation: 4,
  },
  map: {
    flex: 1,
  },
  container: {
    padding: 20,
    backgroundColor: "#FFF",
  },
  card: {
    backgroundColor: "#FFF",
    padding: 20,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  cardTitle: {
    fontWeight: "bold",
    fontSize: 18,
    marginBottom: 10,
  },
  emptyText: {
    textAlign: "center",
    marginTop: 50,
    fontSize: 16,
    color: "#888",
  },
  endButton: {
    backgroundColor: "#FF3B30",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
    marginTop: 20,
    alignItems: "center",
  },
  endButtonText: {
    color: "#FFF",
    fontWeight: "bold",
    fontSize: 16,
  },
});

export default CurrentRideScreen;
