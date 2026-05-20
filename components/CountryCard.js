import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

export default function CountryCard({ country, onPress }) {

  return (

    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.8}
    >

      <Image
        source={{ uri: country.flags.png }}
        style={styles.flag}
      />

      <View>

        <Text style={styles.name}>
          {country.name.common}
        </Text>

        <Text style={styles.region}>
          {country.region}
        </Text>

      </View>

    </TouchableOpacity>

  );
}

const styles = StyleSheet.create({

  card: {
    backgroundColor: "#fff",
    padding: 15,
    marginBottom: 10,
    borderRadius: 15,
    flexDirection: "row",
    alignItems: "center",

    shadowColor: "#000",

    shadowOffset: {
      width: 0,
      height: 3,
    },

    shadowOpacity: 0.2,

    shadowRadius: 4,

    elevation: 5,
  },

  flag: {
    width: 70,
    height: 45,
    borderRadius: 8,
    marginRight: 15,
  },

  name: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#04004e",
  },

  region: {
    fontSize: 14,
    color: "gray",
    marginTop: 5,
  },

});