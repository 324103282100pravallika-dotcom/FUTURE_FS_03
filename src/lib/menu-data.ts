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
  {
    id: "samosa-chaat",
    name: "Old Delhi Samosa Chaat",
    description:
      "Crisp potato samosas broken over spiced chickpeas, finished with tamarind, yogurt and pomegranate.",
    price: 220,
    image: samosaImg,
    category: "starters",
    spice: 2,
    veg: true,
  },
  {
    id: "paneer-tikka",
    name: "Kasoori Paneer Tikka",
    description:
      "Cottage cheese marinated in hung yogurt and kasoori methi, charred in the tandoor with peppers.",
    price: 420,
    image: paneerTikkaImg,
    category: "tandoor",
    spice: 2,
    veg: true,
  },
  {
    id: "tandoori-prawns",
    name: "Coastal Tandoori Prawns",
    description:
      "Jumbo prawns in coastal spice marinade, charred over coal and served with mint-coriander chutney.",
    price: 680,
    image: prawnsImg,
    category: "tandoor",
    spice: 3,
    veg: false,
  },
  {
    id: "chicken-biryani",
    name: "Hyderabadi Chicken Biryani",
    description:
      "Basmati rice layered with saffron, tender chicken and whole spices, sealed and slow-dum cooked.",
    price: 480,
    image: chickenBiryaniImg,
    category: "rice",
    spice: 2,
    veg: false,
  },
  {
    id: "veg-biryani",
    name: "Garden Vegetable Biryani",
    description:
      "Seasonal vegetables and basmati cooked with saffron, mint and fried onions, served with raita.",
    price: 360,
    image: vegBiryaniImg,
    category: "rice",
    spice: 1,
    veg: true,
  },
  {
    id: "palak-paneer",
    name: "Palak Paneer",
    description:
      "Fresh spinach slow-simmered with cumin and garlic, finished with farm paneer and a ghee tempering.",
    price: 400,
    image: palakPaneerImg,
    category: "slow",
    spice: 1,
    veg: true,
  },
  {
    id: "rogan-josh",
    name: "Kashmiri Rogan Josh",
    description:
      "Tender lamb in a deep red gravy of Kashmiri chilies, yogurt and aromatic spices.",
    price: 620,
    image: roganJoshImg,
    category: "slow",
    spice: 2,
    veg: false,
  },
  {
    id: "roomali-roti",
    name: "Roomali Roti",
    description:
      "Paper-thin whole-wheat bread hand-tossed and blistered over an inverted tawa.",
    price: 90,
    image: roomaliRotiImg,
    category: "breads",
    spice: 1,
    veg: true,
  },
  {
    id: "lachha-paratha",
    name: "Lachha Paratha",
    description:
      "Layered whole-wheat paratha, flaky and crisp, brushed with ghee.",
    price: 110,
    image: lachhaParathaImg,
    category: "breads",
    spice: 1,
    veg: true,
  },
  {
    id: "gulab-jamun",
    name: "Gulab Jamun",
    description:
      "Milk-solid dumplings slow-poached in cardamom-rose syrup, served warm with pistachios.",
    price: 180,
    image: gulabJamunImg,
    category: "desserts",
    spice: 1,
    veg: true,
  },
  {
    id: "rasmalai",
    name: "Rasmalai",
    description:
      "Soft cheese patties bathed in chilled saffron milk, garnished with pistachios and rose petals.",
    price: 220,
    image: rasmalaiImg,
    category: "desserts",
    spice: 1,
    veg: true,
  },
  {
    id: "mango-lassi",
    name: "Mango Lassi",
    description:
      "Creamy yogurt blended with Alphonso mango pulp, cardamom and a touch of rose water.",
    price: 160,
    image: mangoLassiImg,
    category: "beverages",
    spice: 1,
    veg: true,
  },
  {
    id: "masala-chai",
    name: "Masala Chai",
    description:
      "House-blend black tea slow-simmered with ginger, cardamom, cloves and cinnamon.",
    price: 80,
    image: masalaChaiImg,
    category: "beverages",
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
