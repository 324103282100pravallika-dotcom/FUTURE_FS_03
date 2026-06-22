import lambImg from "@/assets/dish-lamb.jpg";
import gobiImg from "@/assets/dish-gobi.jpg";
import butterChickenImg from "@/assets/dish-butter-chicken.jpg";
import naanImg from "@/assets/dish-naan.jpg";
import dalImg from "@/assets/dish-dal.jpg";
import samosaImg from "@/assets/dish-samosa.jpg";
import paneerTikkaImg from "@/assets/dish-paneer-tikka.jpg";
import prawnsImg from "@/assets/dish-prawns.jpg";
import chickenBiryaniImg from "@/assets/dish-chicken-biryani.jpg";
import vegBiryaniImg from "@/assets/dish-veg-biryani.jpg";
import palakPaneerImg from "@/assets/dish-palak-paneer.jpg";
import roganJoshImg from "@/assets/dish-rogan-josh.jpg";
import roomaliRotiImg from "@/assets/dish-roomali-roti.jpg";
import lachhaParathaImg from "@/assets/dish-lachha-paratha.jpg";
import gulabJamunImg from "@/assets/dish-gulab-jamun.jpg";
import rasmalaiImg from "@/assets/dish-rasmalai.jpg";
import mangoLassiImg from "@/assets/dish-mango-lassi.jpg";
import masalaChaiImg from "@/assets/dish-masala-chai.jpg";

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number; // in INR
  image: string;
  category: "tandoor" | "slow" | "breads" | "starters" | "rice" | "desserts" | "beverages";
  spice: 1 | 2 | 3;
  veg: boolean;
};

export const MENU: MenuItem[] = [
  {
    id: "lamb-chops",
    name: "Old Delhi Lamb Chops",
    description:
      "Overnight ginger-garlic marinade, charred over coal, finished with chaat masala and lime.",
    price: 720,
    image: lambImg,
    category: "tandoor",
    spice: 2,
    veg: false,
  },
  {
    id: "smoked-gobi",
    name: "Smoked Tandoori Gobi",
    description:
      "Charred cauliflower with honey-ginger glaze, pomegranate seeds and micro-cilantro.",
    price: 380,
    image: gobiImg,
    category: "tandoor",
    spice: 2,
    veg: true,
  },
  {
    id: "butter-chicken",
    name: "Agni Butter Chicken",
    description:
      "24-hour marinated thighs in vine-ripened tomato gravy, finished with smoked ghee.",
    price: 540,
    image: butterChickenImg,
    category: "slow",
    spice: 1,
    veg: false,
  },
  {
    id: "black-dal",
    name: "Agni Signature Black Dal",
    description:
      "Urad lentils slow-cooked for 24 hours in a fading tandoor. Rich, creamy, legendary.",
    price: 360,
    image: dalImg,
    category: "slow",
    spice: 1,
    veg: true,
  },
  {
    id: "garlic-naan",
    name: "Kaldari Garlic Naan",
    description:
      "Hand-slapped against the tandoor wall, brushed with ghee, roasted garlic and nigella.",
    price: 120,
    image: naanImg,
    category: "breads",
    spice: 1,
    veg: true,
  },
];

export const formatINR = (paise: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(paise);
