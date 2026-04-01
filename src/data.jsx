export const navLinks = ["Alla", "Nyheter", "Topplistan", "Rea", "Kampanjer"];

export const categories = [
  {
    title: "T-shirts",
    image:
      "https://images.unsplash.com/photo-1516826957135-700dedea698c?auto=format&fit=crop&w=800&q=80",
    alt: "Kläder på hängare",
    filter: "Topplistan",
  },
  {
    title: "Hoodies",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=80",
    alt: "Street fashion",
    filter: "Nyheter",
  },
  {
    title: "Byxor och skor",
    image:
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=800&q=80",
    alt: "Jeans och sneakers",
    filter: "Kampanjer",
  },
];

export const initialProducts = [
  {
    id: 1,
    name: "Svart T-shirt",
    price: 199,
    category: "Topplistan",
    image: "/images/svart-tshirt.png",
    isNew: false,
    descriptionSv:
      "En mjuk svart t-shirt i regular fit som passar till jeans, cargo och shorts. Enkel basprodukt för vardagslook.",
    descriptionEn:
      "A soft black regular-fit t-shirt that pairs well with jeans, cargo pants, and shorts. An easy everyday staple.",
  },
  {
    id: 2,
    name: "Vit T-shirt",
    price: 199,
    category: "Topplistan",
    image:
      "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?auto=format&fit=crop&w=700&q=80",
    isNew: true,
    descriptionSv:
      "Vit premium t-shirt med ren och minimalistisk stil. Perfekt för lager-på-lager eller som den är.",
    descriptionEn:
      "White premium t-shirt with a clean minimalist style. Perfect for layering or wearing on its own.",
  },
  {
    id: 3,
    name: "Grå T-shirt",
    price: 199,
    category: "Rea",
    discountPercent: 25,
    image: "/images/gra-tshirt.png",
    isNew: false,
    descriptionSv:
      "Grå t-shirt i bekväm bomullsblandning med lätt stretch. Smidig passform för både vardag och träning.",
    descriptionEn:
      "Gray t-shirt in a comfortable cotton blend with light stretch. Great fit for both daily wear and training.",
  },
  {
    id: 4,
    name: "Oversized Tee",
    price: 249,
    category: "Nyheter",
    image: "/images/oversized-tee.png",
    isNew: true,
    descriptionSv:
      "Oversized t-shirt med modern siluett och avslappnad känsla. Designad för en trendig streetwear-look.",
    descriptionEn:
      "Oversized t-shirt with a modern silhouette and relaxed feel. Designed for a trendy streetwear look.",
  },
  {
    id: 5,
    name: "Beige Hoodie",
    price: 499,
    category: "Nyheter",
    image: "/images/beige-hoodie.png",
    isNew: true,
    descriptionSv:
      "Beige hoodie med mjuk insida och varm känsla. Stilren färg som passar perfekt till ljusa och mörka outfits.",
    descriptionEn:
      "Beige hoodie with a soft interior and warm comfort. A clean color that matches both light and dark outfits.",
  },
  {
    id: 6,
    name: "Mörk Hoodie",
    price: 499,
    category: "Kampanjer",
    image:
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=700&q=80",
    isNew: false,
    descriptionSv:
      "Mörk hoodie i klassisk passform med praktisk huva. Ett säkert val för kyliga dagar och kvällar.",
    descriptionEn:
      "Dark hoodie in a classic fit with a practical hood. A reliable choice for cooler days and evenings.",
  },
  {
    id: 7,
    name: "Blue Jeans",
    price: 599,
    category: "Kampanjer",
    image:
      "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=700&q=80",
    isNew: false,
    descriptionSv:
      "Blå jeans med tidlös design och bra komfort. Lätt att matcha med både t-shirt, hoodie och jacka.",
    descriptionEn:
      "Blue jeans with timeless design and solid comfort. Easy to match with t-shirts, hoodies, and jackets.",
  },
  {
    id: 8,
    name: "Sneakers",
    price: 799,
    category: "Rea",
    discountPercent: 30,
    image:
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=700&q=80",
    isNew: true,
    descriptionSv:
      "Sneakers med sportig look och stabil sula. Perfekta för dig som vill kombinera stil och funktion.",
    descriptionEn:
      "Sneakers with a sporty look and stable sole. Perfect if you want to combine style and function.",
  },
  {
    id: 9,
    name: "Running Shorts",
    price: 299,
    category: "Rea",
    discountPercent: 20,
    image: "/images/running-shorts.png",
    isNew: false,
    descriptionSv:
      "Running shorts i lätt material som andas bra. Bekvämt val för aktiv vardag och träningspass.",
    descriptionEn:
      "Running shorts in lightweight breathable fabric. A comfortable option for active days and workouts.",
  },
  {
    id: 10,
    name: "Cargo Pants",
    price: 649,
    category: "Kampanjer",
    image:
      "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=700&q=80",
    isNew: false,
    descriptionSv:
      "Cargo pants med moderna fickor och rak passform. Ger outfiten en tydlig street-inspirerad känsla.",
    descriptionEn:
      "Cargo pants with modern pockets and a straight fit. Gives your outfit a clear street-inspired feel.",
  },
  {
    id: 11,
    name: "Bomber Jacket",
    price: 899,
    category: "Kampanjer",
    image:
      "https://images.unsplash.com/photo-1521223890158-f9f7c3d5d504?auto=format&fit=crop&w=900&q=80",
    isNew: false,
    descriptionSv:
      "Bomber jacket med tydlig karaktär och clean finish. Bra ytterplagg för både höst och vår.",
    descriptionEn:
      "Bomber jacket with strong character and a clean finish. Great outerwear for both autumn and spring.",
  },
  {
    id: 12,
    name: "Ribbed Knit Top",
    price: 329,
    category: "Nyheter",
    image:
      "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=700&q=80",
    isNew: true,
    descriptionSv:
      "Ribbed knit top med mjuk textur och feminin passform. Enkel att styla upp eller ner beroende på tillfälle.",
    descriptionEn:
      "Ribbed knit top with a soft texture and flattering fit. Easy to dress up or down for any occasion.",
  },
];

