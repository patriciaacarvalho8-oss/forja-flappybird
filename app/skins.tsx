import { View, Text, Image, Pressable, StyleSheet, ScrollView } from "react-native";
import { useGame } from "@/hooks/game";
import { SKINS } from "@/constants/skins";

export default function Skins() {
  const { score, setSkin, unlockedSkins, buySkin } = useGame();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Loja de Skins 🏴‍☠️</Text>

      <Text style={styles.coins}>Moedas: {score} 🪙</Text>

      <ScrollView horizontal>
        {Object.entries(SKINS).map(([name, data]) => {
          const unlocked = unlockedSkins.includes(name);

          return (

            <View key={name} style={styles.card}>
              <Image source={data.image} style={styles.image} />

              <Text style={styles.name}>{name}</Text>

              {unlocked ? (
                <Pressable onPress={() => setSkin(name)}>
                  <Text style={styles.use}>Usar</Text>
                </Pressable>
              ) : (
                <Pressable onPress={() => buySkin(name)}>
                  <Text style={styles.buy}>
                    Comprar ({data.price} 🪙)
                  </Text>
                </Pressable>
              )}
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center" },
  title: { fontSize: 24, marginBottom: 10 },
  coins: { fontSize: 18, marginBottom: 20 },
  card: {
    alignItems: "center",
    marginBottom: 20,
    padding: 10,
    borderWidth: 1,
  },
  image: { width: 80, height: 80 },
  name: { fontSize: 16 },
  buy: { color: "green", marginTop: 5 },
  use: { color: "blue", marginTop: 5 },
});