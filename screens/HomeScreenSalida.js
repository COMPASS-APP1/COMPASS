import React, { useState } from "react";
import {
  View, Text, TouchableOpacity, StyleSheet, Dimensions, Alert
} from "react-native";
import MapView, { Marker } from "react-native-maps";
import { GooglePlacesAutocomplete } from "react-native-google-places-autocomplete";
import { RFPercentage } from "react-native-responsive-fontsize";
import { getAuth } from "firebase/auth";

const { width, height } = Dimensions.get("window");

const GOOGLE_MAPS_API_KEY = "AIzaSyDTnceEG1orJFcTVKQIEqWN2_N3Rguez2o";

const InvertedScreen = ({ navigation }) => {
  const [selectedAddress, setSelectedAddress] = useState("Selecciona tu destino en el mapa");
  const [destination, setDestination] = useState(null);
  const [passengerCount, setPassengerCount] = useState(1);

  const itesgRegion = {
    latitude: 20.946264262018552,
    longitude: -101.29110190130157,
    latitudeDelta: 0.05,
    longitudeDelta: 0.05,
  };

  const increasePassengers = () => setPassengerCount((prev) => Math.min(prev + 1, 10));
  const decreasePassengers = () => setPassengerCount((prev) => Math.max(prev - 1, 1));

  const handleMapPress = async (e) => {
    const { latitude, longitude } = e.nativeEvent.coordinate;
    setDestination({ latitude, longitude });

    try {
      const response = await fetch(
        `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${GOOGLE_MAPS_API_KEY}`
      );
      const data = await response.json();

      if (data.status === "OK" && data.results.length > 0) {
        const address = data.results[0].formatted_address;
        setSelectedAddress(address);
      } else {
        setSelectedAddress("Dirección no encontrada");
      }
    } catch (error) {
      console.error("Error al obtener dirección:", error);
      setSelectedAddress("Error al obtener dirección");
    }
  };

  const handleTripRequest = () => {
    const auth = getAuth();
    const user = auth.currentUser;

    if (!user) {
      Alert.alert("Error", "Debes iniciar sesión para solicitar un viaje.");
      return;
    }

    if (!destination) {
      Alert.alert("Error", "Selecciona un destino antes de continuar.");
      return;
    }

    // ✅ Redirige a la pantalla del escáner QR con los datos del viaje
    navigation.navigate("QRCodeScannerScreen", {
      from: selectedAddress,
      to: "ITESG",
      passengers: passengerCount,
    });
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.navigate('Menu')}>
        <Text style={styles.backButtonText}>←</Text>
      </TouchableOpacity>

      <GooglePlacesAutocomplete
        placeholder="Buscar destino"
        fetchDetails={true}
        minLength={2}
        debounce={400}
        onPress={(data, details = null) => {
          setSelectedAddress(data.description);
          setDestination({
            latitude: details.geometry.location.lat,
            longitude: details.geometry.location.lng,
          });
        }}
        query={{ key: GOOGLE_MAPS_API_KEY, language: "es" }}
        styles={{
          container: { width: "90%", position: "absolute", top: height * 0.13, zIndex: 1000 },
          textInput: {
            height: 50,
            borderRadius: 12,
            paddingLeft: 12,
            backgroundColor: "#FFF",
            fontSize: RFPercentage(2.5),
          },
        }}
        enablePoweredByContainer={false}
        textInputProps={{
          onFocus: () => {},
          autoCapitalize: "none",
          autoCorrect: false,
        }}
      />

      <MapView
        style={styles.map}
        initialRegion={itesgRegion}
        onPress={handleMapPress}
      >
        <Marker coordinate={itesgRegion} title="ITESG (Inicio)" pinColor="blue" />
        {destination && (
          <Marker coordinate={destination} title="Destino seleccionado" />
        )}
      </MapView>

      <View style={styles.card}>
        <Text style={styles.optionText}>ITESG (Punto de Inicio Fijo)</Text>
        <Text style={styles.optionText}>{selectedAddress}</Text>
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
  container: { flex: 1, backgroundColor: "#F5F5F5", alignItems: "center", justifyContent: "center" },
  backButton: {
    position: "absolute",
    top: height * 0.05,
    left: width * 0.05,
    padding: 10,
    borderRadius: 50,
    zIndex: 1000
  },
  backButtonText: {
    color: "#333",
    fontWeight: "bold",
    fontSize: RFPercentage(3)
  },
  map: {
    width: "90%",
    height: height * 0.45,
    borderRadius: 15,
    marginTop: height * 0.10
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
    shadowRadius: 5
  },
  optionText: {
    color: "#333",
    fontSize: RFPercentage(2.5),
    textAlign: "center"
  },
  passengerOption: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%"
  },
  passengerCountText: {
    fontSize: RFPercentage(2.5),
    color: "#333"
  },
  passengerControls: {
    flexDirection: "row"
  },
  passengerButton: {
    backgroundColor: "#E5E7EB",
    padding: 12,
    borderRadius: 50,
    marginHorizontal: 10
  },
  passengerButtonText: {
    color: "#333",
    fontSize: RFPercentage(2.5)
  },
  searchButton: {
    backgroundColor: "#007AFF",
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
    width: "100%"
  },
  searchButtonText: {
    color: "#FFF",
    fontWeight: "bold",
    fontSize: RFPercentage(2.5)
  }
});

export default InvertedScreen;
