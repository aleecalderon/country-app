import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
  Linking,
} from "react-native";

import { useEffect, useState } from "react";

import MapView, { Marker } from "react-native-maps";

import axios from "axios";

import { API_KEY } from "@env";

export default function DetailScreen({ route }) {

  const { country } = route.params;

  const [weather, setWeather] = useState(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const capital = country.capital?.[0];

  const latitude = country.capitalInfo?.latlng?.[0];

  const longitude = country.capitalInfo?.latlng?.[1];

  useEffect(() => {

    getWeather();

  }, []);

  const getWeather = async () => {

    try {

      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${capital}&appid=${API_KEY}&units=metric&lang=es`
      );

      setWeather(response.data);

    } catch (error) {

      setError("No se pudo cargar el clima");

    } finally {

      setLoading(false);

    }

  };

  const openGoogleMaps = () => {

    const url =
      `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`;

    Linking.openURL(url);

  };

  if (loading) {

    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#04004e" />
      </View>
    );

  }

  if (error) {

    return (
      <View style={styles.center}>
        <Text>{error}</Text>
      </View>
    );

  }

  return (

  <View style={styles.container}>

    <Text style={styles.title}>
      🌍 {country.name?.common}
    </Text>

    <Text style={styles.capital}>
  🏛 Capital: {capital || "No disponible"}
</Text>

    {latitude != null && longitude != null && (

      <MapView
        style={styles.map}

        initialRegion={{
          latitude,
          longitude,
          latitudeDelta: 5,
          longitudeDelta: 5,
        }}
      >

        <Marker
          coordinate={{
            latitude,
            longitude,
          }}
          title={capital}
        />

      </MapView>

    )}

    <TouchableOpacity
      style={styles.button}
      onPress={openGoogleMaps}
    >

      <Text style={styles.buttonText}>
        📍 Abrir en Google Maps
      </Text>

    </TouchableOpacity>

    <View style={styles.weatherBox}>

      <Text style={styles.weatherTitle}>
        ☁ Clima Actual
      </Text>

      <Text style={styles.weatherText}>
        🌡 Temperatura: {weather?.main?.temp} °C
      </Text>

      <Text style={styles.weatherText}>
        ☁ Estado: {weather?.weather?.[0]?.description}
      </Text>

      <Text style={styles.weatherText}>
        💧 Humedad: {weather?.main?.humidity}%
      </Text>

      <Text style={styles.weatherText}>
        💨 Viento: {weather?.wind?.speed} km/h
      </Text>

    </View>

  </View>

);
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 15,
    backgroundColor: "#fff",
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#04004e",
    marginBottom: 10,
  },

  capital: {
    fontSize: 20,
    marginBottom: 15,
  },

  map: {
    width: "100%",
    height: 300,
    borderRadius: 15,
    marginBottom: 10,
  },

  button: {
    backgroundColor: "#04004e",
    padding: 14,
    elevation: 5,
    borderRadius: 12,
    marginVertical: 15,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },

  weatherBox: {
    backgroundColor: "#f2f2f2",
    padding: 15,
    borderRadius: 15,

    shadowColor: "#000",

    shadowOffset: {
      width: 0,
      height: 3,
    },

    shadowOpacity: 0.2,

    shadowRadius: 4,

    elevation: 5,
  },

  weatherTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#04004e",
  },

  weatherText: {
    fontSize: 16,
    marginBottom: 8,
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

});