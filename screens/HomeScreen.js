import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Alert,
} from "react-native";
import MapView, { Marker } from "react-native-maps";
import { GooglePlacesAutocomplete } from "react-native-google-places-autocomplete";
import { RFPercentage } from "react-native-responsive-fontsize";
import { db } from "../firebaseConfig";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const { width, height } = Dimensions.get("window");

const GOOGLE_MAPS_API_KEY = "AIzaSyDTnceEG1orJFcTVKQIEqWN2_N3Rguez2o";

const HomeScreen = ({ navigation }) => {
  const [selectedAddress, setSelectedAddress] = useState("Busca Tu Ubicación");
  const [region, setRegion] = useState({
    latitude: 21.019,
    longitude: -101.257,
    latitudeDelta: 0.05,
    longitudeDelta: 0.05,
  });
  const [passengerCount, setPassengerCount] = useState(1);

  const increasePassengers = () => setPassengerCount((prev) => Math.min(prev + 1, 10));
  const decreasePassengers = () => setPassengerCount((prev) => Math.max(prev - 1, 1));

  const handleTripRequest = async () => {
    try {
      const auth = getAuth();
      const user = auth.currentUser;

      if (!user) {
        Alert.alert("Error", "Usuario no autenticado");
        return;
      }

      const tripDetails = {
        userId: user.uid,
        from: selectedAddress,
        to: "ITESG",
        passengers: passengerCount,
        status: "pendiente",
        createdAt: serverTimestamp(),
      };

      await addDoc(collection(db, "trips"), tripDetails);

      Alert.alert(
        "Solicitud enviada",
        `Origen: ${selectedAddress}\nDestino: ITESG\nPasajeros: ${passengerCount}`
      );

      // Aquí se envían los parámetros al navegar
      navigation.navigate("QRCodeScannerScreen", {
        from: selectedAddress,
        to: "ITESG",
        passengers: passengerCount,
      });
    } catch (error) {
      console.error("❌ Error al solicitar el viaje:", error);
      Alert.alert("Error", "Hubo un problema al solicitar el viaje.");
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <Text style={styles.backButtonText}>←</Text>
      </TouchableOpacity>

      <View style={styles.searchWrapper}>
        <GooglePlacesAutocomplete
          placeholder="Buscar"
          minLength={2}
          debounce={300}
          autoFocus={false}
          fetchDetails={true}
          onPress={(data, details = null) => {
            if (details) {
              const { lat, lng } = details.geometry.location;
              setRegion({
                latitude: lat,
                longitude: lng,
                latitudeDelta: 0.05,
                longitudeDelta: 0.05,
              });
              setSelectedAddress(details.formatted_address);
            }
          }}
          query={{
            key: GOOGLE_MAPS_API_KEY,
            language: "es",
          }}
          styles={searchStyles}
          enablePoweredByContainer={false}
          predefinedPlaces={[
            {
              description: "ITESG",
              geometry: {
                location: {
                  lat: 21.019,
                  lng: -101.257,
                },
              },
            },
          ]}
          predefinedPlacesAlwaysVisible={true}
          textInputProps={{
            placeholderTextColor: "#888",
          }}
        />
      </View>

      <MapView style={styles.map} region={region}>
        <Marker coordinate={region} title="Ubicación seleccionada" />
      </MapView>

      <View style={styles.card}>
        <Text style={styles.optionText}>{selectedAddress}</Text>
        <Text style={styles.optionText}>(Destino Fijo) ITESG</Text>
        <View style={styles.passengerOption}>
          <Text style={styles.passengerCountText}>Pasajeros: {passengerCount}</Text>
          <View style={styles.passengerControls}>
            <TouchableOpacity onPress={decreasePassengers} style={styles.passengerButton}>
              <Text style={styles.passengerButtonText}>-</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={increasePassengers} style={styles.passengerButton}>
              <Text style={styles.passengerButtonText}>+</Text>
            </TouchableOpacity>
          </View>
        </View>
        <TouchableOpacity style={styles.searchButton} onPress={handleTripRequest}>
          <Text style={styles.searchButtonText}>Buscar</Text>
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
  },
  backButton: {
    position: "absolute",
    top: height * 0.05,
    left: width * 0.05,
    padding: 10,
    borderRadius: 50,
    zIndex: 1000,
  },
  backButtonText: {
    color: "#333",
    fontWeight: "bold",
    fontSize: RFPercentage(3),
  },
  searchWrapper: {
    position: "absolute",
    top: height * 0.12,
    width: "90%",
    zIndex: 1,
  },
  map: {
    width: "90%",
    height: height * 0.45,
    borderRadius: 15,
    marginTop: height * 0.1,
  },
  card: {
    backgroundColor: "#FFF",
    padding: 15,
    borderRadius: 15,
    width: "90%",
    alignItems: "center",
    marginTop: 10,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  optionText: {
    color: "#333",
    fontSize: RFPercentage(2.5),
    textAlign: "center",
  },
  passengerOption: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
    marginVertical: 10,
  },
  passengerCountText: {
    fontSize: RFPercentage(2.5),
    color: "#333",
  },
  passengerControls: {
    flexDirection: "row",
  },
  passengerButton: {
    backgroundColor: "#E5E7EB",
    padding: 12,
    borderRadius: 50,
    marginHorizontal: 10,
  },
  passengerButtonText: {
    color: "#333",
    fontSize: RFPercentage(2.5),
  },
  searchButton: {
    backgroundColor: "#007AFF",
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
    width: "100%",
  },
  searchButtonText: {
    color: "#FFF",
    fontWeight: "bold",
    fontSize: RFPercentage(2.5),
  },
});

const searchStyles = {
  container: {
    width: "99%",
    position: "absolute",
    top: height * -0.0,
    zIndex: 1000,
  },
  textInput: {
    height: 50,
    borderRadius: 12,
    paddingLeft: 12,
    backgroundColor: "#FFF",
    fontSize: RFPercentage(2.5),
  },
};

export default HomeScreen;
