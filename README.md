# DAUST Cafeteria — Lab 4 (Expo Router)

Theme chosen: **Cafeteria Menu**  
Extension chosen: **Search field with an empty state**

## Architecture

```text
app/
├── _layout.tsx               ← Root Stack ((tabs) headerShown: false + suggest modal)
├── suggest.tsx               ← Modal screen ("Suggest a Dish", presentation: "modal")
└── (tabs)/
    ├── _layout.tsx           ← Tab bar (Home, Menu headerShown: false, Hours)
    ├── index.tsx             ← Home (featured dishes + quick actions)
    ├── hours.tsx             ← Opening hours & location
    └── menu/
        ├── _layout.tsx       ← Inner Stack for Menu tab
        ├── index.tsx         ← FlatList of 10 items + search + empty state
        └── [id].tsx          ← Dynamic detail route + not-found state
components/
└── MenuCard.tsx              ← Reusable dish row outside app/
data/
└── menu.ts                   ← 10 cafeteria items + opening hours outside app/
```

## Install & Run (no dependency conflicts)

`react` and `react-dom` are both pinned to `19.3.0`.

```powershell
npm install
npx expo install expo-router react-native-safe-area-context react-native-screens expo-linking expo-constants expo-status-bar
npx expo start
```

*(If Expo Go on your device uses another SDK version, run `npx expo install --fix` after `npm install`.)*

## Requirements Checklist

1. **At least 4 screens** → 5 reachable screens: `Home`, `Menu`, `Detail ([id])`, `Hours`, `Suggest Modal`
2. **Tab bar (≥ 2 tabs)** → 3 tabs: `Home`, `Menu`, `Hours`
3. **List of ≥ 6 items from data outside `app/`** → 10 items in `data/menu.ts`
4. **Dynamic route** → `app/(tabs)/menu/[id].tsx`
5. **Only identifier travels** → `params: { id: item.id }`, looked up via `MENU_ITEMS.find((m) => m.id === id)`
6. **Header title = item's name** → `<Stack.Screen options={{ title: item.name }} />`
7. **Modified presentation** → `app/suggest.tsx` uses `presentation: "modal"` (slides over the tab bar)
8. **Not-found state** → Tested via `/menu/unknown` (renders `"Dish not found"` + Back button)
9. **Extension** → Search field (`TextInput` + `useMemo`) with live count and empty state

## Presentation Guide (both partners, no slides)

1. **Navigation structure (1 sentence):**
   "A root Stack wraps a 3-tab group (`Home`, `Menu`, `Hours`) and a `suggest` modal, while the `Menu` tab owns a nested Stack for the list and dynamic `[id]` detail screen."
2. **Short journey on device:**
   - Open `Home` → tap a featured dish → detail opens with its name in the header
   - Switch to `Menu` → search `"Yassa"` → then search `"zzz"` to show the empty state → clear search
   - Tap `Thiéboudienne Rouge` → tap `Request / Give Feedback` → modal slides up over the tab bar → close
   - Go back and show `Hours` tab
3. **One routing decision & why:**
   "`suggest.tsx` sits at the root outside `(tabs)` with `presentation: "modal"` so it slides over the tab bar from any tab, and only the `id` travels to `/menu/[id]` so the detail screen stays decoupled from the caller and can handle missing IDs cleanly."