export const products = initialProducts;

export const sizes = ["S", "M", "L", "XL"];

export function getFinalPrice(product) {
  if (!product.discountPercent) return product.price;
  return Math.round(product.price * (1 - product.discountPercent / 100));
}

export function getMaterialAndCare(product, isSv) {
  const isShoes = product.name.toLowerCase().includes("sneakers");
  const isBottom =
    product.name.toLowerCase().includes("jeans") ||
    product.name.toLowerCase().includes("pants") ||
    product.name.toLowerCase().includes("shorts");
  const isHoodieOrJacket =
    product.name.toLowerCase().includes("hoodie") ||
    product.name.toLowerCase().includes("jacket");

  if (isShoes) {
    return isSv
      ? {
          material: "Ovandel: syntet och textil. Sula: gummi.",
          care: "Torkas av med fuktig trasa. Undvik maskintvatt.",
        }
      : {
          material: "Upper: synthetic and textile. Sole: rubber.",
          care: "Wipe clean with a damp cloth. Avoid machine wash.",
        };
  }

  if (isBottom) {
    return isSv
      ? {
          material: "98% bomull, 2% elastan.",
          care: "Tvattas i 30 grader. Stryk pa lag varme.",
        }
      : {
          material: "98% cotton, 2% elastane.",
          care: "Wash at 30C. Iron on low heat.",
        };
  }

  if (isHoodieOrJacket) {
    return isSv
      ? {
          material: "80% bomull, 20% polyester.",
          care: "Maskintvatt 30 grader. Torktumla ej.",
        }
      : {
          material: "80% cotton, 20% polyester.",
          care: "Machine wash 30C. Do not tumble dry.",
        };
  }

  return isSv
    ? {
        material: "100% bomull.",
        care: "Tvattas i 30 grader med liknande farger.",
      }
    : {
        material: "100% cotton.",
        care: "Wash at 30C with similar colors.",
      };
}
