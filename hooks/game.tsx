import { SkinName, SKINS } from "@/constants/skins";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { createContext, ReactNode, useContext, useEffect, useState } from "react";
import { Dimensions } from "react-native";
import { SharedValue, useSharedValue } from "react-native-reanimated";



interface GameContextProps {
  birdY: SharedValue<number>;
  velocity: SharedValue<number>;
  score: number;
  setScore: React.Dispatch<React.SetStateAction<number>>;
  skin: string;
  setSkin: (skin: string) => void;
  unlockedSkins: string[];
  buySkin: (skin: string) => void;
  reset: () => void;
  gameOver: () => void;
  highscore: number;
  coins: number;
}

const GameContext = createContext({} as GameContextProps);

export function GameProvider({ children }: { children: ReactNode }) {
  const { height } = Dimensions.get("window");
  const birdY = useSharedValue(height / 2);
  const velocity = useSharedValue(0);
  const [score, setScore] = useState(0);
  const [highscore, setHighscore] = useState(0);
  const changeSkin = (newSkin: string) => {
    setSkin(newSkin);
    AsyncStorage.setItem("skin", newSkin);
  };
  const [skin, setSkin] = useState("luffy");
  const [unlockedSkins, setUnlockedSkins] = useState(["luffy"]);
  const [coins, setCoins] = useState(0);



  const buySkin = (skinName: string) => {
    const skinData = SKINS[skinName as SkinName];

    if (!skinData) return;

    if (unlockedSkins.includes(skinName)) return;

    if (coins >= skinData.price) {
      const newCoins = coins - skinData.price;
      const newUnlocked = [...unlockedSkins, skinName];

      setCoins(newCoins);
      setUnlockedSkins(newUnlocked);

      AsyncStorage.setItem("skins", JSON.stringify(newUnlocked));
      AsyncStorage.setItem("coins", newCoins.toString());

      console.log("Comprou:", skinName);

    } else {
      console.log("Score insuficiente");
    }
  };

  function reset() {
    setScore(0);
    birdY.value = height / 2;
    velocity.value = 0;
  }

  function gameOver() {
    const newCoins = coins + score;
    router.replace("/game-over");
    if (score > highscore) {
      setHighscore(score);
      AsyncStorage.setItem("highscore", score.toString());
    }
    AsyncStorage.setItem("coins", newCoins.toString());
    setCoins(newCoins);
  }

  useEffect(() => {
    AsyncStorage.getItem("highscore").then((value) =>
      setHighscore(+(value || 0)),
    );

    AsyncStorage.getItem("coins").then((value) =>
      setCoins(+(value || 0)),
    );

    AsyncStorage.getItem("skins").then((value) => {
      if (value) setUnlockedSkins(JSON.parse(value));
    });

    AsyncStorage.getItem("skin").then((value) => {
      if (value) setSkin(value);
    });

  }, []);

  return (
    <GameContext.Provider value={{
      birdY,
      velocity,
      score,
      setScore,
      highscore,
      reset,
      gameOver,
      skin,
      buySkin,
      setSkin: changeSkin,
      unlockedSkins,
      coins,
    }}>
      {children}
    </GameContext.Provider>
  );
}

export const useGame = () => useContext(GameContext);

export default GameContext;
