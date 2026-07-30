import BackgroundSound from "@/components/BackgroundSound";
import GradientText from "@/components/GradientText";
import { BIRD } from "@/constants/bird";
import { useGame } from "@/hooks/game";
import { LinearGradient } from "expo-linear-gradient";
import { Link } from "expo-router";
import {
  Image,
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Home() {
  const { reset, highscore } = useGame();

  return (
    <ImageBackground
      source={require("@/assets/images/l.jpg")}
      resizeMode="cover"
      style={styles.background}
    >
      <BackgroundSound source={require("@/assets/audios/intro.mp3")} />
      <SafeAreaView style={styles.screen}>
        <GradientText
          colors={["#000000", "#000000"]}
          style={styles.title}
          start={[0, 0]}
          end={[1, 1]}
        >
          Flappy Luffy
        </GradientText>

        <Text style={styles.highscore}>Melhor pontuação: {highscore}</Text>

        <View style={styles.buttonContainer}>
          <Link href="/play" asChild replace>
            <TouchableOpacity style={styles.button} onPress={reset}>
              <LinearGradient
                colors={["#b90202", "#db0202da"]}
                style={styles.buttonGradient}
              >
                <Text style={styles.buttonText}>Start</Text>
              </LinearGradient>
            </TouchableOpacity>
          </Link>
          <Link href="/skins" asChild replace>
            <TouchableOpacity style={styles.button} onPress={reset}>
              <LinearGradient
                colors={["#b90202", "#db0202da"]}
                style={styles.buttonGradient}
              >
                <Text style={styles.buttonText}>Skins</Text>
              </LinearGradient>
            </TouchableOpacity>
          </Link>
        </View>

        <Image
          source={require("@/assets/images/skins/P.png")}
          style={styles.bird}
        />
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    width: "100%",
    height: "100%",
  },
  screen: {
    width: "100%",
    height: "100%",
    alignItems: "center",
  },
  title: {
    fontSize: 90,
    marginTop: 30,
    fontFamily: "Pirata",
    textShadowColor: "rgba(0, 0, 0, 0.5)",
    textShadowOffset: {
      width: 3,
      height: 3,
    },
    textShadowRadius: 1,
    paddingRight: 3,
  },
  buttonContainer: {
    position: "absolute",
    top: "60%",
    gap: 20
  },
  button: {
    borderRadius: 100,
    shadowColor: "black",
    shadowOffset: { width: 1, height: 2 },
    shadowOpacity: 0.5,
    shadowRadius: 3,
    elevation: 3,
    borderColor:"black",
    borderWidth: 3
  },
  buttonGradient: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    width: "100%",
    height: "100%",
    borderRadius: 100,
  },
  buttonText: {
    color: "white",
    fontSize: 25,
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
    textShadowColor: "black",
    fontFamily: "Pirata",
  },
  bird: {
    width: BIRD.heigth * BIRD.aspectRatio,
    height: BIRD.heigth,
    position: "absolute",
    top: "50%",
    left: "43%",
    transform: [{ rotate: "-20deg" }],
  },
  highscore: {
    color: "black",
    fontSize: 30,
    fontFamily: "Pirata"

  }
});
