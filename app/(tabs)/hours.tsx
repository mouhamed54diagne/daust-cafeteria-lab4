import { View, Text, ScrollView, Pressable, StyleSheet } from "react-native";
import { Link } from "expo-router";
import { OPENING_HOURS } from "@/data/menu";

export default function HoursScreen() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Opening Hours</Text>
        {OPENING_HOURS.map((row) => (
          <View key={row.day} style={styles.hourRow}>
            <Text style={styles.day}>{row.day}</Text>
            <Text
              style={[
                styles.hours,
                row.hours === "Closed" && styles.closed,
              ]}
            >
              {row.hours}
            </Text>
          </View>
        ))}
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Location</Text>
        <Text style={styles.body}>
          Ground Floor, Student Commons Building — DAUST Campus, Somone.
        </Text>
        <Text style={styles.body}>
          Payment accepted: Cash, Wave, and Orange Money.
        </Text>
      </View>

      <Link href="/suggest" asChild>
        <Pressable style={styles.button}>
          <Text style={styles.buttonLabel}>Suggest a Dish</Text>
        </Pressable>
      </Link>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  content: {
    padding: 16,
    gap: 14,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 16,
    gap: 10,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "#e2e6ea",
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1a5276",
    marginBottom: 2,
  },
  hourRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 6,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#edf2f7",
  },
  day: {
    fontSize: 15,
    color: "#1c2833",
  },
  hours: {
    fontSize: 15,
    fontWeight: "600",
    color: "#27ae60",
  },
  closed: {
    color: "#c0392b",
  },
  body: {
    fontSize: 14,
    color: "#566573",
    lineHeight: 20,
  },
  button: {
    backgroundColor: "#1a5276",
    paddingVertical: 13,
    borderRadius: 24,
    alignItems: "center",
    marginTop: 4,
  },
  buttonLabel: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 15,
  },
});
