import { View, Text, StyleSheet } from "react-native";
import type { MenuItem } from "@/data/menu";

type MenuCardProps = {
  item: MenuItem;
};

export function MenuCard({ item }: MenuCardProps) {
  return (
    <View style={styles.card}>
      <View style={[styles.badge, { backgroundColor: item.badgeColor }]}>
        <Text style={styles.emoji}>{item.emoji}</Text>
      </View>

      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <View style={styles.metaRow}>
          <Text style={styles.category}>{item.category}</Text>
          {item.vegetarian ? (
            <Text style={styles.vegTag}>VEG</Text>
          ) : null}
        </View>
      </View>

      <View style={styles.right}>
        <Text style={styles.price}>{item.price} F</Text>
        <Text style={styles.chevron}>›</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "#e2e6ea",
    gap: 12,
  },
  badge: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  emoji: {
    fontSize: 24,
  },
  info: {
    flex: 1,
    gap: 4,
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1c2833",
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  category: {
    fontSize: 13,
    color: "#666",
  },
  vegTag: {
    fontSize: 10,
    fontWeight: "700",
    color: "#1e8449",
    backgroundColor: "#d5f5e3",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
    overflow: "hidden",
  },
  right: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  price: {
    fontSize: 14,
    fontWeight: "700",
    color: "#1a5276",
  },
  chevron: {
    fontSize: 22,
    color: "#aeb6bf",
  },
});
