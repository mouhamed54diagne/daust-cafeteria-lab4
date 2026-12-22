import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
} from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";

export default function SuggestDishModal() {
  const router = useRouter();
  const { dish } = useLocalSearchParams<{ dish?: string }>();
  const [dishName, setDishName] = useState(dish ?? "");
  const [note, setNote] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit() {
    if (!dishName.trim()) return;
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <View style={styles.confirmScreen}>
        <Text style={styles.confirmEmoji}>✅</Text>
        <Text style={styles.confirmTitle}>Thank you!</Text>
        <Text style={styles.confirmText}>
          Your suggestion "{dishName.trim()}" has been noted for the cafeteria team.
        </Text>
        <Pressable style={styles.primaryButton} onPress={() => router.back()}>
          <Text style={styles.primaryLabel}>Close</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <Text style={styles.heading}>Share an idea or request</Text>
      <Text style={styles.sub}>
        Tell the DAUST Cafeteria team what you would like to see on the menu.
      </Text>

      <Text style={styles.label}>Dish name</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g. Domoda, Pasta Salad…"
        value={dishName}
        onChangeText={setDishName}
      />

      <Text style={styles.label}>Notes (optional)</Text>
      <TextInput
        style={[styles.input, styles.textArea]}
        placeholder="Dietary preference, price idea, serving day…"
        value={note}
        onChangeText={setNote}
        multiline
        textAlignVertical="top"
      />

      <View style={styles.actions}>
        <Pressable style={styles.secondaryButton} onPress={() => router.back()}>
          <Text style={styles.secondaryLabel}>Cancel</Text>
        </Pressable>
        <Pressable
          style={[
            styles.primaryButton,
            !dishName.trim() && styles.buttonDisabled,
          ]}
          disabled={!dishName.trim()}
          onPress={handleSubmit}
        >
          <Text style={styles.primaryLabel}>Send</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
    gap: 10,
  },
  heading: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#1a5276",
  },
  sub: {
    fontSize: 14,
    color: "#566573",
    marginBottom: 8,
  },
  label: {
    fontSize: 13,
    fontWeight: "600",
    color: "#1c2833",
    marginTop: 4,
  },
  input: {
    height: 44,
    borderWidth: 1,
    borderColor: "#cbd5e1",
    borderRadius: 12,
    paddingHorizontal: 14,
    fontSize: 15,
    backgroundColor: "#f8fafc",
  },
  textArea: {
    height: 100,
    paddingTop: 12,
  },
  actions: {
    flexDirection: "row",
    gap: 12,
    marginTop: 16,
  },
  primaryButton: {
    flex: 1,
    backgroundColor: "#1a5276",
    paddingVertical: 13,
    borderRadius: 24,
    alignItems: "center",
  },
  buttonDisabled: {
    opacity: 0.45,
  },
  primaryLabel: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 15,
  },
  secondaryButton: {
    flex: 1,
    backgroundColor: "#f1f5f9",
    paddingVertical: 13,
    borderRadius: 24,
    alignItems: "center",
  },
  secondaryLabel: {
    color: "#334155",
    fontWeight: "600",
    fontSize: 15,
  },
  confirmScreen: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    gap: 12,
  },
  confirmEmoji: {
    fontSize: 48,
  },
  confirmTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1a5276",
  },
  confirmText: {
    fontSize: 15,
    color: "#566573",
    textAlign: "center",
    marginBottom: 8,
  },
});
