import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, Alert } from "react-native";
import MapView, { Marker, Circle, PROVIDER_GOOGLE } from "react-native-maps";
import * as Location from "expo-location";

export default function MapScreen() {
  const [region, setRegion] = useState({
    latitude: 10.3157,
    longitude: 123.8854,
    latitudeDelta: 0.01,
    longitudeDelta: 0.01,
  });

  const [location, setLocation] = useState<Location.LocationObjectCoords | null>(null);

  const pointsOfInterest = [
    { id: 1, title: "Checkpoint 1", latitude: 10.316, longitude: 123.886 },
    { id: 2, title: "Checkpoint 2", latitude: 10.317, longitude: 123.887 },
    { id: 3, title: "Checkpoint 3", latitude: 10.314, longitude: 123.884 },
  ];

  const GEO_RADIUS = 100; // meters

  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        Alert.alert("Permission denied", "Location access is required to use this feature.");
        return;
      }

      const loc = await Location.getCurrentPositionAsync({});
      setLocation(loc.coords);
      setRegion({
        ...region,
        latitude: loc.coords.latitude,
        longitude: loc.coords.longitude,
      });

      Location.watchPositionAsync(
        { accuracy: Location.Accuracy.High, distanceInterval: 10 },
        (pos) => {
          setLocation(pos.coords);
          setRegion((prev) => ({
            ...prev,
            latitude: pos.coords.latitude,
            longitude: pos.coords.longitude,
          }));
          checkGeofence(pos.coords.latitude, pos.coords.longitude);
        }
      );
    })();
  }, []);

  const checkGeofence = (lat: number, lon: number) => {
    for (let point of pointsOfInterest) {
      const distance = getDistanceFromLatLonInM(lat, lon, point.latitude, point.longitude);
      if (distance < GEO_RADIUS) {
        Alert.alert("Geofence Alert", `You entered ${point.title}!`);
      }
    }
  };

  const getDistanceFromLatLonInM = (lat1: number, lon1: number, lat2: number, lon2: number) => {
    const R = 6371e3;
    const φ1 = (lat1 * Math.PI) / 180;
    const φ2 = (lat2 * Math.PI) / 180;
    const Δφ = ((lat2 - lat1) * Math.PI) / 180;
    const Δλ = ((lon2 - lon1) * Math.PI) / 180;
    const a =
      Math.sin(Δφ / 2) ** 2 +
      Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) ** 2;
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  const customMapStyle = [
    { elementType: "geometry", stylers: [{ color: "#1d1d1d" }] },
    { elementType: "labels.text.fill", stylers: [{ color: "#757575" }] },
    { elementType: "labels.text.stroke", stylers: [{ color: "#212121" }] },
    { featureType: "water", elementType: "geometry", stylers: [{ color: "#000000" }] },
  ];

  return (
    <View style={styles.container}>
      {location ? (
        <MapView
          provider={PROVIDER_GOOGLE}
          style={styles.map}
          region={region}
          showsUserLocation
          showsMyLocationButton
          zoomControlEnabled
          customMapStyle={customMapStyle}
        >
          {pointsOfInterest.map((point) => (
            <React.Fragment key={point.id}>
              <Marker
                coordinate={{ latitude: point.latitude, longitude: point.longitude }}
                title={point.title}
              />
              <Circle
                center={{ latitude: point.latitude, longitude: point.longitude }}
                radius={GEO_RADIUS}
                strokeColor="rgba(0,150,255,0.5)"
                fillColor="rgba(0,150,255,0.2)"
              />
            </React.Fragment>
          ))}
        </MapView>
      ) : (
        <Text style={styles.text}>Getting your location...</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { flex: 1 },
  text: {
    textAlign: "center",
    marginTop: 20,
    fontSize: 16,
    color: "white",
    backgroundColor: "black",
    padding: 10,
  },
});
