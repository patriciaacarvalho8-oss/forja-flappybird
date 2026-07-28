interface Skin {
    [key: string]: {
        image: any,
        price: number
    }
}

export const SKINS = {
  luffy: {
    image: require("../assets/images/skins/P.png"),
    price: 0,
  },
  chopper: {
    image: require("../assets/images/skins/chopper.png"),
    price: 10,
  },
  zoro: {
    image: require("../assets/images/skins/zoro.png"),
    price: 20,
  },
  sanji: {
    image: require("../assets/images/skins/sanji.png"),
    price: 30,
  },
  nami: {
    image: require("../assets/images/skins/nami.png"),
    price: 40,
  },
} as Skin;

export type SkinName = keyof typeof SKINS;