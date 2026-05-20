import {
  View,
  Text,
  SectionList,
  ActivityIndicator,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

import { useEffect, useState } from "react";

import CountryCard from "../components/CountryCard";

import { getCountries } from "../services/api";

export default function HomeScreen({ navigation }) {

  const [sections, setSections] = useState([]);

  const [expanded, setExpanded] = useState({});

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  useEffect(() => {

    fetchCountries();

  }, []);

  const fetchCountries = async () => {

    try {

      const data = await getCountries();

      const grouped = {};

      data.forEach((country) => {

        const continent = country.region || "Otros";

        if (!grouped[continent]) {
          grouped[continent] = [];
        }

        grouped[continent].push(country);

      });

      const formattedSections = Object.keys(grouped).map((key) => ({
        title: key,
        data: grouped[key],
      }));

      setSections(formattedSections);

    } catch (error) {

      setError("Error al cargar países");

    } finally {

      setLoading(false);

    }

  };

  const toggleSection = (title) => {

    setExpanded((prev) => ({
      ...prev,
      [title]: !prev[title],
    }));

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

      <Text style={styles.header}>
        🌎 Continentes
      </Text>

      <SectionList

        sections={sections}

        keyExtractor={(item) => item.cca3}

        showsVerticalScrollIndicator={false}

        renderSectionHeader={({ section }) => (

          <TouchableOpacity
            style={styles.sectionHeader}
            onPress={() => toggleSection(section.title)}
          >

            <Text style={styles.sectionTitle}>
              {section.title}
            </Text>

            <Text style={styles.arrow}>
              {expanded[section.title] ? "▲" : "▼"}
            </Text>

          </TouchableOpacity>

        )}

        renderItem={({ item, section }) =>

          expanded[section.title] ? (

            <CountryCard
              country={item}

              onPress={() =>
                navigation.navigate("Detail", {
                  country: item,
                })
              }
            />

          ) : null

        }

      />

    </View>

  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#f2f2f2",
    padding: 10,
  },

  header: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#04004e",
    marginBottom: 20,
    marginTop: 10,
  },

  sectionHeader: {
    backgroundColor: "#04004e",
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  sectionTitle: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
  },

  arrow: {
    color: "#fff",
    fontSize: 18,
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

});