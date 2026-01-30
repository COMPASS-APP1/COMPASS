import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, Alert, TouchableOpacity } from "react-native";
import { BarCodeScanner } from 'expo-barcode-scanner';

const QRCodeScannerScreen = ({ navigation, route }) => {
  const { from, to, passengers } = route.params || {};

  const [hasPermission, setHasPermission] = useState(null);
  const [scanned, setScanned] = useState(false);

  useEffect(() => {
    (async () => {
      const { status } = await BarCodeScanner.requestPermissionsAsync();
      setHasPermission(status === "granted");
    })();
  }, []);

  const handleBarCodeScanned = ({ type, data }) => {
    if (!scanned) {
      setScanned(true);
      Alert.alert(
        "Escaneo exitoso",
        `Tipo: ${type}\nDatos: ${data}`,
        [{ text: "Aceptar", onPress: () => setScanned(false) }]
      );
    }
  };

  if (!from || !to || !passengers) {
    return (
      <View style={styles.center}>
        <Text style={{ fontSize: 16, color: "red", textAlign: "center" }}>
          Datos del viaje no recibidos. Por favor regresa e intenta de nuevo.
        </Text>
      </View>
    );
  }

  if (hasPermission === null) {
    return <Text>Solicitando permiso para usar la cámara...</Text>;
  }
  if (hasPermission === false) {
    return <Text>No se tiene acceso a la cámara</Text>;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.infoText}>
        Origen: {from}{"\n"}Destino: {to}{"\n"}Pasajeros: {passengers}
      </Text>
      <BarCodeScanner
        onBarCodeScanned={scanned ? undefined : handleBarCodeScanned}
        style={StyleSheet.absoluteFillObject}
        barCodeTypes={[BarCodeScanner.Constants.BarCodeType.qr]}
      />
      {scanned && (
        <TouchableOpacity onPress={() => setScanned(false)} style={styles.scanAgainButton}>
          <Text style={styles.scanAgainText}>Toca para escanear de nuevo</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  infoText: { fontSize: 18, textAlign: "center", marginBottom: 20 },
  scanAgainButton: {
    position: "absolute",
    bottom: 50,
    alignSelf: "center",
    backgroundColor: "white",
    padding: 10,
    borderRadius: 8,
  },
  scanAgainText: {
    fontSize: 16,
    color: "#007AFF",
  },
  center: { flex: 1, justifyContent: "center", alignItems: "center", paddingHorizontal: 20 },
});

export default QRCodeScannerScreen;
