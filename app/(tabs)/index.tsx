import { View, Text, ScrollView, Pressable, StyleSheet } from "react-native";
import { Link } from "expo-router";
import { MENU_ITEMS } from "@/data/menu";
import { MenuCard } from "@/components/MenuCard";

export default function HomeScreen() {
  const featured = MENU_ITEMS.filter((item) => item.featured);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.hero}>
        <Text style={styles.heroBadge}>DAUST CAMPUS</Text>
        <Text style={styles.heroTitle}>DAUST Cafeteria</Text>
        <Text style={styles.heroSubtitle}>
          Fresh Senegalese classics, quick sandwiches, and chilled drinks — served daily.
        </Text>

        <View style={styles.heroButtons}>
          <Link href="/menu" asChild>
            <Pressable style={styles.heroPrimary}>
              <Text style={styles.heroPrimaryLabel}>Browse Menu</Text>
            </Pressable>
          </Link>
          <Link href="/suggest" asChild>
            <Pressable style={styles.heroSecondary}>
              <Text style={styles.heroSecondaryLabel}>Suggest a Dish</Text>
            </Pressable>
          </Link>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Today's Specials</Text>

      <View style={styles.featuredList}>
        {featured.map((item) => (
          <Link
            key={item.id}
            href={{ pathname: "/menu/[id]", params: { id: item.id } }}
            asChild
          >
            <Pressable>
              <MenuCard item={item} />
            </Pressable>
          </Link>
        ))}
      </View>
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
    gap: 16,
  },
  hero: {
    backgroundColor: "#1a5276",
    borderRadius: 16,
    padding: 20,
    gap: 8,
  },
  heroBadge: {
    color: "#f5cba7",
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 1,
  },
  heroTitle: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "bold",
  },
  heroSubtitle: {
    color: "#d4e6f1",
    fontSize: 14,
    lineHeight: 20,
  },
  heroButtons: {
    flexDirection: "row",
    gap: 10,
    marginTop: 8,
  },
  heroPrimary: {
    backgroundColor: "#e67e22",
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 20,
  },
  heroPrimaryLabel: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 14,
  },
  heroSecondary: {
    backgroundColor: "rgba(255,255,255,0.18)",
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 20,
  },
  heroSecondaryLabel: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 14,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1c2833",
    marginTop: 4,
  },
  featuredList: {
    gap: 10,
  },
});
