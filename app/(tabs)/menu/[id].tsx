import { View, Text, ScrollView, Pressable, StyleSheet } from "react-native";
import { useLocalSearchParams, Stack, useRouter } from "expo-router";
import { MENU_ITEMS } from "@/data/menu";

export default function MenuDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const item = MENU_ITEMS.find((m) => m.id === id);

  if (!item) {
    return (
      <View style={styles.missingScreen}>
        <Stack.Screen options={{ title: "Not found" }} />
        <Text style={styles.missingEmoji}>🍽️</Text>
        <Text style={styles.missingTitle}>Dish not found</Text>
        <Text style={styles.missingText}>
          No menu item matches the identifier "{id}".
        </Text>
        <Pressable style={styles.primaryButton} onPress={() => router.back()}>
          <Text style={styles.primaryLabel}>Back to menu</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Stack.Screen options={{ title: item.name }} />

      <View style={[styles.banner, { backgroundColor: item.badgeColor }]}>
        <Text style={styles.emoji}>{item.emoji}</Text>
      </View>

      <View style={styles.titleRow}>
        <View style={{ flex: 1 }}>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.category}>
            {item.category} · {item.prepTime}
          </Text>
        </View>
        <Text style={styles.price}>{item.price} FCFA</Text>
      </View>

      {item.vegetarian ? (
        <View style={styles.vegPill}>
          <Text style={styles.vegText}>Vegetarian Friendly</Text>
        </View>
      ) : null}

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Description</Text>
        <Text style={styles.description}>{item.description}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Ingredients</Text>
        <View style={styles.chips}>
          {item.ingredients.map((ing) => (
            <View key={ing} style={styles.chip}>
              <Text style={styles.chipText}>{ing}</Text>
            </View>
          ))}
        </View>
      </View>

      <Pressable
        style={styles.primaryButton}
        onPress={() =>
          router.push({ pathname: "/suggest", params: { dish: item.name } })
        }
      >
        <Text style={styles.primaryLabel}>Request / Give Feedback</Text>
      </Pressable>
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
    paddingBottom: 32,
  },
  banner: {
    height: 150,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  emoji: {
    fontSize: 64,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
  },
  name: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1c2833",
  },
  category: {
    fontSize: 14,
    color: "#666",
    marginTop: 2,
  },
  price: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1a5276",
  },
  vegPill: {
    alignSelf: "flex-start",
    backgroundColor: "#d5f5e3",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  vegText: {
    color: "#1e8449",
    fontSize: 12,
    fontWeight: "700",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 16,
    gap: 8,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "#e2e6ea",
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#1a5276",
  },
  description: {
    fontSize: 15,
    color: "#334155",
    lineHeight: 22,
  },
  chips: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  chip: {
    backgroundColor: "#eef2f5",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
  },
  chipText: {
    fontSize: 13,
    color: "#1c2833",
  },
  primaryButton: {
    backgroundColor: "#1a5276",
    paddingVertical: 14,
    borderRadius: 24,
    alignItems: "center",
    marginTop: 4,
  },
  primaryLabel: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 15,
  },
  missingScreen: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    gap: 10,
    backgroundColor: "#fff",
  },
  missingEmoji: {
    fontSize: 48,
  },
  missingTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#1c2833",
  },
  missingText: {
    fontSize: 15,
    color: "#666",
    textAlign: "center",
    marginBottom: 8,
  },
});
