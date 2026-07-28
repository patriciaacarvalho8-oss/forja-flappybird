import BackgroundSound from "@/components/BackgroundSound";
import GradientText from "@/components/GradientText";
import { BIRD } from "@/constants/bird";
import { useGame } from "@/hooks/game";
import { Link } from "expo-router";
import {
  Image,
  ImageBackground,
  StyleSheet,
  Text,
  View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function GameOver() {
  const { score } = useGame();

  return (
    <ImageBackground
      source={require("@/assets/images/l.jpg")}
      resizeMode="cover"
      style={styles.background}
    >
      <BackgroundSound source={require("@/assets/audios/p.mp3")} 
      loop={false}/>
      <SafeAreaView style={styles.screen}>
        <GradientText
          colors={["#000000", "#000000"]}
          style={styles.title}
          start={[0, 0]}
          end={[1, 1]}
        >
          Game Over
        </GradientText>



        <View style={styles.score}>
          <Image
            source={require("@/assets/images/skins/P.png")}
            style={styles.bird}
          />
          <Text style={styles.scoreText}>{score}</Text>
          <Image
            source={require("@/assets/images/be.gif")}
            style={styles.scoreImage}
          />
        </View>

        <Link href="/" asChild replace>
          <Image
            source={require("@/assets/images/o.png")}
            style={styles.button}
            resizeMode="contain"
          />
        </Link>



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
    overflow: "hidden"
  },
  title: {
    fontSize: 70,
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
  button: {
    height: 90,
    marginTop: 20,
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
    fontSize: 20,
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
    textShadowColor: "black",
    fontFamily: "LilitaOne",
  },
  bird: {
    width: BIRD.heigth * BIRD.aspectRatio,
    height: BIRD.heigth,
    transform: [{ rotate: "-20deg" }],
    marginRight: 15,
  },
  score: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginTop: 20,
  },
  scoreImage: {
    height: 30,
    width: 30,
  },
  scoreText: {
    fontSize: 50,
    fontFamily: "Pirata",
    textShadowColor: "black",
    textShadowOffset: {
      width: 1,
      height: 1,
    },
    textShadowRadius: 1,
    color: "white",
  },
  text: {
    color: "white",
    fontSize: 20,
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
    textShadowColor: "black",
    fontFamily: "Pirata",
  }
});
