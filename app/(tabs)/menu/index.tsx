import { useState, useMemo } from "react";
import {
  View,
  Text,
  FlatList,
  TextInput,
  Pressable,
  StyleSheet,
} from "react-native";
import { Link } from "expo-router";
import { MENU_ITEMS } from "@/data/menu";
import { MenuCard } from "@/components/MenuCard";

export default function MenuScreen() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return MENU_ITEMS;
    return MENU_ITEMS.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <FlatList
      data={filtered}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <Link
          href={{ pathname: "/menu/[id]", params: { id: item.id } }}
          asChild
        >
          <Pressable>
            <MenuCard item={item} />
          </Pressable>
        </Link>
      )}
      ListHeaderComponent={
        <View style={styles.header}>
          <View style={styles.topRow}>
            <Text style={styles.count}>
              {filtered.length} {filtered.length === 1 ? "item" : "items"}
            </Text>
            <Link href="/suggest" asChild>
              <Pressable hitSlop={8}>
                <Text style={styles.action}>+ Suggest</Text>
              </Pressable>
            </Link>
          </View>

          <TextInput
            style={styles.search}
            placeholder="Search dish or category…"
            value={query}
            onChangeText={setQuery}
            clearButtonMode="while-editing"
          />
        </View>
      }
      ItemSeparatorComponent={() => <View style={styles.separator} />}
      ListEmptyComponent={
        <View style={styles.emptyBox}>
          <Text style={styles.emptyEmoji}>🔍</Text>
          <Text style={styles.emptyTitle}>No dish matches "{query}"</Text>
          <Text style={styles.emptyHint}>
            Try searching for "Yassa", "Drink", or "Sandwich".
          </Text>
        </View>
      }
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode="on-drag"
      style={styles.list}
      contentContainerStyle={styles.content}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  content: {
    padding: 16,
    paddingBottom: 24,
  },
  header: {
    marginBottom: 12,
    gap: 10,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  count: {
    fontSize: 14,
    fontWeight: "600",
    color: "#566573",
  },
  action: {
    fontSize: 15,
    fontWeight: "700",
    color: "#1a5276",
  },
  search: {
    height: 42,
    borderWidth: 1,
    borderColor: "#cbd5e1",
    borderRadius: 21,
    paddingHorizontal: 16,
    backgroundColor: "#fff",
    fontSize: 15,
  },
  separator: {
    height: 10,
  },
  emptyBox: {
    alignItems: "center",
    paddingVertical: 48,
    gap: 6,
  },
  emptyEmoji: {
    fontSize: 36,
    marginBottom: 4,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1c2833",
  },
  emptyHint: {
    fontSize: 13,
    color: "#7f8c8d",
    textAlign: "center",
  },
});
