import { View, Text, Image, Pressable, StyleSheet, ScrollView, ImageBackground } from "react-native";
import { useGame } from "@/hooks/game";
import { SKINS } from "@/constants/skins";
import { router } from "expo-router";

export default function Skins() {
  const { coins, setSkin, unlockedSkins, buySkin, skin} = useGame();
  

  return (



    <ImageBackground
      source={require("@/assets/images/l.jpg")}
      resizeMode="cover"
      style={styles.background}
    >
      <View style={styles.container}>

        <Pressable style={styles.backButton} onPress={() => router.replace("/")}>
          <Text style={styles.backText}>⬅ Menu</Text>
        </Pressable>
        <Text style={styles.title}>Loja de Skins 🏴‍☠️</Text>

        <Text style={styles.coins}> {coins}  </Text>
        <Image
                      source={require("@/assets/images/be.gif")}
                      style={styles.scoreImage}
                    />

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.scroll}
          decelerationRate="fast"
          snapToInterval={120}
          snapToAlignment="center"
          bounces={false}

        >

          {Object.entries(SKINS).map(([name, data]) => {
            const unlocked = unlockedSkins.includes(name);

            return (
              <View key={name} style={styles.card} >

                <Image
                  source={data.image}
                  style={[
                    styles.image,
                    !unlocked && { opacity: 0.3 }
                  ]}
                />

                {!unlocked && <Text style={styles.lock}>🔒</Text>}

                <Text style={styles.name}>{name}</Text>

                {unlocked ? (
                  <Pressable onPress={() => setSkin(name)}>
                    <Text style={styles.use}>
                      {skin === name ? "Usando" : "Usar"}
                    </Text>
                  </Pressable>
                ) : (
                  <Pressable onPress={() => buySkin(name)}>
                    <Text style={styles.buy}>
                      {data.price} 🪙
                    </Text>
                  </Pressable>
                )}
              </View>
            );
          })}
        </ScrollView>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    width: "100%",
    height: "100%",
    overflow: "hidden"
  },
  container: {
    flex: 1,
    alignItems: "center",
    paddingTop: 100,
  },
  title: {
    fontSize: 40,
    fontFamily: "Pirata",
    marginBottom: 10,
    color: "#000000",
    textTransform: "capitalize",
  },
  coins: {
    position: "absolute",
    top: 20,
    right: 20,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  card: {
    alignItems: "center",
    marginHorizontal: 10,
    marginBottom: 20,
    padding: 15,
    borderWidth: 2,
    borderColor: "#222",
    borderRadius: 15,
    backgroundColor: "#F5E6C8",
    width: 100
  },
  image: {
    width: 50,
    height: 50,
  },
  name: {
    fontSize: 25,
    fontFamily: "Pirata",
    textTransform: "capitalize",

  },
  buy: {
    backgroundColor: "#28a745",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    color: "#fffcfc",
    fontWeight: "bold",
  },
  use: {
    color: "#ffffff",
    fontWeight: "bold",
    fontSize: 16,
    backgroundColor: "#c0392b",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    textTransform: "capitalize",
  },
  backButton: {
    position: "absolute",
    top: 50,
    left: 20,
    backgroundColor: "#8B0000",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 10,
  },

  backText: {
    color: "#fff",
    fontSize: 20,
    fontFamily: "Pirata",
  },
  lock: {
    position: "absolute",
    top: 10,
    right: 10,
    fontSize: 18,
  },
  scroll: {
    paddingHorizontal: 20,
    alignItems: "center",
  },
  scoreImage: {
  position: "absolute",
  top: 20,
  right: 20,
  width: 20,
  height: 20,
},
}
);
